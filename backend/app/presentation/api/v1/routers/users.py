from typing import Annotated
from fastapi import APIRouter, Depends
from app.infrastructure.models.user import User
from app.presentation.schemas.user import UserResponse
from app.presentation.api.deps import get_current_user

# [Feature: System] [Ticket: PAD-SYS-000-BE-T03]

router = APIRouter()

@router.get("/me", response_model=UserResponse)
def read_users_me(
    current_user: Annotated[User, Depends(get_current_user)]
):
    return current_user
