import { apiClient } from '@/lib/apiClient';
import { ApiResponse, LoginResponseData, ClientData } from '@/constants/demoData';

export const clientService = {
  async getClients(): Promise<ApiResponse<ClientData[]>> {
    return await apiClient<ClientData[]>('/api/admin/clients', { method: 'GET' });
  },

  async getClient(clientId: string): Promise<ApiResponse<ClientData>> {
    return await apiClient<ClientData>(`/api/admin/clients/${clientId}`, { method: 'GET' });
  },

  async getClientUsers(clientId: string): Promise<ApiResponse<LoginResponseData[]>> {
    return await apiClient<LoginResponseData[]>(`/api/admin/clients/${clientId}/users`, { method: 'GET' });
  },

  async createClient(data: { name: string; email: string; description?: string; website?: string }): Promise<ApiResponse<ClientData>> {
    return await apiClient<ClientData>('/api/admin/clients/onboard', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async createClientUser(clientId: string, data: { username: string; email: string; password: string; role?: string }): Promise<ApiResponse<LoginResponseData>> {
    return await apiClient<LoginResponseData>(`/api/admin/clients/${clientId}/users`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async getApiKeys(clientId: string): Promise<ApiResponse<any[]>> {
    return await apiClient<any[]>(`/api/admin/clients/${clientId}/api/keys`, { method: 'GET' });
  },

  async createApiKey(clientId: string, data: { name: string; environment?: string; description?: string }): Promise<ApiResponse<any>> {
    return await apiClient<any>(`/api/admin/clients/${clientId}/api/keys`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};
