from datetime import timedelta
from typing import Optional

from sqlalchemy.orm import Session
from app.infrastructure.repositories.user_repository import UserRepository
from app.core import security
from app.core.config import settings
from app.infrastructure.models.user import User

# [Feature: System] [Ticket: PAD-SYS-000-BE-T03]

class AuthService:
    def __init__(self, db: Session):
        self.user_repo = UserRepository(db)

    def authenticate_user(self, email: str, password: str) -> Optional[User]:
        user = self.user_repo.get_by_email(email)
        if not user:
            return None
        if not security.verify_password(password, user.password_hash):
            return None
        return user

    def create_token_for_user(self, user: User) -> dict:
        access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = security.create_access_token(
            data={"sub": user.email}, expires_delta=access_token_expires
        )
        return {"access_token": access_token, "token_type": "bearer"}
