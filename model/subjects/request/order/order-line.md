---
type: entity
title: "Order Line"
---

# Order Line

Subject: [Requests, Quotes, and Orders](../README.md).

Also known as: Order Line (E-Commerce), Sales Order Line (Wholesale and Distribution).

## Definition and detail

One requested Product, Service, or chargeable unit within an Order.

Logical attributes: Order Line Identifier; Line Number; Offering; Quantity Ordered; Unit of Measure; Conversion to Stock Unit; Unit Price; Price Version; Discount Amount; Allocated Order Discount; Tax Amount; Line Amount; Quantity Fulfilled; Quantity Cancelled; Quantity Returned; Quantity Invoiced; Amount Invoiced; Line Status.

### In industries

- **Order Line** (E-Commerce): An immutable commercial record of one ordered Offering (normally one SKU), with its own ship-to and fulfillment method so one order can ship to several addresses or mix shipping, store pickup, and digital delivery. A backordered line is allocated in order-date sequence as stock arrives; a preorder line is not released before the Offering's release date, and its payment authorization is renewed close to release because authorizations expire. Tax is calculated per line for the ship-to (or pickup) jurisdiction. Attributes: Order Line Identifier; Line Number; Product Name Snapshot; SKU Snapshot; Quantity Ordered; Unit Price; Price Version; Applied Promotions; Discount Amount; Allocated Order Discount; Tax Amount; Tax Jurisdiction; Line Total; Ship-To Address Snapshot; Requested Fulfillment Method; Backorder or Preorder Indicator; Expected Release Date; Line Status.
- **Sales Order Line** (Wholesale and Distribution): one item in the unit the customer orders (each, case, pallet), converted to the stock unit for reservation and picking, with its requested delivery date and the warehouse (or drop-ship supplier) that fulfills it; delivered and invoiced quantities are kept separately. Attributes: Order Line Identifier; Line Number; Product; Quantity Ordered; Unit; Conversion to Stock Unit; Unit Price; Price Source; Discount; Requested Delivery Date; Fulfilling Location; Quantity Reserved; Quantity Delivered; Quantity Invoiced; Quantity Returned; Quantity Short-Closed.
- **Product Order Item** (Telecommunications): an action (add, modify, delete) on one product of a Product Order; see [Product Order Item](product-order-item.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#order-line) | Order Line |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#checkout-and-orders) | Order Line |
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#quotes-and-sales-orders) | Sales Order Line |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Order](order.md) | contains | Order Line | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Order Line | requests | [Offering](../../product/offering/offering.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Order Line | snapshots | [Offering](../../product/offering/offering.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Order Line | receives | [Inventory Reservation](../../scheduling/reservation/reservation.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Fulfillment Line](../../fulfillment/fulfillment/fulfillment-line.md) | satisfies | Order Line | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Return Line](../../fulfillment/return/return-line.md) | refers to | Order Line | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Order Line | receives | [Cancellation](cancellation.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Order Line | bears | [Tax](../../product/offering/price-component.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Lifecycle

A line's status follows its quantities rather than being set by hand:

- **Open → Allocated**: the ordered quantity is reserved at a fulfillment source; **Open → Backordered** when it cannot be, and the backorder is allowed.
- **Allocated → Partially Fulfilled → Fulfilled**: fulfilled quantity reaches the ordered quantity less cancelled quantity.
- **Open, Allocated, or Backordered → Cancelled**: all of the remaining quantity is cancelled. Terminal.
- **Fulfilled → Closed**: the return window has ended. Terminal.

## Operations

- price
- allocate
- backorder
- cancel-quantity
- record-fulfillment
- record-return
- record-invoicing

## Integrity rules

1. An Order Line identifies what is requested and its quantity or scope.
2. Quantity fulfilled plus quantity cancelled never exceeds quantity ordered, unless an over-delivery tolerance allows it. The tolerance is the Product's or Offering's, else the business default; a Product's tolerance may be stricter than the default, and zero means exact. Fulfilling beyond the tolerance requires a role authorized to override it, recorded with the reason.
3. Quantity returned never exceeds quantity fulfilled (delivered) less quantity already returned.
4. The unit price, discounts, and taxes are the values accepted with the order, with the price and promotion versions that produced them; they are not recalculated from the current catalog.
5. An order-level discount is allocated to the lines it qualifies, in proportion to their value at acceptance (rounded to the currency unit, the remainder to the largest line); the allocation is kept, so a partial return or cancellation refunds the discounted amount actually paid for that quantity.
6. Quantity invoiced never exceeds quantity ordered, and, where the terms invoice after delivery, quantity fulfilled less quantity returned; the amount invoiced never exceeds the line amount by more than the invoicing tolerance (stated as a percentage of the line amount, which may be zero). Advance invoicing is allowed only where the order's terms provide for it.
7. Quantities are kept in the ordered unit and in the stock unit, converted by the Product's [Unit Conversion](../../measurement/measure/unit-conversion.md); a fractional quantity in a whole-number unit is refused ([Unit of Measure](../../measurement/measure/unit-of-measure.md) rule 1).
