import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';

/**
 * Payment method stays hidden until the backend reports a configured TEST
 * secret. This keeps the existing checkout untouched until payments are ready.
 */
export default function usePaystackConfig() {
  const query = useQuery({
    queryKey: ['paystack', 'config'],
    queryFn: () => api('/payments/paystack/config').then((res) => res.data ?? {}),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
  return { enabled: query.data?.enabled === true, mode: query.data?.mode ?? 'test' };
}
