# UGA Job & Opportunity Tracker

Full-stack job search and application tracker for UGA students.

- `web/` — Next.js 14 + TypeScript frontend (currently mock data; see the TODOs in `web/contexts/`)
- `server/` — Express + TypeScript REST API, PostgreSQL

## Run locally

```bash
cd server && cp .env.example .env && npm install && npm run dev   # API on :4000
cd web && npm install && npm run dev                               # app on :3000
npm test   # in server/
```

## Roadmap

- [x] API skeleton, health check, test runner, CI
- [ ] PostgreSQL schema + migrations (users, jobs, applications, status history)
- [ ] Auth: signup / login with bcrypt + JWT, protected routes
- [ ] Applications CRUD (`/api/applications`), wired into the frontend
- [ ] Job search from Adzuna with caching + rate limiting
- [ ] Integration tests against a test database, coverage report
- [ ] Docker + deploy (API + DB), CD from `main`
