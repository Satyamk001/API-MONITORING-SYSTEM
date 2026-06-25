import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/app/auth/AuthContext';
import { liveTrafficService, LiveTrafficFilters } from '@/services/liveTrafficService';

export function useLiveTraffic(clientId?: string, filters?: LiveTrafficFilters) {
  const { isDemoMode } = useAuth();

  return useQuery({
    queryKey: ['live-traffic', isDemoMode, clientId, filters],
    queryFn: async () => {
      if (isDemoMode) {
        // Return mock data for demo mode
        return {
          events: [],
          total: 0,
          limit: filters?.limit || 50,
          page: filters?.page || 1,
          totalPages: 1
        };
      }
      const response = await liveTrafficService.getEvents(clientId, filters);
      return response.data;
    },
    refetchInterval: 5000, // Poll every 5 seconds
  });
}
