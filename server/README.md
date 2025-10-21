# Smart Expense Tracker - Server

## Setup
1. Copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`.
2. Install:
   ```bash
   cd server
   npm install
   ```
3. Run server:
   ```bash
   npm run dev
   ```
Server runs on port defined in `.env` or 5000.
API endpoints:
- POST /api/auth/signup
- POST /api/auth/login
- GET /api/expenses (auth)
- POST /api/expenses (auth)
- DELETE /api/expenses/:id (auth)
