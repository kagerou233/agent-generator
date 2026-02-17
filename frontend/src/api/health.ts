/**
 * Health check API service.
 */

import { apiClient, handleApiError } from "./client";

export interface HealthResponse {
  status: string;
}

export async function checkHealth(): Promise<HealthResponse> {
  try {
    const response = await apiClient.get<HealthResponse>("/api/health");
    return response.data;
  } catch (error) {
    throw new Error(`健康检查失败: ${handleApiError(error)}`);
  }
}
