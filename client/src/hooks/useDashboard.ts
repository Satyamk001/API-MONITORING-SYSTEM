import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/app/auth/AuthContext';
import { analyticsService } from '@/services/analyticsService';
import { dashboardResponse } from '@/constants/demoData';

export function useDashboard() {
  const { isDemoMode } = useAuth();

  return useQuery({
    queryKey: ['dashboard', isDemoMode],
    queryFn: async () => {
      if (isDemoMode) {
        return dashboardResponse.data;
      }
      const response = await analyticsService.getDashboard();
      return response.data;
    },
  });
}
