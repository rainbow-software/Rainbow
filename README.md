# Rainbow

## Run locally

Set `PORT` and `MONGO_URI` in `backend/.env`. Keep this file private; it is excluded by `.gitignore`.

Start the backend and frontend in separate terminals from the repository root:

```powershell
npm --prefix .\backend run dev
npm --prefix .\frontend run dev
```

The quote form submits to `POST /api/quotes` and saves requests in MongoDB. Check the backend and database connection at `GET /api/health`.
