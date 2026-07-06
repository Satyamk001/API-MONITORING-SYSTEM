import { apiClient, ApiError } from '@/lib/apiClient';
import { ApiResponse, LoginResponseData, demoUsers } from '@/constants/demoData';

export const authService = {
  async login(username: string, password?: string): Promise<ApiResponse<LoginResponseData>> {
    try {
      return await apiClient<LoginResponseData>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
    } catch (error) {
      // Fallback to demo mode if backend is unreachable (status 0)
      if (error instanceof ApiError && error.status === 0) {
        console.warn('Backend unreachable. Falling back to demo mode for login.');
        const demoUser = demoUsers[username];
        if (demoUser) {
          // Simulate network delay
          await new Promise(resolve => setTimeout(resolve, 500));
          return {
            success: true,
            message: 'Demo login successful',
            statusCode: 200,
            timestamp: new Date().toISOString(),
            data: demoUser,
          };
        }
        throw new Error('Invalid demo identity handle or access secret');
      }
      throw error;
    }
  },

  async logout(): Promise<void> {
    try {
      await apiClient('/api/auth/logout', { method: 'GET' });
    } catch (error) {
      if (error instanceof ApiError && error.status === 0) {
        console.warn('Backend unreachable. Falling back to demo mode for logout.');
        return;
      }
      throw error;
    }
  },

  async getProfile(): Promise<ApiResponse<LoginResponseData>> {
    try {
      return await apiClient<LoginResponseData>('/api/auth/profile', { method: 'GET' });
    } catch (error) {
      if (error instanceof ApiError && error.status === 0) {
        // In demo mode, simulate checking local storage
        const saved = localStorage.getItem('demo_user');
        if (saved) {
          return {
            success: true,
            message: 'Profile retrieved',
            statusCode: 200,
            timestamp: new Date().toISOString(),
            data: JSON.parse(saved),
          };
        }
        throw new ApiError(401, 'No demo session found');
      }
      throw error;
    }
  },

  async changePassword(currentPassword?: string, newPassword?: string): Promise<ApiResponse<null>> {
    try {
      return await apiClient<null>('/api/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
    } catch (error) {
      if (error instanceof ApiError && error.status === 0) {
        console.warn('Backend unreachable. Demo mode password change not supported.');
        throw new Error('Password change not supported in demo mode');
      }
      throw error;
    }
  },
};
