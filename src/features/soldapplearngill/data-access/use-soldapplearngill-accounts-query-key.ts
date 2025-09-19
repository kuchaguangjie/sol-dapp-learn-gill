import { useSolana } from '@/components/solana/use-solana'

export function useSoldapplearngillAccountsQueryKey() {
  const { cluster } = useSolana()

  return ['soldapplearngill', 'accounts', { cluster }]
}
