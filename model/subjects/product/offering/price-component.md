---
type: entity
title: "Price Component"
---

# Price Component

Subject: [Products, Offerings, and Prices](../README.md).

Also known as: Tax (E-Commerce).

## Definition and detail

A base amount, tax, fee, surcharge, discount, commission, markup, or other explainable component of a price.

Logical attributes: Price Component Identifier; Component Type; Description; Amount; Currency; Jurisdiction; Source; Refundable Indicator.

### In industries

- **Tax** (E-Commerce): A tax amount on one order line or shipping charge for one taxing jurisdiction (state, county, city, or country VAT), calculated at checkout from the ship-to address, or the pickup store, and the item's tax code, and only where the merchant is registered to collect. Attributes: Tax Identifier; Jurisdiction; Tax Type; Taxable Amount; Rate; Tax Amount; Tax Code; Exemption Reference; Calculation Reference.

## Integrity rules

1. A component is kept with the price, order, booking, or invoice it was calculated for; a later rate change does not alter it.
2. A tax component records the jurisdiction and rate used. On a return or partial refund, tax is refunded in proportion to the refunded taxable amount at the rate originally charged, not at today's rate.
3. An exemption (a business buyer's resale certificate, a tax-exempt organization) is applied only with a valid exemption reference on file for that jurisdiction at the order date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#shopping-offers-and-pricing) | Price Component |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#checkout-and-orders) | Tax |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Offer Item](../../travel/booking/offer-item.md) | contains | Price Component | 1:M | [travel](../../../../industry-patterns/travel.md) |
| [Order Line](../../request/order/order-line.md) | bears | Tax | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
