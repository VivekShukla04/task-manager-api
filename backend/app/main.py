from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.core.config import settings
from app.core.database import init_db, seed_admin
from app.core.logging import logger
from app.api.v1 import router as v1_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info(f"Starting {settings.APP_NAME}...")
    init_db()
    logger.info("Database initialized")
    seed_admin()
    logger.info("Admin user seeded")
    yield
    logger.info(f"Shutting down {settings.APP_NAME}...")


app = FastAPI(
    title=settings.APP_NAME,
    description="""
    Task Manager API with Authentication and Role-Based Access Control.
    
    ## Features
    - User Registration & Login with JWT
    - Role-Based Access Control (Admin, User)
    - Full CRUD for Tasks
    - Request Validation with Pydantic
    - API Versioning (v1)
    - Swagger Documentation
    - CORS Enabled
    
    ## Auth Flow
    1. Register or Login to get a JWT token
    2. Use the token in the Authorize button (top-right)
    3. Access protected endpoints
    
    ## Roles
    - **admin**: Can view/edit all tasks, manage users
    - **user**: Can only view/edit own tasks
    """,
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
    contact={
        "name": "Vivek Shukla",
        "url": "https://github.com/VivekShukla04",
    },
    license_info={
        "name": "MIT",
        "url": "https://opensource.org/licenses/MIT",
    },
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(v1_router)


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled error: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error", "error_code": "INTERNAL_ERROR"},
    )
