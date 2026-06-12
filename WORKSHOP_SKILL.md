


Build a full-stack web application 

## Tech Stack & Project Structure
- Monorepo setup with two root directories: `/frontend` and `/backend`.
- Frontend: Next.js (App Router) + Tailwind CSS.
- Backend: FastAPI.
- Database: Supabase.

## Architecture
- Backend must follow a Flatted Clean Architecture (3 Layers: Router/Controller, Service, Repository).

```
my-project/
├── backend/
|    ├── main.py          # Entry point
|    ├── database.py      # Supabase setup
|    ├── schemas.py       # รวม Pydantic models ไว้ด้วยกัน
|    ├── routers.py       # รวม API endpoints ทั้งหมด
|    ├── services.py      # รวม Business logic
|    ├── repositories.py  # รวมการต่อ Supabase CRUD
|    ├── .env.example     # ตัวอย่างการตั้งค่า Environment variables
|    ├── requirements.txt # รวมการต่อ Supabase CRUD
|    └── test/            # รวม test_case_x.py

├── frontend/
|    ├── app/             # Next.js App Router pages
|    |   ├── layout.tsx   # Root layout (Providers, Navbar)
|    |   ├── page.tsx     # Home page
|    |   └── globals.css
|    ├── components/      # Shared UI components
|    ├── lib/
|    |   ├── api.ts       # fetch wrapper, token helpers, ApiError
|    |   ├── auth/        # AuthContext, useAuth hook, types
|    ├── types/           # TypeScript Interfaces (matching backend)
|    ├── next.config.mjs  # /api/* proxy → FastAPI backend
|    └── tailwind.config.ts       # Tailwind config containing the Summer Theme colors 
```


## Implementation Plan for Agent (Step-by-Step Execution)
**Agent Instruction:** Please execute this plan strictly phase-by-phase. Do NOT proceed to the next phase until the current phase is fully implemented, tested, and confirmed by the user.

### CHECKPOINT 1: Frontend Only (Static Mockup)
- Initialize the Next.js frontend project structure and apply the Tailwind CSS configuration.
- Run `npm install` and verify the project can start with `npm run dev`. Report the status to the user.
- Create frontend mockup data (e.g., hardcoded arrays) directly inside the Next.js components based on the data and feature requirements.
- Build the UI components and render the hardcoded mockup data.
- **Checkpoint:** Pause and prompt the user to open `http://localhost:3000` to verify the static UI.

### CHECKPOINT 2: Frontend + Backend API (Mockup Data via API)
- Initialize the FastAPI backend project structure.
- Create a Python virtual environment (`.venv`), install dependencies, and verify it starts with `uvicorn main:app --reload`.
- Move the mockup data from the frontend to the backend (store it as JSON/Dictionaries in memory).
- Create Pydantic schemas corresponding to the data structure.
- Create API endpoints (Routers) to serve this mockup data.
- **Frontend Update (CRITICAL - FOR WORKSHOP DEBUGGING):** - Refactor the frontend to fetch data from the FastAPI backend.
  - You MUST use **Client-Side Data Fetching**. Add `"use client"` directive at the top of the relevant Next.js components.
  - Use React's `useEffect` and `fetch()` to call the API.
  - *Reasoning:* This allows workshop participants to open the browser's Developer Tools -> **Network Tab** to easily inspect the HTTP requests, debug the JSON responses, and understand the Client-Server interaction. Do NOT use Server Components for these specific data fetches.
- **Checkpoint:** Pause and instruct the user to start both servers, open the browser's Network tab, and verify that the API call is visible and returning status 200.

### CHECKPOINT 3: Backend + Database (Supabase)
- Create .env file from .env.example
- Prepare the Supabase connection string. Use: `SUPABASE_URL=https://xxxxxxx.supabase.co` and `SUPABASE_SERVICE_KEY=eyJhbGci...your_service_key_here`.
- Write a simple script or an `/api/health` endpoint to verify the database connection. (Keep it under the `/api` prefix — the Cloud Run deploy in CHECKPOINT 6 only proxies `/api/*`, and verifies `/api/health`.)
- Initialize the Supabase tables matching the defined Pydantic schemas (Write raw SQL or use the Supabase client for `CREATE TABLE`, `INSERT INTO` to seed initial data).
- Migrate the backend repositories to perform actual CRUD operations against Supabase instead of using the in-memory mockup data.
- **Checkpoint:** Pause and ask the user to test the database connection and verify the seeded data.

