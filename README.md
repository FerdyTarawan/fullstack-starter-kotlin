# Fullstack Kotlin + React (KMP-Extensible) Template

A clean, reusable fullstack starter template designed to minimize boilerplate while scaling smoothly to Kotlin Multiplatform (KMP) clients.

## Tech Stack

- **Tooling & Task Runner:** [Mise](https://mise.jdx.dev/) (`mise.toml`) — manages `java` (`zulu-25`), `kotlin-toolchain` (`0.14.1`), `node` (`26`), `pnpm` (`12.15.0`), `ktlint`, and `watchexec`
- **Kotlin Build Tool:** [JetBrains Kotlin Toolchain](https://kotlin-toolchain.org/) (`project.yaml`, `module.yaml`, `./kotlin`)
- **Backend (`server/`):** Spring Boot + Kotlin + Springdoc OpenAPI 3 (`/v3/api-docs`, `/swagger-ui.html`)
- **Shared KMP Module (`shared/`):** Multiplatform library (`type: lib`) with `@Serializable` DTOs (`kotlinx.serialization`)
- **Frontend (`web/`):** React 19 + TypeScript + [TanStack Start](https://tanstack.com/start) (SSR / SSG / SPA) + [TanStack Query](https://tanstack.com/query) + [Hey API](https://heyapi.dev/) (`@hey-api/openapi-ts` typed SDK + TanStack Query plugin) + Tailwind CSS v4 + shadcn/ui + [React Aria Components](https://react-spectrum.adobe.com/react-aria/components.html), powered by [Vite+](https://viteplus.dev/) (`vp`) and `pnpm`

---

## Project Structure

```text
├── mise.toml                     # Pinned tool versions & polyglot task aggregator
├── project.yaml                  # Kotlin Toolchain workspace manifest
├── libs.versions.toml            # Centralized Kotlin/JVM dependency version catalog
├── kotlin / kotlin.bat           # Kotlin Toolchain wrappers
├── .editorconfig                 # Cross-IDE & ktlint formatting baseline
├── .githooks/pre-commit          # Polyglot pre-commit hook (vp staged + ktlint)
├── .vscode/                      # VS Code extensions & format/fix-on-save settings
├── .idea/                        # IntelliJ IDEA recommended plugin prompts
├── shared/                       # KMP-ready shared DTOs & domain logic
├── server/                       # Spring Boot API server
└── web/                          # TanStack Start + Vite+ frontend
    └── src/
        ├── api/                  # Shared Hey API runtime config & generated SDK
        ├── components/           # Shared cross-domain UI components (shadcn ui/, etc.)
        ├── lib/                  # Shared utilities
        ├── modules/              # Domain modules (pages/, components/, hooks/)
        └── routes/               # Thin TanStack Router route files delegating to modules/
```

---

## Quickstart

1. **Install tools, frontend dependencies, and Git hooks:**
   ```bash
   mise trust
   mise install
   mise run setup
   ```
2. **Start both Spring Boot (`:8080`) and TanStack Start / Vite+ (`:5173`):**
   ```bash
   mise run dev
   ```
   - Frontend: <http://localhost:5173> (displays live `/api/health` status from Spring Boot)
   - Backend Health: <http://localhost:8080/api/health>
   - OpenAPI Spec: <http://localhost:8080/v3/api-docs>
   - Swagger UI: <http://localhost:8080/swagger-ui.html>

---

## Common Commands (Mise Task Aggregator)

Run tasks from the repository root with `mise run <task>`:

| Command | Description |
| :--- | :--- |
| `mise run setup` | Install `web/` dependencies and enable `.githooks/` |
| `mise run dev` | Run Spring Boot and Vite+ dev servers concurrently |
| `mise run build` | Build all Kotlin modules and the Vite+ web app |
| `mise run test` | Run Kotlin and Vitest test suites |
| `mise run format` | Format Kotlin (`ktlint`) and frontend (`vp fmt`) |
| `mise run lint` | Lint Kotlin (`ktlint`) and frontend (`vp lint`) |
| `mise run check` | Run all linters, format/type checks, and tests |
| `mise run api:gen` | Regenerate Hey API SDK & TanStack Query hooks in `web/src/api/generated/` from a running Spring Boot server |

Individual module subtasks (`kotlin:build`, `kotlin:test`, `kotlin:format`, `kotlin:lint`, `server:dev`, `web:dev`, `web:build`, `web:test`, `web:format`, `web:lint`, `web:check`) can also be run directly.

---

## IDE Setup (Format & Auto-Fix Lint on Save)

### VS Code
1. Open the repo root in VS Code and accept the prompt to install recommended extensions (`.vscode/extensions.json`), which installs `VoidZero.vite-plus-extension-pack` (`oxc.oxc-vscode`).
2. `.vscode/settings.json` already configures `oxc.oxc-vscode` as the formatter for JS/TS/JSON/CSS and enables `editor.formatOnSave` + `source.fixAll.oxc`.

### IntelliJ IDEA
1. Open the repo root in IntelliJ IDEA. `.idea/externalDependencies.xml` prompts you to install **Oxc** and **KtLint**.
2. Enable **Settings → Tools → Actions on Save**:
   - Check **Reformat code**
   - Check **Run Oxlint** (for auto-fixes on save in `web/`)
3. Under **Settings → Tools → KtLint**, choose **Distract-Free** mode to auto-format Kotlin files using `.editorconfig`.
4. **Spring Boot DevTools auto-reload:** `mise run server:dev` (and `mise run dev`) automatically runs `watchexec` alongside `./kotlin run -m server` to recompile `shared/` and `server/` on file changes, triggering a fast (~200ms) Spring Boot DevTools context restart. If you run the server directly from IntelliJ IDEA instead of Mise, press `⌘F9` (Build Project) or enable **Settings → Build, Execution, Deployment → Compiler → Build project automatically** + **Settings → Advanced Settings → Allow auto-make to start even if developed application is currently running**.

---

## Extending to KMP Mobile Clients

This template aligns with JetBrains' [recommended KMP project structure](https://kotlinlang.org/docs/multiplatform/multiplatform-project-recommended-structure.html). Keep `shared/` strictly **UI-free** (server ↔ client DTOs, enums, and pure validation rules) so `server/` never pulls in Compose or client-only dependencies.

When a project created from this template is ready for mobile or desktop Kotlin clients:

1. **Enable target platforms in `shared/module.yaml`:**
   Uncomment `android`, `iosArm64`, `iosSimulatorArm64` (or `wasmJs` / `macosArm64`) under `product.platforms` (keep `jvm` for `server/`). Put platform-specific `expect`/`actual` code in `shared/src@android/`, `shared/src@ios/`, etc.
2. **Group KMP client modules under `app/`:**
   - `app/sharedUI/` — Compose Multiplatform UI (depends on `../../shared`). If any platform uses native UI (e.g. pure SwiftUI on iOS), add a separate `app/sharedLogic/` module for client-only state & Ktor networking instead of pulling Compose into native apps.
   - `app/androidApp/` — Android entry point (`product: android/app`)
   - `app/iosApp/` — iOS entry point (`product: ios/app`)
   - `app/desktopApp/` — Desktop entry point (`product: jvm/app`, optional dev target that enables Compose Hot Reload without needing an emulator or Xcode)

   ```text
   ├── shared/              # Server <-> Client DTOs, enums & pure validation (UI-free)
   ├── server/              # Spring Boot backend
   ├── web/                 # React + TanStack Start frontend
   └── app/
       ├── sharedUI/        # Shared Compose Multiplatform UI (depends on ../../shared)
       ├── androidApp/      # Android entry point
       ├── iosApp/          # iOS entry point
       └── desktopApp/      # Desktop entry point (Compose Hot Reload dev target)
   ```
3. **Register modules alphabetically in `project.yaml`:**
   ```yaml
   modules:
     - app/androidApp
     - app/desktopApp
     - app/iosApp
     - app/sharedUI
     - server
     - shared
   ```
4. **Update `mise.toml`:**
   Add `'app/**/*.kt'` to `kotlin:format` / `kotlin:lint` (and any `android:dev` / `ios:dev` / `desktop:dev` helper tasks).

---

## Adding Persistence (Per-Project Opt-In)

Persistence is intentionally omitted from the base template so each project can choose its own database and access layer. To add Spring Data JDBC + Flyway + PostgreSQL later, add the entries to `libs.versions.toml` and reference them in `server/module.yaml`:

```toml
# libs.versions.toml
[libraries]
spring-boot-starter-data-jdbc = { module = "org.springframework.boot:spring-boot-starter-data-jdbc" }
flyway-core = { module = "org.flywaydb:flyway-core" }
flyway-database-postgresql = { module = "org.flywaydb:flyway-database-postgresql" }
postgresql = { module = "org.postgresql:postgresql" }
```

```yaml
# server/module.yaml
dependencies:
  - ../shared
  - $libs.spring.boot.starter.web
  - $libs.spring.boot.starter.data.jdbc
  - $libs.flyway.core
  - $libs.flyway.database.postgresql
  - $libs.postgresql: runtime-only
```

(Or swap `spring-boot-starter-data-jdbc` for `spring-boot-starter-data-jpa`.)
