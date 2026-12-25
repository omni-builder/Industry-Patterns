---
type: industry-pattern
title: "E-Commerce"
description: "Selling online: catalogs and offers, carts and checkout, orders, payment, fulfillment, returns and refunds."
---

# E-Commerce Model Pattern

Domain: [Retail and E-commerce](../domains/function-matrix.md#retail-and-e-commerce): the business functions to discover first ([all functions](../business-functions/functions.md)).

## Intent

Model businesses that present products or services through digital catalogs, accept customer orders, collect payment, fulfill goods or services, and manage cancellations, returns, refunds, chargebacks, and customer service.

This pattern specializes the Cross-Industry Party, Product, Offering, Agreement, Order, Fulfillment, Invoice, Payment, Classification, Status, Event, and Measurement concepts.

## Business overview

**Customer → Catalog/Offering → Cart → Checkout (price, promotion, tax, payment authorization, fraud review) → Order → Allocation and Fulfillment Orders → Shipment and Capture → Delivery → Return/Refund → Chargeback**

A Merchant publishes Offerings through one or more Catalogs and Channels. A Customer, signed in or as a guest, selects Offerings and builds a Cart. Checkout reprices the Cart, applies promotions under their stacking rules, calculates tax for the ship-to jurisdiction, authorizes each tender (card, wallet, gift card, store credit), and screens the order for fraud; the accepted Order keeps the prices, promotion versions, and taxes as accepted. Order Lines are allocated to fulfillment locations against available-to-promise stock, or backordered; one order may split into several fulfillment orders and shipments, and the card is captured shipment by shipment. Delivery starts the return window. A Sales Return is refunded to the original tender, net of allocated discounts and any published restocking fee; a cardholder may instead dispute the payment with the issuer, which arrives as a Chargeback the merchant accepts or contests.

## Pattern variants

### Simple

Use for a single merchant, one storefront, simple pricing, and direct fulfillment.

Core concepts: Customer; Product; Offering; Price; Cart; Cart Line; Order; Order Line; Order Payment; Payment; Shipment; Return; Refund.

### Standard

Use as the default for production commerce.

Adds: Merchant; Channel; Catalog; Category; Product Variant; Inventory Item; Inventory Reservation; Order Address; Promotion; Order Adjustment; Tax; Fraud Review; Payment Method; Gift Card or Store Credit; Payment Authorization; Payment Allocation; Fulfillment Order; Fulfillment Line; Shipment Item; Delivery; Cancellation; Return Line; Chargeback; Customer Case.

### Enterprise

Use for marketplaces, multiple sellers or legal entities, multiple fulfillment nodes, complex pricing, subscriptions, cross-border commerce, or omnichannel operations.

Adds: Seller; Marketplace Listing; Seller Offer; Price List; Contract Price; Fulfillment Location; Sourcing Rule; Package; Carrier Service; Subscription; Digital Entitlement; Settlement; Commission; Payout; Currency Conversion; Trade Compliance.

A fulfillment split is several [Fulfillment Orders](#fulfillment-order) for one order; a fraud assessment is the [Fraud Review](#fraud-review); a payment dispute is a [Chargeback](#chargeback).

## Actors and roles

See [canonical actors and roles](behavior/e-commerce.md#actors-and-roles).

## Catalog and merchandising concepts

### Merchant

Canonical concept: [Organization](../model/subjects/party/party/organization.md) (as Merchant).

The selling legal entity: it owns the customer relationship, the return policy, the tax registrations that decide where tax is collected, and the merchant accounts payments settle into.

### Channel

Canonical concept: [Channel](../model/subjects/product/offering/channel.md).

Web store, app, marketplace storefront, or store point of sale; prices, promotions, and catalogs are often channel-specific, and the channel is recorded on every order.

### Catalog

Canonical concept: [Catalog](../model/subjects/product/offering/catalog.md).

The published assortment for a market, currency, and locale; an offering not in the active catalog cannot be checked out.

### Category

Canonical concept: [Classification](../model/subjects/classification/classification/classification.md) (as Category).

The navigation and merchandising tree (Women › Shoes › Running); categories also drive promotion eligibility, return-policy exceptions, and tax codes.

### Product

Canonical concept: [Product](../model/subjects/product/product/product.md).

The style or item customers recognize (a running shoe model), carrying descriptions and media shared by its variants.

### Product Variant

Canonical concept: [Product Variant](../model/subjects/product/product/product-variant.md).

The SKU that is stocked, priced, shipped, and returned (size 42, blue); inventory and order lines are always at variant level.

### Offering

Canonical concept: [Offering](../model/subjects/product/offering/offering.md).

A variant made available in a channel with its sale window, order quantity limits, and preorder release date.

### Price

Canonical concept: [Price](../model/subjects/product/offering/price.md).

List and sale prices with effective dates; the price shown at checkout is the one kept on the order line, with its version.

### Price List

Canonical concept: [Price List](../model/subjects/product/offering/price-list.md).

A set of prices for a market, currency, or customer group (business customers, members); one price list applies to an order.

### Promotion

Canonical concept: [Promotion](../model/subjects/product/offering/promotion.md).

Automatic and code-based discounts with priority, exclusivity, stacking groups, and redemption limits; order-level benefits are allocated to lines so partial returns refund what was actually paid.

## Customer and shopping concepts

### Customer

Canonical concept: [Customer](../model/subjects/party/party/customer.md).

A registered customer with an account, or a guest known only by email and addresses on the order; promotion limits and fraud checks count guests by email and payment instrument.

### Shopping Session

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The browsing context (channel, device, referral, entry campaign) that links a cart to the visit that created it; it feeds conversion and attribution reporting and is discarded after the retention period, while the order keeps only the campaign it was attributed to.

### Cart

Canonical concept: [Cart](../model/subjects/request/order/cart.md).

Holds estimated prices and does not reserve stock; checkout reprices it, and a guest cart merges into the customer's cart at sign-in.

### Cart Line

Canonical concept: [Cart Line](../model/subjects/request/order/cart-line.md).

One offering and quantity in the cart, limited to the offering's maximum per order.

### Saved List

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

A wish list or save-for-later list owned by a registered customer; moving an item to the cart reprices it at the current price, and a list may be shared or used for back-in-stock and price-drop notices.

## Order concepts

### Order

Canonical concept: [Order](../model/subjects/request/order/order.md).

The accepted checkout, with totals as accepted; it is released to fulfillment only after payment authorization and fraud review, and its status summarizes payment, fulfillment, and returns rather than replacing them.

### Order Line

Canonical concept: [Order Line](../model/subjects/request/order/order-line.md).

One SKU with its price, allocated discounts, tax, ship-to, and fulfillment method; fulfilled, cancelled, and returned quantities are kept on it.

### Order Adjustment

Canonical concept: [Adjustment](../model/subjects/finance/invoice/adjustment.md) (as Order Adjustment).

Discounts from promotions, shipping charges, gift-wrap fees, and goodwill credits, each naming its source so totals can be reproduced.

### Tax

Canonical concept: [Price Component](../model/subjects/product/offering/price-component.md) (as Tax).

Tax per order line and per shipping charge, calculated for the ship-to address (or the pickup store) in each jurisdiction where the merchant is registered to collect; the jurisdiction and rate used are kept for returns and audits.

### Order Address

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The billing and ship-to addresses copied onto the order at checkout, so later edits to the customer's address book never change where a placed order ships or how it was taxed; a change of ship-to before shipment recalculates tax and shipping.

### Fraud Review

Canonical concept: [Decision](../model/subjects/case/decision/decision.md) (as Fraud Review).

The accept, review, or reject decision on an order from risk screening (velocity, address mismatch, device, 3-D Secure result); an order in review is held and not released until a reviewer decides, within a set time (default 24 hours) after which the authorization is at risk of expiring.

## Inventory and availability

### Inventory Item

Canonical concept: [Inventory Item](../model/subjects/resource/inventory-item/inventory-item.md).

Stock of one SKU at one location: on hand, reserved, and the available-to-promise quantity that checkout and allocation use.

### Inventory Reservation

Canonical concept: [Reservation](../model/subjects/scheduling/reservation/reservation.md) (as Inventory Reservation).

The allocation of stock to an order line at a location, made at order acceptance (or a short hold during checkout for limited releases) and released by cancellation or shipment.

### Fulfillment Location

Canonical concept: [Facility](../model/subjects/location/facility/facility.md) (as Fulfillment Location).

Warehouses, stores that ship or offer pickup, and drop-ship suppliers; sourcing chooses among them.

### Availability Promise

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The delivery date shown on the product page and at checkout ("order in 3 hours, delivered Thursday"), calculated from available-to-promise stock by fulfillment location, cut-off times and carrier transit; the promise given is kept on the order line so a late delivery can be measured against it.

## Payment concepts

### Payment Method

Canonical concept: [Payment Method](../model/subjects/finance/payment/payment-method.md).

Card, wallet, bank transfer, buy-now-pay-later, or cash on delivery; card details are held only as a provider token with masked display data.

### Gift Card or Store Credit

Canonical concept: [Payment Method](../model/subjects/finance/payment/payment-method.md) (as Gift Card or Store Credit).

Stored-value tenders redeemed at checkout and refundable to; gift cards sold are a liability until redeemed, so selling one is not revenue.

### Order Payment

Canonical concept: [Order Payment](../model/subjects/request/order/order-payment.md).

Each tender on the order with its authorized, captured, voided, refunded, and charged-back amounts; it decides capture per shipment, void versus refund, and refund to the original tender.

### Payment Authorization

Canonical concept: [Payment Authorization](../model/subjects/finance/payment/payment-authorization.md).

The issuer's approval to hold funds; it expires (commonly after about 7 days for cards), so backorders and preorders need reauthorization before capture.

### Payment

Canonical concept: [Payment](../model/subjects/finance/payment/payment.md).

A capture: money actually taken, normally per shipment for physical goods.

### Payment Allocation

Canonical concept: [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md).

Applies captured money to the order, or to the invoice for business customers who pay on account.

### Refund

Canonical concept: [Refund](../model/subjects/finance/payment/refund.md).

Money returned against a capture, never more than captured less earlier refunds and chargebacks; uncaptured money is voided instead.

### Chargeback

Canonical concept: [Dispute](../model/subjects/case/case/dispute.md) (as Chargeback).

A cardholder's dispute raised through the issuer: the funds are taken back first, and the merchant has a scheme deadline to accept or represent with evidence such as proof of delivery.

### Settlement

Canonical concept: [Settlement](../model/subjects/finance/payment/settlement.md).

Payment-provider settlements (captures less refunds, chargebacks, and fees) and marketplace settlements with sellers, reconciled to orders.

### Commission

Canonical concept: [Commission](../model/subjects/finance/invoice/commission.md).

The marketplace's fee on each seller's sale, reversed proportionally on refunds.

### Payout

Canonical concept: [Disbursement](../model/subjects/finance/payment/disbursement.md) (as Payout).

Money paid to marketplace sellers after commission and a holding period that covers returns and chargebacks.

## Fulfillment concepts

### Fulfillment Order

Canonical concept: [Fulfillment Order](../model/subjects/fulfillment/fulfillment/fulfillment-order.md).

The work sent to one location; splitting an order across locations or dates creates several, each with its own promised date.

### Fulfillment Line

Canonical concept: [Fulfillment Line](../model/subjects/fulfillment/fulfillment/fulfillment-line.md).

The quantity of an order line a location must ship; short picks go back to sourcing.

### Shipment

Canonical concept: [Shipment](../model/subjects/fulfillment/fulfillment/shipment.md).

A dispatch with carrier and tracking; dispatch triggers capture of the value of its lines and the shipping notification.

### Shipment Item

Canonical concept: [Shipment Item](../model/subjects/fulfillment/fulfillment/shipment-item.md).

What was physically shipped, with serial numbers where tracked; returns are checked against it.

### Package

Canonical concept: [Package](../model/subjects/fulfillment/fulfillment/package.md).

Each parcel with its own tracking number.

### Delivery

Canonical concept: [Delivery](../model/subjects/fulfillment/fulfillment/delivery.md).

Proof of delivery, which starts the return window and is the main evidence against "item not received" chargebacks.

### Digital Entitlement

Canonical concept: [Digital Entitlement](../model/subjects/agreement/agreement/digital-entitlement.md).

Access to downloads, licences, or streaming granted on payment; a downloaded item is usually not returnable.

### Subscription

Canonical concept: [Subscription](../model/subjects/agreement/agreement/subscription.md).

Replenishment and membership subscriptions that create recurring orders and recurring captures.

## Cancellation, return, and after-sale concepts

### Cancellation

Canonical concept: [Cancellation](../model/subjects/request/order/cancellation.md).

Accepted only for quantity not yet packed; it releases stock and voids the uncaptured authorization.

### Return

Canonical concept: [Sales Return](../model/subjects/fulfillment/return/sales-return.md) (as Return).

The authorized return (RMA) within the return window, resolved by refund, exchange, or store credit.

### Return Line

Canonical concept: [Return Line](../model/subjects/fulfillment/return/return-line.md).

The returned quantity of one order line, its condition grade, disposition, and refund amount.

### Disposition

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The decision taken at return inspection on what happens to the returned unit (restock as new, sell as open box, refurbish, return to vendor, scrap); it decides whether the unit goes back to available stock and whether a restocking fee or damage deduction applies to the refund.

### Customer Case

Canonical concept: [Case](../model/subjects/case/case/case.md) (as Customer Case).

"Where is my order", damaged item, and complaint cases, linked to the order, shipment, or return they concern.

## Standard relationship model

See [canonical standard relationship model](behavior/e-commerce.md#standard-relationship-model).

## Lifecycle models

See [canonical lifecycle models](behavior/e-commerce.md#lifecycle-models).

## Business events

See [canonical business events](behavior/e-commerce.md#business-events).

## Baseline business and integrity rules

See [canonical baseline business and integrity rules](behavior/e-commerce.md#baseline-business-and-integrity-rules).

## AI modeling questions

1. Is this single-merchant commerce or a multi-seller marketplace? **Default:** single merchant — a marketplace adds Seller, Seller Offer, Commission, Settlement, and Payout, and splits every order by seller.
2. Are Customers people, organizations, or both? **Default:** people, with guest checkout allowed; business buyers add accounts with several users, approval, and payment on invoice.
3. Are Products physical goods, digital goods, subscriptions, services, or bundles? **Default:** physical goods; digital goods add Digital Entitlement and change the return rules.
4. Do Product and SKU/Product Variant need to be distinct? **Default:** yes — size and color variants are the norm in apparel, footwear, and electronics; a catalog without variants still uses one variant per product.
5. Which Channels, markets, languages, and currencies are supported? **Default:** one web channel, one market, one currency; each additional market brings its own catalog, price list, and tax rules.
6. Are prices global, channel-specific, customer-specific, quantity-based, or contract-based? **Default:** list and sale price per channel and currency; contract prices only for business customers.
7. How are promotions qualified, combined, prioritized, and limited? **Default:** at most one order-level and one line-level promotion per order, exclusive promotions win, best benefit within a stacking group, single-use codes per customer — state the policy, since stacking is where margin leaks.
8. Is inventory tracked, and at which locations and units? **Default:** tracked per SKU per location; available-to-promise = on hand − allocated − safety stock, with inbound receipts added only for preorder and backorder promises.
9. Are backorders, preorders, reservations, or substitutions permitted? **Default:** preorders for announced items and no backorders otherwise; stock is allocated at order acceptance, not in the cart; substitutions only for grocery with customer consent.
10. Which fulfillment methods exist: shipment, pickup, digital delivery, activation, or service? **Default:** shipment plus store pickup if there are stores.
11. Can one Order split across sellers, locations, shipments, or delivery dates? **Default:** yes — ship what is available, split at most into two shipments per order, and capture per shipment.
12. When is payment authorized and captured? **Default:** authorize at checkout, capture at dispatch for physical goods and at delivery of the code for digital goods and gift cards; reauthorize when the authorization expires before capture.
13. Are partial payment, multiple tenders, invoicing, or payment-on-delivery allowed? **Default:** one card or wallet plus any number of gift cards or store credit; gift cards are redeemed first, invoicing only for approved business customers.
14. What cancellation, return, exchange, and refund policies apply? **Default:** cancellation until packed; returns within 30 days of delivery (or the statutory period where longer); refunds to the original tender; free exchanges for size and color; restocking fees only for opened electronics and only when published.
15. Which taxes, duties, trade restrictions, privacy requirements, and jurisdictions apply? **Default:** destination-based sales tax or VAT calculated per line for the ship-to address in jurisdictions where the merchant is registered (has nexus); cross-border duties only when shipping internationally.
16. Which events and measures must be retained for audit and analytics? **Default:** order, payment, shipment, return, refund, and chargeback events with the amounts and versions used; tax calculations for the statutory retention period.
17. Is guest checkout allowed, and how are guests recognized? **Default:** yes; guests are identified by email on the order, and a later account with the same email can claim past guest orders after email verification.
18. How are orders screened for fraud? **Default:** automatic screening at checkout with accept, review, or reject; review holds the order for up to 24 hours; rejected orders are cancelled and the authorization voided.
19. How are chargebacks handled? **Default:** represent with evidence when proof of delivery, matching address, or 3-D Secure authentication exists and the amount exceeds a threshold (for example 25 in the order currency); accept otherwise; never refund an order that is already charged back.
20. Are gift cards and store credit sold or issued? **Default:** gift cards sold as digital or physical items and accepted as tender; store credit issued for refunds only with the customer's choice; neither expires where the law forbids expiry.

## Candidate capabilities and use cases

The first vertical slice, from cart to money and back, is written as canonical use cases:

1. [Check Out Cart](../model/subjects/request/use-cases/check-out-cart.md) (price snapshot, promotions, tax, fraud review)
2. [Authorize and Capture Payment](../model/subjects/request/use-cases/authorize-and-capture-payment.md)
3. [Allocate and Ship Order](../model/subjects/fulfillment/use-cases/allocate-and-ship-order.md) (split shipments, backorders)
4. [Process Return and Refund](../model/subjects/fulfillment/use-cases/process-return-and-refund.md) (refund to original tender, exchanges)
5. [Handle Chargeback](../model/subjects/request/use-cases/handle-chargeback.md)

Further candidates: Browse Catalog; Maintain Cart; Redeem Gift Card; Cancel Order; Release Backorder; Track Delivery; Exchange Item; Settle Marketplace Seller.

## MDE modeling guidance

- Use the Cross-Industry Party and Party Role pattern; do not equate Customer with login identity.
- Treat Catalog data as current merchandising knowledge and Order Lines as historical commercial evidence.
- Keep Product, Product Variant, Offering, and Price separate whenever they change independently.
- Keep Order, Order Payment, Fulfillment, and Return as separate lifecycles; do not overload Order Status with every downstream condition.
- Model splits explicitly through Fulfillment Lines, Shipment Items, Order Payments, Payment Allocations, and Return Lines.
- Put calculation and eligibility rules on the operations they govern; use cases orchestrate choices and outcomes.
- Add marketplace Seller, Commission, Settlement, and Payout only when multiple commercial principals exist.

## Anti-patterns

### Product Equals SKU Equals Offering

This prevents several variants, channels, markets, prices, or availability windows from representing the same product cleanly.

### Cart as the Order

A Cart is mutable and estimated; an accepted Order is durable commercial evidence.

### One Order, One Shipment, One Payment

This fails under partial shipment, split fulfillment, backorders, partial capture, multiple tenders, and refunds.

### Order Status as Everything

Payment, fulfillment, shipment, return, and refund each need their own lifecycle and evidence.

### Current Catalog Reconstructs History

Catalog descriptions and prices change. Historical Orders require accepted snapshots and traceable adjustments.

### Refund Instead of Void

Refunding money that was only authorized costs fees and leaves a hold on the customer's card; uncaptured amounts are voided.

### Refund at List Price

Refunding a returned item at its list price ignores the order-level discount the customer received; the refund uses the discount allocated to that line.

## Physical mapping examples

| Logical name | Example physical name |
|---|---|
| Product Variant | `product_variant` |
| Offering | `offering` |
| Cart Line | `cart_line` |
| Order Line | `order_line` |
| Order Payment | `order_payment` |
| Inventory Reservation | `inventory_reservation` |
| Payment Authorization | `payment_authorization` |
| Fulfillment Order | `fulfillment_order` |
| Fulfillment Line | `fulfillment_line` |
| Shipment Item | `shipment_item` |
| Return Line | `return_line` |

Logical names remain authoritative; stack rules generate physical naming after logical acceptance.

## Future behavioral expansion

Future behavior belongs in the canonical subjects and references existing entities. Application-specific UI, architecture, and executable tests belong in the consuming application.

The cart-to-refund slice is written (see [Candidate capabilities and use cases](#candidate-capabilities-and-use-cases)). Next: backorder and preorder release, exchanges, gift card sale and redemption, and marketplace seller settlement.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | Subject |
|---|---|---|
| Merchant | [Merchant](../model/subjects/party/party/organization.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Channel | [Channel](../model/subjects/product/offering/channel.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Catalog | [Catalog](../model/subjects/product/offering/catalog.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Category | [Category](../model/subjects/classification/classification/classification.md) | [Classification](../model/subjects/classification/README.md) |
| Product | [Product](../model/subjects/product/product/product.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Product Variant | [Product Variant](../model/subjects/product/product/product-variant.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Offering | [Offering](../model/subjects/product/offering/offering.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Price | [Price](../model/subjects/product/offering/price.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Price List | [Price List](../model/subjects/product/offering/price-list.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Promotion | [Promotion](../model/subjects/product/offering/promotion.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Customer | [Customer](../model/subjects/party/party/customer.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Shopping Session | [Shopping Session](#concepts-applications-typically-add) | Application |
| Cart | [Cart](../model/subjects/request/order/cart.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Cart Line | [Cart Line](../model/subjects/request/order/cart-line.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Saved List | [Saved List](#concepts-applications-typically-add) | Application |
| Order | [Order](../model/subjects/request/order/order.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Order Line | [Order Line](../model/subjects/request/order/order-line.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Order Adjustment | [Order Adjustment](../model/subjects/finance/invoice/adjustment.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Tax | [Tax](../model/subjects/product/offering/price-component.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Order Address | [Order Address](#concepts-applications-typically-add) | Application |
| Fraud Review | [Fraud Review](../model/subjects/case/decision/decision.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Inventory Item | [Inventory Item](../model/subjects/resource/inventory-item/inventory-item.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Inventory Reservation | [Inventory Reservation](../model/subjects/scheduling/reservation/reservation.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Fulfillment Location | [Fulfillment Location](../model/subjects/location/facility/facility.md) | [Locations and Sites](../model/subjects/location/README.md) |
| Availability Promise | [Availability Promise](#concepts-applications-typically-add) | Application |
| Payment Method | [Payment Method](../model/subjects/finance/payment/payment-method.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Gift Card or Store Credit | [Gift Card or Store Credit](../model/subjects/finance/payment/payment-method.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Order Payment | [Order Payment](../model/subjects/request/order/order-payment.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Payment Authorization | [Payment Authorization](../model/subjects/finance/payment/payment-authorization.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment | [Payment](../model/subjects/finance/payment/payment.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment Allocation | [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Refund | [Refund](../model/subjects/finance/payment/refund.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Chargeback | [Chargeback](../model/subjects/case/case/dispute.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Settlement | [Settlement](../model/subjects/finance/payment/settlement.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Commission | [Commission](../model/subjects/finance/invoice/commission.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payout | [Payout](../model/subjects/finance/payment/disbursement.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Fulfillment Order | [Fulfillment Order](../model/subjects/fulfillment/fulfillment/fulfillment-order.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Fulfillment Line | [Fulfillment Line](../model/subjects/fulfillment/fulfillment/fulfillment-line.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Shipment | [Shipment](../model/subjects/fulfillment/fulfillment/shipment.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Shipment Item | [Shipment Item](../model/subjects/fulfillment/fulfillment/shipment-item.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Package | [Package](../model/subjects/fulfillment/fulfillment/package.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Delivery | [Delivery](../model/subjects/fulfillment/fulfillment/delivery.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Digital Entitlement | [Digital Entitlement](../model/subjects/agreement/agreement/digital-entitlement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Subscription | [Subscription](../model/subjects/agreement/agreement/subscription.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Cancellation | [Cancellation](../model/subjects/request/order/cancellation.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Return | [Return](../model/subjects/fulfillment/return/sales-return.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Return Line | [Return Line](../model/subjects/fulfillment/return/return-line.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Disposition | [Disposition](#concepts-applications-typically-add) | Application |
| Customer Case | [Customer Case](../model/subjects/case/case/case.md) | [Cases and Decisions](../model/subjects/case/README.md) |

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named.

- **Shopping Session**: A period of customer interaction that provides context for browsing and shopping (an application record; feeds analytics, not the order).
- **Saved List**: A named collection of Products or Offerings retained for later consideration, such as a wish list (an application collection of [Offerings](../model/subjects/product/offering/offering.md)).
- **Order Address**: An immutable address snapshot used for billing, shipping, pickup, or service delivery (a snapshot of a [Contact Mechanism](../model/subjects/party/contact-mechanism/contact-mechanism.md)); it decides the tax jurisdiction.
- **Availability Promise**: A calculated promise that a quantity can be delivered or made available by a stated date, from available-to-promise stock, inbound receipts, and carrier transit times (derived from [Inventory Item](../model/subjects/resource/inventory-item/inventory-item.md)).
- **Disposition**: The decision about a returned item (restock, open box, refurbish, return to vendor, scrap), held as the disposition of its [Return Line](../model/subjects/fulfillment/return/return-line.md) from a merchant-defined [Classification](../model/subjects/classification/classification/classification.md).
- **Seller**: a marketplace party selling through the merchant's storefront (specializes [Party Role](../model/subjects/party/party/party-role.md)).
- **Marketplace Listing** and **Seller Offer**: a seller's offer of a catalog product at its own price and stock (specialize [Offering](../model/subjects/product/offering/offering.md)).
- **Contract Price**: a negotiated price for a business customer (specializes [Price](../model/subjects/product/offering/price.md)).
- **Sourcing Rule**: the merchant's rules for choosing a fulfillment location and limiting splits (an application rule on [Fulfillment Order](../model/subjects/fulfillment/fulfillment/fulfillment-order.md) sourcing).
- **Carrier Service**: a carrier's delivery service level with its transit time and cost (an application reference used by [Shipment](../model/subjects/fulfillment/fulfillment/shipment.md)).
- **Tax Registration**: the jurisdictions where the merchant is registered to collect tax (nexus), with registration numbers (an application record on the [Merchant](#merchant)).
- **Currency Conversion**: the exchange rate used to present or settle an order in another currency (an application record on the order).
- **Trade Compliance**: export-control and restricted-party screening of cross-border orders (specializes [Decision](../model/subjects/case/decision/decision.md)).
- **Promotion Code Batch**: a generated set of single-use codes for one promotion (groups codes of a [Promotion](../model/subjects/product/offering/promotion.md)).
