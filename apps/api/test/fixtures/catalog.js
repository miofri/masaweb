// Stable test data, separate from the association's editable public content.
export const fixtureProjects = [
  {
    id: 'test-project',
    slug: 'test-project',
    name: 'Test project',
    category: 'Test',
    status: 'Concept',
    summary: 'A project used only in automated tests.',
    graphic: 'wave',
    internalNotes: 'This field must never leave the service.',
  },
];

export const fixtureMembers = [
  {
    id: 'test-member',
    name: 'Test member',
    role: 'Test role',
    bio: 'A test profile.',
    initials: 'TM',
    email: 'private@example.test',
    passwordHash: 'not-a-real-password-hash',
  },
];
