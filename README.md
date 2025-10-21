# Smart Expense Tracker (Full-stack)

## Contents
- server/  -> Node.js + Express + MongoDB
- client/  -> Vite + React + Chart.js

## Quick start
1. unzip and open two terminals
2. Start server:
   ```bash
   cd server
   cp .env.example .env
   # edit .env: set MONGODB_URI and JWT_SECRET
   npm install
   npm run dev
   ```
3. Start client:
   ```bash
   cd client
   npm install
   # optionally set VITE_API_URL in .env
   npm run dev
   ```
