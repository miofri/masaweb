import { Router } from 'express';

/**
 * Public HTTP API v1. Routes translate HTTP requests into service calls.
 * Keep database queries out of this module.
 */
export function createPublicRouter(catalog) {
  const router = Router();

  router.get('/health', (_request, response) => {
    response.json({ status: 'ok', version: 'v1' });
  });

  router.get('/projects', async (_request, response) => {
    const projects = await catalog.listProjects();
    response.json({ data: projects });
  });

  router.get('/projects/:slug', async (request, response) => {
    const project = await catalog.getProject(request.params.slug);

    if (!project) {
      return response.status(404).json({
        error: {
          code: 'NOT_FOUND',
          message: 'Project not found',
        },
      });
    }

    return response.json({ data: project });
  });

  router.get('/team', async (_request, response) => {
    const members = await catalog.listMembers();
    response.json({ data: members });
  });

  return router;
}
