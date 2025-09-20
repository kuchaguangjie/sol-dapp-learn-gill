// Here we export some useful types and functions for interacting with the Anchor program.
import { Account, address, getBase58Decoder, SolanaClient } from 'gill'
import { SolanaClusterId } from '@wallet-ui/react'
import { getProgramAccountsDecoded } from './helpers/get-program-accounts-decoded'
import { Soldapplearngill, SOLDAPPLEARNGILL_DISCRIMINATOR, SOLDAPPLEARNGILL_PROGRAM_ADDRESS, getSoldapplearngillDecoder } from './client/js'
import SoldapplearngillIDL from '../target/idl/soldapplearngill.json'

export type SoldapplearngillAccount = Account<Soldapplearngill, string>

// Re-export the generated IDL and type
export { SoldapplearngillIDL }

// This is a helper function to get the program ID for the Soldapplearngill program depending on the cluster.
export function getSoldapplearngillProgramId(cluster: SolanaClusterId) {
  switch (cluster) {
    case 'solana:devnet':
    case 'solana:testnet':
      // This is the program ID for the Soldapplearngill program on devnet and testnet.
      return address('8MVBxSB9KsQhCYL1NSdxP3ogTuw2jFtWsH8YGRDCqkEt')
    case 'solana:mainnet':
    default:
      return SOLDAPPLEARNGILL_PROGRAM_ADDRESS
  }
}

export * from './client/js'

export function getSoldapplearngillProgramAccounts(rpc: SolanaClient['rpc']) {
  return getProgramAccountsDecoded(rpc, {
    decoder: getSoldapplearngillDecoder(),
    filter: getBase58Decoder().decode(SOLDAPPLEARNGILL_DISCRIMINATOR),
    programAddress: SOLDAPPLEARNGILL_PROGRAM_ADDRESS,
  })
}
