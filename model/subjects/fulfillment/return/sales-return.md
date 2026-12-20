---
type: entity
title: "Sales Return"
---

# Sales Return

Subject: [Fulfillment and Logistics](../README.md). ABE: [Return](README.md).

Specializes: [Return](return.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Return (E-Commerce).

## Definition and detail

The return of sold goods by the buyer under the seller's return policy, authorized in advance (a return merchandise authorization, RMA) and resolved by a refund, an exchange, or store credit.

Logical attributes: Return Identifier; Return Number (RMA); Return Status; Order; Requested At; Authorized At; Return Method (carrier label, drop-off, store); Return Reason; Return Window End; Received At; Resolution (refund, exchange, store credit); Restocking Fee; Return Shipping Charge; Refund Amount.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#return) | Return |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Order](../../request/order/order.md) | receives | Return | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Return | contains | [Return Line](return-line.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Return | may cause | [Refund](../../finance/payment/refund.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Return | may produce | [Order](../../request/order/order.md) | 1:0..1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Lifecycle

- **Requested → Authorized**: the policy checks pass and the RMA and return method are issued; **Requested → Rejected** (terminal) when they fail.
- **Authorized → In Transit → Received**: the parcel is tracked back and received; **Authorized → Expired** (terminal) when nothing arrives within the RMA validity (default 14 days).
- **Received → Inspected**: each line's condition is graded and its disposition decided.
- **Inspected → Resolved**: the refund, exchange order, or store credit is issued for the accepted quantity. Terminal.
- **Requested or Authorized → Cancelled** by the customer. Terminal.

## Operations

- request
- authorize
- reject
- receive
- inspect
- resolve
- cancel
- expire

## Integrity rules

1. A return is authorized only within the return window, counted from the delivery date of the line (default 30 days; final-sale, perishable, personalized, hygiene-sealed opened, and downloaded digital items are not returnable), unless a statutory right gives a longer or unconditional period, such as the 14-day withdrawal right for distance sales in the EU.
2. The refund for a line is the amount actually paid for the returned quantity: unit price less its allocated discounts, plus its tax; original shipping is refunded only when the whole order is returned or the return is the merchant's fault (wrong, damaged, or defective item).
3. A restocking fee (for example 15% of the line amount) or return shipping charge is deducted only when the published policy states it for that item category and the return is not the merchant's fault; it is shown as a separate deduction, not by lowering the refunded price.
4. If a promotion's qualifying condition (spend threshold, buy-two) is no longer met after the return, the benefit already given to the kept lines is recovered from the refund, as the published promotion terms state; it never makes the refund negative.
5. An exchange creates a new Order for the replacement at no charge when it is the same item in another size or color at the same price; a price difference is charged or refunded. The replacement may ship before the return is received only under the merchant's advance-exchange policy, with an authorization held for its value.
6. The refund is issued no later than the period the jurisdiction requires after receipt or proof of dispatch (EU: 14 days from the withdrawal notice), to the original tender of the [Order Payment](../../request/order/order-payment.md).
