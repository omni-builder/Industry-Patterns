---
type: entity
title: "Digital Entitlement"
---

# Digital Entitlement

Subject: [Agreements and Entitlements](../README.md). ABE: [Agreement](README.md).

Specializes: [Entitlement](entitlement.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A right to access or use a digital Product or Service.

Logical attributes: Entitlement Identifier; Entitlement Type; Entitlement Status; Granted At; Effective From; Effective Through; Quantity or Limit; Access Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#digital-entitlement) | Digital Entitlement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Order Line](../../request/order/order-line.md) | grants | Digital Entitlement | 1:0..M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Customer](../../party/party/customer.md) | holds | Digital Entitlement | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
