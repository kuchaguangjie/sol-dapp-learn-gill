import { ReactNode } from 'react'

import { useSoldapplearngillProgram } from '@/features/soldapplearngill/data-access/use-soldapplearngill-program'

export function SoldapplearngillUiProgramGuard({ children }: { children: ReactNode }) {
  const programAccountQuery = useSoldapplearngillProgram()

  if (programAccountQuery.isLoading) {
    return <span className="loading loading-spinner loading-lg"></span>
  }

  if (!programAccountQuery.data?.value) {
    return (
      <div className="alert alert-info flex justify-center">
        <span>Program account not found. Make sure you have deployed the program and are on the correct cluster.</span>
      </div>
    )
  }

  return children
}
