---
type: entity
title: "Price List"
---

# Price List

Subject: [Products, Offerings, and Prices](../README.md).

Also known as: Rate Card (Crane Rental), Pricing Plan (Financial Services), Rate Card (Professional Services), Rate Plan (Travel), Fee Schedule (Health Care), Price List (Wholesale and Distribution).

## Definition and detail

An effective-dated, governed set of Prices and charge rates that applies to a market, territory, customer segment, currency, or period, and from which quotes and charges are priced.

Logical attributes: Price List Identifier; Price List Name; Version; Currency; Territory; Customer Segment; Status; Effective From; Effective Through.

### In industries

- **Price List** (Wholesale and Distribution): selling price lists per customer group, currency, and channel (trade, contract, export), and buying price lists per supplier; a price may differ by unit (each or case) and by quantity break, and a customer-specific price overrides the group's. Attributes: Price List Identifier; Price List Name; Direction (selling, buying); Customer Group or Supplier; Currency; Prices Include Tax; Effective From; Effective Through; Status.
- **Rate Card** (Crane Rental): An effective-dated set of rental, labor, transport, overtime, standby, fuel, mobilization, permit, and other rates used to price Quotes and charges. Attributes: Rate Card Identifier; Rate Card Name; Version; Currency; Territory; Customer Segment; Effective From; Effective Through; Status.
- **Pricing Plan** (Financial Services): A governed definition of rates, fees, waivers, tiers, and calculation methods. Attributes: Pricing Plan Identifier; Plan Name; Version; Currency; Status; Effective From; Effective Through; Calculation Rule Reference.
- **Rate Plan** (Travel): A lodging or car Supplier's named set of rates with shared conditions (best available, advance purchase non-refundable, corporate negotiated, breakfast included); it decides the guarantee and cancellation policy of the bookings made on it. Attributes: Rate Plan Code; Rate Plan Name; Room or Car Types; Meal Plan; Guarantee Policy; Cancellation Policy; Effective From; Effective Through.
- **Rate Card** (Professional Services): Bill rates by role and level, sometimes by named Professional, by currency and effective date. The firm's standard rate card is overridden by a Client's negotiated rate card, which the Engagement and the Project Assignment may override in turn; the rate that applies is fixed on each Time Entry at approval (see [Engagement](../../agreement/agreement/engagement.md) rule 2). Attributes: Rate Card Identifier; Rate Card Name; Client (for a negotiated card); Currency; Version; Effective From; Effective Through; Status; Rates (Role; Level; Professional; Rate per Hour or Day).
- **Fee Schedule** (Health Care): The organization's standard charges by procedure code and modifier, and, per Payer contract, the allowed amounts the Payer pays, by code, modifier, place of service and effective date (Medicare publishes its physician fee schedule yearly, adjusted by locality). Claims are billed at the standard charge; the adjudication reduces them to the contracted allowed amount and the difference is a contractual adjustment. See [Fee Schedule](../../../../industry-patterns/health-care.md#charges-patient-billing-and-payments).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#shopping-offers-and-pricing) | Rate Plan |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#rates-and-billing-terms) | Rate Card |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#quotes-and-rental-agreements) | Rate Card |
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#institution-products-and-pricing) | Pricing Plan |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#pricing-and-promotions) | Price List |
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#charges-patient-billing-and-payments) | Fee Schedule |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Rate Card | contains | [Billing Rate](price.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Engagement](../../agreement/agreement/engagement.md) | uses | Rate Card | M:0..1 | [professional-services](../../../../industry-patterns/professional-services.md) |
