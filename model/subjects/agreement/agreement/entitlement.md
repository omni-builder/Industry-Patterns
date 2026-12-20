---
type: entity
title: "Entitlement"
---

# Entitlement

Subject: [Agreements and Entitlements](../README.md). ABE: [Agreement](README.md).

## Definition and detail

A right granted to a Party by an Agreement, purchase, policy, subscription, or authority.

Logical attributes: Entitlement Identifier; Entitlement Type; Entitlement Status; Quantity or Limit; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#entitlement) | Entitlement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Subscription](subscription.md) | grants | Entitlement | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |

## Lifecycle

- **Pending → Active**: the granting agreement, purchase, or authority takes effect.
- **Active → Expired**: the period ends or the limit is used up. Terminal.
- **Pending or Active → Cancelled**: the grant is withdrawn. Terminal.

## Integrity rules

1. An entitlement gives its right only while Active and within its effective period.
2. Use recorded against an entitlement with a quantity or limit cannot exceed it; use beyond the limit is refused or recorded as outside the entitlement.
