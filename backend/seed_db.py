import sys
import os

# Ensure backend directory is in python path
sys.path.append(os.path.dirname(__file__))

from app.core.db import SessionLocal
from app.infrastructure.models.user import User
from app.core.security import get_password_hash

# [Feature: System] [Ticket: PAD-SYS-000-BE-T03]

def seed_users():
    db = SessionLocal()
    try:
        user_email = "test@example.com"
        existing_user = db.query(User).filter(User.email == user_email).first()
        if existing_user:
            print(f"User {user_email} already exists.")
            return

        user = User(
            email=user_email,
            password_hash=get_password_hash("password"),
            role="MEMBER"
        )
        db.add(user)
        db.commit()
        print(f"User {user_email} created successfully.")
    except Exception:
        import traceback
        traceback.print_exc()
    finally:
        db.close()

if __name__ == "__main__":
    seed_users()
