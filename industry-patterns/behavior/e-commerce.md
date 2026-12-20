---
type: industry-behavior
title: "E-Commerce: behavior"
description: "The roles, relationships, lifecycles, business events and baseline rules of e-commerce, linking to the definitions in the model."
---

# E-Commerce Model Pattern: business definitions

This page is the overview of e-commerce behavior. The [industry pattern](../e-commerce.md) supplies context, variants, selection guidance, and modeling questions. Each lifecycle and rule summarized here is defined on the concept page it governs; follow the links for the detail. Applications select and specialize these requirements and define their own architecture.

Relationships retain their source expressions and original cardinalities; consult [the manifest](../../model/model.json) and [semantic review](../../model/integration-review.md) before interpreting unresolved endpoints. Lifecycle descriptions are business guidance, not implementation state machines.

## Actors and roles

| Role | Meaning |
|---|---|
| Customer | Party that shops, orders, receives value, or pays; may be a guest without an account. |
| Buyer | Party Role authorized to place an Order (in B2B, under the buying organization's approval rules). |
| Recipient | Party or contact designated to receive fulfillment, which may differ from the Buyer (a gift). |
| Payer | Party whose payment method funds the Order. |
| Merchant | Organization responsible for the storefront, the customer relationship, and the merchant of record. |
| Seller | Party supplying an Offering in a marketplace; receives payouts net of commission. |
| Fulfillment Provider | Party that picks, packs, ships, or delivers (own warehouse, store, third-party logistics, drop-ship supplier). |
| Carrier | Party transporting a Shipment and reporting its tracking events. |
| Payment Provider | Party authorizing, capturing, settling, refunding, and reporting chargebacks. |
| Customer Service Agent | Role changing, cancelling, and refunding orders within authority limits. |
| Fraud Analyst | Role reviewing orders held for fraud and recording the decision. |
| Returns Inspector | Role receiving and grading returned items and deciding their disposition. |

Rule: Customer, Buyer, Recipient, and Payer may be different Parties or roles.

## Standard relationship model

The cross-industry relationships are not repeated here: Order contains Order Line, Offering has Price, Customer places Order, and Shipment contains Shipment Item are on [Order](../../model/subjects/request/order/order.md#relationships), [Offering](../../model/subjects/product/offering/offering.md#relationships), and [Shipment](../../model/subjects/fulfillment/fulfillment/shipment.md#relationships). The table lists the relationships this pattern binds, with its own terms.

| Source | Relationship | Target | Cardinality |
|---|---|---|---|
| [Merchant](../../model/subjects/party/party/organization.md) | operates | [Channel](../../model/subjects/product/offering/channel.md) | 1:M |
| [Channel](../../model/subjects/product/offering/channel.md) | presents | [Catalog](../../model/subjects/product/offering/catalog.md) | M:M |
| [Catalog](../../model/subjects/product/offering/catalog.md) | contains | [Category](../../model/subjects/classification/classification/classification.md) | 1:M |
| [Category](../../model/subjects/classification/classification/classification.md) | classifies | [Offering](../../model/subjects/product/offering/offering.md) | M:M |
| [Product](../../model/subjects/product/product/product.md) | has | [Product Variant](../../model/subjects/product/product/product-variant.md) | 1:M |
| [Catalog](../../model/subjects/product/offering/catalog.md) | publishes | [Offering](../../model/subjects/product/offering/offering.md) | M:M |
| [Customer](../../model/subjects/party/party/customer.md) | owns | [Cart](../../model/subjects/request/order/cart.md) | 1:M |
| [Cart](../../model/subjects/request/order/cart.md) | contains | [Cart Line](../../model/subjects/request/order/cart-line.md) | 1:M |
| [Cart Line](../../model/subjects/request/order/cart-line.md) | selects | [Offering](../../model/subjects/product/offering/offering.md) | M:1 |
| [Cart](../../model/subjects/request/order/cart.md) | converts to | [Order](../../model/subjects/request/order/order.md) | 1:0..1 |
| [Customer](../../model/subjects/party/party/customer.md) | places | [Order](../../model/subjects/request/order/order.md) | 1:M |
| [Order Line](../../model/subjects/request/order/order-line.md) | snapshots | [Offering](../../model/subjects/product/offering/offering.md) | M:1 |
| [Order](../../model/subjects/request/order/order.md) | uses | Order Address (review) | 1:M |
| [Inventory Item](../../model/subjects/resource/inventory-item/inventory-item.md) | stocks | [Product Variant](../../model/subjects/product/product/product-variant.md) | M:1 |
| [Inventory Reservation](../../model/subjects/scheduling/reservation/reservation.md) | reserves | [Inventory Item](../../model/subjects/resource/inventory-item/inventory-item.md) | M:1 |
| [Order Line](../../model/subjects/request/order/order-line.md) | receives | [Inventory Reservation](../../model/subjects/scheduling/reservation/reservation.md) | 1:M |
| [Payment Authorization](../../model/subjects/finance/payment/payment-authorization.md) | may produce | [Payment](../../model/subjects/finance/payment/payment.md) | 1:M |
| [Payment](../../model/subjects/finance/payment/payment.md) | applies through | [Payment Allocation](../../model/subjects/finance/payment/payment-allocation.md) | 1:M |
| [Payment Allocation](../../model/subjects/finance/payment/payment-allocation.md) | settles | [Order](../../model/subjects/request/order/order.md) | M:1 |
| [Order](../../model/subjects/request/order/order.md) | releases | [Fulfillment Order](../../model/subjects/fulfillment/fulfillment/fulfillment-order.md) | 1:M |
| [Fulfillment Order](../../model/subjects/fulfillment/fulfillment/fulfillment-order.md) | contains | [Fulfillment Line](../../model/subjects/fulfillment/fulfillment/fulfillment-line.md) | 1:M |
| [Fulfillment Line](../../model/subjects/fulfillment/fulfillment/fulfillment-line.md) | satisfies | [Order Line](../../model/subjects/request/order/order-line.md) | M:1 |
| [Shipment](../../model/subjects/fulfillment/fulfillment/shipment.md) | contains | [Shipment Item](../../model/subjects/fulfillment/fulfillment/shipment-item.md) | 1:M |
| [Shipment Item](../../model/subjects/fulfillment/fulfillment/shipment-item.md) | fulfills | [Fulfillment Line](../../model/subjects/fulfillment/fulfillment/fulfillment-line.md) | M:1 |
| [Shipment](../../model/subjects/fulfillment/fulfillment/shipment.md) | results in | [Delivery](../../model/subjects/fulfillment/fulfillment/delivery.md) | 1:M |
| [Order](../../model/subjects/request/order/order.md) | receives | [Return](../../model/subjects/fulfillment/return/sales-return.md) | 1:M |
| [Return](../../model/subjects/fulfillment/return/sales-return.md) | contains | [Return Line](../../model/subjects/fulfillment/return/return-line.md) | 1:M |
| [Return Line](../../model/subjects/fulfillment/return/return-line.md) | refers to | [Order Line](../../model/subjects/request/order/order-line.md) | M:1 |
| [Return](../../model/subjects/fulfillment/return/sales-return.md) | may cause | [Refund](../../model/subjects/finance/payment/refund.md) | 1:M |
| [Customer](../../model/subjects/party/party/customer.md) | opens | [Customer Case](../../model/subjects/case/case/case.md) | 1:M |
| [Offering](../../model/subjects/product/offering/offering.md) | offers | [Product Variant](../../model/subjects/product/product/product-variant.md) | M:1 |
| [Offering](../../model/subjects/product/offering/offering.md) | offers | [Product](../../model/subjects/product/product/product.md) | M:1 |
| [Promotion](../../model/subjects/product/offering/promotion.md) | targets | [Offering](../../model/subjects/product/offering/offering.md) | M:M |
| [Promotion](../../model/subjects/product/offering/promotion.md) | produces | [Order Adjustment](../../model/subjects/finance/invoice/adjustment.md) | 1:M |
| [Order](../../model/subjects/request/order/order.md) | is paid through | [Order Payment](../../model/subjects/request/order/order-payment.md) | 1:M |
| [Order Payment](../../model/subjects/request/order/order-payment.md) | uses | [Payment Method](../../model/subjects/finance/payment/payment-method.md) | M:1 |
| [Order Payment](../../model/subjects/request/order/order-payment.md) | is authorized by | [Payment Authorization](../../model/subjects/finance/payment/payment-authorization.md) | 1:M |
| [Order Payment](../../model/subjects/request/order/order-payment.md) | is captured as | [Payment](../../model/subjects/finance/payment/payment.md) | 1:M |
| [Order Payment](../../model/subjects/request/order/order-payment.md) | is refunded by | [Refund](../../model/subjects/finance/payment/refund.md) | 1:M |
| [Chargeback](../../model/subjects/case/case/dispute.md) | disputes | [Order Payment](../../model/subjects/request/order/order-payment.md) | M:1 |
| [Order](../../model/subjects/request/order/order.md) | receives | [Cancellation](../../model/subjects/request/order/cancellation.md) | 1:M |
| [Order Line](../../model/subjects/request/order/order-line.md) | receives | [Cancellation](../../model/subjects/request/order/cancellation.md) | 1:M |
| [Return](../../model/subjects/fulfillment/return/sales-return.md) | may produce | [Order](../../model/subjects/request/order/order.md) | 1:0..1 |
| [Order Line](../../model/subjects/request/order/order-line.md) | bears | [Tax](../../model/subjects/product/offering/price-component.md) | 1:M |
| [Order](../../model/subjects/request/order/order.md) | receives | [Fraud Review](../../model/subjects/case/decision/decision.md) | 1:M |
| [Inventory Item](../../model/subjects/resource/inventory-item/inventory-item.md) | is held at | [Fulfillment Location](../../model/subjects/location/facility/facility.md) | M:1 |
| [Fulfillment Order](../../model/subjects/fulfillment/fulfillment/fulfillment-order.md) | is sourced from | [Fulfillment Location](../../model/subjects/location/facility/facility.md) | M:1 |

```mermaid
erDiagram
    CUSTOMER ||--o{ CART : owns
    CART ||--o{ CART_LINE : contains
    CART_LINE }o--|| OFFERING : selects
    CART ||--o| ORDER : converts_to
    ORDER ||--o{ ORDER_LINE : contains
    ORDER ||--o{ ORDER_PAYMENT : is_paid_through
    ORDER_LINE ||--o{ FULFILLMENT_LINE : fulfilled_by
    FULFILLMENT_ORDER ||--o{ FULFILLMENT_LINE : contains
    FULFILLMENT_ORDER }o--|| FULFILLMENT_LOCATION : sourced_from
    FULFILLMENT_ORDER ||--o{ SHIPMENT : ships_as
    SHIPMENT ||--o{ SHIPMENT_ITEM : contains
    ORDER ||--o{ SALES_RETURN : receives
    SALES_RETURN ||--o{ RETURN_LINE : contains
    ORDER_PAYMENT ||--o{ REFUND : refunded_by
    PROMOTION ||--o{ ORDER_ADJUSTMENT : produces
```

## Lifecycle models

Cart, Order, payment, fulfillment, shipment, and return each have their own lifecycle; an Order status such as "Shipped" is derived from its lines and fulfillments, not set by hand. The lifecycles are on the concept pages:

- [Cart](../../model/subjects/request/order/cart.md#lifecycle): Active → Checked Out, Merged, Abandoned (recoverable), or Expired.
- [Order](../../model/subjects/request/order/order.md#lifecycle): Draft → Submitted → Accepted (↔ Held) → In Fulfillment → Completed → Closed, or Cancelled before fulfillment.
- [Order Line](../../model/subjects/request/order/order-line.md#lifecycle): quantities ordered, allocated, backordered, cancelled, fulfilled, and returned, not one status.
- [Order Payment](../../model/subjects/request/order/order-payment.md#lifecycle): Pending → Authorized → Partially Captured → Captured → Partially Refunded → Refunded, with Voided, Expired, and Charged Back.
- [Promotion](../../model/subjects/product/offering/promotion.md#lifecycle): Draft → Scheduled → Active (↔ Paused) → Exhausted → Ended.
- [Fulfillment Order](../../model/subjects/fulfillment/fulfillment/fulfillment-order.md#lifecycle): Created → Released → Picking → Packed → Shipped, or Ready for Pickup → Picked Up, then Completed; Rejected by Location (re-sourced) or Cancelled.
- [Shipment](../../model/subjects/fulfillment/fulfillment/shipment.md#lifecycle): Planned → Packed → Dispatched → In Transit → Delivered, with Exception and Lost; failed attempts and refusals are on [Delivery](../../model/subjects/fulfillment/fulfillment/delivery.md#integrity-rules).
- [Sales Return](../../model/subjects/fulfillment/return/sales-return.md#lifecycle): Requested → Authorized → In Transit → Received → Inspected → Resolved, or Rejected, Cancelled, or Expired.
- [Dispute](../../model/subjects/case/case/dispute.md#lifecycle) for chargebacks.

## Business events

- Offering Published or Withdrawn; Price Activated; Promotion Activated, Paused, or Ended
- Item Added to Cart; Cart Abandoned; Cart Merged
- Checkout Started; Order Submitted
- Fraud Review Requested; Order Held, Released, Accepted, or Rejected
- Inventory Allocated, Released, or Backordered
- Payment Authorized, Declined, Reauthorized, Captured, Voided, or Expired
- Promotion Code Redeemed or Redemption Released
- Fulfillment Order Released, Rejected by Location, or Re-sourced
- Ready for Pickup; Picked Up
- Shipment Dispatched; Carrier Event Received; Delivery Exception; Delivered; Declared Lost
- Cancellation Requested, Accepted, or Rejected
- Return Requested, Authorized, Received, Inspected, or Resolved
- Refund Issued; Store Credit Issued
- Chargeback Received, Represented, Won, or Lost
- Seller Payout Settled

Events record what happened; lifecycle transitions define what changes are allowed because of those events.

## Baseline business and integrity rules

An overview; each rule is stated in full, testably, on the concept it governs.

1. An Offering is ordered only while active in the Channel, market, and period, within its per-order limits ([Offering](../../model/subjects/product/offering/offering.md#integrity-rules)).
2. Checkout reprices, revalidates promotion codes, recalculates tax for the ship-to address, and rechecks availability; changed values are confirmed by the customer ([Cart](../../model/subjects/request/order/cart.md#integrity-rules)).
3. An accepted Order keeps the price, promotion, tax, and address snapshots that reproduce its totals: line totals + shipping + tax − discounts ([Order](../../model/subjects/request/order/order.md#integrity-rules), [Order Line](../../model/subjects/request/order/order-line.md#integrity-rules)).
4. Promotions follow stacking, exclusivity, and code-use limits, and order-level discounts are allocated to lines so that refunds and returns reverse them ([Promotion](../../model/subjects/product/offering/promotion.md#integrity-rules)).
5. Tax is calculated per line by jurisdiction and kept as calculated ([Tax](../../model/subjects/product/offering/price-component.md#integrity-rules)).
6. Allocation never exceeds available-to-promise unless backorder or preorder is allowed; an Order Line may be split across Fulfillment Orders and Shipments ([Inventory Item](../../model/subjects/resource/inventory-item/inventory-item.md), [Fulfillment Order](../../model/subjects/fulfillment/fulfillment/fulfillment-order.md#integrity-rules)).
7. Fulfilled plus cancelled quantity never exceeds ordered quantity, and returned quantity never exceeds delivered quantity net of earlier returns ([Order Line](../../model/subjects/request/order/order-line.md#integrity-rules), [Return Line](../../model/subjects/fulfillment/return/return-line.md#integrity-rules)).
8. Capture never exceeds the authorized amount unless incremental authorization is supported; capture happens at shipment for physical goods; expired authorizations are reauthorized, not captured ([Order Payment](../../model/subjects/request/order/order-payment.md#integrity-rules)).
9. Refunds go to the original tender, never exceed captured value net of earlier refunds, and are issued within the legal deadline ([Order Payment](../../model/subjects/request/order/order-payment.md#integrity-rules), [Sales Return](../../model/subjects/fulfillment/return/sales-return.md#integrity-rules)).
10. Returns are accepted within the return window, inspected before refund, and may carry restocking fees and promotion clawbacks ([Sales Return](../../model/subjects/fulfillment/return/sales-return.md#integrity-rules)).
11. Chargebacks are recorded against the Order Payment and answered with evidence before the network deadline ([Order Payment](../../model/subjects/request/order/order-payment.md#integrity-rules), [Dispute](../../model/subjects/case/case/dispute.md#integrity-rules)).
12. Every financial adjustment keeps its reason, source, currency, and calculation evidence ([Adjustment](../../model/subjects/finance/invoice/adjustment.md)).
13. Raw card credentials are never stored; only provider tokens and masked display data are kept ([Payment Method](../../model/subjects/finance/payment/payment-method.md)).
