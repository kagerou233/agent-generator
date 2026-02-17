"""User manager."""

import uuid
from datetime import datetime
from typing import Optional
from passlib.context import CryptContext
from sqlalchemy.orm import Session
from models.user import UserModel
from models.invitation_code import InvitationCodeModel
from schemas.user import User


pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class UserAlreadyExistsError(Exception):
    """User already exists error."""
    pass


class UserNotFoundError(Exception):
    """User not found error."""
    pass


class UserManager:
    """User manager."""

    def __init__(self, db: Session):
        self.db = db

    def hash_password(self, password: str) -> str:
        """Hash a password."""
        return pwd_context.hash(password)

    def verify_password(self, plain_password: str, hashed_password: str) -> bool:
        """Verify a password."""
        return pwd_context.verify(plain_password, hashed_password)

    def create_user(
        self,
        username: str,
        password: str,
        role: str,
        display_name: str = None,
        email: str = None,
    ) -> User:
        """Create a new user."""
        # Check if user exists
        existing = self.db.query(UserModel).filter(UserModel.username == username).first()
        if existing:
            raise UserAlreadyExistsError(f"User '{username}' already exists")

        # Create user
        user_id = str(uuid.uuid4())
        password_hash = self.hash_password(password)
        created_at = datetime.utcnow().isoformat()

        user_model = UserModel(
            user_id=user_id,
            username=username,
            password_hash=password_hash,
            role=role,
            created_at=created_at,
        )

        self.db.add(user_model)
        self.db.commit()
        self.db.refresh(user_model)

        return User(
            user_id=user_model.user_id,
            username=user_model.username,
            role=user_model.role,
            created_at=user_model.created_at,
        )

    def get_user_by_username(self, username: str) -> Optional[UserModel]:
        """Get user by username."""
        return self.db.query(UserModel).filter(UserModel.username == username).first()

    def get_user_by_id(self, user_id: str) -> User:
        """Get user by ID."""
        user_model = self.db.query(UserModel).filter(UserModel.user_id == user_id).first()
        if not user_model:
            raise UserNotFoundError(f"User with id '{user_id}' not found")
        
        return User(
            user_id=user_model.user_id,
            username=user_model.username,
            role=user_model.role,
            created_at=user_model.created_at,
        )

    def verify_invitation_code(self, code: str, role: str) -> bool:
        """Verify invitation code."""
        invitation = (
            self.db.query(InvitationCodeModel)
            .filter(InvitationCodeModel.code == code)
            .first()
        )
        
        if not invitation:
            return False
        
        if invitation.is_used:
            return False
        
        if invitation.role != role:
            return False
        
        # Check expiration
        expires_at = datetime.fromisoformat(invitation.expires_at)
        if datetime.utcnow() > expires_at:
            return False
        
        # Mark as used
        invitation.is_used = True
        invitation.used_at = datetime.utcnow().isoformat()
        self.db.commit()
        
        return True
