"""Dependencies for FastAPI."""

from typing import Annotated
from fastapi import Depends
from sqlalchemy.orm import Session
from core.database import get_db
from utils.user_manager import UserManager


def get_user_manager(db: Session = Depends(get_db)) -> UserManager:
    """Get user manager dependency."""
    return UserManager(db)


UserManagerDep = Annotated[UserManager, Depends(get_user_manager)]
