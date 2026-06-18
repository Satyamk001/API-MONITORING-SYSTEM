import { apiClient, ApiError } from '@/lib/apiClient';
import { ApiResponse, LoginResponseData, ClientData, usersResponse, clientsResponse } from '@/constants/demoData';

export const clientService = {
  async getClients(): Promise<ApiResponse<ClientData[]>> {
    try {
      // NOTE: Backend endpoint does not exist yet. Using demo data unconditionally for now.
      // return await apiClient<ClientData[]>('/api/admin/clients', { method: 'GET' });
      await new Promise(resolve => setTimeout(resolve, 500));
      return clientsResponse;
    } catch (error) {
      if (error instanceof ApiError && error.status === 0) {
        console.warn('Backend unreachable. Falling back to demo mode for clients.');
        return clientsResponse;
      }
      throw error;
    }
  },

  async getClientUsers(clientId: string): Promise<ApiResponse<LoginResponseData[]>> {
    try {
      // NOTE: Backend endpoint does not exist yet for list users. Using demo data unconditionally for now.
      // return await apiClient<LoginResponseData[]>(`/api/admin/clients/${clientId}/users`, { method: 'GET' });
      await new Promise(resolve => setTimeout(resolve, 500));
      return usersResponse;
    } catch (error) {
      if (error instanceof ApiError && error.status === 0) {
        console.warn('Backend unreachable. Falling back to demo mode for users.');
        return usersResponse;
      }
      throw error;
    }
  },
};
