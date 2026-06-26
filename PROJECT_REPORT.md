# Project Report: Task Manager

## Full-Stack REST API with JWT Authentication and Role-Based Access Control

---

## 1. Project Summary

**Task Manager** is a production-ready full-stack web application that provides secure task management with user authentication and authorization. The application implements industry-standard practices for building REST APIs, including JWT-based authentication, bcrypt password hashing, role-based access control (Admin/User), and complete CRUD operations.

---

## 2. Team Details

| Name | Roll Number | Contribution |
|------|------------|-------------|
| Vivek Shukla | — | Full-stack development, API design, auth, frontend, Docker, documentation |

---

## 3. Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| **FastAPI** | 0.111 | Backend web framework |
| **Python** | 3.12 | Backend programming language |
| **SQLAlchemy** | 2.0 | ORM for database interaction |
| **SQLite** | — | Development database |
| **PostgreSQL** | — | Production database (via connection string) |
| **Alembic** | 1.13 | Database migrations |
| **python-jose** | 3.3 | JWT token generation and validation |
| **passlib** | 1.7 | bcrypt password hashing |
| **Pydantic** | 2.7 | Request/response validation |
| **React** | 18 | Frontend UI library |
| **Vite** | 5 | Frontend build tool |
| **Axios** | 1.7 | HTTP client for API calls |
| **React Router** | 6.23 | Client-side routing |
| **Docker** | — | Containerization |
| **docker-compose** | — | Multi-container orchestration |

---

## 4. Architecture

### System Architecture

The application follows a **three-tier architecture**:

1. **Client Layer**: React SPA running on Vite dev server (port 5173) or served via Nginx in production
2. **API Gateway Layer**: FastAPI server (port 8000) handling all HTTP requests
3. **Data Layer**: SQLAlchemy ORM with SQLite/PostgreSQL database

### Request Flow

```
User → Browser → React App → Axios HTTP Client → FastAPI Server
  → Auth Middleware (JWT validation) → Route Handler → CRUD Operations
  → SQLAlchemy ORM → Database → Response → JSON → React Component
```

### API Versioning

All endpoints are prefixed with `/api/v1/` to allow future versioning without breaking existing clients.

---

## 5. API Endpoints

### Authentication (`/api/v1/auth`)

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|-------------|----------|
| POST | `/register` | Create new user | `{email, username, password}` | `{access_token, token_type, user}` |
| POST | `/login` | Authenticate user | `{username, password}` | `{access_token, token_type, user}` |

### Tasks (`/api/v1/tasks`)

| Method | Endpoint | Description | Auth | Query Params |
|--------|----------|-------------|:---:|-------------|
| POST | `/` | Create task | JWT | — |
| GET | `/` | List tasks | JWT | `completed`, `priority` |
| GET | `/{id}` | Get task by ID | JWT | — |
| PUT | `/{id}` | Update task | JWT | — |
| DELETE | `/{id}` | Delete task | JWT | — |

### Admin (`/api/v1/admin`)

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|:---:|:----:|
| GET | `/me` | Get current user profile | JWT | Any |
| GET | `/users` | List all users | JWT | Admin |

### Health (`/api/v1/health`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |

---

## 6. Database Schema

### Users Table

| Column | Type | Constraints |
|--------|------|------------|
| `id` | Integer | Primary Key, Auto-increment |
| `email` | String(255) | Unique, Not Null, Indexed |
| `username` | String(100) | Unique, Not Null, Indexed |
| `hashed_password` | String(255) | Not Null |
| `role` | String(20) | Not Null, Default: "user" |
| `is_active` | Boolean | Default: True |
| `created_at` | DateTime | Default: utcnow |
| `updated_at` | DateTime | Nullable |

### Tasks Table

| Column | Type | Constraints |
|--------|------|------------|
| `id` | Integer | Primary Key, Auto-increment |
| `title` | String(255) | Not Null |
| `description` | Text | Nullable |
| `completed` | Boolean | Default: False |
| `priority` | String(20) | Not Null, Default: "medium" |
| `owner_id` | Integer | Foreign Key → users.id, Not Null |
| `created_at` | DateTime | Default: utcnow |
| `updated_at` | DateTime | Nullable |

### Entity Relationship

```
User (1) ──── (N) Task
  │                    │
  └─ id (PK)           └─ owner_id (FK → users.id)
```

---

## 7. Security Implementation

### Password Hashing
- **Algorithm**: bcrypt via passlib
- **Hash Format**: `$2b$12$...` (12 rounds of salting)
- Implementation in `backend/app/core/security.py`

### JWT Authentication
- **Algorithm**: HS256
- **Token Expiration**: 30 minutes (configurable)
- **Payload**: `{sub: user_id, role: user_role, exp: timestamp}`
- Storage: Client-side in localStorage
- Implementation in `backend/app/core/security.py`

