# College Event Management System (MERN)

This repo contains a full-stack MERN college event management system.

Backend: c:\Users\DELL\OneDrive\Desktop\siva3558_IOTproject\backend

Frontend: c:\Users\DELL\OneDrive\Desktop\siva3558_IOTproject\frontend

Quick start

1. Backend

 - cd backend
 - copy `.env.example` to `.env` and update `MONGO_URI` and `JWT_SECRET`
 - npm install
 - npm run dev (requires nodemon) or npm start

2. Frontend

 - cd frontend
 - npm install
 - npm start

Default API URL: `http://localhost:5000` (change by setting `REACT_APP_API_URL`)

GitHub & Deployment notes

- Do NOT commit your local `.env`—it contains secrets. `.env` is ignored by `.gitignore`.
- Use `backend/.env.example` as the template for required environment variables: `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `PORT`.
- For cloud deployment (Heroku, Vercel, Railway, etc) set environment variables in the platform's dashboard or secrets section instead of committing `.env` to the repo.
- For MongoDB in the cloud use a managed provider (MongoDB Atlas) and set `MONGO_URI` to the provided connection string. Ensure the database user has proper permissions.

Commands to run locally (example):

```bash
cd backend
copy .env.example .env
# edit .env to set JWT_SECRET and (optionally) ADMIN_EMAIL/ADMIN_PASSWORD and MONGO_URI
npm install
npm run dev

cd ../frontend
npm install
npm start
```

