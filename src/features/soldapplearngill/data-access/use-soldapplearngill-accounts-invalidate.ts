import { useQueryClient } from '@tanstack/react-query'
import { useSoldapplearngillAccountsQueryKey } from './use-soldapplearngill-accounts-query-key'

export function useSoldapplearngillAccountsInvalidate() {
  const queryClient = useQueryClient()
  const queryKey = useSoldapplearngillAccountsQueryKey()

  return () => queryClient.invalidateQueries({ queryKey })
}
