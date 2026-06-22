import { ApiResponse } from '@/constants/demoData';

const BASE_URL = 'http://localhost:5000';

export class ApiError extends Error {
  public errors?: string[];

  constructor(public status: number, message: string, errors?: string[]) {
    super(message);
    this.name = 'ApiError';
    this.errors = errors;
  }
}

export async function apiClient<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  const url = `${BASE_URL}${endpoint}`;
  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include',
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      let errors;
      if (data?.error) {
        errors = Array.isArray(data.error) ? data.error : [data.error];
      }
      throw new ApiError(response.status, data?.message || `HTTP error ${response.status}`, errors);
    }

    return data as ApiResponse<T>;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    // This is typically a network error (e.g., backend offline)
    throw new ApiError(0, 'Backend is currently offline or unreachable');
  }
}
