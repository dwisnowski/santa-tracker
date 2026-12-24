# Deploying Santa Command Center on wildideazone.com

**Target hostname:** `santa.wildideazone.com`  
**Zone:** `wildideazone.com` (Cloudflare)

This app is a static Vite build (`npm run build` → `dist/`). No server secrets or backend are required for v1.

## 1. Grok publish-app (hosted preview)

Source repo: [github.com/dwisnowski/santa-tracker](https://github.com/dwisnowski/santa-tracker). After changes are pushed to `main`:

1. From the project root, ensure `npm run build` passes.
2. Use **publish-app** with:
   - `suggested_slug`: `santa-tracker`
   - `visibility`: **public**
3. Note the **preview URL** returned in the publish result (use it for smoke tests before DNS is live).

Republish after each release you want visitors to see.

## 2. Custom subdomain DNS (David — Cloudflare)

The zone `wildideazone.com` is on Cloudflare (see [Pika-pika `docs/cloudflare-access.md`](https://origin.cursor.com/dwisnowski/Pika-pika/blob/beagleboneblack/docs/cloudflare-access.md) for the same zone pattern used on `pika.wildideazone.com`).

For a **public** Santa tracker (no Cloudflare Access gate, unlike Pika):

1. Log in to the [Cloudflare dashboard](https://dash.cloudflare.com) → **wildideazone.com** → **DNS** → **Records**.
2. Add or edit a record:
   - **Type:** `CNAME`
   - **Name:** `santa`
   - **Target:** the hostname Grok publish-app provides for custom domains *or* your Cloudflare Pages / Workers host — use the exact target from the publish-app custom-domain instructions when available.
   - **Proxy status:** Proxied (orange cloud) is recommended for TLS and caching on static assets.
3. If using **Cloudflare Pages** instead of publish-app directly:
   - Create a project, connect [github.com/dwisnowski/santa-tracker](https://github.com/dwisnowski/santa-tracker), set build command `npm run build`, output directory `dist`.
   - Add custom domain `santa.wildideazone.com` in the Pages project; Cloudflare will create the DNS record for you.

### SSL

With the record proxied, Cloudflare issues edge certificates automatically. No origin certificate is needed for static hosting.

## 3. Verify

- `https://santa.wildideazone.com` loads the command center UI.
- Globe and HUD counters update (~1 Hz).
- Off-season: **REHEARSAL** or **COUNTDOWN** banner shows as expected.

## 4. What not to do

- Do not commit tunnel tokens (`.cloudflared.env` pattern on Pika is unrelated to this public site).
- Do not put Cloudflare Access in front of `santa` unless you intentionally want a login gate for families.

## Reference

| Item | Value |
|------|--------|
| Repo | [github.com/dwisnowski/santa-tracker](https://github.com/dwisnowski/santa-tracker) |
| Build | `npm ci && npm run build` |
| Output | `dist/` |
| Owner | David Wisnowski |