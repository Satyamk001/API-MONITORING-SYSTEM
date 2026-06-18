import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/app/auth/AuthContext';
import { clientService } from '@/services/clientService';
import { clientsResponse } from '@/constants/demoData';

export function useOrganizations() {
  const { isDemoMode } = useAuth();

  return useQuery({
    queryKey: ['organizations', isDemoMode],
    queryFn: async () => {
      if (isDemoMode) {
        return clientsResponse.data;
      }
      const response = await clientService.getClients();
      return response.data;
    },
  });
}
