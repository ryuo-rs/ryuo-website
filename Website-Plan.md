# Website-Plan: ryuo-website (Separate Repo)

Scaffold the marketing site in its own repo **before** the crates.io publish.
The site lives at `https://saiashwinvasireddy.github.io/ryuo` and links back to
the main repo at `https://github.com/saiashwinvasireddy/ryuo`.

---

## Repo Setup

| Item | Value |
|------|-------|
| New repo name | `ryuo-website` |
| Owner | `saiashwinvasireddy` |
| URL after Pages enabled | `https://saiashwinvasireddy.github.io/ryuo-website` (or custom domain) |
| Main ryuo repo | `https://github.com/saiashwinvasireddy/ryuo` |

### Create the repo

```bash
# After creating the empty repo on GitHub:
git clone https://github.com/saiashwinvasireddy/ryuo-website.git
cd ryuo-website
```

---

## Tech Stack

| Choice | Why |
|--------|-----|
| **Astro** | Zero-JS by default, fast builds, MDX/components |
| **Tailwind CSS v4** | Utility-first, consistent with Ryuo's existing UI palette |
| **GitHub Pages** | Free, HTTPS, deploys from `gh-pages` branch via Actions |
| **GitHub Actions** | Auto-build + deploy on push to `main` |

---

## Project Scaffold

```bash
# Inside ryuo-website/
npm create astro@latest . -- --template minimal --typescript strict --no-install
npm install
npx astro add tailwind
```

### Directory layout

```
ryuo-website/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Build Astro → deploy to GitHub Pages
├── public/
│   ├── favicon.svg             # Copy from ryuo/assets/ryuo.svg
│   ├── og-image.png            # 1200×630 social preview (dark bg, logo, tagline)
│   └── architecture.svg        # Diagram for architecture section
├── src/
│   ├── layouts/
│   │   └── Layout.astro        # Base HTML, SEO meta, dark mode, fonts
│   ├── pages/
│   │   └── index.astro         # Single-page scroll (all sections imported)
│   ├── components/
│   │   ├── Hero.astro           # Tagline + CTA buttons + terminal animation
│   │   ├── Problem.astro        # Why legacy schedulers fail
│   │   ├── AgentLoop.astro      # Animated Sense→Decide→Act→Observe→Adapt
│   │   ├── Features.astro       # 6-card feature grid
│   │   ├── Comparison.astro     # vs Airflow / Prefect / Dagster table
│   │   ├── CodeExamples.astro   # Tabbed: CLI | YAML DAG | Python DAG | Rust DAG
│   │   ├── Enterprise.astro     # Enterprise capabilities grid
│   │   ├── GetStarted.astro     # cargo install + Docker + docs links
│   │   └── Footer.astro         # GitHub link, crates.io badge, license
│   └── styles/
│       └── global.css           # Tailwind base + custom CSS vars
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

---

## astro.config.mjs

```js
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://saiashwinvasireddy.github.io',
  base: '/ryuo-website',
  integrations: [tailwind()],
});
```

> If you add a custom domain (e.g. `ryuo.dev`), remove `base` and set `site` to the custom domain.

---

## GitHub Actions — auto deploy

`.github/workflows/deploy.yml`:

```yaml
name: Deploy Site to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```

### Enable GitHub Pages
1. Push the repo to GitHub.
2. Go to **Settings → Pages → Source → GitHub Actions**.
3. Trigger the first deploy by pushing to `main`.

---

## Page Sections (build order)

### 1. Hero (`Hero.astro`)

```
RYUO
Data-Aware Agentic Orchestration

The orchestration engine where AI agents and humans
build, trigger, and evolve data pipelines — in real time.

[Get Started →]   [View on GitHub]   [cargo install ryuo]
```

- Dark gradient background
- Terminal typewriter animation with sample `ryuo` CLI commands
- Badges: crates.io version · GitHub stars · MIT license

### 2. The Problem (`Problem.astro`)

Short punchy copy:
- "Your orchestrator was built for humans clicking buttons. Your AI agents need a CLI."
- "Cron-based scheduling doesn't know if your data is fresh."
- "Five services just to run a pipeline?"

### 3. The Agent Loop (`AgentLoop.astro`)

Animated diagram:

```
Sense → Decide → Act → Observe → Adapt
```

Concrete examples under each step using real `ryuo` CLI commands.

### 4. Features Grid (`Features.astro`)

| # | Feature | Copy |
|---|---------|------|
| 1 | Agent-Native | MCP tools, CLI-first, JSON output, scoped tokens |
| 2 | Data-Aware | Dataset triggers, freshness queries, schema drift detection |
| 3 | Single Binary | 15 MB, starts in seconds, no Redis/Celery/Flower |
| 4 | Enterprise Security | RBAC, team isolation, approval gates, AES-256 vault |
| 5 | Multi-Authoring | Python (Airflow-compat), YAML, Rust, agent-generated |
| 6 | Distributed | gRPC swarm, Kubernetes executor, horizontal scaling |

### 5. Comparison Table (`Comparison.astro`)

| | Airflow | Prefect | Dagster | **Ryuo** |
|---|---|---|---|---|
| Agent integration | ❌ | ❌ | ❌ | ✅ MCP + CLI |
| Data-aware triggers | ❌ | ❌ | ✅ assets | ✅ |
| Single binary | ❌ 5+ services | ❌ | ❌ | ✅ 15 MB |
| Sub-second scheduling | ❌ | ❌ | ❌ | ✅ |
| Airflow DAG compat | N/A | ❌ | ❌ | ✅ |
| Enterprise RBAC | Paid (Astro) | Paid (Cloud) | Paid (Cloud) | ✅ Built-in |

### 6. Code Examples (`CodeExamples.astro`)

Tabs: **CLI Agent** · **YAML DAG** · **Python DAG** · **Rust DAG**

Pull real snippets from the main repo's `dags/` and `docs/` directories.

### 7. Enterprise Features (`Enterprise.astro`)

Grid: SSO (OIDC/SAML/LDAP), RBAC, Audit logging, Approval workflows,
Data lineage (OpenLineage), Secrets vault (AES-256-GCM), Disaster recovery, Incident management.

### 8. Quick Start (`GetStarted.astro`)

```bash
# Install via Cargo
cargo install ryuo

