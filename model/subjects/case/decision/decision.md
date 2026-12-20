---
type: entity
title: "Decision"
---

# Decision

Subject: [Cases and Decisions](../README.md). ABE: [Decision](README.md).

Also known as: Readiness Review (Crane Rental), Underwriting Decision (Insurance), Fraud Review (E-Commerce).

## Definition and detail

A recorded determination by an authorized Party on a stated question, with its outcome, its rationale, and the evidence and authority it relied on.

Logical attributes: Decision Identifier; Decision Type; Decision Status; Decided At; Decided By; Subject reference; Outcome; Rationale; Authority Reference.

### In industries

- **Fraud Review** (E-Commerce): The accept, review, or reject decision on an order from risk screening (order velocity, billing and shipping mismatch, device, 3-D Secure result, risk score). An order in review is held and not released to fulfillment until a reviewer decides, within a set time (default 24 hours); a rejected order is cancelled and its authorization voided. Attributes: Decision Identifier; Order; Risk Score; Outcome; Reasons; Decided By; Decided At.
- **Readiness Review** (Crane Rental): A controlled decision that defined prerequisites are satisfied for dispatch, setup, or Lift execution. Attributes: Review Identifier; Review Type; Review Status; Performed At; Reviewer; Job Order; Findings; Outstanding Items; Decision; Rationale.
- **Release for Service** (Crane Rental): the decision that a crane in a stated configuration may be used; see [Release for Service](release-for-service.md).
- **Underwriting Decision** (Insurance): An explainable decision to accept, decline, refer, postpone, cancel, non-renew, or offer modified terms. Attributes: Decision Identifier; Decision Type; Decision Status; Decision Date; Decided By; Reason Code; Rationale; Authority Reference; Expiration Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#fraud-review) | Fraud Review |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#readiness-review) | Readiness Review |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#underwriting-decision) | Underwriting Decision |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Order](../../request/order/order.md) | receives | Fraud Review | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Underwriting Case](../../coverage/underwriting-case/underwriting-case.md) | produces | Underwriting Decision | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Pending → Decided**: the authorized Party records the outcome and rationale.
- **Pending → Withdrawn**: the question no longer needs deciding; terminal.
- **Decided → Superseded**: a later decision on the same question, which references this one, replaces it (an appeal, a reconsideration, a renewed review); terminal for this decision.
- **Decided → Revoked**: the authority that made it, or a higher one, cancels it with a reason; terminal.

## Operations

- request
- decide
- withdraw
- supersede
- revoke

## Integrity rules

1. A Decision is recorded only by a Party who holds the authority its type requires on the decision date (role, qualification, or delegated limit); one recorded without it is not valid and cannot be relied on.
2. A decided Decision is not edited. A change of outcome is a new Decision that references and supersedes it, so the original outcome, rationale, and evidence stay as they were.
3. The evidence a Decision relied on is referenced by the Decision and kept for at least as long as the Decision itself.
4. Where a Decision has a validity period, anything relying on it after Valid Through must obtain a new Decision.
