---
type: entity
title: "Financial Instruction"
---

# Financial Instruction

Subject: [Financial Accounts](../README.md). ABE: [Financial Instruction](README.md).

## Definition and detail

A request or command to perform a financial action.

Logical attributes: Instruction Identifier; Instruction Type; Instruction Status; Received Time; Requested Execution Date; Effective Business Date; Initiating Party; Channel; Authentication Method; Account; Amount; Currency; Client Reference; Required Authorizers; Approvals.

An Instruction expresses intent; a [Transaction Authorization](../../finance/payment/transaction-authorization.md) records the decision to permit or decline it; a [Financial Transaction](financial-transaction.md) records the business occurrence; and [Journal Entries](../../accounting/journal-entry/journal-entry.md) record its accounting effect. Each has its own status; an Instruction's status says only how far the request has been processed.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#financial-instruction) | Financial Instruction |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Servicing Order; Standing Order |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Party](../../party/party/party.md) | submits | Financial Instruction | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Account](../financial-agreement/account.md) | receives | Financial Instruction | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Instruction | receives | [Authorization](../../finance/payment/transaction-authorization.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Instruction | produces | [Financial Transaction](financial-transaction.md) | 1:0..M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Received → Validated**: format, completeness, and duplicate checks pass.
- **Validated → Pending Approval**: the [Mandate](../financial-agreement/mandate.md) signing rule needs further authorizers.
- **Validated or Pending Approval → Authorized**: the required approvals are in place and the Transaction Authorization approves it.
- **Authorized → Scheduled**: it is future-dated, or received after cut-off, and waits for its effective business date.
- **Authorized or Scheduled → Executed**: it produces its Financial Transactions (or, for a payment, its Payment Order proceeds).
- **Received → Rejected**: validation fails.
- **Validated or Pending Approval → Declined**: the Transaction Authorization declines it.
- **Any state before Executed → Cancelled**: the initiator cancels it.
- **Pending Approval → Expired**: the approvals are not complete by the end of the requested execution date.

Executed, Rejected, Declined, Cancelled, and Expired are terminal.

## Operations

- receive
- validate
- approve
- schedule
- execute
- cancel
- expire

## Integrity rules

1. An Instruction records its initiator, channel, authentication method, received time, source reference, requested action, and the authority under which it was submitted.
2. An Instruction with the same initiator and client reference as one received within the duplicate window (for example 30 days) is not processed again; the original's outcome is returned.
3. An Instruction received after the cut-off for its service, or on a non-business day, has the next business day as its effective date ([Business Day Calendar](../financial-institution/business-day-calendar.md)).
4. It can be cancelled only before execution; afterwards a correction is a reversal, return, or recall of what it produced.
5. When the [Mandate](../financial-agreement/mandate.md) requires several authorizers, it is not executed until that many distinct authorized Parties have approved; the initiator counts as one only if the signing rule says so.
