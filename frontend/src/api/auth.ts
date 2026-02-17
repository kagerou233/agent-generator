/**
 * Authentication API service.
 */

import { apiClient, handleApiError } from "./client";
import {
  LoginRequest,
  LoginResponse,
  CurrentUserResponse,
  RegisterRequest,
  RegisterResponse,
  User,
} from "../types";

const AUTH_TOKEN_KEY = "auth_token";
const USER_KEY = "user";

export function getAuthToken(): string | null {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function setAuthToken(token: string): void {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
}

export function removeAuthToken(): void {
  localStorage.removeItem(AUTH_TOKEN_KEY);
}

export function getStoredUser(): User | null {
  const userStr = localStorage.getItem(USER_KEY);
  if (!userStr) {
    return null;
  }
  try {
    return JSON.parse(userStr) as User;
  } catch {
    return null;
  }
}

export function setStoredUser(user: User): void {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function removeStoredUser(): void {
  localStorage.removeItem(USER_KEY);
}

export async function login(credentials: LoginRequest): Promise<LoginResponse> {
  try {
    const response = await apiClient.post<LoginResponse>(
      "/api/auth/login",
      credentials,
    );
    const { user, token } = response.data;
    setAuthToken(token);
    setStoredUser(user);
    return response.data;
  } catch (error) {
    throw new Error(`登录失败: ${handleApiError(error)}`);
  }
}

export async function logout(): Promise<void> {
  try {
    const token = getAuthToken();
    if (token) {
      await apiClient.post("/api/auth/logout", undefined, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    }
  } catch (error) {
    console.error("Logout API call failed:", error);
  } finally {
    removeAuthToken();
    removeStoredUser();
  }
}

export async function getCurrentUser(): Promise<User> {
  const token = getAuthToken();
  if (!token) {
    throw new Error("未找到认证令牌");
  }

  try {
    const response = await apiClient.get<CurrentUserResponse>("/api/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const { user } = response.data;
    setStoredUser(user);
    return user;
  } catch (error) {
    removeAuthToken();
    removeStoredUser();
    throw new Error(`获取用户信息失败: ${handleApiError(error)}`);
  }
}

export function isAuthenticated(): boolean {
  return getAuthToken() !== null;
}

export async function register(
  request: RegisterRequest,
): Promise<RegisterResponse> {
  try {
    const response = await apiClient.post<RegisterResponse>(
      "/api/auth/register",
      request,
    );
    return response.data;
  } catch (error) {
    throw new Error(`注册失败: ${handleApiError(error)}`);
  }
}
