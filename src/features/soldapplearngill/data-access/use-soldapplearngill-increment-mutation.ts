import { SoldapplearngillAccount, getIncrementInstruction } from '@project/anchor'
import { useMutation } from '@tanstack/react-query'
import { toastTx } from '@/components/toast-tx'
import { useWalletUiSigner } from '@/components/solana/use-wallet-ui-signer'
import { useWalletTransactionSignAndSend } from '@/components/solana/use-wallet-transaction-sign-and-send'
import { useSoldapplearngillAccountsInvalidate } from './use-soldapplearngill-accounts-invalidate'

export function useSoldapplearngillIncrementMutation({ soldapplearngill }: { soldapplearngill: SoldapplearngillAccount }) {
  const invalidateAccounts = useSoldapplearngillAccountsInvalidate()
  const signAndSend = useWalletTransactionSignAndSend()
  const signer = useWalletUiSigner()

  return useMutation({
    mutationFn: async () => await signAndSend(getIncrementInstruction({ soldapplearngill: soldapplearngill.address }), signer),
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}
