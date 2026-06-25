import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/app/auth/AuthContext';
import { analyticsService } from '@/services/analyticsService';
import { dashboardResponse } from '@/constants/demoData';
import { useTimeWindow } from '@/app/TimeWindowContext';

export function useDashboard(clientId?: string) {
  const { isDemoMode } = useAuth();
  const { startTime, endTime } = useTimeWindow();

  return useQuery({
    queryKey: ['dashboard', isDemoMode, clientId, startTime, endTime],
    queryFn: async () => {
      if (isDemoMode) {
        return dashboardResponse.data;
      }
      const response = await analyticsService.getDashboard(clientId, startTime, endTime);
      return response.data;
    },
  });
}