### CHECKPOINT 4: Full Stack Integration (Frontend + API + Database)
- Ensure full end-to-end connectivity. The Next.js frontend should now seamlessly fetch dynamic data from the FastAPI backend, which interacts directly with Supabase.
- Implement basic error handling on the frontend (e.g., show a loading state or error message if the API fails).
- **Checkpoint:** Prompt the user to test the entire application flow.
    
### CHECKPOINT 5: Push Code to Github
- Use gitignore to ignore .env* and other directory that contain credential files.
- Push the code to Github.
- **Checkpoint:** Report the success to user

### CHECKPOINT 6: Deploy on Google Cloud Run or Vercel
- Deploy the code to Google Cloud Run by following the step-by-step agent instructions in **"CHECKPOINT 6 (Detail): Deploy to Google Cloud Run"** below.
- **Checkpoint:** Report the success to user (share the public Service URL).
    


## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## Deploy to Google Cloud Run

**Agent Instruction:** You will deploy the whole app yourself, from the terminal. Package the Next.js frontend and FastAPI backend into **one container (monolith)** and ship it to Google Cloud Run. Create every file below, run every command, and read the output to confirm success. Do **not** ask the user to run technical commands — the user only does the two things in the "What the user does" box. Work through the phases in order and report progress in plain language.

**How it works (one container):** Next.js is the public entry point on port `8080`; FastAPI runs privately inside the same container on `127.0.0.1:8000`; Next.js forwards every `/api/*` request to FastAPI. The browser only ever sees one website.

```
Browser ──► Cloud Run (https://SERVICE_URL)
              └─► Next.js  :8080  (public)
                    └─ /api/* forwarded ─► FastAPI 127.0.0.1:8000 (internal)
```

### What the user does (only this — everything else is the agent's job)
The agent cannot log into Google for you. When the agent asks, the user does just two things:
1. **Log in to Google Cloud.** In this chat, type `!` followed by the command the agent gives you (it will be `gcloud auth login`), then finish the login in the browser window that opens.
2. **Hand over 2 facts when asked:** your Google Cloud **Project ID**, and (if not already saved) your **Supabase URL + Service Key**. Paste them into the chat.

That's it. The agent does all the file-writing, building, and deploying.

---

### Step 1 — Agent: one code edit, then create the deployment files

**First (do this before the files — easy to forget):** make sure every FastAPI route is under the `/api` prefix. Open `backend/main.py`; if the router is mounted at the root, change it to `app.include_router(router, prefix="/api")`. This is a real code edit, not one of the files below — skip it and the proxy 404s on everything and there is no `/api/health` to verify. Do **not** also strip `/api` in the rewrite below (the proxy is meant to keep the prefix).

Then create these four files exactly as shown.

**1. `frontend/next.config.mjs`** — makes Next.js forward `/api/*` to the internal backend. (Keep it as a server app; do **not** add `output: "export"`.)
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: "/api/:path*", destination: "http://127.0.0.1:8000/api/:path*" },
    ];
  },
};