# Or Docker
docker run -p 3000:3000 ghcr.io/saiashwinvasireddy/ryuo:latest

# Or Docker Compose (with PostgreSQL)
curl -O https://raw.githubusercontent.com/saiashwinvasireddy/ryuo/main/docker-compose.yml
docker compose up -d
```

Links to: [GitHub repo](https://github.com/saiashwinvasireddy/ryuo) ·
[Docs](https://github.com/saiashwinvasireddy/ryuo/tree/main/docs) ·
[crates.io](https://crates.io/crates/ryuo)

### 9. Footer (`Footer.astro`)

- GitHub · crates.io · Docs · License
- "Built with Rust 🦀"

---

## SEO

In `Layout.astro`:

```html
<title>Ryuo — Data-Aware Agentic Orchestration Engine</title>
<meta name="description"
  content="The orchestration engine where AI agents build, trigger, and evolve data pipelines. Single Rust binary. Replaces Airflow." />
<meta property="og:image" content="/ryuo-website/og-image.png" />
<meta name="twitter:card" content="summary_large_image" />
```

---

## Execution Checklist

### Phase 1 — Scaffold (do first)

- [ ] 1.1 Create `ryuo-website` repo on GitHub (`saiashwinvasireddy/ryuo-website`)
- [ ] 1.2 `npm create astro` + add Tailwind, commit initial scaffold
- [ ] 1.3 Add `.github/workflows/deploy.yml`, enable GitHub Pages (source: Actions)
- [ ] 1.4 Verify blank site deploys to `https://saiashwinvasireddy.github.io/ryuo-website`

### Phase 2 — Content

- [ ] 2.1 Build `Layout.astro` with SEO meta + dark mode + fonts (Inter / JetBrains Mono)
- [ ] 2.2 Build `Hero.astro` with CTA buttons linking to `github.com/saiashwinvasireddy/ryuo`
- [ ] 2.3 Build `Problem.astro` + `AgentLoop.astro`
- [ ] 2.4 Build `Features.astro` + `Comparison.astro`
- [ ] 2.5 Build `CodeExamples.astro` with tabbed real code snippets
- [ ] 2.6 Build `Enterprise.astro` + `GetStarted.astro` + `Footer.astro`
- [ ] 2.7 Add `og-image.png` and `favicon.svg` to `public/`

### Phase 3 — Polish & Launch

- [ ] 3.1 Verify mobile responsiveness (Tailwind responsive prefixes)
- [ ] 3.2 Run Lighthouse — target 95+ performance, 100 SEO
- [ ] 3.3 Check all links (GitHub, crates.io, docs)
- [ ] 3.4 Update `README.md` in main `ryuo` repo to link to the live site
- [ ] 3.5 Add `homepage = "https://saiashwinvasireddy.github.io/ryuo-website"` to `Cargo.toml`

### Phase 4 — Hand off to crates.io (Plan.md Part 1)

After the website is live, proceed with the crates.io publishing steps in `Plan.md`.

---

## Open Questions

1. **Custom domain**: Use `ryuo.dev` or stay with `saiashwinvasireddy.github.io/ryuo-website`?
   - If custom domain: add a `CNAME` file to `public/` and configure DNS.
2. **Repo name**: `ryuo-website` vs `saiashwinvasireddy.github.io`?
   - `saiashwinvasireddy.github.io` (the user pages repo) would serve at the apex `saiashwinvasireddy.github.io` — use this if the site should be at the root URL.
   - `ryuo-website` keeps it scoped to the project.
3. **Analytics**: Add Plausible or Fathom (privacy-friendly) instead of Google Analytics?
4. **Docker image**: Publish to `ghcr.io/saiashwinvasireddy/ryuo` before or after the website launch so the Docker quick-start actually works?
