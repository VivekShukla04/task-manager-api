<div align="center">
  <img src="https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white"/>
  <img src="https://img.shields.io/badge/FastAPI-0.111-009688?style=for-the-badge&logo=fastapi&logoColor=white"/>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black"/>
  <img src="https://img.shields.io/badge/PostgreSQL-SQLite-336791?style=for-the-badge&logo=postgresql&logoColor=white"/>
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white"/>
  <img src="https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white"/>
  <br/>
  <img src="https://img.shields.io/badge/license-MIT-green"/>
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen"/>
  <img src="https://img.shields.io/badge/API-v1-blueviolet"/>
</div>

<br/>

<div align="center">
  <h1>📋 Task Manager — Full-Stack REST API with RBAC</h1>
  <p>
    <strong>A production-ready task management application</strong><br/>
    FastAPI backend + React frontend with JWT authentication, role-based access control, and full CRUD operations.
  </p>
</div>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [API Documentation](#-api-documentation)
- [Authentication Flow](#-authentication-flow)
- [Role-Based Access Control](#-role-based-access-control)
- [Testing the API](#-testing-the-api)
- [Docker Deployment](#-docker-deployment)
- [Postman Collection](#-postman-collection)
- [Environment Variables](#-environment-variables)
- [License](#-license)

---

## 📌 Overview

Task Manager is a full-stack web application that demonstrates industry-standard practices for building secure, scalable REST APIs. It features user authentication with JWT, role-based access control (Admin/User), and complete CRUD functionality for task management.

Built with **FastAPI** on the backend and **React + Vite** on the frontend, this project follows clean architecture principles, SOLID design, and production-ready security practices.

---

## ✨ Features

### Backend (FastAPI)
- **User Registration & Login** with bcrypt password hashing
- **JWT Authentication** with token expiration
- **Role-Based Access Control** (Admin, User)
- **CRUD Operations** for Tasks with filtering (by completion, priority)
- **API Versioning** (v1)
- **Request Validation** via Pydantic schemas
- **Comprehensive Error Handling** with proper HTTP status codes
- **Swagger Documentation** auto-generated at `/docs`
- **CORS Configuration** for frontend integration
- **Logging** with configurable log levels
- **Database Migrations** via Alembic

### Frontend (React + Vite)
- **Registration & Login** pages
- **Dashboard** with full task CRUD
- **Admin Panel** for user management
- **Protected Routes** with auth guard
- **JWT Token Storage** in localStorage
- **Error & Success Messages** for all operations
- **Dark Theme** UI
- **Filtering** by status and priority

### Security
- **bcrypt** password hashing
- **JWT** token-based authentication
- **Input validation** on both client and server
- **Role-based route protection**
- **CORS** whitelist
- **`.env`** configuration for secrets

---

## 🛠️ Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Backend Framework** | FastAPI | 0.111 |
| **ORM** | SQLAlchemy | 2.0 |
| **Database** | SQLite / PostgreSQL | — |
| **Migrations** | Alembic | 1.13 |
| **Auth** | python-jose (JWT) + passlib (bcrypt) | — |
| **Validation** | Pydantic v2 | 2.7 |
| **Frontend** | React + Vite | 18 / 5 |
| **HTTP Client** | Axios | 1.7 |
| **Routing** | React Router DOM | 6.23 |
| **Container** | Docker + docker-compose | — |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                                 │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │              React SPA (localhost:5173)                       │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────────┐ │    │
│  │  │   Login   │  │ Register │  │Dashboard │  │ Admin Panel  │ │    │
│  │  └──────────┘  └──────────┘  └──────────┘  └─────────────┘ │    │
│  └──────────────────────┬──────────────────────────────────────┘    │
└─────────────────────────┼───────────────────────────────────────────┘
                          │  HTTP Requests (Axios)
                          ▼
┌─────────────────────────────────────────────────────────────────────┐
│                       API GATEWAY LAYER                              │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │              FastAPI Server (localhost:8000)                   │    │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐              │    │
│  │  │  /api/v1/  │  │  /api/v1/  │  │  /api/v1/  │              │    │
│  │  │    auth    │  │   tasks    │  │   admin    │              │    │
│  │  └────────────┘  └────────────┘  └────────────┘              │    │
│  └──────────────────────┬──────────────────────────────────────┘    │
└─────────────────────────┼───────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────┐
│                     APPLICATION LAYER                                │
│                                                                      │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌───────────┐ │
│  │   Auth &    │  │  CRUD Task  │  │   Admin     │  │   Core    │ │
│  │    JWT      │  │  Operations │  │  Operations │  │  Config   │ │
│  ├─────────────┤  ├─────────────┤  ├─────────────┤  ├───────────┤ │
│  │ • Register  │  │ • Create    │  │ • List Users│  │ • Settings│ │
│  │ • Login     │  │ • Read      │  │ • View Roles│  │ • DB      │ │
│  │ • Validate  │  │ • Update    │  │             │  │ • Security│ │
│  │ • Token Gen │  │ • Delete    │  │             │  │ • Logging │ │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └─────┬─────┘ │
└─────────┼────────────────┼────────────────┼────────────────┼───────┘
          │                │                │                │
          ▼                ▼                ▼                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        DATA LAYER                                    │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │           SQLAlchemy ORM + SQLite / PostgreSQL                │    │
│  │  ┌──────────────────┐  ┌──────────────────┐                  │    │
│  │  │    users table    │  │    tasks table    │                  │    │
│  │  │ • id (PK)        │  │ • id (PK)         │                  │    │
│  │  │ • email (unique) │  │ • title           │                  │    │
│  │  │ • username (uniq)│  │ • description     │                  │    │
│  │  │ • hashed_pass    │  │ • completed       │                  │    │
│  │  │ • role           │  │ • priority        │                  │    │
│  │  │ • is_active      │  │ • owner_id (FK)   │                  │    │
│  │  │ • created_at     │  │ • created_at      │                  │    │
│  │  │ • updated_at     │  │ • updated_at      │                  │    │
│  │  └──────────────────┘  └──────────────────┘                  │    │
│  └─────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────┘
```

### Request Flow

```
User → Login/Register → JWT Token → Store in localStorage
  → Attach to Authorization header → Access protected routes
  → Role check (admin/user) → Allow/Deny
```

---

## 📁 Project Structure

```
task_manager/
│
├── backend/                          # FastAPI Backend
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/                   # API Version 1
│   │   │       ├── __init__.py        # Router aggregation
│   │   │       ├── auth.py            # Register + Login endpoints
│   │   │       ├── tasks.py           # CRUD endpoints for tasks
│   │   │       ├── admin.py           # Admin-only endpoints
│   │   │       └── health.py          # Health check endpoint
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   ├── config.py              # Settings (env vars)
│   │   │   ├── database.py            # SQLAlchemy engine & session
│   │   │   ├── dependencies.py        # Auth dependencies (get_current_user, require_role)
│   │   │   ├── security.py            # JWT + bcrypt utilities
│   │   │   └── logging.py             # Logging configuration
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── user.py                # User model (id, email, username, hashed_password, role)
│   │   │   └── task.py                # Task model (id, title, description, completed, priority, owner_id)
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   ├── user.py                # Pydantic schemas for User
│   │   │   ├── task.py                # Pydantic schemas for Task
│   │   │   └── common.py              # Common response schemas
│   │   ├── crud/
│   │   │   ├── __init__.py
│   │   │   ├── user.py                # User database operations
│   │   │   └── task.py                # Task database operations
│   │   ├── __init__.py
│   │   └── main.py                    # FastAPI app entry point
│   ├── alembic/                       # Database migrations
│   │   ├── versions/
│   │   │   └── .gitkeep
│   │   ├── env.py                     # Alembic environment
│   │   └── script.py.mako             # Migration template
│   ├── alembic.ini                    # Alembic configuration
│   ├── run.py                         # Development server launcher
│   ├── requirements.txt               # Python dependencies
│   ├── Dockerfile                     # Docker build
│   └── .env                           # Environment variables
│
├── frontend/                          # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx             # Navigation bar
│   │   │   └── ProtectedRoute.jsx     # Auth guard component
│   │   ├── context/
│   │   │   └── AuthContext.jsx         # Authentication context provider
│   │   ├── pages/
│   │   │   ├── Home.jsx               # Landing page
│   │   │   ├── Register.jsx           # Registration page
│   │   │   ├── Login.jsx              # Login page
│   │   │   ├── Dashboard.jsx          # Task management dashboard
│   │   │   └── Admin.jsx              # Admin user management
│   │   ├── services/
│   │   │   └── api.js                 # Axios API client with interceptors
│   │   ├── App.jsx                    # App with route definitions
│   │   ├── main.jsx                   # Entry point
│   │   └── index.css                  # Global styles (dark theme)
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── Dockerfile                     # Docker build
│
├── postman/
│   └── task_manager.postman_collection.json  # Postman collection
│
├── .env.example                       # Example environment file
├── .gitignore                         # Git exclusions
├── docker-compose.yml                 # Multi-container setup
├── README.md                          # This file
├── PROJECT_REPORT.md                  # Assignment report
└── requirements.txt                   # Project-level requirements
```

---

## 🚀 Installation & Setup

### Prerequisites

- Python 3.12+
- Node.js 20+
- npm 10+

### Local Development

#### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# or: venv\Scripts\activate  # Windows

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env if needed (defaults work for local dev)

# Start the server
python run.py
```

Backend runs at `http://localhost:8000`  
Swagger docs at `http://localhost:8000/docs`

#### 2. Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Configure environment
echo "VITE_API_URL=http://localhost:8000" > .env

# Start development server
npm run dev
```

Frontend runs at `http://localhost:5173`

---

## 📖 API Documentation

### Base URL
```
http://localhost:8000/api/v1
```

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:------------:|
| POST | `/auth/register` | Register new user | ❌ |
| POST | `/auth/login` | Login and get JWT token | ❌ |

### Task Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:------------:|
| POST | `/tasks/` | Create a new task | ✅ |
| GET | `/tasks/` | List tasks (with filters) | ✅ |
| GET | `/tasks/{id}` | Get a specific task | ✅ |
| PUT | `/tasks/{id}` | Update a task | ✅ |
| DELETE | `/tasks/{id}` | Delete a task | ✅ |

### Admin Endpoints

| Method | Endpoint | Description | Role Required |
|--------|----------|-------------|:------------:|
| GET | `/admin/me` | Get current user profile | Any auth |
| GET | `/admin/users` | List all users | Admin |

### Health Endpoint

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |

---

## 🔐 Authentication Flow

```
1. User registers → POST /api/v1/auth/register
   └── Returns: { access_token, token_type, user }

2. User logs in → POST /api/v1/auth/login
   └── Returns: { access_token, token_type, user }

3. Client stores token in localStorage

4. Client sends token in Authorization header:
   Authorization: Bearer <token>

5. Server validates token → extracts user_id → loads user from DB

6. For admin routes → checks user.role == "admin"
```

### JWT Payload Structure
```json
{
  "sub": "1",           // User ID (string)
  "role": "admin",      // User role
  "exp": 1700000000     // Expiration timestamp
}
```

---

## 👥 Role-Based Access Control

| Role | Permissions |
|------|-------------|
| **Admin** | • View and manage all tasks<br>• View all users<br>• Access `/admin/*` endpoints |
| **User** | • Create, read, update, delete own tasks<br>• View own profile at `/admin/me` |

### Behavior by Role

- **User** sees only their own tasks in `GET /tasks/`
- **Admin** sees all tasks across all users
- **Admin** has access to `GET /admin/users`
- **User** gets 403 Forbidden on admin endpoints

### Default Admin Credentials

On first startup, the application automatically seeds an admin user:

| Field | Value |
|-------|-------|
| **Username** | `admin` |
| **Password** | `admin123` |
| **Email** | `admin@taskmanager.com` |
| **Role** | `admin` |

> If a user with username `admin` already exists (e.g., created via registration), the seed function upgrades their role to `admin`.

---

## 🧪 Testing the API

### Using curl

```bash
# Register
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"user@test.com","username":"testuser","password":"test123"}'

# Login
TOKEN=$(curl -s -X POST http://localhost:8000/api/v1/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"username":"testuser","password":"test123"}' | python3 -c "import sys,json; print(json.load(sys.stdin)['access_token'])")

# Create Task
curl -X POST http://localhost:8000/api/v1/tasks/ \
  -H 'Content-Type: application/json' \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"Sample task","priority":"high"}'

# List Tasks
curl http://localhost:8000/api/v1/tasks/ \
  -H "Authorization: Bearer $TOKEN"
```

### Using Swagger UI

Open `http://localhost:8000/docs` in your browser:
1. Register or Login via the auth endpoints
2. Click **Authorize** button (top-right) and paste the token
3. Test all protected endpoints interactively

---

## 🐳 Docker Deployment

### Prerequisites
- Docker
- Docker Compose

### Run with Docker Compose

```bash
# From project root
docker-compose up --build
```

This starts:
- Backend at `http://localhost:8000`
- Frontend at `http://localhost:5173`

### Build Individual Images

```bash
# Backend
docker build -t task-manager-backend ./backend

# Frontend
docker build -t task-manager-frontend ./frontend
```

---

## 📬 Postman Collection

A complete Postman collection is included at `postman/task_manager.postman_collection.json`.

To use it:
1. Open Postman
2. Click **Import** → Upload File
3. Select `postman/task_manager.postman_collection.json`
4. Set variable `base_url` to `http://localhost:8000`
5. After login, copy the token and set it as variable `token`

The collection includes:
- Health check
- Register & Login
- Task CRUD (Create, List, Get, Update, Delete)
- Admin endpoints (Get Me, List Users)

---

## 🔧 Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | `sqlite:///./task_manager.db` | Database connection string |
| `SECRET_KEY` | `super-secret-key-change-in-production` | JWT signing secret |
| `ALGORITHM` | `HS256` | JWT algorithm |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `30` | Token expiration time |
| `CORS_ORIGINS` | `["http://localhost:5173"]` | Allowed origins |
| `LOG_LEVEL` | `INFO` | Logging level |

---

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) for details.

---

<div align="center">
  <sub>Built by <a href="https://github.com/VivekShukla04">Vivek Shukla</a></sub>
  <br/>
  <sub>FastAPI · React · JWT · RBAC</sub>
</div>
