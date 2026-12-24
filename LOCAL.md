# Local development

Requirements: Node.js 20+ (LTS recommended) and npm.

```bash
git clone https://github.com/dwisnowski/santa-tracker.git
cd santa-tracker
npm ci
npm run dev
```

Open **http://localhost:5173/** (Vite default).

## Build

```bash
npm run build    # tsc + Vite → dist/
npm run preview  # serve dist/ locally
npm run lint     # oxlint
```

Production hosting is documented in [docs/DEPLOY-wildideazone.md](./docs/DEPLOY-wildideazone.md).