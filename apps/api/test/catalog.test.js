import { test } from 'node:test';
import assert from 'node:assert/strict';

import { createMemoryRepositories } from '../src/repositories/memory.js';
import { createCatalogService } from '../src/services/catalog.js';
import { fixtureProjects, fixtureMembers } from './fixtures/catalog.js';

function createTestCatalog() {
  const repositories = createMemoryRepositories({
    projects: fixtureProjects,
    members: fixtureMembers,
  });

  return createCatalogService(repositories);
}

test('catalog lists projects and members and handles missing slugs', async () => {
  const catalog = createTestCatalog();

  assert.equal((await catalog.listProjects()).length, 1);
  assert.equal((await catalog.listMembers()).length, 1);
  assert.equal((await catalog.getProject('test-project')).id, 'test-project');
  assert.equal(await catalog.getProject('missing'), null);
});

test('memory results do not mutate source data', async () => {
  const { projects } = createMemoryRepositories({ projects: fixtureProjects });
  const result = await projects.list();

  result[0].name = 'changed';

  assert.equal((await projects.list())[0].name, 'Test project');
});

test('public DTOs omit private project and account fields', async () => {
  const catalog = createTestCatalog();
  const [member] = await catalog.listMembers();
  const [project] = await catalog.listProjects();

  assert.equal(member.name, 'Test member');
  assert.ok(!('email' in member));
  assert.ok(!('passwordHash' in member));
  assert.ok(!('internalNotes' in project));
  assert.ok(!('internalNotes' in (await catalog.getProject('test-project'))));
});

test('empty catalogs are valid', async () => {
  const catalog = createCatalogService(createMemoryRepositories({ projects: [], members: [] }));

  assert.deepEqual(await catalog.listProjects(), []);
  assert.deepEqual(await catalog.listMembers(), []);
});
