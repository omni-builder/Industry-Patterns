---
type: entity
title: "Order Line"
---

# Order Line

Subject: [Requests, Quotes, and Orders](../README.md). ABE: [Order](README.md).

Also known as: Order Line (E-Commerce).

## Definition and detail

One requested Product, Service, or chargeable unit within an Order.

Logical attributes: Order Line Identifier; Line Number; Offering; Quantity Ordered; Unit of Measure; Unit Price; Price Version; Discount Amount; Allocated Order Discount; Tax Amount; Line Amount; Quantity Fulfilled; Quantity Cancelled; Quantity Returned; Line Status.

### In industries

- **Order Line** (E-Commerce): An immutable commercial record of one ordered Offering (normally one SKU), with its own ship-to and fulfillment method so one order can ship to several addresses or mix shipping, store pickup, and digital delivery. A backordered line is allocated in order-date sequence as stock arrives; a preorder line is not released before the Offering's release date, and its payment authorization is renewed close to release because authorizations expire. Tax is calculated per line for the ship-to (or pickup) jurisdiction. Attributes: Order Line Identifier; Line Number; Product Name Snapshot; SKU Snapshot; Quantity Ordered; Unit Price; Price Version; Applied Promotions; Discount Amount; Allocated Order Discount; Tax Amount; Tax Jurisdiction; Line Total; Ship-To Address Snapshot; Requested Fulfillment Method; Backorder or Preorder Indicator; Expected Release Date; Line Status.
- **Product Order Item** (Telecommunications): an action (add, modify, delete) on one product of a Product Order; see [Product Order Item](product-order-item.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#order-line) | Order Line |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#order-line) | Order Line |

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

## Integrity rules

1. An Order Line identifies what is requested and its quantity or scope.
2. Quantity fulfilled plus quantity cancelled never exceeds quantity ordered, unless an over-delivery tolerance stated on the Offering allows it.
3. Quantity returned never exceeds quantity fulfilled (delivered) less quantity already returned.
4. The unit price, discounts, and taxes are the values accepted with the order, with the price and promotion versions that produced them; they are not recalculated from the current catalog.
5. An order-level discount is allocated to the lines it qualifies, in proportion to their value at acceptance (rounded to the currency unit, the remainder to the largest line); the allocation is kept, so a partial return or cancellation refunds the discounted amount actually paid for that quantity.
