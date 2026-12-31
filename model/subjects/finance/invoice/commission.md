---
type: entity
title: "Commission"
---

# Commission

Subject: [Billing and Payments](../README.md).

Also known as: Commission (Insurance), Commission or Markup (Travel), Commission (E-Commerce).

## Definition and detail

Compensation payable to an intermediary (an agent, broker, producer, or distributor) for business it sold or placed, usually a rate applied to a basis amount.

Logical attributes: Commission Identifier; Commission Type; Basis Amount; Rate; Commission Amount; Status; Earned Date; Payable Date.

### In industries

- **Commission** (E-Commerce): The marketplace's fee on each seller's sale, usually a percentage of the item price by category, reversed in proportion on refunds. Attributes: Commission Identifier; Seller; Order Line; Rate; Amount; Currency; Reversed Amount.
- **Commission** (Insurance): Compensation payable to a Producer for placing or servicing a Policy. Attributes: Commission Identifier; Commission Type; Basis Amount; Rate; Commission Amount; Status; Earned Date; Payable Date.
- **Commission or Markup** (Travel): Distributor compensation or price adjustment. Attributes: Compensation Identifier; Type; Basis Amount; Rate; Amount; Currency; Status; Recipient.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#settlement-and-seller-payouts) | Commission |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#billing-and-commission) | Commission |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#distribution-and-settlement) | Commission or Markup |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Producer](../../party/party/party-role.md) | earns | Commission | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
