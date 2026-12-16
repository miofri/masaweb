# Metropolia Space Association — website

## ./apps/api is not yet in use!!! all data currently shown is in a static array within the components.

A mobile-first website for a new student-led space and technology association.
It uses React and plain CSS for the interface, and Express for a small public
API. The retro instrument-panel design uses dark blue, amber, red, cyan and
green. All artwork is original, editable vector artwork made for this prototype.

**Current scope:** Home, Team, Projects. There is no database, account system,
admin panel, payment functionality or real telemetry. Team and project records
are demonstration content; replace them before publishing.

## Source layout

```text
metropolia-space/
├── apps/
│   ├── web/
│   │   ├── public/             # Static logo/favicon
│   │   ├── src/
│   │   │   ├── assets/         # Editable illustrations
│   │   │   ├── components/     # Shared interface parts
│   │   │   ├── hooks/          # Reusable list loading
│   │   │   ├── lib/            # Public API client
│   │   │   ├── pages/          # One file per page
│   │   │   ├── styles/         # Tokens, shared CSS, page CSS
│   │   │   ├── App.jsx         # Page routes
│   │   │   └── main.jsx        # Browser entry and font imports
│   │   ├── index.html
│   │   └── vite.config.js
│   └── api/
│       ├── src/
│       │   ├── config/         # Runtime environment settings
│       │   ├── middleware/     # Common HTTP error responses
│       │   ├── repositories/   # Data source and demo records
│       │   ├── routes/         # Express HTTP routes
│       │   ├── services/       # Public response shaping
│       │   ├── app.js          # Express application factory
│       │   └── server.js       # Starts/stops the HTTP listener
│       └── test/               # Automated tests and isolated fixtures
├── docs/                       # Maintenance and handover guides
├── CONTRIBUTING.md
├── package.json                # Shared commands and npm workspaces
└── package-lock.json
```

## Where to make common edits

| I want to change…          | Start here                                                    |
| -------------------------- | ------------------------------------------------------------- |
| Home text or sections      | `apps/web/src/pages/Home.jsx`                                 |
| Team members or projects   | `apps/api/src/repositories/seed.js`                           |
| Team/project card markup   | `apps/web/src/components/MemberCard.jsx` or `ProjectCard.jsx` |
| Brand logo and favicon     | `apps/web/public/mark.svg`                                    |
| Navigation                 | `apps/web/src/components/SiteHeader.jsx`                      |
| Footer                     | `apps/web/src/components/SiteFooter.jsx`                      |
| Site colours and fonts     | `apps/web/src/styles/variables.css`                           |
| Satellite drawing          | `apps/web/src/assets/satellite.svg`                           |
| Satellite frame and layout | `OrbitalIllustration.jsx` and `styles/pages/home.css`         |
| Public JSON endpoints      | `apps/api/src/routes/public.js`                               |
| Add database support       | `apps/api/src/repositories/`                                  |

## Handover documentation

- [Architecture and API](docs/architecture.md): frontend and backend flow, routes, configuration.
- [Design and styling](docs/design-system.md): typography, colours, responsive rules.
- [SVG artwork](docs/artwork.md): satellite construction, layers, editing and replacement.
- [Content and maintenance](docs/maintenance.md): edit data, add a page, perform checks.
- [Future data and authentication](docs/future-data-and-auth.md): proposed database and roles.
- [Migration from the older starter](docs/migration.md): safely replace the earlier files.
- [Contributing](CONTRIBUTING.md): code conventions and Git workflow.

## Configuration

Optional environment examples are in both apps. Copy only if necessary:

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
```

If changing the API port, set the corresponding Vite proxy target. Do not commit
local environment files or secrets. No external API key is needed.

## Quick start (WSL Ubuntu, Linux or macOS)

Use Node.js 22.12 or newer (Node 24 LTS recommended) and npm. In WSL, keeping the
repository under your Linux home directory rather than `/mnt/c` usually improves
file-watching performance.

From the repository root:

```bash
node --version
npm --version
npm ci
npm run dev
```

Open <http://localhost:5173> for the website. Express runs on port 3001; visit
<http://localhost:3001/api/v1/health> to check it. Stop both with Ctrl+C.

This is an npm **workspace**: install once at the root, not separately inside
`apps/web` and `apps/api`. The lockfile is committed for reproducible installs.
Use `npm install` when adding or updating packages. The two display fonts are npm
dependencies and require no manual system font installation.

### npm install-script approval

Newer npm versions may ask you to explicitly approve dependency install scripts.
The root package manifest already allows the specific esbuild version in this
starter's lockfile, which Vite uses to build the site. If you update dependencies
and receive another warning, inspect the package and script before approving it.

```bash
npm install-scripts ls
# Example, ONLY if this exact version was reviewed and is pending:
npm install-scripts approve esbuild@0.28.2
npm rebuild esbuild
```

Older npm versions may not provide the `install-scripts` command. Do not disable
dependency-script protections globally. Commit the reviewed manifest and lockfile
changes together.

### Other useful commands

| Command                       | Purpose                                              |
| ----------------------------- | ---------------------------------------------------- |
| `npm run dev`                 | Start Vite and Express with development reload       |
| `npm run build`               | Build frontend into `apps/web/dist/`                 |
| `npm start`                   | Run Express, including the built frontend if present |
| `npm test`                    | Run API, service and repository tests                |
| `npm run format`              | Format JavaScript, JSX, CSS, JSON and Markdown       |
| `npm run format:check`        | Check formatting without changing files              |
| `npm run dev -w @mission/web` | Start only the frontend                              |
| `npm run dev -w @mission/api` | Start only the API                                   |

To test the built site locally, stop the development servers, run
`npm run build` and then `npm start`. Open <http://localhost:3001>.
For public hosting, use HTTPS and set `NODE_ENV=production` on the server.
