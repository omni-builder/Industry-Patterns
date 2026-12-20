---
type: entity
title: "Limit"
---

# Limit

Subject: [Financial Accounts](../README.md). ABE: [Financial Agreement](README.md).

## Definition and detail

A governed restriction or capacity for an Account, Customer, Product, channel, transaction type, or risk exposure.

Logical attributes: Limit Identifier; Limit Type (overdraft, credit line, transaction amount, daily withdrawal, channel, counterparty exposure); Limit Scope; Limit Kind (hard or advisory); Limit Amount; Currency; Period (per transaction, day, month); Used Amount; Available Amount; Tolerance; Status; Approved By; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#limit) | Limit |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Account](account.md) | has | Limit | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Proposed → Active**: approved by a role whose authority covers the amount, effective from the stated date.
- **Active → Suspended**: a risk event, a covenant breach, or a customer request stops new usage; existing usage stands.
- **Suspended → Active**: the cause is cleared and the suspension is lifted by an authorized role.
- **Active or Suspended → Expired or Cancelled**: the effective period ends or the limit is withdrawn. Terminal.

A change of amount is a new version of the limit, effective from its date.

## Operations

- approve
- check
- change
- suspend
- reinstate
- cancel

## Integrity rules

1. Every Instruction is checked, when it is authorized, against every limit that applies to it (account, customer, channel, transaction type); the most restrictive governs, and the Instruction is declined if it would exceed a hard limit.
2. Used Amount is the total of posted transactions and active [Holds](hold.md) counted against the limit in the current period; it resets at the period boundary on the institution's [Business Day Calendar](../financial-institution/business-day-calendar.md).
3. Exceeding an advisory limit requires approval by a role whose authority covers the excess, and the approval is recorded with the transaction.
4. Reducing a limit below current usage does not undo usage; it blocks new usage until usage falls below the new amount. Notice is given to the customer when the Agreement or regulation requires it.
5. A limit increase above the approver's authority needs the next level of authority; limits are effective-dated, and each transaction is checked against the version in force when it was authorized.