export default nextConfig;
```
> Backend requirement: every FastAPI route must live under the `/api` prefix (e.g. `/api/health`). If the routers are mounted at the root, the agent should fix that now with `app.include_router(router, prefix="/api")` — otherwise the forwarding 404s.

**2. `start.sh`** (repo root) — starts the backend, **waits until it's actually up**, then starts the frontend. The wait matters: without it, a crashed backend still leaves the site looking "healthy" (Next.js is up) while every `/api/*` call 502s. (The Dockerfile below strips CRLF, so Windows line endings are fine.)
```sh
#!/usr/bin/env sh
set -e

# Start FastAPI (backend) on the internal port.
(cd /app/backend && /app/backend/.venv/bin/uvicorn main:app --host 127.0.0.1 --port 8000) &
BACKEND_PID=$!

# Wait (up to ~30s) for the backend; fail fast if it dies, so a broken backend fails the deploy.
i=0
until /app/backend/.venv/bin/python -c "import socket; socket.create_connection(('127.0.0.1', 8000), 1)" 2>/dev/null; do
  i=$((i + 1))
  if ! kill -0 "$BACKEND_PID" 2>/dev/null || [ "$i" -ge 30 ]; then
    echo "Backend failed to start on :8000 — check the logs above." >&2
    exit 1
  fi
  sleep 1
done

# Start Next.js (frontend) on the public Cloud Run port (foreground = container's main process).
cd /app/frontend
exec npm run start -- --port "${PORT:-8080}" --hostname 0.0.0.0
```

**3. `Dockerfile`** (repo root) — one image with both Node and Python.
```dockerfile
# syntax=docker/dockerfile:1
FROM node:20-slim

# Python for the FastAPI backend.
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 python3-venv python3-pip \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Backend: install Python deps into a venv.
COPY backend/ ./backend/
RUN python3 -m venv /app/backend/.venv \
    && /app/backend/.venv/bin/pip install --no-cache-dir -r /app/backend/requirements.txt

# Frontend: install deps (cached) then build.
# npm ci needs package-lock.json; fall back to npm install if it's missing.
COPY frontend/package*.json ./frontend/
RUN cd frontend && (npm ci || npm install)
COPY frontend/ ./frontend/
RUN cd frontend && npm run build

# Startup script. Strip CRLF so it runs even when authored on Windows.
COPY start.sh ./start.sh
RUN sed -i 's/\r$//' ./start.sh && chmod +x ./start.sh

ENV PORT=8080
EXPOSE 8080
CMD ["./start.sh"]
```

**4. `.gcloudignore`** (repo root) — keeps the upload small and **never** ships secrets.
```gitignore
.git
**/node_modules
**/.next
**/.venv
**/__pycache__
**/.env
**/.env.*
```

### Step 2 — Agent: get the user logged in (needs the user once)
1. Confirm the tool is installed: `gcloud version`. If it's missing, the **agent** installs it (e.g. `winget install Google.CloudSDK` on Windows, or the official install script on macOS/Linux) — don't dump the install on a non-technical user. Only hand off if it genuinely needs something the agent can't do (admin rights, a shell restart).
2. Ask the user to log in: tell them to type `!gcloud auth login` in the chat and finish in the browser.
3. Ask the user for their **Project ID**, then run: `gcloud config set project <PROJECT_ID>`.
4. Turn on the services you need (this is non-interactive — the agent runs it):
   ```bash
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
   ```

### Step 3 — Agent: deploy
Make sure you have the Supabase values (reuse the ones from CHECKPOINT 3; ask the user only if missing). **Run the command from the repo root** (where the `Dockerfile` is — not inside `frontend/` or `backend/`). Cloud Build builds the `Dockerfile` for you, no manual Docker push. `--quiet` keeps it from stopping to ask questions (it auto-creates the build repository on the first run).

The `^@^` form below is the safe default: Supabase service keys (JWTs) often contain commas, and a plain comma is how `gcloud` separates pairs — so it would split the key. `^@^` makes `@` the separator instead (URLs and JWTs contain no `@`).

```bash
gcloud run deploy fullstack-app \
  --source . \
  --region asia-southeast1 \
  --platform managed \
  --allow-unauthenticated \
  --port 8080 \
  --set-env-vars "^@^SUPABASE_URL=<URL>@SUPABASE_SERVICE_KEY=<KEY>" \
  --quiet
```
- Region: `asia-southeast1` (Singapore) is a good default; `us-central1` (Iowa) also works.
- `--allow-unauthenticated` makes the site public — correct for a workshop demo.
- The env-var **names** (`SUPABASE_URL`, `SUPABASE_SERVICE_KEY`) must match exactly what `backend/` reads via `os.environ`; if they differ, the backend starts with no credentials.

### Step 4 — Agent: verify, then report to the user
When the deploy finishes, `gcloud` prints a **Service URL** like `https://fullstack-app-xxxxxxxx-as.a.run.app` (it already includes `https://` — use it as-is). Check both layers:
```bash
# macOS / Linux / Git Bash:
curl -I https://fullstack-app-xxxxxxxx-as.a.run.app            # frontend → expect HTTP 200
curl    https://fullstack-app-xxxxxxxx-as.a.run.app/api/health  # backend → expect 200 + JSON
```
On **Windows PowerShell**, `curl` is an alias for `Invoke-WebRequest` (and `-I` is invalid) — use `curl.exe` instead:
```powershell
curl.exe -I https://fullstack-app-xxxxxxxx-as.a.run.app
curl.exe    https://fullstack-app-xxxxxxxx-as.a.run.app/api/health
```
If the page loads but `/api/health` fails (502/503), the backend crashed on startup — read the logs and fix:
```bash
gcloud run services logs read fullstack-app --region asia-southeast1 --limit 50
```

**Checkpoint:** Give the user the clickable public Service URL and confirm both checks passed.


## Starting the Backend

We have configured the backend so you can start it directly from inside its folder using the Python virtual environment.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Activate the virtual environment:
   - **Windows:**
     ```powershell
     .\.venv\Scripts\activate
     ```
   - **macOS/Linux:**
     ```bash
     source .venv/bin/activate
     ```

3. Start the FastAPI server using Uvicorn:
   ```bash
   uvicorn main:app --reload
   ```
   *The API will be available at http://127.0.0.1:8000.*

## Starting the Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies (if you haven't already):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   *The Web application will be available at http://localhost:3000.*

