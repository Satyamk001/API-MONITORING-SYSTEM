import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/app/auth/AuthContext';
import { clientService } from '@/services/clientService';
import { demoApiKeysResponse } from '@/constants/demoData';

export function useApiKeys(clientId: string | undefined) {
  const { isDemoMode } = useAuth();

  return useQuery({
    queryKey: ['apiKeys', clientId, isDemoMode],
    queryFn: async () => {
      if (isDemoMode) {
        return demoApiKeysResponse.data;
      }
      if (!clientId) throw new Error('Client ID is required');
      const response = await clientService.getApiKeys(clientId);
      return response.data;
    },
    enabled: isDemoMode || !!clientId,
  });
}
