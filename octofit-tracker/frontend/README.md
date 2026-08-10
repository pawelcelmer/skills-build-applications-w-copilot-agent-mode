# OctoFit Frontend (React 19 + Vite)

## Run the app

Use commands from the workspace root:

```bash
npm --prefix octofit-tracker/frontend install
npm --prefix octofit-tracker/frontend run dev
```

The dev server runs on port 5173.

## Environment variable

Define `VITE_CODESPACE_NAME` in `octofit-tracker/frontend/.env.local`:

```env
VITE_CODESPACE_NAME=your-codespace-name
```

When `VITE_CODESPACE_NAME` is set, the frontend calls API endpoints in this format:

```text
https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/[component]/
```

Example endpoints:

- `/api/users/`
- `/api/teams/`
- `/api/activities/`
- `/api/leaderboard/`
- `/api/workouts/`

## Fallback behavior

If `VITE_CODESPACE_NAME` is unset, the app safely falls back to:

```text
http://localhost:8000/api/[component]/
```

This prevents invalid URLs such as `https://undefined-8000.app.github.dev/...`.

## Response compatibility

The UI supports both:

- Direct array responses
- Paginated/object responses (for example keys like `users`, `teams`, `data`, `results`, `items`, `docs`)
