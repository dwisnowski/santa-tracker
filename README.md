# Santa Command Center

North Pole Network Operations flight tracker for **santa.wildideazone.com** — a modern, playful mission-control view of Santa’s Christmas Eve run.

## Features

- **Live operations globe** with sleigh position, comet trail, and sensor pings
- **Telemetry HUD** (~1 Hz): speed, altitude, heading, presents/sec, cookies, reindeer stamina, and more
- **Delivery statistics** from a deterministic client-side simulation (clearly labeled as estimated)
- **Modes**: `LIVE` (Dec 24–25 UTC window), `REHEARSAL` (90s training loop), `COUNTDOWN` (pre-launch)

## Development

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Stack

Vite, React 18, TypeScript, Tailwind CSS, D3 Geo (canvas globe), Framer Motion, date-fns.

## Repository

[github.com/dwisnowski/santa-tracker](https://github.com/dwisnowski/santa-tracker)

## Deployment

See [docs/DEPLOY-wildideazone.md](docs/DEPLOY-wildideazone.md) for Grok publish-app and Cloudflare DNS on `wildideazone.com`.

## License

Private project for David Wisnowski / Wild Idea Zone.