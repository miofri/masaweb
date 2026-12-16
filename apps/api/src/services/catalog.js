/**
 * Map database or memory records to public API response fields.
 *
 * Keep explicit allowlists here. A future database row may contain sensitive
 * account fields such as private email addresses, IDs and password hashes.
 * Never return whole account or member database records to public clients.
 */
function toPublicProject({ id, slug, name, category, status, summary, graphic }) {
  return { id, slug, name, category, status, summary, graphic };
}

function toPublicMember({ id, name, role, bio, initials }) {
  return { id, name, role, bio, initials };
}

export function createCatalogService(repositories) {
  return {
    async listProjects() {
      const projects = await repositories.projects.list();
      return projects.map(toPublicProject);
    },

    async getProject(slug) {
      const project = await repositories.projects.findBySlug(slug);
      return project ? toPublicProject(project) : null;
    },

    async listMembers() {
      const members = await repositories.members.list();
      return members.map(toPublicMember);
    },
  };
}
