---
type: entity
title: "Order"
---

# Order

Subject: [Requests, Quotes, and Orders](../README.md).

Also known as: Order (E-Commerce), Sales Order (Wholesale and Distribution).

## Definition and detail

An authorized request to supply Products or Services under commercial or operational terms.

Logical attributes: Order Identifier; Order Number; Order Type; Order Status; Order Date; Required Date; Ordering Party; Currency; Total Amount; Channel; Accepted Terms Reference.

### In industries

- **Order** (E-Commerce): The Merchant's accepted commercial record of a Customer's checkout. It is placed by a signed-in customer or a guest identified only by email and addresses, and holds the totals as accepted at checkout. Payment ([Order Payment](order-payment.md)), fulfillment, and returns keep their own status; the order status only summarizes them. An e-commerce order is released to fulfillment only when every tender is authorized (or is a pay-later tender such as invoice or cash on delivery) and any fraud review has approved it; checkout revalidates price, promotion, tax, inventory, and delivery promise before acceptance. Attributes: Order Identifier; Order Number; Order Type; Order Status; Order Date; Currency; Subtotal; Discount Total; Shipping Total; Tax Total; Grand Total; Customer reference or Guest Email; Buyer reference; Fraud Review Status; Price and Tax Calculation Reference.
- **Sales Order** (Wholesale and Distribution): A business customer's order on a trade account, usually against its customer purchase order number, priced from the account's price list and agreed terms, accepted only within the customer's credit, fulfilled from stock or by drop-ship in one or several deliveries, and invoiced after delivery (or, by agreement, in advance). Delivery and invoicing progress are tracked separately. Attributes: Order Identifier; Order Number; Trade Account; Customer Purchase Order Number; Customer Purchase Order Date; Order Date; Requested Delivery Date; Selling Legal Entity; Price List; Payment Terms; Ship-To; Currency; Total Amount; Credit Check Result; Delivery Progress; Invoicing Progress.
- **Product Order** (Telecommunications): a customer request to add, modify, move, suspend, resume, or disconnect products, decomposed into service and resource orders; see [Product Order](product-order.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#order) | Order |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#checkout-and-orders) | Order |
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#quotes-and-sales-orders) | Sales Order |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Request](../request/request.md) | may become | Order | 1:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Order | contains | [Order Line](order-line.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Cart](cart.md) | converts to | Order | 1:0..1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Customer](../../party/party/customer.md) | places | Order | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Order | uses | [Order Address](../../../../industry-patterns/e-commerce.md#concepts-applications-typically-add) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Order | is paid through | [Order Payment](order-payment.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Order | releases | [Fulfillment Order](../../fulfillment/fulfillment/fulfillment-order.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Order | receives | [Return](../../fulfillment/return/sales-return.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Order | receives | [Fraud Review](../../case/decision/decision.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Return](../../fulfillment/return/sales-return.md) | may produce | Order | 1:0..1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Order | receives | [Cancellation](cancellation.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Trade Account](../../party/customer-account/customer-account.md) | places | Sales Order | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Sales Order | releases | [Fulfillment Order](../../fulfillment/fulfillment/fulfillment-order.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Sales Order | is billed by | [Sales Invoice](../../finance/invoice/invoice.md) | M:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

The order status summarizes the order; payment, fulfillment, shipment, return, and refund each keep their own status on their own records.

- **Draft → Submitted**: the ordering party confirms the order (checkout, signature, order capture).
- **Submitted → Accepted**: the supplier's checks pass and it commits to the order; **Submitted → Rejected** (terminal) when they fail.
- **Accepted → Held → Accepted**: a review (fraud, credit, payment problem, missing information) stops release; releasing the hold records who released it.
- **Accepted → In Fulfillment**: the first line is released to fulfillment.
- **In Fulfillment → Completed**: every line is fulfilled or cancelled.
- **Completed → Closed**: the return, billing, and dispute windows have ended. Terminal.
- **Submitted, Accepted, or Held → Cancelled**: every line is cancelled before fulfillment. Terminal.

Where goods are invoiced after delivery (business-to-business), fulfillment and invoicing progress separately: an order may be delivered and not yet invoiced, or invoiced in advance and not yet delivered. It is **Completed** only when every line is both fulfilled and invoiced, or its remainder is cancelled (short-closed) with a reason; an order for services that are not delivered is completed by invoicing alone.

## Operations

- submit
- accept
- reject
- hold
- release-hold
- amend
- cancel
- complete
- close

## Integrity rules

1. An accepted Order keeps the commercial terms it was accepted under: for each line the Offering, unit price, discounts, charges, and taxes, with the price and promotion versions that produced them. Later catalog or price changes do not change it.
2. The order total equals the sum of line totals plus order-level charges (shipping, fees) plus tax minus order-level discounts, rounded by the currency's rule; a recorded total that differs from this sum is refused.
3. After acceptance, lines are not edited in place: a change is an accepted [Change Request](change-request.md) or a [Cancellation](cancellation.md), and the order keeps both the original and the changed terms.
4. A Held order releases nothing to fulfillment; every hold records its reason and the role that may release it.
5. An Order is Completed only when, for every line, fulfilled quantity plus cancelled quantity equals ordered quantity.
6. The ordering party, the recipient, and the payer may be different parties; an order names each where it differs.
7. An order that carries the customer's own purchase order number keeps it; a second open order from the same customer with the same customer purchase order number is refused as a probable duplicate unless the customer confirms it, which is recorded.
8. An order on a credit account is accepted, and later released to fulfillment, only within the customer's credit ([Customer Account](../../party/customer-account/customer-account.md) rule 2, [Credit Limit](../../party/customer-account/credit-limit.md) rules 3–4); otherwise it is held for credit.
9. An order is closed or cancelled only after the [Reservations](../../scheduling/reservation/reservation.md) of stock held for its lines are released; closing never leaves stock reserved for it.
10. Invoicing never exceeds what was ordered, beyond the invoicing tolerance, nor (where the terms invoice after delivery) what was delivered ([Order Line](order-line.md) rule 6).
