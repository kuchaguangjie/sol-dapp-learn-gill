import { SoldapplearngillAccount } from '@project/anchor'
import { Button } from '@/components/ui/button'

import { useSoldapplearngillSetMutation } from '@/features/soldapplearngill/data-access/use-soldapplearngill-set-mutation'

export function SoldapplearngillUiButtonSet({ soldapplearngill }: { soldapplearngill: SoldapplearngillAccount }) {
  const setMutation = useSoldapplearngillSetMutation({ soldapplearngill })

  return (
    <Button
      variant="outline"
      onClick={() => {
        const value = window.prompt('Set value to:', soldapplearngill.data.count.toString() ?? '0')
        if (!value || parseInt(value) === soldapplearngill.data.count || isNaN(parseInt(value))) {
          return
        }
        return setMutation.mutateAsync(parseInt(value))
      }}
      disabled={setMutation.isPending}
    >
      Set
    </Button>
  )
}
