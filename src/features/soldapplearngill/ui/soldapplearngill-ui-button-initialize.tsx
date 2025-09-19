import { Button } from '@/components/ui/button'

import { useSoldapplearngillInitializeMutation } from '@/features/soldapplearngill/data-access/use-soldapplearngill-initialize-mutation'

export function SoldapplearngillUiButtonInitialize() {
  const mutationInitialize = useSoldapplearngillInitializeMutation()

  return (
    <Button onClick={() => mutationInitialize.mutateAsync()} disabled={mutationInitialize.isPending}>
      Initialize Soldapplearngill {mutationInitialize.isPending && '...'}
    </Button>
  )
}
