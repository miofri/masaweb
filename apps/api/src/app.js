import express from 'express';
import helmet from 'helmet';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { readEnvironment } from './config/environment.js';
import { createMemoryRepositories } from './repositories/memory.js';
import { createCatalogService } from './services/catalog.js';
import { createPublicRouter } from './routes/public.js';
import { handleError, sendNotFound } from './middleware/errors.js';

// Resolve relative to this module, not the terminal's current directory.
const defaultWebDirectory = fileURLToPath(new URL('../../web/dist/', import.meta.url));

/**
 * Construct the application without starting a server.
 *
 * The repository is injectable so tests can supply fake data and a future
 * PostgreSQL adapter can be introduced without changing the route handlers.
 * Pass webDir: null for API-only tests or a separate frontend deployment.
 */
export function createApp({
  repositories = createMemoryRepositories(),
  webDir = defaultWebDirectory,
} = {}) {
  const app = express();
  const { isProduction } = readEnvironment();

  app.disable('x-powered-by');
  app.use(
    helmet({
      // Local development runs on HTTP. Production must use HTTPS.
      strictTransportSecurity: isProduction ? undefined : false,
      contentSecurityPolicy: {
        directives: {
          upgradeInsecureRequests: isProduction ? [] : null,
        },
      },
    })
  );

  app.use(express.json({ limit: '32kb' }));

  // Keep the API separate from HTML routes. Unknown API calls must return
  // a JSON 404, never the React app shell.
  app.use('/api', (_request, response, next) => {
    response.set('Cache-Control', 'no-store');
    next();
  });

  const catalog = createCatalogService(repositories);

  app.use('/api/v1', createPublicRouter(catalog));
  app.use('/api', sendNotFound);

  // A production build is served by Express. Vite serves it during development.
  if (webDir && existsSync(resolve(webDir, 'index.html'))) {
    const indexFile = resolve(webDir, 'index.html');

    app.use(express.static(webDir, { index: false }));
    app.get(['/', '/team', '/projects'], (_request, response) => {
      response.sendFile(indexFile);
    });

    // Unknown document paths show the React 404 page with HTTP status 404.
    // Missing assets (e.g. /assets/missing.js) must not receive the HTML shell.
    app.get(/.*/, (request, response, next) => {
      if (!request.accepts('html') || /\.[^/]+$/.test(request.path)) {
        return next();
      }

      response.status(404).sendFile(indexFile);
    });
  }

  app.use(sendNotFound);
  app.use(handleError);

  return app;
}
