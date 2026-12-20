---
type: entity
title: "Balance"
---

# Balance

Subject: [Financial Accounts](../README.md). ABE: [Financial Agreement](README.md).

## Definition and detail

A measured amount for an Account, ledger dimension, position, or obligation at a point in time.

Logical attributes: Balance Identifier; Balance Type; Amount; Currency; As Of Time; Business Date; Date Basis (booking date or value date); Source; Calculation Reference.

Balance types and how they are derived:

- **Ledger (booked) balance**: the sum of all posted [Financial Transactions](../financial-instruction/financial-transaction.md), by booking date.
- **Value-dated balance**: the same transactions summed by value date. Interest accrues on the end-of-day value-dated balance, so a back-valued item changes the balance of days already past.
- **Collected balance**: the ledger balance minus uncollected funds (deposited items whose funds are not yet collected, typically under a deposit [Hold](hold.md)).
- **Available balance**: ledger balance − active Holds (including pending card authorizations) − uncollected funds + the unused part of an authorized overdraft or credit [Limit](limit.md). This is the balance a debit is authorized against.
- **Loan balances**: outstanding principal, accrued interest, fees due, past-due amount, and the payoff amount of a [Payoff Quote](../credit-facility/payoff-quote.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#balance) | Balance |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Position Keeping; Customer Position |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Account](account.md) | has | Balance | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Integrity rules

1. The available balance is derived, never keyed: it is recalculated from the ledger balance, active [Holds](hold.md), uncollected funds, and the available overdraft or credit [Limit](limit.md) whenever one of them changes.
2. Every balance states its type, currency, as-of time, and date basis; balances of different types or currencies are never added or compared.
3. Each end-of-day ledger balance equals the previous end-of-day ledger balance plus that business date's posted credits minus its posted debits; a difference is a [Reconciliation Exception](../../case/case/exception.md).
4. Interest is calculated on the value-dated balance of each day. A transaction posted with a value date earlier than its booking date causes the accrual to be recalculated from that value date ([Interest Accrual](../financial-instruction/interest-accrual.md)).
5. At each end of day, the sum of the ledger balances of a product's customer Accounts equals the balance of the general-ledger control [Ledger Account](../../accounting/ledger-account/ledger-account.md) mapped to it.
6. A debit that would make the available balance negative is declined unless an overdraft Limit or the institution's overdraft policy covers it ([Transaction Authorization](../../finance/payment/transaction-authorization.md)).
