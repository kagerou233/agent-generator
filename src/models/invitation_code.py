"""Invitation code database model."""

from sqlalchemy import Column, String, Boolean
from .base import Base


class InvitationCodeModel(Base):
    """Invitation code database model."""

    __tablename__ = "invitation_codes"

    code = Column(String, primary_key=True, index=True)
    role = Column(String, nullable=False)  # 'teacher' or 'student'
    created_by = Column(String, nullable=False)
    created_at = Column(String, nullable=False)
    expires_at = Column(String, nullable=False)
    is_used = Column(Boolean, default=False, nullable=False)
    used_by = Column(String, nullable=True)
    used_at = Column(String, nullable=True)
