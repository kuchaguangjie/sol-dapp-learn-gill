import { SoldapplearngillAccount } from '@project/anchor'
import { Button } from '@/components/ui/button'
import { useSoldapplearngillIncrementMutation } from '../data-access/use-soldapplearngill-increment-mutation'

export function SoldapplearngillUiButtonIncrement({ soldapplearngill }: { soldapplearngill: SoldapplearngillAccount }) {
  const incrementMutation = useSoldapplearngillIncrementMutation({ soldapplearngill })

  return (
    <Button variant="outline" onClick={() => incrementMutation.mutateAsync()} disabled={incrementMutation.isPending}>
      Increment
    </Button>
  )
}
