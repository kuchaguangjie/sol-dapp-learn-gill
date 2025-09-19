import { SoldapplearngillAccount } from '@project/anchor'
import { ellipsify } from '@wallet-ui/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AppExplorerLink } from '@/components/app-explorer-link'
import { SoldapplearngillUiButtonClose } from './soldapplearngill-ui-button-close'
import { SoldapplearngillUiButtonDecrement } from './soldapplearngill-ui-button-decrement'
import { SoldapplearngillUiButtonIncrement } from './soldapplearngill-ui-button-increment'
import { SoldapplearngillUiButtonSet } from './soldapplearngill-ui-button-set'

export function SoldapplearngillUiCard({ soldapplearngill }: { soldapplearngill: SoldapplearngillAccount }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Soldapplearngill: {soldapplearngill.data.count}</CardTitle>
        <CardDescription>
          Account: <AppExplorerLink address={soldapplearngill.address} label={ellipsify(soldapplearngill.address)} />
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 justify-evenly">
          <SoldapplearngillUiButtonIncrement soldapplearngill={soldapplearngill} />
          <SoldapplearngillUiButtonSet soldapplearngill={soldapplearngill} />
          <SoldapplearngillUiButtonDecrement soldapplearngill={soldapplearngill} />
          <SoldapplearngillUiButtonClose soldapplearngill={soldapplearngill} />
        </div>
      </CardContent>
    </Card>
  )
}
