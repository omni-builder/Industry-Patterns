---
type: entity
title: "Credit Limit"
---

# Credit Limit

Subject: [Parties and Roles](../README.md).

## Definition and detail

The maximum credit exposure a selling legal entity accepts on a [Customer Account](customer-account.md), or on a group of accounts, for a period, set by a credit authority. Credit exposure is what the customer owes or has committed to owe and not yet paid: open receivables, plus accepted orders not yet invoiced, plus goods delivered and not yet invoiced.

Logical attributes: Credit Limit Identifier; Customer Account or Customer Group; Selling Legal Entity; Limit Amount; Currency; Overdue Threshold; Effective From; Effective Through; Review Date; Set By; Basis (credit application, insurance cover, security held); Status.

### In industries

- **Credit Limit** (Wholesale and Distribution): set per customer and selling entity, with a default for the customer group and for new accounts; checked when an order is accepted, when it is released for delivery, and when goods are invoiced without an order.
- **Credit Limit** (Crane Rental): the limit behind [Rental Agreement](../../agreement/agreement/rental-agreement.md) rule 6: no line goes on rent over it without a credit authority's override.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#trade-accounts-and-credit) | Credit Limit |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Customer Account](customer-account.md) | has | Credit Limit | 1:M over time | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Proposed → Active**: a credit authority approves it from its effective date; **Active → Superseded** when a new limit takes effect; **Active → Expired** at its review date unless renewed (the account then falls back to the group or new-account default).

## Operations

- propose
- approve
- supersede
- expire

## Integrity rules

1. One credit limit is active per account (or group) and selling legal entity at any date; an account without its own limit uses its group's, and without that the business's new-account default.
2. Credit exposure = open receivables + value of accepted orders not yet invoiced + value of goods delivered and not yet invoiced, in the limit's currency, for that legal entity; it is derived, never typed.
3. An order whose acceptance would take exposure above the limit, or which is accepted while the customer's overdue amount exceeds the overdue threshold, is held for credit, not accepted ([Customer Account](customer-account.md) rule 2); a zero limit means cash in advance, not unlimited credit.
4. Exposure is evaluated with the order being accepted included, and the evaluation and the acceptance are one step: two orders cannot each pass against the same headroom.
5. A limit is raised, lowered, or overridden only by a credit authority whose limit covers the amount, recorded with the reason.