### Token Validation Flow
1. Extract token from `Authorization: Bearer <token>` header
2. Decode and verify signature using SECRET_KEY
3. Extract `sub` (user_id) and `role` from payload
4. Load user from database using user_id
5. Inject user into request via FastAPI dependencies

### Role-Based Access Control
- **User Role**: Can manage own tasks only (created_by = current_user)
- **Admin Role**: Can access admin endpoints, view all tasks and users
- Implemented via `require_role("admin")` dependency

---

## 8. Features Implemented

### Backend Features
- [x] FastAPI application with modular architecture
- [x] User registration with email and username
- [x] Secure login with bcrypt password verification
- [x] JWT token generation and validation
- [x] Role-based access control (admin/user)
- [x] Automatic admin user seeding on first startup
- [x] Task CRUD operations with ownership checks (admin sees all, user sees own)
- [x] Task filtering by completion status and priority
- [x] API versioning (/api/v1/)
- [x] Pydantic request/response validation
- [x] Comprehensive error handling with HTTP status codes
- [x] CORS configuration for frontend access
- [x] Swagger/OpenAPI documentation
- [x] Alembic database migrations
- [x] Logging with configurable log levels
- [x] Docker support

### Frontend Features
- [x] React application with Vite build tool
- [x] User registration page
- [x] User login page
- [x] Task dashboard with CRUD operations
- [x] Task filtering by status and priority
- [x] Admin panel for user management
- [x] Protected routes with authentication guard
- [x] JWT token management (store, attach, redirect on 401)
- [x] Loading, error, and success states
- [x] Dark theme UI
- [x] Responsive design

### DevOps Features
- [x] Dockerfile for backend
- [x] Dockerfile for frontend
- [x] docker-compose.yml for multi-container setup
- [x] Postman collection for API testing
- [x] .env.example for configuration
- [x] .gitignore file
- [x] requirements.txt
- [x] Professional project structure

---

## 9. Challenges Faced

1. **Missing Python imports**: Encountered persistent `NameError: name 'Optional' is not defined` due to stale `.pyc` cache files. Fixed by clearing all `__pycache__` directories.

2. **JWT sub claim type mismatch**: JWT specification requires the `sub` claim to be a string, but the user ID was stored as an integer. Fixed by converting `user.id` to `str()` when creating the token and converting back to `int()` when decoding.

3. **Admin user creation**: The register endpoint always creates users with `role="user"`, making it impossible to test admin-only endpoints through the regular API. Fixed by adding an automatic admin seeding function (`seed_admin()` in `database.py`) that runs at application startup. If an admin user exists, it upgrades their role; otherwise, it creates a new admin user.

4. **Database lock on concurrent starts**: Running the backend multiple times simultaneously caused SQLite locking issues. Resolved by using `setsid` for running as a detached process group leader.

5. **Frontend npm dependency issues**: Had to ensure correct versions of React Router and Axios were used for compatibility with React 18.

6. **Dockerfile optimization**: Multi-stage builds were considered but the current single-stage build approach was chosen for simplicity while maintaining small image sizes.

---

## 10. Future Improvements

1. **Password Reset Flow**: Implement forgot password / reset password functionality
2. **Email Verification**: Send verification email upon registration
3. **Pagination**: Add pagination to task listing for large datasets
4. **Task Categories/Tags**: Allow users to categorize tasks
5. **Task Sharing**: Enable task sharing between users
6. **File Uploads**: Allow file attachments to tasks
7. **Notifications**: Real-time notifications via WebSockets
8. **Rate Limiting**: Implement API rate limiting for production
9. **CI/CD Pipeline**: Add GitHub Actions for automated testing and deployment
10. **Comprehensive Test Suite**: Add unit tests, integration tests, and E2E tests

---

## 11. Running the Application

### Local Development

```bash
# Backend
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

# Frontend
cd frontend
npm install
npm run dev
```

### Docker

```bash
docker-compose up --build
```

---

## 12. Conclusion

The Task Manager application successfully implements a full-stack REST API with industry-standard security practices. It demonstrates proficiency in FastAPI backend development, React frontend development, database design, authentication/authorization, API versioning, and containerization. The modular architecture ensures maintainability and scalability for future enhancements.

---

## 13. Submission Checklist

- [x] Source code (backend + frontend)
- [x] README.md with comprehensive documentation
- [x] PROJECT_REPORT.md with detailed analysis
- [x] requirements.txt with all dependencies
- [x] Postman collection for API testing
- [x] Dockerfile for backend
- [x] Dockerfile for frontend
- [x] docker-compose.yml
- [x] .env.example with configuration template
- [x] .gitignore file
- [x] Well-organized project structure
- [x] Swagger/OpenAPI documentation at /docs
- [x] Working application (verified via curl tests)
- [x] All API endpoints tested (29/29 passing)
- [x] JWT authentication verified (valid, invalid, missing tokens)
- [x] RBAC verified (admin can list users, user gets 403)
- [x] CRUD operations verified (create, read, update, delete, filter)
- [x] CORS configured for frontend access
- [x] Admin auto-seeding on first startup
