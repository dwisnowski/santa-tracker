# Deploying Santa Command Center on wildideazone.com

**Live hostname:** `https://santa.wildideazone.com`  
**Zone:** `wildideazone.com` (Cloudflare)  
**Repo:** [github.com/dwisnowski/santa-tracker](https://github.com/dwisnowski/santa-tracker)

Static Vite app: `npm run build` writes to `dist/`. No backend or secrets for v1.

## Primary: Cloudflare Pages (GitHub)

Connect Pages to GitHub so every push to `main` builds and deploys automatically.

### One-time setup (Cloudflare dashboard)

1. Open [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) for **Dwisnows@gmail.com's Account**.
2. **Create** → continue to **Pages** → **Import an existing Git repository**.
3. Choose **GitHub**, authorize if prompted, then select **`dwisnowski/santa-tracker`**.
4. **Build settings:**

   | Setting | Value |
   |--------|--------|
   | Production branch | `main` |
   | Framework preset | None (or Vite if offered) |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | `/` |

5. **Save and deploy**. Note the `*.pages.dev` URL (project name is usually `santa-tracker`).

### Custom domain

1. In the Pages project → **Custom domains** → **Set up a domain**.
2. Enter `santa.wildideazone.com`. Cloudflare adds the DNS record on `wildideazone.com` when the zone is on the same account (proxied recommended).

If you add DNS manually instead: **CNAME** `santa` → `<project-name>.pages.dev`, proxied (orange cloud).

### SSL

With the record proxied, Cloudflare provisions edge TLS automatically.

### Optional: deploy `dist/` from your Mac (after the Pages project exists)

Requires [Wrangler](https://developers.cloudflare.com/workers/wrangler/) logged in (`wrangler login`). Does not replace Git auto-deploy; useful for testing a build before push:

```bash
npm ci && npm run build
npx wrangler pages deploy dist --project-name=santa-tracker --branch=main
```

**Important:** Do not create the Pages project with **Direct Upload** (Wrangler `pages project create` or drag-and-drop only) if you want Git integration—Cloudflare does not allow switching a project from Direct Upload to Git later. Create the project via **Import Git repository** first.

### Cloudflare MCP (Cursor)

To manage Pages from the **Cloudflare** MCP server (`execute`, `dns_records`, etc.), the connection needs **Pages Read/Write** scopes (`page.read` / `page.write`). Without them, API calls return authentication errors; use the dashboard steps above or Wrangler on a machine where `wrangler whoami` shows `pages (write)`.

## Verify

- `https://santa.wildideazone.com` loads the command center UI.
- Globe and HUD counters update (~1 Hz).
- Off-season: **REHEARSAL** or **COUNTDOWN** banner as expected.

## Alternative: Grok publish-app (preview only)

For a quick public preview without Pages/DNS, use **publish-app** from a Grok Build agent with `suggested_slug`: `santa-tracker`, `visibility`: **public**. That URL is separate from `santa.wildideazone.com` and is not the primary production host.

## What not to do

- Do not commit tunnel tokens or Cloudflare API tokens.
- Do not put Cloudflare Access in front of `santa` unless you want a login gate.

## Reference

| Item | Value |
|------|--------|
| Local dev | [LOCAL.md](../LOCAL.md) — `npm run dev` → http://localhost:5173 |
| Build | `npm ci && npm run build` |
| Output | `dist/` |
| Owner | David Wisnowski |