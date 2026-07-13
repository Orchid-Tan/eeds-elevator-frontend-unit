# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start Vite dev server
pnpm build        # Type-check with tsc then build for production
pnpm preview      # Preview production build locally
```

There are no test or lint scripts configured yet. Type-checking is part of the build pipeline (`tsc && vite build`).

## Architecture

This is a **Vue 3 SPA** (Single Page Application) built with Vite and TypeScript. It uses **Element Plus** as the UI component library and **Vue Router** for client-side routing.

### Entry & Bootstrap

- `index.html` — shell page with `<div id="app">`
- `src/main.ts` — creates the Vue app, installs the router, mounts to `#app`
- `src/App.vue` — root component rendering `<RouterView />`

### Routing (two-tier structure)

Routes are split into two arrays that are concatenated at router creation time:

1. **`staticRoutes`** (`src/router/static-routes.ts`) — layout-wrapped routes. The root path `/` uses `AppLayout.vue` as a wrapper with child routes (currently just `HomeView` at `""`). New feature routes that share the app shell should be added as children of `/` here.

2. **`constantRoutes`** (inline in `src/router/index.ts`) — standalone routes without the app layout. Currently holds `/sso` (SSO login). Use this for auth pages, error pages, or any route that should not render inside `AppLayout`.

The router uses `createWebHistory` (HTML5 history mode).

### Layout System

- `src/layouts/AppLayout.vue` — the main application shell/layout component. Currently an empty template; intended to hold the app chrome (header, sidebar, footer) with a `<RouterView />` for nested child routes.

### Path Aliases

Defined in both `tsconfig.json` and `vite.config.js`:
| Alias | Path |
|-------|------|
| `@/*` | `./src/*` |
| `@views/*` | `./src/views/*` |

### Auto-Imports (Element Plus)

Vite plugins `unplugin-auto-import` and `unplugin-vue-components` are configured with the Element Plus resolver. This means Element Plus components and their associated composables/utilities are auto-imported — you can use `<el-button>`, `<el-dialog>`, etc. in templates without explicit imports.

### TypeScript

- Target: ES2023, module resolution: bundler
- `verbatimModuleSyntax` is enabled — use `import type` for type-only imports
- `noUnusedLocals` and `noUnusedParameters` are enabled — unused variables/parameters will fail the build
- `erasableSyntaxOnly` is enabled — no runtime TypeScript syntax (enums, namespaces, etc.)
- Type-checking runs as part of `pnpm build` via `tsc`
