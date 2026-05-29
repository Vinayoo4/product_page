# InspoMoji - PWA Workspace by SALTEDHASH

InspoMoji is a highly visual, production-grade Progressive Web App (PWA) under the SALTEDHASH brand. It serves as a creator's daily alignment workspace, delivering curated tech-themed inspiration cards and providing a powerful Social Synthesizer Engine to transform your raw code snippets into emoji-rich text ready for social sharing.

## Features

*   **Local-First & Privacy First**: Utilizes local JSON storage logic (`/data`); no external databases required.
*   **Secure Authentication**: Passwords hashed securely using bcrypt.
*   **Daily Inspiration**: Curated images and quotes matching your preferences (`motivation`, `calm`, `growth`).
*   **Social Synthesizer**: Expand developer snippets with automatic, rule-based emoji integration.
*   **Offline Mode**: Fully functioning offline PWA experience. View past cards and write drafts locally—they'll sync as soon as you're back online.
*   **PWA Ready**: Installable app shell using Vite PWA Plugin, complete with caching and update prompts.

## Tech Stack

*   **Frontend**: Vue 3, Vite, Tailwind CSS, Pinia, Vue Router
*   **Backend**: Node.js, Express, TypeScript, Local JSON Store
*   **Security**: bcrypt, JWT

## Project Structure

*   `/frontend` - Vue 3 PWA client.
*   `/backend` - Express API & Auth layer.
*   `/shared` - Cross-boundary TypeScript typings.
*   `/data` - Local persistence layer for users, content, logs, and JSON seed files.
*   `/tests` - API verification tests and tooling.

## Local Setup

### 1. Backend

```bash
cd backend
npm install
npm run build
npm start
```
*Backend runs on http://localhost:3000*

### 2. Frontend

```bash
cd frontend
npm install
npm run build
npm run preview
```
*Frontend runs on http://localhost:4173 by default*

## Seed Data & Storage

Data is automatically populated in the `/data` folder on first use via the `jsonStore` logic. The initial quotes and emoji rules are natively seeded via API logic and fallback files. No external database provisioning is needed.

## Deployment Strategy

For a solo founder, the simplest deployment path is:
1.  Deploy the `/backend` folder to a Node.js hosting provider (e.g., Render, Railway, DigitalOcean App Platform).
2.  Set the `JWT_SECRET` environment variable to secure authentication.
3.  Deploy the `/frontend` static build (`npm run build`) to a CDN like Vercel, Netlify, or Cloudflare Pages.
4.  Point the frontend's `VITE_API_URL` environment variable to the deployed backend root.

Enjoy!
