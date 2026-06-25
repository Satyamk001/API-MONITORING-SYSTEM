import { apiClient, ApiError } from '@/lib/apiClient';
import { ApiResponse } from '@/constants/demoData';

export interface LiveTrafficEvent {
  timestamp: string;
  method: string;
  endpoint: string;
  statusCode: number;
  latencyMs: number;
  ip: string;
  serviceName: string;
}

export interface LiveTrafficResponseData {
  events: LiveTrafficEvent[];
  total: number;
  limit: number;
  page: number;
  totalPages: number;
}

export interface LiveTrafficFilters {
  endpoint?: string;
  serviceName?: string;
  ip?: string;
  method?: string;
  statusCode?: string;
  limit?: number;
  page?: number;
  startTime?: string;
  endTime?: string;
}

export const liveTrafficService = {
  async getEvents(clientId?: string, filters?: LiveTrafficFilters): Promise<ApiResponse<LiveTrafficResponseData>> {
    try {
      const params = new URLSearchParams();
      if (clientId) params.append('clientId', clientId);
      if (filters?.endpoint) params.append('endpoint', filters.endpoint);
      if (filters?.serviceName) params.append('serviceName', filters.serviceName);
      if (filters?.ip) params.append('ip', filters.ip);
      if (filters?.method) params.append('method', filters.method);
      if (filters?.statusCode) params.append('statusCode', filters.statusCode);
      if (filters?.limit) params.append('limit', filters.limit.toString());
      if (filters?.page) params.append('page', filters.page.toString());
      
      // Need to convert local datetime-local format back to ISO or epoch before sending, 
      // but the backend accepts ISO strings nicely.
      if (filters?.startTime) {
        params.append('startTime', new Date(filters.startTime).toISOString());
      }
      if (filters?.endTime) {
        params.append('endTime', new Date(filters.endTime).toISOString());
      }
      
      const queryString = params.toString() ? `?${params.toString()}` : '';
      return await apiClient<LiveTrafficResponseData>(`/api/analytics/live-traffic${queryString}`, { method: 'GET' });
    } catch (error) {
      if (error instanceof ApiError && error.status === 0) {
        console.warn('Backend unreachable for live traffic data.');
        throw error;
      }
      throw error;
    }
  },
};
