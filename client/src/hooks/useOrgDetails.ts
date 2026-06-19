import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/app/auth/AuthContext';
import { clientService } from '@/services/clientService';
import { demoOrgDetailResponse } from '@/constants/demoData';

export function useOrgDetails(clientId: string | undefined) {
  const { isDemoMode } = useAuth();

  return useQuery({
    queryKey: ['orgDetails', clientId, isDemoMode],
    queryFn: async () => {
      if (isDemoMode) {
        return demoOrgDetailResponse.data;
      }
      if (!clientId) throw new Error('Client ID is required');
      const response = await clientService.getClient(clientId);
      return response.data;
    },
    enabled: isDemoMode || !!clientId,
  });
}
