# College Event Management - Backend

Instructions to run backend:

- Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
- Install dependencies: `npm install`
- Start dev server: `npm run dev` (requires `nodemon`)

Notes for GitHub / cloud deployment

- Do NOT commit your `.env` file. Use `backend/.env.example` as the template.
- On cloud providers set `MONGO_URI` and `JWT_SECRET` using the platform's environment/secret settings.
- Recommended: Use MongoDB Atlas for production and set `MONGO_URI` to the Atlas connection string.

Azure App Service deployment notes

- Recommended DB: MongoDB Atlas or Azure Cosmos DB (MongoDB API). Obtain the connection string (URI) from your provider.
- In Azure App Service, go to your Web App -> Configuration -> Application settings and add these keys (values from your provider):
	- `MONGO_URI` (connection string)
	- `JWT_SECRET` (secure random string)
	- `ADMIN_EMAIL` (optional)
	- `ADMIN_PASSWORD` (optional)
	- `PORT` (optional, typically App Service sets this automatically)

- If using Azure Cosmos DB (MongoDB API) ensure you use the provided connection string and that the firewall / network rules allow your App Service to connect.
- Do NOT include credentials in the repository. Use the Azure Portal to manage secrets.

Deploy via GitHub

- Connect your GitHub repository to the Azure Web App (Deployment Center) for automatic deployments.
- Ensure Application settings are set in the Azure portal so the app can start with correct environment variables.

Deploy via ZIP or CLI

- You can also deploy using `az webapp deployment source config-zip` or by pushing from CI/CD after building the frontend and placing server files in the app root.

Want me to add a GitHub Actions workflow or Dockerfile for Azure Container Instances / App Service? I can scaffold that next.

