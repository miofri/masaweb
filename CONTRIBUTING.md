# Contributing to the MSA website

The association will have future students maintaining this site. Optimize for
clarity over cleverness. You do not need to be an expert in React to edit
association content.

## Code conventions

- Use two spaces, single quotes for JavaScript, semicolons and a 100-character
  preferred print width. Prettier handles most decisions.
- Use named, descriptive React functions in PascalCase and variables or
  functions in camelCase. Keep modules small and name files after their role.
- Put page-level code in `pages/`, genuinely shared UI in `components/`.
  Do not split every paragraph into a separate file.
- Use meaningful CSS class names and semantic custom properties. Prefer
  editing an existing style rather than appending overrides.
- Keep HTTP routing, business logic and data access separate.
- Comment non-obvious intent, assumptions, security boundaries and public
  contracts. Avoid comments that merely repeat what the code already says.
- No credentials, real passwords or private member information in Git.
- Keep demo content and test fixtures separate. Add a test for changed API
  behavior.

VS Code users can install the recommended Prettier extension. The included
workspace settings format on save. All contributors can use the root
`npm run format` command instead.

## Example workflow

```bash
git switch main
git pull --ff-only
git switch -c feature/update-team

# Edit source files and review the result with npm run dev.

npm run format
npm run format:check
npm test
npm run build

git status
git diff
# Stage only the intended changes.
git add apps/api/src/repositories/seed.js
git commit -m "Update public team profiles"
git push -u origin feature/update-team
```

Use a pull request so someone else can review the code. If dependencies changed,
include both the relevant package manifest and root lockfile. Do not commit
`node_modules/`, `dist/`, local environment files or editor caches.

## Documentation expectations

Update the matching guide in `docs/` if changing a shared design decision,
data contract, setup requirement or folder structure. Reviewers should be able
to find the relevant source file without asking the original author.
