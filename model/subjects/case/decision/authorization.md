---
type: entity
title: "Authorization"
---

# Authorization

Subject: [Cases and Decisions](../README.md). ABE: [Decision](README.md).

## Definition and detail

A decision by an authority granting permission for a defined scope, period, and limits. It permits what follows; it does not record that the permitted action happened.

Logical attributes: Authorization Identifier; Authorization Type; Authorization Status; Granting Authority; Granted To; Scope; Effective From; Effective Through; Limits or Conditions; Decision Date.

### In industries

- **Permit** (Crane Rental): Regulatory or site permission for regulated work, a movement, or site use: see [Permit](permit.md).
- **Authorization** (Health Care) and **Therapy Authorization** (Physical Therapy): A payer's or other funding authority's approval before service: see [Prior Authorization](prior-authorization.md).
- **Mandate** (Financial Services): A standing authority granted by an account holder: see [Mandate](../../accounts/financial-agreement/mandate.md).
- **Authorization** (Financial Services): A per-transaction approve-or-decline decision with an amount and expiry: see [Transaction Authorization](../../finance/payment/transaction-authorization.md), which e-commerce and travel [Payment Authorization](../../finance/payment/payment-authorization.md) specializes.
- **Authority Limit** (Insurance): The amount up to which a person or role may set reserves, issue claim payments, authorize settlements, deny claims, or bind risks: see [Authority Limit](../../coverage/loss-event/authority-limit.md).

## Source terminology

No pattern binds the base concept directly; the patterns bind its specializations named above.

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Authorization | is granted by | [Party](../../party/party/party.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Authorization | is granted to | [Party](../../party/party/party.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |

## Operations

- request
- review
- approve
- deny
- amend
- revoke
- expire
