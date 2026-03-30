# KAT MERN Project

Full-stack travel agency management system built with MongoDB, Express, React, and Node.js.

## Project Structure

```
KAT_Project
├─ backend
│  ├─ .env.example
│  ├─ config
│  │  └─ db.js
│  ├─ controllers
│  ├─ models
│  │  ├─ Airline.js
│  │  ├─ Booking.js
│  │  ├─ Contact.js
│  │  ├─ CustomRequest.js
│  │  ├─ Document.js
│  │  ├─ DocumentType.js
│  │  ├─ Expense.js
│  │  ├─ ExpenseCategory.js
│  │  ├─ Guide.js
│  │  ├─ Hotel.js
│  │  ├─ Package.js
│  │  ├─ Passenger.js
│  │  ├─ Payment.js
│  │  ├─ SeasonalPrice.js
│  │  ├─ Service.js
│  │  ├─ Testimonial.js
│  │  └─ User.js
│  ├─ routes
│  └─ server.js
├─ frontend
│  ├─ eslint.config.js
│  ├─ index.html
│  ├─ package.json
│  ├─ public
│  │  └─ vite.svg
│  ├─ README.md
│  ├─ src
│  │  ├─ App.css
│  │  ├─ App.jsx
│  │  ├─ assets
│  │  │  └─ react.svg
│  │  ├─ index.css
│  │  └─ main.jsx
│  └─ vite.config.js
├─ package.json
└─ README.md
```

## Environment Setup

> ⚠️ **Never commit your `.env` file.** It is listed in `.gitignore` and must stay out of version control.

1. Copy the example file and fill in your own values:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Edit `backend/.env` with your real credentials (MongoDB URI, JWT secret, etc.).
3. The `.env` file is git-ignored and will not be tracked.

If you accidentally commit a `.env` file containing real secrets, **rotate those credentials immediately** (change your MongoDB password, generate a new JWT secret, etc.) before continuing.

## Quick Start (one-command)

Use these commands to run the project in one step (from project root):

1. Install dependencies:

```bash
npm install
cd frontend && npm install
cd ..
```

2. Start both backend and frontend together:

```bash
npm run start:all
```

3. Backend only:

```bash
npm run start:backend
```

4. Frontend only:

```bash
npm run start:frontend
```

> If you have no local Redis instance, this app still runs: caching is skipped with a warning log.

## Required services

- MongoDB running at `mongodb://127.0.0.1:27017` (or set `MONGO_URI` in `backend/.env`)
- Redis optional (`REDIS_URL` in `backend/.env`)
