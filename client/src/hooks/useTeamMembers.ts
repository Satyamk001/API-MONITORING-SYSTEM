import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/app/auth/AuthContext';
import { clientService } from '@/services/clientService';
import { usersResponse } from '@/constants/demoData';

export function useTeamMembers(clientId: string | undefined) {
  const { isDemoMode } = useAuth();

  return useQuery({
    queryKey: ['teamMembers', clientId, isDemoMode],
    queryFn: async () => {
      if (isDemoMode) {
        return usersResponse.data;
      }
      if (!clientId) throw new Error('Client ID is required');
      const response = await clientService.getClientUsers(clientId);
      return response.data;
    },
    enabled: isDemoMode || !!clientId,
  });
}
