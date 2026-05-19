# MediSlot Frontend

Modern React healthcare appointment booking UI for the MediSlot platform.

## Tech Stack

- React 19 + Vite 8
- Tailwind CSS 4
- React Router DOM 7
- Axios
- Context API (auth)
- React Hot Toast
- React Icons

## Quick Start

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Environment

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `http://localhost:8080` | Spring Cloud API Gateway base URL |

## Project Structure

```
src/
├── components/     # Reusable UI (Navbar, DoctorCard, etc.)
├── pages/          # Route pages (public, patient, doctor, admin)
├── layouts/        # PublicLayout, DashboardLayout
├── services/       # Axios API clients
├── context/        # AuthContext (JWT)
├── routes/         # AppRoutes, ProtectedRoute
├── utils/          # constants, storage helpers
├── App.jsx
└── main.jsx
```

## Routes

| Path | Access |
|------|--------|
| `/` | Public |
| `/login`, `/register` | Public |
| `/patient/*` | PATIENT role |
| `/doctor/*` | DOCTOR role |
| `/admin/*` | ADMIN role |

## Backend Integration

Ensure the API Gateway is running on port 8080. All requests go through `/api/*` paths configured in service files.

Sample login (with seeded data): `john.patient@medislot.com` / `password123`

## Build

```bash
npm run build
npm run preview
```
