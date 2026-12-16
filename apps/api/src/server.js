import { createApp } from './app.js';
import { readEnvironment } from './config/environment.js';

const { port } = readEnvironment();

const server = createApp().listen(port, () => {
  console.log(`MSA API listening at http://localhost:${port}`);
});

// Allow Node to finish in-flight requests when a developer stops the server
// or a hosting platform sends a termination signal.
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
  });
}
