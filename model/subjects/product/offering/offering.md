---
type: entity
title: "Offering"
---

# Offering

Subject: [Products, Offerings, and Prices](../README.md).

Also known as: Rental Offering (Crane Rental), Offering (E-Commerce), Financial Offering (Financial Services), Insurance Offering (Insurance), Product Offering (Telecommunications).

## Definition and detail

A market- or context-specific way a Product or Service is made available.

Logical attributes: Offering Identifier; Offering Name; Offering Status; Available From; Available Through; Market; Channel.

### In industries

- **Rental Offering** (Crane Rental): A crane class offered under a service model (bare rental, operated rental, managed lift) with what is included, such as operator, rigging crew, permits, and counterweight transport. Attributes: Offering Identifier; Crane Capacity Class; Service Model; Inclusions; Branch; Available From; Available Through.
- **Offering** (E-Commerce): A Product or Product Variant made available through a Channel under specified commercial conditions. It offers exactly one Product Variant, or one Product that has no variants; a preorder Offering states its release date, and a limited Offering its maximum quantity per customer. Attributes: Offering Identifier; Offering Name; Offering Status; Available From; Available Through; Minimum Quantity; Maximum Quantity; Market; Channel reference.
- **Financial Offering** (Financial Services): A Product Version made available through a channel, market, region, or customer segment under stated commercial conditions. Attributes: Offering Identifier; Offering Name; Offering Status; Channel; Market; Customer Segment; Available From; Available Through.
- **Insurance Offering** (Insurance): A Product Version made available through a Channel, Producer, market, or customer segment under stated eligibility and commercial conditions. Attributes: Offering Identifier; Offering Name; Offering Status; Channel; Market; Customer Segment; Available From; Available Through.
- **Product Offering** (Telecommunications): A Product Version made available through a channel, market, geography, or customer segment at defined prices and terms. Attributes: Offering Identifier; Offering Name; Offering Status; Channel; Market; Geography; Available From; Available Through; Price Plan.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#quotes-and-rental-agreements) | Rental Offering |
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#offering) | Offering |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#catalog-and-offers) | Offering |
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#institution-products-and-pricing) | Financial Offering |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#products-and-rating) | Insurance Offering |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#product-catalog) | Product Offering |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Offering | makes available | [Product](../product/product.md) | M:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Offering | makes available | [Service](../product/service.md) | M:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Offering | has | [Price](price.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Order Line](../../request/order/order-line.md) | requests | Offering | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Category](../../classification/classification/classification.md) | classifies | Offering | M:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Offering | offers | [Product Variant](../product/product-variant.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Offering | offers | [Product](../product/product.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Promotion](promotion.md) | targets | Offering | M:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Catalog](catalog.md) | publishes | Offering | M:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Cart Line](../../request/order/cart-line.md) | selects | Offering | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Order Line](../../request/order/order-line.md) | snapshots | Offering | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Financial Offering | makes available | [Product Version](../product/product-version.md) | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |
| Insurance Offering | makes available | [Product Version](../product/product-version.md) | M:1 | [insurance](../../../../industry-patterns/insurance.md) |
| Product Offering | offers | [Product Version](../product/product-version.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Product Instance](../product-instance/product-instance.md) | instantiates | Product Offering | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Draft → Approved**: commercial, legal, and pricing approval is recorded.
- **Approved → Active**: the Available From date is reached in at least one market and channel; the Offering can be quoted and ordered there.
- **Active → Withdrawn**: no new sales from the Available Through date; existing orders, bookings, policies, and product instances keep it.
- **Withdrawn → Retired**: nothing refers to it any more except history. Terminal.

## Operations

- approve
- publish
- withdraw
- retire

## Integrity rules

1. An Offering can be quoted or ordered only while it is Active for the order's market, channel, customer segment, and date; an order line for an inactive Offering is refused at submission.
2. A change to an Active Offering's commercial terms takes effect as a new version or a new Offering from a stated date; orders, agreements, and product instances already accepted keep the terms they were accepted under.
3. An Offering refers to the Product (or Product Version or Variant) it makes available, and every Price it uses is effective for the same period it is available.
