# Romantic Jacuzzi 1BHK Candolim | Mirashya UG10

A pixel-accurate clone of a real Airbnb listing page, built for the Playpower
Labs Airbnb-Clone take-home assignment.

**Reference:** https://airbnb-clone-umber-two.vercel.app

The listing page, Photo Tour overlay, and Lightbox overlay are all implemented
to match the reference's layout, spacing, typography, colors, icons, motion,
and keyboard/focus behavior — desktop only, per the assignment scope.

## Development

You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Docs

- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — how this listing experience would
  be architected as a production, multi-region marketplace.
- [`docs/architecture-diagram.svg`](./docs/architecture-diagram.svg) — the
  accompanying diagram.
- [`PROMPTS.md`](./PROMPTS.md) — the actual prompt sequence used to build and
  refine this clone with Claude Code.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

This project was scaffolded in [Lovable](https://lovable.dev) and iterated on
with [Claude Code](https://claude.com/claude-code) — see [`AGENTS.md`](./AGENTS.md)
for the project-specific Claude Code subagent/skill configs used for the
reference-matching pass.
