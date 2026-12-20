---
type: entity
title: "Hold"
---

# Hold

Subject: [Financial Accounts](../README.md). ABE: [Financial Agreement](README.md).

## Definition and detail

A temporary reservation or restriction on funds, assets, or Account activity.

Logical attributes: Hold Identifier; Hold Type; Hold Status; Amount; Currency; Placed Time; Expiration Time; Reason; Source (authorization, deposited item, legal order, pledge, compliance review); Source Instruction; Authority; Captured Amount; Released Time; Release Reason.

Hold types: an **authorization hold** reserves a card or payment authorization's amount until the transaction posts; a **deposit hold** delays availability of deposited funds until they are collected; a **legal hold** freezes an amount under a garnishment, levy, or court order; a **pledge** reserves funds as collateral; a **compliance hold** restricts funds during a sanctions or fraud review.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#hold) | Hold |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Account](account.md) | has | Hold | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Authorization](../../finance/payment/transaction-authorization.md) | places | Hold | 1:0..1 | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Placed → Placed (adjusted)**: an incremental or partial authorization, or an amended court order, changes the amount.
- **Placed → Captured**: the transaction it reserved for posts and matches it; the Hold ends for the matched amount, and any excess is released at the same time.
- **Placed → Released**: its source ends it (authorization reversed, deposited item collected, order lifted), or an authorized person releases it with a reason.
- **Placed → Expired**: its expiration time passes without capture, and the amount returns to the available balance.

Captured, Released, and Expired are terminal.

## Operations

- place
- adjust
- capture
- release
- expire

## Integrity rules

1. A Hold reduces the available [Balance](balance.md) only; it creates no ledger entry. Money moves only when a posted [Financial Transaction](../financial-instruction/financial-transaction.md) captures it.
2. Every Hold has a type, amount, currency, source, and expiration. Only legal and compliance holds may be open-ended, and those are reviewed at the interval the institution sets (for example every 90 days).
3. A capture may exceed the held amount only within the tolerance the Product Version allows (for example 20% for gratuities or fuel); a larger posting is still posted, but its excess is checked against the available balance like a new debit.
4. A deposit hold follows the funds-availability schedule the jurisdiction sets. For example, under US Regulation CC a first portion of a check deposit ($275 as of 2025) is available the next business day and the rest generally by the second business day; the hold may be extended for new accounts, deposits over $6,725, repeated overdrafts, or reasonable doubt of collectability, with a notice to the customer stating the reason and the availability date.
5. A legal hold freezes no more than its order states and excludes protected funds (for example, under US 31 CFR Part 212, federal benefit payments directly deposited in the two months before the order).
6. A legal or compliance hold is released only by the role that placed it or the authority named in the order; an authorization hold is released before expiry only on the merchant's reversal or on evidence that the transaction will not post.
