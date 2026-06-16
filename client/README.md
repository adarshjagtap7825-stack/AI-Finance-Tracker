# FinTrack AI - Personal Finance Tracker

FinTrack AI is a full-stack personal finance tracking web application built using the MERN stack. It helps users manage income, expenses, budgets, savings goals, and financial insights in a simple and professional dashboard.

## Features

- User registration and login
- JWT-based authentication
- Protected dashboard routes
- User-specific expense tracking
- Add and delete expenses
- Category-wise expense management
- Income and budget management
- Savings calculation
- Savings goal tracking
- Finance settings
- Dashboard analytics
- AI insights page
- Profile page
- About project page
- Light and dark mode support
- Responsive and clean UI

## Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Lucide React Icons

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt.js
- dotenv
- CORS

## Project Structure

```text
AI-FINANCE-TRACKER
│
├── Backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── client
    ├── public
    ├── src
    │   ├── components
    │   ├── context
    │   ├── layouts
    │   ├── pages
    │   ├── routes
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    └── package.json
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <repository-link>
```

### 2. Backend Setup

```bash
cd Backend
npm install
npm run dev
```

### 3. Frontend Setup

```bash
cd client
npm install
npm run dev
```

## Environment Variables

Create a `.env` file inside the Backend folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

## API Endpoints

### Auth Routes

```text
POST /api/auth/register
POST /api/auth/login
GET /api/auth/me
```

### Expense Routes

```text
GET /api/expenses
POST /api/expenses
DELETE /api/expenses/:id
```

### Finance Routes

```text
GET /api/finance
PUT /api/finance
```

## How It Works

1. User registers or logs in.
2. Backend generates a JWT token.
3. Token is stored in browser localStorage.
4. Protected routes allow only logged-in users.
5. Each user can manage only their own finance data.
6. Data is stored securely in MongoDB.

## Developed By

Adarsh Jagtap

## Project Purpose

This project was developed as a full-stack MERN application for personal finance management. It demonstrates frontend development, backend API creation, authentication, database integration, and protected user-specific data handling.
