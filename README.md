# Gaming Club App

A full-stack web application for managing a gaming club — handling players, games, members, transactions, recharges, and collections.

---

## Tech Stack

**Frontend**
- React 18
- React Router DOM v6
- Axios
- date-fns

**Backend**
- Node.js
- Express
- MongoDB (Mongoose)
- JSON Web Token (JWT)
- MD5
- CORS

---

## Project Structure

```
gaming-club-app/
├── backend/                  # Express REST API
│   ├── controller/           # Route controllers
│   ├── model/                # Mongoose models
│   ├── routes/               # API route definitions
│   ├── config.js             # App configuration
│   └── app.js                # Entry point
│
└── fe-r-b/                   # React frontend
    └── src/
        ├── admin/            # Admin panel (games, members, collections, transactions)
        ├── player/           # Player panel (login, signup, recharges, transactions)
        └── services/         # API service layer (Axios)
```

---

## Features

- **Admin panel** — manage games, members, view daily transactions and monthly/yearly collections
- **Player panel** — signup, login, view recharges and transaction history
- **JWT authentication** — separate auth flows for admin and player
- **MongoDB** — persistent data storage for games, members, recharges, transactions, and collections

---

## Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)

### Backend

```bash
cd backend
npm install
node app.js
```

> Configure your MongoDB URL and JWT secret in `config.js` before starting.

### Frontend

```bash
cd fe-r-b
npm install
npm start
```

The frontend runs on `http://localhost:3000` and the backend API on the port defined in `config.js`.

---

## API Overview

| Area         | Routes                          |
|--------------|---------------------------------|
| Auth         | Admin & Player login/logout     |
| Games        | Add, edit, list games           |
| Members      | List, edit members              |
| Admin App    | Collections, transactions       |
| Player App   | Recharges, transaction history  |
