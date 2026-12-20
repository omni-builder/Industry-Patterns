---
type: entity
title: "Promotion"
---

# Promotion

Subject: [Products, Offerings, and Prices](../README.md). ABE: [Offering](README.md).

## Definition and detail

A governed offer that may create a discount, benefit, free item, shipping adjustment, or other reward when its eligibility conditions are satisfied, automatically or when the customer enters a code.

Logical attributes: Promotion Identifier; Promotion Name; Promotion Type (line, order, shipping, buy-x-get-y, gift); Promotion Status; Start Date; End Date; Eligibility Rule reference; Benefit Rule reference; Code Required Indicator; Promotion Code or Code Batch; Priority; Stacking Group; Exclusive Indicator; Total Redemption Limit; Per-Customer Limit; Redemptions Used; Budget; Funding Party.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#promotion) | Promotion |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Promotion | targets | [Offering](offering.md) | M:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Promotion | produces | [Order Adjustment](../../finance/invoice/adjustment.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Lifecycle

- **Draft → Scheduled**: approved with its dates, limits, and budget.
- **Scheduled → Active**: the start date and time is reached.
- **Active → Paused → Active**: the merchant stops it temporarily (for example on abuse).
- **Active → Exhausted**: the total redemption limit or budget is used up.
- **Active, Paused, or Exhausted → Ended**: the end date passes or it is withdrawn. Terminal; orders already accepted keep the benefit they received.

## Operations

- schedule
- activate
- pause
- qualify
- apply
- redeem
- release-redemption
- end

## Integrity rules

1. Promotions are evaluated in priority order. An exclusive promotion that applies excludes all others on the order; within a stacking group only the best benefit for the customer applies; promotions in different stacking groups combine. Without a stated policy, at most one order-level and one line-level promotion apply.
2. A code-required promotion applies only with a valid, active code; a single-use code is redeemed by exactly one accepted order, and the per-customer limit counts accepted orders by customer account or, for guests, by email and payment instrument.
3. A redemption is counted when the order is accepted, not when the code is entered in the cart; if the order is cancelled in full before fulfillment the redemption is released, a partial return does not release it.
4. An order-level benefit is allocated to the qualifying lines in proportion to their value (see [Order Line](../../request/order/order-line.md)), and the allocation is what refunds and partial returns use.
5. A discount never makes a line or the order negative; the benefit is capped at the qualifying amount, and shipping discounts at the shipping charge.
6. The benefit given is recorded on the order as an Order Adjustment that names the promotion and its version, so totals can be reproduced after the promotion changes or ends.
