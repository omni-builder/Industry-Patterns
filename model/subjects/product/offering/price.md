---
type: entity
title: "Price"
---

# Price

Subject: [Products, Offerings, and Prices](../README.md). ABE: [Offering](README.md).

Also known as: Billing Rate (Professional Services), Product Offering Price (Telecommunications), Fare or Rate (Travel).

## Definition and detail

A monetary charge applicable to an Offering under stated conditions.

Logical attributes: Price Identifier; Price Type (one-time, recurring, usage); Amount; Currency; Unit of Measure; Charging Period; Proration Policy; Tax Included Indicator; Effective From; Effective Through.

### In industries

- **Price** (E-Commerce): A monetary amount applicable to an Offering under stated conditions, which may depend on quantity and customer segment. Attributes: Price Identifier; Price Type; Amount; Currency; Unit of Measure; Minimum Quantity; Customer Segment; Effective From; Effective Through.
- **Product Offering Price** (Telecommunications): A one-time (activation, installation, device), recurring (monthly plan fee), or usage price of a Product Offering, possibly varying by contract term; the basis for the agreed prices kept on each [Product Instance](../product-instance/product-instance.md). Recurring prices are charged in advance for the bill cycle and prorated by day for partial periods. Attributes: Price Identifier; Price Type; Amount; Currency; Charging Period; Proration Policy; Commitment Term; Effective From; Effective Through.
- **Billing Rate** (Professional Services): Rate used to bill professional work. Attributes: Billing Rate Identifier; Rate Name; Rate Type; Billing Rate Amount; Currency; Effective Date; Expiration Date.
- **Fare or Rate** (Travel): A governed price basis and commercial condition for a Travel Service. Its conditions of sale are [Offering Conditions](offering-condition.md) (Fare Rules or Rate Rules). Attributes: Fare or Rate Identifier; Code; Type; Amount; Currency; Cabin or Room Class; Occupancy; Effective From; Effective Through; Rule Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#price) | Price |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#price) | Price |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#detailed-logical-model) | Billing Rate |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#product-offering-price) | Product Offering Price |
| TM Forum SID | ProductOfferingPrice |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#fare-or-rate) | Fare or Rate |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Offering](offering.md) | has | Price | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Fare or Rate | prices | [Offer Item](../../travel/booking/offer-item.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| [Product Offering](offering.md) | has | Product Offering Price | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Billing Rate | prices | [Project Assignment](../../work/work-effort/assignment.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Billing Rate | prices | [Invoice Line](../../finance/invoice/invoice-line.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Rate Card](price-list.md) | contains | Billing Rate | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |

## Operations

- activate
- supersede
- prorate
- withdraw

## Integrity rules

1. For one Offering, price type, currency, customer segment, and quantity break, effective periods do not overlap; a new price supersedes the old one from a stated date.
2. A price accepted on a quote, order, booking, or agreement is kept as accepted; a later price change does not alter it unless the agreement allows notified price changes, and then only from the notified date.
3. When a recurring price applies for only part of its charging period (a start, stop, or change inside the period), the charge is prorated by the Price's proration policy: by default the full-period amount times the days provided divided by the days in that period, rounded to the currency unit; a "no proration" policy charges the full period or nothing, as it states.
4. A credit for a recurring price charged in advance and ended early is calculated by the same proration policy, so a start and a stop within one period net to the days actually provided.
