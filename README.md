# FinTrack AI - Personal Finance Tracker

FinTrack AI is a full-stack personal finance tracking web application built using the MERN stack. It helps users manage their income, expenses, budgets, savings goals, and financial insights through a clean and simple dashboard.

## Project Overview

This project is designed to help users manually track their financial activities. Users can register, log in, add expenses, manage income and budget, view savings, and analyze their financial status.

Each user has their own private financial data. One user's expenses and finance details are not visible to another user.

## Features

* User registration
* User login
* JWT-based authentication
* Protected dashboard routes
* User-specific expense tracking
* Add expenses
* Delete expenses
* Category-wise expense management
* Income management
* Budget management
* Savings calculation
* Savings goal tracking
* Finance settings
* Dashboard analytics
* AI insights page
* Profile page
* About project page
* Light and dark mode support
* Responsive and clean user interface

## Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* React Router DOM
* Lucide React Icons

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token
* bcrypt.js
* dotenv
* CORS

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

Create a `.env` file inside the `Backend` folder and add the following:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

## API Endpoints

### Authentication Routes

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

## How the Application Works

1. A user registers or logs in.
2. The backend generates a JWT token.
3. The token is stored in browser localStorage.
4. Protected routes allow access only to logged-in users.
5. The user can add and delete expenses.
6. The user can manage income, budget, savings goal, and currency.
7. Data is stored in MongoDB.
8. Each user can only access their own financial data.

## Main Pages

* Dashboard
* Expenses
* Analytics
* Budget
* AI Insights
* Settings
* Profile
* About Project
* Login
* Register

## Purpose of the Project

The purpose of this project is to demonstrate a complete full-stack MERN application with frontend design, backend APIs, database integration, authentication, protected routes, and user-specific data management.

## Developed By

Adarsh Jagtap

## Project Name

FinTrack AI - Personal Finance Tracker
