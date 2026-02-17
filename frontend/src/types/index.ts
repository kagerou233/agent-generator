/**
 * TypeScript type definitions for the application.
 */

// ============================================================================
// User & Authentication Types
// ============================================================================

export interface User {
  id: string;
  username: string;
  role: "admin" | "teacher" | "student";
  created_at: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  role: "admin" | "teacher" | "student";
  invitation_code?: string;
  admin_token?: string;
}

export interface RegisterResponse {
  user: User;
  message: string;
}

export interface CurrentUserResponse {
  user: User;
}

export interface GenerateRegistrationInvitationCodeRequest {
  role: "teacher" | "student";
  expires_in_days: number;
}

export interface RegistrationInvitationCodeInfo {
  code: string;
  role: string;
  created_by: string;
  created_at: string;
  expires_at: string;
  is_used: boolean;
}

export interface RegistrationInvitationCodeListResponse {
  codes: RegistrationInvitationCodeInfo[];
}

// ============================================================================
// Profile Types
// ============================================================================

export interface Profile {
  id: string;
  name: string;
  description?: string;
  owner_id: string;
  created_at: string;
  updated_at: string;
}

// ============================================================================
// Session Types
// ============================================================================

export interface Session {
  id: string;
  profile_id: string;
  user_id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ErrorResponse {
  detail: string;
}
