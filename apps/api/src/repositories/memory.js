import { projects as seedProjects, members as seedMembers } from './seed.js';

/**
 * Read-only demonstration adapter.
 *
 * Repository methods use async signatures even though the current data is
 * synchronous. Implement these same contracts in a future database adapter:
 *
 * projects.list() -> Promise<Project[]>
 * projects.findBySlug(slug) -> Promise<Project | null>
 * members.list() -> Promise<Member[]>
 *
 * Clone results to prevent consumers accidentally mutating the source.
 */
export function createMemoryRepositories({ projects = seedProjects, members = seedMembers } = {}) {
  return {
    projects: {
      async list() {
        return structuredClone(projects);
      },

      async findBySlug(slug) {
        const project = projects.find((item) => item.slug === slug);
        return structuredClone(project ?? null);
      },
    },

    members: {
      async list() {
        return structuredClone(members);
      },
    },
  };
}
