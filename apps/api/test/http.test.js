import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { createApp } from '../src/app.js';
import { createMemoryRepositories } from '../src/repositories/memory.js';
import { fixtureProjects, fixtureMembers } from './fixtures/catalog.js';

// Bind an ephemeral loopback port to exercise the real Express stack.
async function startTestServer(t, app) {
  const server = app.listen(0, '127.0.0.1');
  t.after(() => new Promise((resolve) => server.close(resolve)));
  await once(server, 'listening');
  return `http://127.0.0.1:${server.address().port}`;
}

test('public endpoints return JSON and security headers', async (t) => {
  const repositories = createMemoryRepositories({
    projects: fixtureProjects,
    members: fixtureMembers,
  });
  const origin = await startTestServer(t, createApp({ webDir: null, repositories }));

  const health = await fetch(`${origin}/api/v1/health`);
  assert.equal(health.status, 200);
  assert.equal((await health.json()).status, 'ok');
  assert.equal(health.headers.get('x-content-type-options'), 'nosniff');

  const projects = await fetch(`${origin}/api/v1/projects`);
  assert.equal((await projects.json()).data.length, 1);

  const project = await fetch(`${origin}/api/v1/projects/test-project`);
  assert.equal((await project.json()).data.id, 'test-project');

  const team = await fetch(`${origin}/api/v1/team`);
  assert.equal((await team.json()).data.length, 1);

  const missing = await fetch(`${origin}/api/v1/projects/unknown`);
  assert.equal(missing.status, 404);

  const unknown = await fetch(`${origin}/api/v1/unknown`);
  assert.equal(unknown.status, 404);
  assert.equal((await unknown.json()).error.code, 'NOT_FOUND');
});

test('production-style serving distinguishes HTML pages, API and assets', async (t) => {
  const webDir = await mkdtemp(join(tmpdir(), 'msa-web-test-'));
  t.after(() => rm(webDir, { recursive: true, force: true }));
  await writeFile(join(webDir, 'index.html'), '<html><body>MSA test shell</body></html>');

  const origin = await startTestServer(t, createApp({ webDir }));

  for (const path of ['/', '/team', '/projects']) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /MSA test shell/);
  }

  const unknownPage = await fetch(origin + '/unknown');
  assert.equal(unknownPage.status, 404);
  assert.match(await unknownPage.text(), /MSA test shell/);

  const unknownAsset = await fetch(origin + '/missing.js');
  assert.equal(unknownAsset.status, 404);
  assert.equal((await unknownAsset.json()).error.code, 'NOT_FOUND');

  const unknownApi = await fetch(origin + '/api/v1/unknown');
  assert.equal(unknownApi.status, 404);
  assert.equal((await unknownApi.json()).error.code, 'NOT_FOUND');
});
