---
type: entity
title: "Payoff Quote"
---

# Payoff Quote

Subject: [Financial Accounts](../README.md). ABE: [Credit Facility](README.md).

## Definition and detail

A statement of the amount required to repay a Loan in full on a given date, good through a stated date, with the daily interest (per diem) to add for each day after it.

Logical attributes: Payoff Quote Identifier; Loan; Requested By; Quote Date; Good-Through Date; Outstanding Principal; Interest to Good-Through Date; Per Diem Interest; Fees Due; Prepayment Penalty; Escrow Balance; Unapplied Funds; Pending Items; Total Payoff Amount; Quote Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#payoff-quote) | Payoff Quote |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Loan](loan.md) | has | Payoff Quote | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Issued → Honored**: a payment of at least the payoff amount for its date of receipt arrives by the good-through date, and the loan is paid off. Terminal.
- **Issued → Expired**: the good-through date passes. Terminal.
- **Issued → Superseded**: a later quote is issued, or a payment or charge changes the amount. Terminal.

## Operations

- issue
- honor
- expire

## Integrity rules

1. The payoff amount is outstanding principal plus interest accrued to the good-through date, plus fees and charges due, plus any prepayment penalty the agreement allows, minus unapplied funds.
2. A payoff received after the good-through date is short by the per diem for each extra day. It is applied as a regular payment and a new quote is issued, unless the shortfall is within the institution's tolerance.
3. A quote is issued within the time regulation sets after the request (for example within 7 business days of a written request for a US home loan under Regulation Z).
4. The quote discloses pending items (uncollected payments, scheduled automatic payments). A payment applied to the payoff that is later returned reopens the loan for the shortfall.
5. After payoff, release of the collateral liens starts within the period the jurisdiction sets, and any escrow balance is refunded.
