import { SoldapplearngillAccount } from '@project/anchor'
import { Button } from '@/components/ui/button'

import { useSoldapplearngillCloseMutation } from '@/features/soldapplearngill/data-access/use-soldapplearngill-close-mutation'

export function SoldapplearngillUiButtonClose({ soldapplearngill }: { soldapplearngill: SoldapplearngillAccount }) {
  const closeMutation = useSoldapplearngillCloseMutation({ soldapplearngill })

  return (
    <Button
      variant="destructive"
      onClick={() => {
        if (!window.confirm('Are you sure you want to close this account?')) {
          return
        }
        return closeMutation.mutateAsync()
      }}
      disabled={closeMutation.isPending}
    >
      Close
    </Button>
  )
}
