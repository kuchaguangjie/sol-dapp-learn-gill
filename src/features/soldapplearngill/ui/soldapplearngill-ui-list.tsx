import { SoldapplearngillUiCard } from './soldapplearngill-ui-card'
import { useSoldapplearngillAccountsQuery } from '@/features/soldapplearngill/data-access/use-soldapplearngill-accounts-query'

export function SoldapplearngillUiList() {
  const soldapplearngillAccountsQuery = useSoldapplearngillAccountsQuery()

  if (soldapplearngillAccountsQuery.isLoading) {
    return <span className="loading loading-spinner loading-lg"></span>
  }

  if (!soldapplearngillAccountsQuery.data?.length) {
    return (
      <div className="text-center">
        <h2 className={'text-2xl'}>No accounts</h2>
        No accounts found. Initialize one to get started.
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      {soldapplearngillAccountsQuery.data?.map((soldapplearngill) => (
        <SoldapplearngillUiCard key={soldapplearngill.address} soldapplearngill={soldapplearngill} />
      ))}
    </div>
  )
}
