from fastapi import APIRouter, Depends
from app.core.database import get_db
from app.core.dependencies import get_current_user, require_role
from app.models.user import User
from app.crud.user import get_all_users
from app.schemas.user import UserResponse
from sqlalchemy.orm import Session
from typing import List

router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get(
    "/users",
    response_model=List[UserResponse],
    summary="List all users (Admin only)",
)
def list_users(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("admin")),
):
    users = get_all_users(db)
    return [UserResponse.model_validate(u) for u in users]


@router.get(
    "/me",
    response_model=UserResponse,
    summary="Get current user profile",
)
def get_me(
    current_user: User = Depends(get_current_user),
):
    return UserResponse.model_validate(current_user)
