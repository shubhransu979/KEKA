# Peka client

React + Vite front end for Peka. Setup steps and demo logins are in the [project README](../README.md).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server at http://localhost:5173 |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with Oxlint |

## Environment

`VITE_API_URL` is the API base URL (default in `.env.example`: `http://localhost:5000/api`).

## Source layout

```
src/
  components/   shared UI, app layout, route guard
  config/       navigation per role
  context/      authentication state
  pages/        screens
  services/     API client
  styles/       theme and component CSS
```
