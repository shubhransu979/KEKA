# Peka

A role-based platform with three modules: **HR**, **College** and **Freshers**. React client, Express API, MongoDB Atlas.

## Status

Phases 1-2 of the implementation plan are built: monorepo, Atlas connection, theme, shared components, authentication, role middleware, user management and the app shell. Module pages are added in phases 3-5.

## Public website

`/` home, `/about`, `/services` (plus `/services/hr`, `/services/college`, `/services/freshers`), `/contact`, `/demo`, `/start`, `/login` and `/register`. Signed-in users reach their module through `/dashboard`.

## Roles

| Module | Roles |
| --- | --- |
| All modules | `superadmin` |
| HR | `hr_admin`, `manager`, `employee` |
| College | `college_admin`, `faculty`, `student` |
| Freshers | `fresher`, `recruiter` |

- Self-registration is open to `employee`, `student`, `fresher` and `recruiter` only.
- User management: `superadmin` manages every role, `hr_admin` manages `manager` and `employee`, `college_admin` manages `faculty` and `student`.

## Project layout

```
peka/
  client/   React + Vite front end
  server/   Express + Mongoose API
```

## Run it

1. **Atlas**: create a free M0 cluster and a database user, allow your IP (0.0.0.0/0 for the demo only), and copy the connection string.
2. **Server**
   ```
   cd server
   cp .env.example .env     # fill MONGO_URI and JWT_SECRET
   npm install
   npm run seed             # 9 demo users
   npm run dev              # http://localhost:5000/api/health
   ```
3. **Client** (in a second terminal)
   ```
   cd client
   cp .env.example .env
   npm install
   npm run dev              # http://localhost:5173
   ```

## Demo logins

Password for all accounts: `Demo@1234`

| Role | Email |
| --- | --- |
| superadmin | `superadmin@peka.demo` |
| hr_admin | `hr@peka.demo` |
| manager | `manager@peka.demo` |
| employee | `employee@peka.demo` |
| college_admin | `college@peka.demo` |
| faculty | `faculty@peka.demo` |
| student | `student@peka.demo` |
| fresher | `fresher@peka.demo` |
| recruiter | `recruiter@peka.demo` |

## API

| Method | Path | Access |
| --- | --- | --- |
| GET | `/api/health` | public |
| POST | `/api/contact` | public (saved to the database) |
| POST | `/api/auth/register` | public |
| POST | `/api/auth/login` | public |
| GET | `/api/auth/me` | signed in |
| GET, POST | `/api/users` | admin roles |
| GET | `/api/users/:id` | your own record, or an admin within their scope |
| PUT, DELETE | `/api/users/:id` | admin roles |

## Tests

`cd server && npm test` (supertest + in-memory MongoDB; the first run downloads a mongod binary of several hundred MB).

## Design

All colours and fonts live in `client/src/styles/theme.css`. There are only two base colours, white and `#261A66`; every other shade is the indigo at lower opacity.
