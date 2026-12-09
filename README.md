# frost27

Interactive **2027 New Year Celebration Platform** built with a polyglot architecture combining frontend motion, custom WebGL shaders, localized JSON bundles, SQL & GraphQL schemas, a Python FastAPI service, and DevOps automation.

## Key Features

- **2027 Live Countdown (Countdown2027.tsx):** Real-time countdown to 2027-01-01T00:00:00 enhanced with GSAP transitions.
- **GLSL 3D Snowfall (snow.vert.glsl, snow.frag.glsl, SnowfallCanvas.tsx):** Interactive WebGL particle snowfall responding to cursor movement and viewport scaling.
- **SCSS Holiday Lights & SVG Assets (holiday-lights.scss, snowflake.svg, pine-tree.svg):** Animated holiday bulbs and custom vector illustrations.
- **Greeting Card Generator (GreetingCardMaker.tsx, card-template.html):** Customize recipient, sender, wish text, and color theme, then preview, copy, or download standalone HTML.
- **Multi-Language Support (uz.json, en.json, ru.json):** Instant UI localization across Uzbek, English, and Russian.
- **Web Audio Chime (HolidaySoundPlayer.tsx):** Zero-dependency synthesized winter bell melody.
- **Backend & Data Contracts (api/wishes.py, database/schema.sql, src/graphql/schema.graphql):** FastAPI endpoints for holiday wishes alongside PostgreSQL/Supabase SQL tables and GraphQL types.

## Tech Stack

- **Frontend & Styling:** Next.js, TypeScript, Tailwind CSS, SCSS, GSAP, SVG, HTML
- **Graphics & Audio:** GLSL Shaders, WebGL, Web Audio API
- **Backend & Data:** Python (FastAPI), SQL, GraphQL, JSON
- **DevOps & Tooling:** Docker, Makefile, Shell (setup.sh), GitHub Actions (ci.yml)

## Quick Start

```bash
npm install
make dev
```

To run the Python FastAPI wishes service:

```bash
uvicorn api.wishes:app --reload --port 8000
```
