---
type: entity
title: "Case"
---

# Case

Subject: [Cases and Decisions](../README.md). ABE: [Case](README.md).

Also known as: Customer Case (E-Commerce), Warranty or Field Issue (Manufacturing), Trouble Ticket (Telecommunications).

## Definition and detail

A managed matter (an inquiry, complaint, problem, or issue) opened for a Party or about a subject and worked until it is resolved and closed.

Logical attributes: Case Identifier; Case Type; Case Status; Priority; Opened At; Closed At; Raised By; Subject reference; Resolution.

### In industries

- **Customer Case** (E-Commerce): A service inquiry, complaint, delivery problem, dispute, or exception related to commerce activity. Attributes: Case Identifier; Case Type; Case Status; Priority; Opened At; Closed At; Resolution; Customer reference.
- **Warranty or Field Issue** (Manufacturing): A reported failure, complaint, return, or service condition associated with deployed output. Attributes: Field Issue Identifier; Issue Type; Status; Reported Date; Product Unit or Lot; Customer; Symptom; Failure Mode; Resolution.
- **Trouble Ticket** (Telecommunications): A managed case concerning degraded, unavailable, incorrect, or disputed Service behavior. Attributes: Ticket Identifier; Ticket Number; Ticket Type; Ticket Status; Reported At; Customer; Service; Priority; Impact; Assigned Group; Resolved At.
- **Financial Crime Case** (Financial Services): An investigation of possible money laundering, sanctions evasion, or fraud that ends in a decision whether to report it: see [Financial Crime Case](../../accounts/due-diligence-case/financial-crime-case.md). A customer onboarding or periodic review is a [Due Diligence Case](../../accounts/due-diligence-case/due-diligence-case.md).
- **Dunning Treatment** (Telecommunications): the pursuit of an overdue balance: see [Collection Case](../../finance/collection-case/collection-case.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#customer-case) | Customer Case |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#warranty-or-field-issue) | Warranty or Field Issue |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#trouble-ticket) | Trouble Ticket |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Customer](../../party/party/customer.md) | opens | Customer Case | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Trouble Ticket | concerns | [Service Instance](../../network/service-instance/service-instance.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Serialized Unit](../../resource/inventory-item/serialized-unit.md) | has | Warranty or Field Issue | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Open → In Progress**: the case is assigned to a responsible party who starts work on it.
- **In Progress → Pending → In Progress**: work waits on the raising party or a third party; the waiting time is recorded, because service-level clocks usually pause during it.
- **In Progress → Resolved**: a resolution is recorded and communicated to the raising party.
- **Resolved → Closed**: the raising party accepts the resolution, or the acceptance period passes without objection; terminal.
- **Resolved → In Progress**: the raising party rejects the resolution within the acceptance period.
- A recurrence after closure opens a new Case linked to the closed one.

## Operations

- open
- assign
- escalate
- suspend
- resolve
- reopen
- close

## Integrity rules

1. A Case concerns at least one subject (a Party, an agreement, an order, an asset, or a transaction) and records who raised it.
2. A Case cannot be resolved without a recorded resolution, or closed without being resolved first.
3. Priority and target dates come from the service level in force when the Case was opened; a later change of service level does not change them retroactively.
4. A Case resolved but not yet closed may be reopened within its acceptance period (**default:** 30 days); after that, a recurrence is a new Case linked to it.
