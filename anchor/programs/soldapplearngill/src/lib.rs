#![allow(clippy::result_large_err)]

use anchor_lang::prelude::*;

declare_id!("8MVBxSB9KsQhCYL1NSdxP3ogTuw2jFtWsH8YGRDCqkEt");

#[program]
pub mod soldapplearngill {
    use super::*;

    pub fn close(_ctx: Context<CloseSoldapplearngill>) -> Result<()> {
        Ok(())
    }

    pub fn decrement(ctx: Context<Update>) -> Result<()> {
        ctx.accounts.soldapplearngill.count = ctx.accounts.soldapplearngill.count.checked_sub(1).unwrap();
        Ok(())
    }

    pub fn increment(ctx: Context<Update>) -> Result<()> {
        ctx.accounts.soldapplearngill.count = ctx.accounts.soldapplearngill.count.checked_add(1).unwrap();
        Ok(())
    }

    pub fn initialize(_ctx: Context<InitializeSoldapplearngill>) -> Result<()> {
        Ok(())
    }

    pub fn set(ctx: Context<Update>, value: u8) -> Result<()> {
        ctx.accounts.soldapplearngill.count = value.clone();
        Ok(())
    }
}

#[derive(Accounts)]
pub struct InitializeSoldapplearngill<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
  init,
  space = 8 + Soldapplearngill::INIT_SPACE,
  payer = payer
    )]
    pub soldapplearngill: Account<'info, Soldapplearngill>,
    pub system_program: Program<'info, System>,
}
#[derive(Accounts)]
pub struct CloseSoldapplearngill<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
  mut,
  close = payer, // close account and return lamports to payer
    )]
    pub soldapplearngill: Account<'info, Soldapplearngill>,
}

#[derive(Accounts)]
pub struct Update<'info> {
    #[account(mut)]
    pub soldapplearngill: Account<'info, Soldapplearngill>,
}

#[account]
#[derive(InitSpace)]
pub struct Soldapplearngill {
    count: u8,
}
