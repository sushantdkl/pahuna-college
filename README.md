# Pahuna College

Full-stack Pahuna tourism platform with:

- `frontend/` - Next.js public site and admin dashboard
- `backend/` - Express API
- `docker-compose.yml` - MongoDB, backend, and frontend local deployment

## Vercel

Detected structure:

```text
pahuna-college/
├── frontend/   Next.js app for Vercel
├── backend/    Express API, a second Vercel project
└── docker-compose.yml
```

The website and the backend are two Vercel projects from this repository. The backend project uses `backend` as its Root Directory and needs `MONGODB_URI` (a MongoDB Atlas database) and `CLIENT_URL` (the website address). Set `DEFAULT_ADMIN_PASSWORD` as well to create the online administrator. Its public URL is then set in the website project as `NEXT_PUBLIC_API_URL`.

Recommended Vercel settings for the website:

```text
Root Directory: frontend
Framework Preset: Next.js
Install Command: npm ci
Build Command: npm run build
Output Directory: .next
```

If Vercel is importing from the repository root, this root `vercel.json` forwards install/build/output to `frontend/`. The `.vercelignore` file keeps backend, Docker, local env, and generated files out of the Vercel source upload.

Required Vercel environment variables:

```text
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
NEXT_PUBLIC_SITE_URL=https://your-vercel-domain.vercel.app
MISTRAL_API_KEY=your-mistral-key
MISTRAL_MODEL=mistral-small-latest
```

Optional frontend environment variables:

```text
SERVER_API_URL=https://your-backend-domain.com
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=
```

There is no Prisma code generation step in this project. The backend uses Mongoose/MongoDB.

Local Vercel-style verification:

```powershell
npm run test:frontend
npm run build
npm run build:backend
```

## Docker Compose

Use separate Docker Compose projects from each app folder. Do not start the frontend image directly from Docker Desktop, because that skips the backend URL environment variables.

The separate Docker projects are:

```text
backend/  -> Docker project: pahuna-backend  -> http://localhost:5050
frontend/ -> Docker project: pahuna-frontend -> http://localhost:3001
mongo     -> inside backend project           -> localhost:27017
```

Start backend and Mongo first:

```powershell
cd C:\Users\Acer\Desktop\pahuna-college\backend
Copy-Item .env.example .env
docker compose up --build
```

Then open a second PowerShell and start frontend:

```powershell
cd C:\Users\Acer\Desktop\pahuna-college\frontend
Copy-Item .env.docker.example .env
docker compose up --build
```

Open:

```text
Frontend: http://localhost:3001
Backend: http://localhost:5050
MongoDB: localhost:27017
```

Stop frontend:

```powershell
cd C:\Users\Acer\Desktop\pahuna-college\frontend
docker compose down
```

Stop backend and Mongo:

```powershell
cd C:\Users\Acer\Desktop\pahuna-college\backend
docker compose down
```

Reset backend database/uploads volumes only when you want a fresh reset:

```powershell
cd C:\Users\Acer\Desktop\pahuna-college\backend
docker compose down -v
```

## User roles

Pahuna has three roles. Everyone except the administrator signs in at `/login`.

| Role | Starts at | What they can do |
|---|---|---|
| Visitor (`user`) | `/` | Explore stays, food, destinations and routes, plan trips, request rooms, send inquiries and see the answers on `/profile` |
| Service provider (`provider`) | `/provider` | Manage their own listings, prices and free rooms, confirm or decline reservations, answer inquiries |
| Administrator (`admin`) | `/admin/login` | Manage users and all content, review partner applications, approve listings and link them to a provider |

How someone becomes a service provider:

1. They register as a visitor and apply at `/partner` with the same email.
2. An administrator approves the application in `/dashboard/partners`. The account becomes a service provider account. An administrator can also change the role in `/dashboard/users`.
3. New provider listings stay hidden until an administrator ticks "Active listing" in `/dashboard/hotels`.

Provider API routes are under `/api/v1/provider`. Each one needs the provider role and only returns records for listings where `ownerId` is the signed-in provider.

## Demo accounts

For local demonstrations and usability testing only. With MongoDB running:

```powershell
cd backend
npm run seed:demo
```

This adds the accounts below, links one existing stay to the demo provider, and adds one sample inquiry, one reservation, one listing waiting for approval and one partner application. It never deletes or overwrites other records, and it refuses to run when `NODE_ENV` is `production`.

| Role | Email | Password |
|---|---|---|
| Visitor | `visitor@pahuna.com` | `Pahuna-demo-1` |
| Service provider | `provider@pahuna.com` | `Pahuna-demo-1` |
| Administrator | `DEFAULT_ADMIN_EMAIL` from `backend/.env` | `DEFAULT_ADMIN_PASSWORD` from `backend/.env` |

## Backend tests

Backend tests need a MongoDB database whose name contains `test`:

```powershell
cd backend
$env:MONGODB_URL_TEST = "mongodb://127.0.0.1:27017/pahuna_test"; npm test
```
