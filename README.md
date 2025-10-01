# Simple Next.js + MongoDB Todo

A minimal, ready-to-run Todo app built with **Next.js (App Router, TypeScript)** and **MongoDB (Mongoose)**.  
Perfect for deployment practice (local, Vercel, or your own VM).

## Quick Start

1) **Install**
```bash
npm install
```

2) **Configure environment**
Create `.env.local` from the example:
```bash
cp .env.example .env.local
# then open .env.local and set your MongoDB connection string
# Example (Atlas):
# MONGODB_URI="mongodb+srv://<user>:<pass>@cluster0.mongodb.net/?retryWrites=true&w=majority"
```

> Tip: Atlas often needs a DB name. This project sets `dbName: "simple_todo"` in code so you don't need to append it to the URI.

3) **Run dev**
```bash
npm run dev
# open http://localhost:3000
```

## Routes

- **UI**: `/` – add, toggle, delete todos
- **API**:
  - `GET /api/todos` – list all
  - `POST /api/todos` – create `{ title }`
  - `PATCH /api/todos/:id` – update `{ title?, isDone? }`
  - `DELETE /api/todos/:id` – delete

## Deploy

### Vercel
- Push to GitHub, import on Vercel, set `MONGODB_URI` in Project Settings → Environment Variables.
- Build command: `next build`, Start command: `next start` (defaults are fine).

### Any VM
- `npm install && npm run build && npm start`
- Reverse-proxy with Nginx if desired.

## Notes
- Connection helper reuses the Mongoose connection in dev/hot-reload.
- No styling framework to keep it minimal; feel free to add Tailwind or CSS Modules.

---

**Enjoy!** If you want a Dockerized version later, I can generate it, too.
