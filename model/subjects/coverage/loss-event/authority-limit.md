---
type: entity
title: "Authority Limit"
---

# Authority Limit

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Loss Event](README.md).

Specializes: [Authorization](../../case/decision/authorization.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

The amount up to which a named person, or everyone in a role, may commit the Insurer: set a reserve, issue a payment, authorize a settlement, deny a claim, or bind a risk, for a line of business and cost category. Claim and underwriting decisions above it are referred to someone with a higher limit, so every reserve change, payment, settlement and binding decision is checked against it.

Logical attributes: Authority Limit Identifier; Granted To (person or role); Authority Type (reserve, payment, settlement, denial, underwriting binding); Line of Business; Cost Category; Per-Transaction Limit; Per-Exposure Incurred Limit; Currency; Granted By; Effective From; Effective Through; Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#authority-limit) | Authority Limit |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Insurer](../../party/party/party-role.md) | grants | Authority Limit | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Settlement](claim-settlement.md) | is authorized within | Authority Limit | M:1 | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Granted → Amended**: the limit or scope changes; the earlier grant is kept with its dates.
- **Granted → Revoked** or **→ Expired**: the person leaves the role, or the grant ends. Terminal.

## Operations

- grant
- amend
- revoke
- check

## Integrity rules

1. A [Reserve Transaction](reserve-transaction.md), claim payment or [Claim Settlement](claim-settlement.md) above the actor's applicable limit is held for approval by someone whose limit covers it. No one approves their own transaction.
2. Reserve authority is measured on the exposure's Incurred for the cost category after the change; payment authority on the single payment and, where set, on total paid on the exposure; settlement authority on the settlement's Gross Amount.
3. A grantor cannot grant more authority than they hold, in amount or scope.
4. Only grants effective on the decision date count; a decision made under a revoked or expired grant is referred again.
