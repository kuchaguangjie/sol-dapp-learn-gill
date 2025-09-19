import { useSolana } from '@/components/solana/use-solana'
import { useQuery } from '@tanstack/react-query'
import { getSoldapplearngillProgramAccounts } from '@project/anchor'
import { useSoldapplearngillAccountsQueryKey } from './use-soldapplearngill-accounts-query-key'

export function useSoldapplearngillAccountsQuery() {
  const { client } = useSolana()

  return useQuery({
    queryKey: useSoldapplearngillAccountsQueryKey(),
    queryFn: async () => await getSoldapplearngillProgramAccounts(client.rpc),
  })
}
