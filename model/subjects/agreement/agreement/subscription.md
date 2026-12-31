---
type: entity
title: "Subscription"
---

# Subscription

Subject: [Agreements and Entitlements](../README.md).

Also known as: Subscription (Telecommunications), Subscription (E-Commerce).

## Definition and detail

A continuing Agreement or Entitlement to receive a Product or Service.

Logical attributes: Subscription Identifier; Subscription Status; Start Date; Renewal Date; End Date; Billing Frequency; Quantity.

### In industries

- **Subscription** (E-Commerce): A replenishment or membership subscription that creates recurring orders and recurring captures on a schedule the customer can skip, pause, or cancel. Attributes: Subscription Identifier; Status; Frequency; Next Order Date; Payment Method; Ship-To; Price Commitment.
- **Subscription** (Telecommunications): A Customer's ongoing arrangement under a Customer Agreement, grouping the [Product Instances](../../product/product-instance/product-instance.md) it holds (a bundle, its add-ons, a device); billing and commitments follow those Product Instances. Attributes: Subscription Identifier; Subscription Number; Subscription Status; Customer Account; Start Date; End Date; Commitment End; Billing Account.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#digital-goods-and-subscriptions) | Subscription |
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#subscription) | Subscription |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#customers-accounts-and-subscriptions) | Subscription |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Subscription | grants | [Entitlement](entitlement.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Customer Agreement](agreement.md) | governs | Subscription | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Subscription | includes | [Product Instance](../../product/product-instance/product-instance.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
