import { apiClient, ApiError } from '@/lib/apiClient';
import { ApiResponse, DashboardResponseData, dashboardResponse } from '@/constants/demoData';

export const analyticsService = {
  async getDashboard(clientId?: string, startTime?: number, endTime?: number): Promise<ApiResponse<DashboardResponseData>> {
    try {
      const params = new URLSearchParams();
      if (clientId) params.append('clientId', clientId);
      if (startTime) params.append('startTime', startTime.toString());
      if (endTime) params.append('endTime', endTime.toString());
      
      const queryString = params.toString() ? `?${params.toString()}` : '';
      return await apiClient<DashboardResponseData>(`/api/analytics/dashboard${queryString}`, { method: 'GET' });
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
