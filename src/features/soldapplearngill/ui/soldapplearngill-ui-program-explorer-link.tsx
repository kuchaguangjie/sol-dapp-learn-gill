import { AppExplorerLink } from '@/components/app-explorer-link'
import { ellipsify } from '@wallet-ui/react'

import { useSoldapplearngillProgramId } from '@/features/soldapplearngill/data-access/use-soldapplearngill-program-id'

export function SoldapplearngillUiProgramExplorerLink() {
  const programId = useSoldapplearngillProgramId()

  return <AppExplorerLink address={programId.toString()} label={ellipsify(programId.toString())} />
}
