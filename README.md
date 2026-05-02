# NGO Village Data Collection Platform

A simple, secure, and offline-first mobile web application for field workers to collect village household data. Built for an NGO use-case with focus on extreme simplicity, reliability in low internet areas, and data security.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, LocalForage (Offline DB), React Router, Lucide Icons
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT Auth

## Features
1. **Offline-First**: Collect data even without internet. Data is saved locally using IndexedDB (via localForage) and synced automatically when back online.
2. **Simple Multi-Step Form**: Broken down into 5 easy steps to prevent cognitive overload.
3. **Secure Admin Dashboard**: JWT authenticated dashboard for admins to view, filter, delete, and export data as CSV.
4. **Mobile First**: Touch-friendly large inputs, readable fonts, and a clean interface tailored for mobile phones.

## Folder Structure
```
ngo-village-data/
│
├── backend/
│   ├── middleware/      # JWT verification
│   ├── models/          # MongoDB schemas (User, Record)
│   ├── routes/          # Express API routes (auth, records)
│   ├── server.js        # Main backend entry point
│   └── setup_admin.js   # Script to create the first admin user
│
└── frontend/
    ├── src/
    │   ├── components/  # Reusable UI components (Navbar)
    │   ├── pages/       # Page components (Home, Login, AdminDashboard)
    │   ├── utils/       # Helpers (db.js for offline storage)
    │   ├── App.jsx      # React router setup
    │   └── main.jsx     # Frontend entry point
    ├── index.html
    ├── tailwind.config.js
    └── vite.config.js
```

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally on default port 27017 or a cloud instance)

### 1. Backend Setup
1. Open terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create the default admin user:
   ```bash
   node setup_admin.js
   ```
   *(This creates a user with username: **admin** and password: **password123**)*
4. Start the backend server:
   ```bash
   node server.js
   ```
   *(Server runs on http://localhost:5000)*

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *(Frontend runs on http://localhost:5173)*

## Deployment Guide

### Backend Deployment (e.g., Render, Heroku)
1. Set the environment variables in your hosting provider:
   - `MONGO_URI`: Your MongoDB Atlas connection string.
   - `JWT_SECRET`: A secure random string for signing tokens.
   - `PORT`: (Usually provided automatically by the host).
2. Ensure your `package.json` has a start script: `"start": "node server.js"`.
3. Deploy the `backend` folder.

### Frontend Deployment (e.g., Vercel, Netlify)
1. Update API endpoints in `frontend/src/pages/Home.jsx`, `Login.jsx`, and `AdminDashboard.jsx` from `http://localhost:5000` to your deployed backend URL.
2. Set the build command to `npm run build` and output directory to `dist`.
3. Deploy the `frontend` folder.

*(Note: For a fully offline Progressive Web App experience in production, consider adding a service worker like `vite-plugin-pwa` to cache frontend static assets).*
