# C Chat portfolio update

## Run locally (PowerShell)
Install Node.js and have a working MongoDB connection.

Terminal 1:
```powershell
cd backend
npm install
npm start
```
Create backend/.env first (do not commit it):
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
PORT=8000
FRONTEND_URL=http://localhost:3000
```

Terminal 2, from the project root:
```powershell
cd frontend
npm install
npm start
```
Open http://localhost:3000. The root now shows the homepage.

## Demo
On backend startup, two public demo accounts are created if absent:
- demo1@chitchat.com / Demo@123
- demo2@chitchat.com / Demo@123

If these emails already exist with different passwords, seeding does not overwrite them. Use a fresh demo database or update those accounts yourself.
Open /login in two separate browser profiles or one normal and one private window. Choose different demo accounts. Send a message. Both receive it while connected. This app broadcasts to all connected users; it does not store chat history. Do not send private information.

## Deployment
For a separate backend, set frontend environment variable REACT_APP_API_URL to the backend public HTTPS origin before building. Set backend FRONTEND_URL to the exact frontend origin, and set MONGO_URI and JWT_SECRET in the backend hosting environment. Rebuild the frontend after changing its environment variables. Configure your static host to serve index.html for client routes such as /login and /chat. The supplied Railway URL may use a different deployment layout; check its service configuration before deploying. This ZIP intentionally excludes .env and node_modules.
