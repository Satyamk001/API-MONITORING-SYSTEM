import { apiClient, ApiError } from '@/lib/apiClient';
import { ApiResponse, DashboardResponseData, dashboardResponse } from '@/constants/demoData';

export const analyticsService = {
  async getDashboard(clientId?: string): Promise<ApiResponse<DashboardResponseData>> {
    try {
      const params = clientId ? `?clientId=${clientId}` : '';
      return await apiClient<DashboardResponseData>(`/api/analytics/dashboard${params}`, { method: 'GET' });
    } catch (error) {
      if (error instanceof ApiError && error.status === 0) {
        console.warn('Backend unreachable. Falling back to demo mode for dashboard data.');
        await new Promise(resolve => setTimeout(resolve, 600)); // Network delay
        return dashboardResponse;
      }
      throw error;
    }
  },
};
