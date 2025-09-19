import { SoldapplearngillAccount, getCloseInstruction } from '@project/anchor'
import { useMutation } from '@tanstack/react-query'
import { useWalletTransactionSignAndSend } from '@/components/solana/use-wallet-transaction-sign-and-send'
import { useWalletUiSigner } from '@/components/solana/use-wallet-ui-signer'
import { toastTx } from '@/components/toast-tx'
import { useSoldapplearngillAccountsInvalidate } from './use-soldapplearngill-accounts-invalidate'

export function useSoldapplearngillCloseMutation({ soldapplearngill }: { soldapplearngill: SoldapplearngillAccount }) {
  const invalidateAccounts = useSoldapplearngillAccountsInvalidate()
  const signAndSend = useWalletTransactionSignAndSend()
  const signer = useWalletUiSigner()

  return useMutation({
    mutationFn: async () => {
      return await signAndSend(getCloseInstruction({ payer: signer, soldapplearngill: soldapplearngill.address }), signer)
    },
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}
