# JARS

JARS is an interactive web app where text messages come alive through physics. Letters from a message float in a jar — press **Enter** to let them scatter and fall with gravity, press **Escape** to animate them back into place. The home screen rains down a shower of jar images you can drag and fling before clicking one to enter.

Sign-in with Google is optional and free. JARS uses official [Google OAuth](https://developers.google.com/identity/protocols/oauth2). It does not see or store your Google password.

---

## Features

- **Physics-driven text** — Each character in a message is an independent Matter.js rigid body that responds to gravity, collisions, and mouse interaction.
- **Enter / Escape controls** — Press `Enter` to release letters into freefall; press `Escape` to smoothly tween them back to their original positions.
- **Interactive jar rain** — The home screen spawns jar sprites that fall and stack; drag them with the mouse, click one to open a jar.
- **Create a Jar** — Name a new jar and add a message (sign-in required to save).
- **Google sign-in** — Optional account via Google OAuth (login and sign-up are the same flow).
- **Dark mode** — Theme preference is stored in the browser.
- **Privacy & Terms** — In-app pages for both.
- **Responsive layout** — Adapts jar count and text sizing for mobile vs. desktop.
- **Pixel / serif typography** — Pixelify Sans, Instrument Serif, DM Sans, and Courier Prime.

---

## Tech Stack

| Concern | Library |
|---|---|
| UI framework | React 19 |
| Build tool | Vite 6 |
| Styling | Tailwind CSS v4 |
| Physics engine | Matter.js 0.20 |
| Icons | Lucide React |
| Language | TypeScript 5.8 |
| Backend | Express 4 |
| Auth | Passport Google OAuth 20 + JWT |
| Database | MongoDB (Mongoose) |
| Package manager | pnpm workspaces |

---

## Project Structure

This repo is a pnpm workspace with two packages:

```
frontend/                         # Vite + React app (Vercel)
├── src/
│   ├── App.tsx                   # Screen router, auth, theme
│   ├── main.tsx
│   ├── index.css                 # Tailwind v4 theme
│   └── components/
│       ├── HomeScreen.tsx
│       ├── HomePhysicsWorkspace.tsx
│       ├── JarScreen.tsx
│       ├── PhysicsWorkspace.tsx
│       ├── CreateJarModal.tsx
│       ├── LoginModal.tsx
│       ├── PrivacyPage.tsx
│       └── TermsPage.tsx
└── .env.example                  # VITE_API_URL only

backend/                         # Express API (Render)
├── src/
│   ├── server.ts
│   ├── config/                   # DB + Passport
│   ├── routes/                   # /auth and /api/jars
│   ├── models/
│   ├── middleware/
│   └── utils/
└── .env.example                  # Secrets placeholders — copy, do not commit .env
```

`.env` files stay on your machine (gitignored). Copy the `.env.example` files for local development. Production secrets belong in Vercel / Render, not in git.

### Frontend overview

**`App.tsx`** — Owns screen navigation (`home` | `jar` | `privacy` | `terms`), modal state, in-memory access token, and dark mode.

**`HomeScreen.tsx`** — Landing layout: login / theme controls, create-jar button, and the jar-rain canvas.

**`HomePhysicsWorkspace.tsx`** — Matter.js jar-rain. Distinguishes a click from a drag so you can fling jars or open one.

**`JarScreen.tsx`** — One jar: physics canvas, back button, title or author, keyboard hints.

**`PhysicsWorkspace.tsx`** — Custom canvas loop. One circular body per non-space character, with `static`, `falling`, and `reviving` modes.

**`CreateJarModal.tsx`** — Title + message form; saves through the API when signed in.

**`LoginModal.tsx`** — Continues with Google (redirects to the backend OAuth route).

### Backend overview

**`/auth/google`** — Starts Google OAuth. Callback sets a refresh cookie and redirects to the frontend with a short-lived access token.

**`/api/jars`** — Public jars, the signed-in user's jars, and create/delete.

---

## Getting Started

> Requires **Node.js 18+** and [pnpm](https://pnpm.io/).

### Install dependencies

From this folder (`Jars/`, the git root):

```bash
pnpm install
```

### Environment files

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Fill in real MongoDB, Google OAuth, and JWT values in `backend/.env`. Keep `frontend/.env` pointing at `http://localhost:5000` for local work.

### Run both apps

```bash
pnpm dev
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend: [http://localhost:5000](http://localhost:5000)

Or run them separately:

```bash
pnpm dev:frontend
pnpm dev:backend
```

### Production build

```bash
pnpm build            # frontend dist/ and backend dist/
pnpm preview          # serve the frontend bundle locally
```

### Type-check

```bash
pnpm lint             # tsc --noEmit in frontend and backend
```

### Update packages

Run from the git root so both workspace packages are included:

```bash
pnpm outdated -r      # see what is behind
pnpm update -r        # update within the ranges in package.json
pnpm update -r -i     # interactive menu
pnpm update -r --latest   # newest versions, including majors (can break)
```

---

## Keyboard Controls (Jar screen)

| Key | Action |
|---|---|
| `Enter` | Release all letters into freefall |
| `Escape` | Animate letters back to their original positions |
| Mouse drag | Push / throw individual letters |

---

## Customisation

### Fallback jar message

When no jar is selected, `displayMessage` in [frontend/src/components/JarScreen.tsx](frontend/src/components/JarScreen.tsx) is used.

### Adjusting physics feel

Constants at the top of [frontend/src/components/PhysicsWorkspace.tsx](frontend/src/components/PhysicsWorkspace.tsx):

```ts
const MOVE_DURATION_MS = 600;      // tween duration when reviving
const INTER_LINE_DELAY_MS = 100;   // stagger delay between lines
```

### Theme colours

Design tokens live in [frontend/src/index.css](frontend/src/index.css) under the `@theme` block (Tailwind v4 CSS variables).

Happy Coding and leave a star if you're stunned :)
