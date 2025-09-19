import { useSolana } from '@/components/solana/use-solana'
import { useMemo } from 'react'
import { getSoldapplearngillProgramId } from '@project/anchor'

export function useSoldapplearngillProgramId() {
  const { cluster } = useSolana()
  return useMemo(() => getSoldapplearngillProgramId(cluster.id), [cluster])
}
