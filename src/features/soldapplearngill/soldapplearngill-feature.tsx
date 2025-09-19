import { useSolana } from '@/components/solana/use-solana'
import { WalletDropdown } from '@/components/wallet-dropdown'
import { AppHero } from '@/components/app-hero'
import { SoldapplearngillUiButtonInitialize } from './ui/soldapplearngill-ui-button-initialize'
import { SoldapplearngillUiList } from './ui/soldapplearngill-ui-list'
import { SoldapplearngillUiProgramExplorerLink } from './ui/soldapplearngill-ui-program-explorer-link'
import { SoldapplearngillUiProgramGuard } from './ui/soldapplearngill-ui-program-guard'

export default function SoldapplearngillFeature() {
  const { account } = useSolana()

  return (
    <SoldapplearngillUiProgramGuard>
      <AppHero
        title="Soldapplearngill"
        subtitle={
          account
            ? "Initialize a new soldapplearngill onchain by clicking the button. Use the program's methods (increment, decrement, set, and close) to change the state of the account."
            : 'Select a wallet to run the program.'
        }
      >
        <p className="mb-6">
          <SoldapplearngillUiProgramExplorerLink />
        </p>
        {account ? (
          <SoldapplearngillUiButtonInitialize />
        ) : (
          <div style={{ display: 'inline-block' }}>
            <WalletDropdown />
          </div>
        )}
      </AppHero>
      {account ? <SoldapplearngillUiList /> : null}
    </SoldapplearngillUiProgramGuard>
  )
}
