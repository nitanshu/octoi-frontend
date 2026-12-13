# Octoi Frontend

The React, TypeScript, and Vite frontend for the **Octoi** event discovery and voting platform. It integrates **Clerk** for user authentication, enforces authenticated API communication via a centralized `apiClient`, and organizes the interface into modular components, a custom data/voting hook, and SCSS styling.

---

## Repository

```bash
git clone git@github.com:nitanshu/octoi-frontend.git
cd octoi-frontend
```

---

## Features

* **Clerk Authentication Flow:** Displays Clerk `<SignIn />` and `<SignUp />` components when signed out, and exposes `<UserButton />` along with per-user vote tracking once signed in.
* **Centralized API Client (`src/lib/apiClient.ts`):** Automatically fetches a fresh Clerk session JWT via `getToken()` and attaches `Authorization: Bearer <token>` on every `GET` and `POST` request.
* **Event Discovery & Voting (`src/hooks/useEvents.ts` & `src/components/EventCard.tsx`):**
  * Displays total votes, upvotes, downvotes, net score, and a visual upvote ratio bar per event.
  * Supports upvoting, downvoting, toggling an active vote off, and switching between upvote and downvote (one active vote per user per event).
  * Includes live search and filtering by **All**, **Voted**, or **Top Rated**.
* **Modular UI & SCSS (`src/styles/events.scss`):** Separates layout, toolbar, card, and authentication gate components with dedicated SCSS styling.

---

## Prerequisites

* **Node.js** `20.19+` (or `22.12+`) and **npm**
* **Clerk Account:** A Publishable Key (`pk_test_...` or `pk_live_...`) from the **same** Clerk application instance used by the Rails backend.
* **Octoi Backend API:** Running instance of the Rails API server (default: `http://localhost:3000`).

---

## Environment Variables

Create a `.env` file in the root of `octoi-frontend`:

```dotenv
# Backend Rails API base URL
VITE_API_BASE_URL=http://localhost:3000

# Clerk Publishable Key (must match the Clerk instance configured on the backend)
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key_here
```

### Alignment With Backend

| Variable | Frontend (`.env`) | Backend Counterpart | Notes |
| :--- | :--- | :--- | :--- |
| **API Endpoint** | `VITE_API_BASE_URL=http://localhost:3000` | Rails server `PORT=3000` | Base URL for `/api/events` and vote routes |
| **Clerk App** | `VITE_CLERK_PUBLISHABLE_KEY` | `CLERK_SECRET_KEY` | Must belong to the same Clerk project |
| **CORS Origin** | Dev server URL (e.g. `http://localhost:5173`) | `FRONTEND_ORIGIN` | Backend CORS must permit this origin |

---

## Project Structure

```text
octoi-frontend/
├── .env                         # Local environment variables (gitignored)
├── package.json
└── src/
    ├── main.tsx                   # App root mount wrapped in <ClerkProvider>
    ├── App.tsx                    # Top-level auth gate and dashboard composition
    ├── hooks/
    │   └── useEvents.ts           # Event fetching, filtering/sorting, and voting state
    ├── components/
    │   ├── AuthGate.tsx           # SignIn / SignUp switcher for signed-out users
    │   ├── TopBar.tsx             # Sticky header, vote count summary, and UserButton
    │   ├── EventsToolbar.tsx      # Search input and All / Voted / Top Rated filters
    │   └── EventCard.tsx          # Event metrics, ratio bar, and Upvote / Downvote controls
    ├── lib/
    │   └── apiClient.ts           # Authenticated GET & POST helpers using Bearer tokens
    ├── styles/
    │   └── events.scss            # Component and layout styles
    └── types/
        └── event.ts               # EventItem, VoteDirection, and FilterMode types
```

---

## Installation & Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env # or create .env with VITE_API_BASE_URL and VITE_CLERK_PUBLISHABLE_KEY
   ```
   Then set `VITE_CLERK_PUBLISHABLE_KEY` in `.env` (the app will throw at startup if it is empty).

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## API Endpoints Consumed

All requests are sent through `apiClient` with `Authorization: Bearer <clerk_jwt>`:

* `GET /api/events` — Fetches the list of events along with `upvotes_count`, `downvotes_count`, `total_votes_count`, and `current_user_vote`.
* `POST /api/events/:id/upvote` — Submits or toggles/switches an upvote for the signed-in user.
* `POST /api/events/:id/downvote` — Submits or toggles/switches a downvote for the signed-in user.