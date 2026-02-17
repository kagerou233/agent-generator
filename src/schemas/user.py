"""User schemas."""

from typing import Optional
from pydantic import BaseModel


class LoginRequest(BaseModel):
    """Login request schema."""
    username: str
    password: str


class RegisterRequest(BaseModel):
    """Register request schema."""
    username: str
    password: str
    role: str  # 'admin', 'teacher', or 'student'
    invitation_code: Optional[str] = None
    admin_token: Optional[str] = None
    display_name: Optional[str] = None
    email: Optional[str] = None


class User(BaseModel):
    """User schema."""
    user_id: str
    username: str
    role: str
    created_at: str

    class Config:
        from_attributes = True


class LoginResponse(BaseModel):
    """Login response schema."""
    user: dict
    token: str


class CurrentUserResponse(BaseModel):
    """Current user response schema."""
    user: dict
