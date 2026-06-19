import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/app/auth/AuthContext';
import { analyticsService } from '@/services/analyticsService';
import { dashboardResponse } from '@/constants/demoData';

export function useDashboard(clientId?: string) {
  const { isDemoMode } = useAuth();

  return useQuery({
    queryKey: ['dashboard', isDemoMode, clientId],
    queryFn: async () => {
      if (isDemoMode) {
        return dashboardResponse.data;
      }
      const response = await analyticsService.getDashboard(clientId);
      return response.data;
    },
  });
}
