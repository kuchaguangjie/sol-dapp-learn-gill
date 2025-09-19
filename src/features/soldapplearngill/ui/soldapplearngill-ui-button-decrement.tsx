import { SoldapplearngillAccount } from '@project/anchor'
import { Button } from '@/components/ui/button'

import { useSoldapplearngillDecrementMutation } from '../data-access/use-soldapplearngill-decrement-mutation'

export function SoldapplearngillUiButtonDecrement({ soldapplearngill }: { soldapplearngill: SoldapplearngillAccount }) {
  const decrementMutation = useSoldapplearngillDecrementMutation({ soldapplearngill })

  return (
    <Button variant="outline" onClick={() => decrementMutation.mutateAsync()} disabled={decrementMutation.isPending}>
      Decrement
    </Button>
  )
}
