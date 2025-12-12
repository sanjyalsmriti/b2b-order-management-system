# B2B Order Management System (OMS)

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)
![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)
![MongoDB](https://img.shields.io/badge/MongoDB-6.0+-green.svg)

### Enterprise Order & Operations Management Platform (MERN)

The **B2B Order Management System (OMS)** is a full-stack MERN application designed to model real-world **enterprise B2B workflows** used by manufacturing, wholesale, and distribution companies.

The system centralizes **customers, products, inventory, orders, and invoices** into a secure, role-based platform with analytics dashboards and performance-optimized APIs.

This project focuses on **clean architecture, scalability, and production-ready practices** rather than demo-level CRUD.

---

## 📑 Table of Contents

- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.x or higher)
- **npm** (v9.x or higher) or **yarn** (v1.22.x or higher)
- **MongoDB** (v6.0 or higher) or **MongoDB Atlas** account
- **Git** for version control

---

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/b2b-order-management-system.git
   cd b2b-order-management-system
   ```

2. **Install dependencies**

   For the backend:
   ```bash
   cd server
   npm install
   ```

   For the frontend:
   ```bash
   cd client
   npm install
   ```

3. **Set up environment variables**

   Copy the example environment files and configure them:
   ```bash
   # Backend
   cd server
   cp .env.example .env
   # Edit .env with your configuration
   
   # Frontend
   cd ../client
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development servers**

   Backend (from `server/` directory):
   ```bash
   npm run dev
   ```

   Frontend (from `client/` directory):
   ```bash
   npm run dev
   ```

   The application will be available at:
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:5000`

---

## 🔐 Environment Variables

### Backend (`server/.env`)

See `server/.env.example` for the complete list of required environment variables.

Key variables:
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_REFRESH_SECRET` - Secret key for refresh tokens
- `FRONTEND_URL` - Frontend URL for CORS configuration

### Frontend (`client/.env`)

See `client/.env.example` for the complete list of required environment variables.

Key variables:
- `VITE_API_URL` - Backend API URL

**⚠️ Security Note:** Never commit `.env` files to version control. Add them to `.gitignore`.

---

## 📜 Available Scripts

### Backend Scripts (`server/`)

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run seed` - Seed database with demo data

### Frontend Scripts (`client/`)

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier

---

## 📁 Project Structure

```
b2b-order-management-system/
├── server/                 # Backend API
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Request handlers
│   │   ├── middlewares/    # Custom middlewares
│   │   ├── models/         # Database models
│   │   ├── repositories/   # Data access layer
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utility functions
│   │   ├── validators/     # Zod schemas
│   │   └── index.ts        # Entry point
│   ├── package.json
│   └── tsconfig.json
│
├── client/                 # Frontend application
│   ├── src/
│   │   ├── api/           # API client functions
│   │   ├── components/    # Reusable components
│   │   ├── features/       # Feature modules
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Page components
│   │   ├── styles/         # Global styles
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utility functions
│   │   ├── App.tsx         # Root component
│   │   └── main.tsx        # Entry point
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

---

## 🧱 Tech Stack

### Frontend
- React + TypeScript
- React Router
- TanStack React Query (server state management)
- Tailwind CSS
- Recharts (data visualization)
- Zod (form validation)
- Vite (build tool)

### Backend
- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- JWT (Access & Refresh Tokens)
- Zod (request validation)
- Swagger / OpenAPI

### Infrastructure
- MongoDB Atlas
- Vercel (Frontend)
- Render / Railway (Backend)
- ESLint + Prettier

---

## 📄 License

This project is licensed under the MIT License.

---

**⭐ If you find this project helpful, please consider giving it a star!**
