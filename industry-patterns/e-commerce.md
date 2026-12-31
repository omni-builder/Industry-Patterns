---
type: industry-pattern
title: "E-Commerce"
description: "Selling online: catalogs and offers, carts and checkout, orders, payment, fulfillment, returns and refunds."
---

# E-Commerce

Everything needed to elicit the requirements of this kind of business is on this page: its capabilities, and for each one its entities, lifecycles, rules, use cases, and the questions to ask with their defaults. The linked canonical concepts give attribute-level detail when a concept needs it; nothing here requires opening them.

## When to use

The business presents products or services through digital catalogs, accepts customer orders, collects payment, fulfills goods or services, and manages cancellations, returns, refunds, chargebacks, and customer service.

This pattern specializes the [Cross-Industry](cross-industry.md) Party, Product, Offering, Agreement, Order, Fulfillment, Invoice, Payment, Classification, Status, Event, and Measurement concepts.

## How the business works

**Customer → Catalog/Offering → Cart → Checkout (price, promotion, tax, payment authorization, fraud review) → Order → Allocation and Fulfillment Orders → Shipment and Capture → Delivery → Return/Refund → Chargeback**

A Merchant publishes Offerings through one or more Catalogs and Channels. A Customer, signed in or as a guest, selects Offerings and builds a Cart. Checkout reprices the Cart, applies promotions under their stacking rules, calculates tax for the ship-to jurisdiction, authorizes each tender (card, wallet, gift card, store credit), and screens the order for fraud. The accepted Order keeps the prices, promotion versions, and taxes as accepted. Order Lines are allocated to fulfillment locations against available-to-promise stock, or backordered. One order may split into several fulfillment orders and shipments, and the card is captured shipment by shipment. Delivery starts the return window. A Sales Return is refunded to the original tender, net of allocated discounts and any published restocking fee. A cardholder may instead dispute the payment with the issuer, which arrives as a Chargeback the merchant accepts or contests.

## Levels

Choose one level for the application. Each capability and entity below is marked with the level it enters at; a higher level includes the lower ones. A relationship, lifecycle, rule, or event that names an entity applies from the level at which that entity enters.

| Level | Use for | In short |
|---|---|---|
| **Simple** | A single merchant, one storefront, simple pricing, and direct fulfillment | Customer, Product, Offering, and Price; Cart and Cart Line; Order and Order Line; Order Payment and Payment; Shipment; Return and Refund. |
| **Standard** | The default for production commerce | Adds Merchant, Channel, Catalog, Category, and Product Variant; Inventory Item and Inventory Reservation; Order Address, Promotion, Order Adjustment, Tax, and Fraud Review; Payment Method, Gift Card or Store Credit, Payment Authorization, and Payment Allocation; Fulfillment Order, Fulfillment Line, Shipment Item, and Delivery; Cancellation, Return Line, Chargeback, and Customer Case. |
| **Enterprise** | Marketplaces, multiple sellers or legal entities, multiple fulfillment nodes, complex pricing, subscriptions, cross-border commerce, or omnichannel operations | Adds Price List, Fulfillment Location, Package, Subscription, Digital Entitlement, Settlement, Commission, and Payout; and, from [Concepts applications typically add](#concepts-applications-typically-add), Seller, Marketplace Listing, Seller Offer, Contract Price, Sourcing Rule, Carrier Service, Currency Conversion, and Trade Compliance. |

A fulfillment split is several Fulfillment Orders for one order ([Fulfillment and Delivery](#fulfillment-and-delivery)). A fraud assessment is the Fraud Review ([Checkout and Orders](#checkout-and-orders)). A payment dispute is a Chargeback ([Chargebacks](#chargebacks)).

## Roles

| Role | What they do |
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

Customer, Buyer, Recipient, and Payer may be different Parties or roles.

## Capabilities

| Capability | Level | What the business does | Main entities |
|---|---|---|---|
| [Catalog and Offers](#catalog-and-offers) | Simple | Publishes what it sells, in which channels and markets | Product, Offering |
| [Pricing and Promotions](#pricing-and-promotions) | Simple | Sets prices and runs discounts | Price, Promotion |
| [Customers and Shopping](#customers-and-shopping) | Simple | Knows its customers and guests and lets them build a cart | Customer, Cart |
| [Checkout and Orders](#checkout-and-orders) | Simple | Turns a cart into an accepted order, with tax and fraud screening, and cancels what is not yet packed | Order, Order Line |
| [Payments](#payments) | Simple | Authorizes each tender at checkout and captures the money | Order Payment, Payment |
| [Fulfillment and Delivery](#fulfillment-and-delivery) | Simple | Picks, packs, ships, and delivers the order, in one or several shipments | Fulfillment Order, Shipment |
| [Returns and Refunds](#returns-and-refunds) | Simple | Takes goods back and returns the money | Return, Refund |
| [Inventory and Availability](#inventory-and-availability) | Standard | Tracks stock per location and allocates it to order lines | Inventory Item, Inventory Reservation |
| [Chargebacks](#chargebacks) | Standard | Accepts or contests payments disputed through the issuer | Chargeback |
| [Customer Service](#customer-service) | Standard | Handles customer questions and complaints about orders | Customer Case |
| [Digital Goods and Subscriptions](#digital-goods-and-subscriptions) | Enterprise | Grants access to digital goods and runs recurring orders | Digital Entitlement, Subscription |
| [Settlement and Seller Payouts](#settlement-and-seller-payouts) | Enterprise | Reconciles provider settlements and pays marketplace sellers | Settlement, Payout |

Business functions each capability answers to, from the [function list](../business-functions/functions.md), are named under it. The main entities are a judgement of what a user starts from in that capability.

### Catalog and Offers

Keeps the products and their variants, and makes them available as Offerings in the catalogs and channels of each market.

Business functions: Manage Product and Service Catalogs.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Product | Simple | The style or item customers recognize (a running shoe model), carrying descriptions and media shared by its variants. | [Product](../model/subjects/product/product/product.md) |
| Offering | Simple | A variant made available in a channel with its sale window, order quantity limits, and preorder release date. | [Offering](../model/subjects/product/offering/offering.md) |
| Merchant | Standard | The selling legal entity: it owns the customer relationship, the return policy, the tax registrations that decide where tax is collected, and the merchant accounts payments settle into. | [Organization](../model/subjects/party/party/organization.md) |
| Channel | Standard | Web store, app, marketplace storefront, or store point of sale; prices, promotions, and catalogs are often channel-specific, and the channel is recorded on every order. | [Channel](../model/subjects/product/offering/channel.md) |
| Catalog | Standard | The published assortment for a market, currency, and locale; an offering not in the active catalog cannot be checked out. | [Catalog](../model/subjects/product/offering/catalog.md) |
| Category | Standard | The navigation and merchandising tree (Women › Shoes › Running); categories also drive promotion eligibility, return-policy exceptions, and tax codes. | [Classification](../model/subjects/classification/classification/classification.md) |
| Product Variant | Standard | The SKU that is stocked, priced, shipped, and returned (size 42, blue); inventory and order lines are always at variant level. | [Product Variant](../model/subjects/product/product/product-variant.md) |

Relationships: a Merchant operates Channels (1:M). A Channel presents Catalogs (M:M). A Catalog contains Categories (1:M) and publishes Offerings (M:M). A Category classifies Offerings (M:M). A Product has Product Variants (1:M). An Offering offers one Product Variant and one Product.

Rules:

- An Offering is ordered only while active in the Channel, market, and period, within its per-order limits.

Events: Offering Published or Withdrawn.

Candidate use cases: Browse Catalog.

Questions:

1. Are Products physical goods, digital goods, subscriptions, services, or bundles? **Default:** physical goods; digital goods add Digital Entitlement and change the return rules.
2. Do Product and SKU/Product Variant need to be distinct? **Default:** yes — size and color variants are the norm in apparel, footwear, and electronics; a catalog without variants still uses one variant per product.
3. Which Channels, markets, languages, and currencies are supported? **Default:** one web channel, one market, one currency; each additional market brings its own catalog, price list, and tax rules.

### Pricing and Promotions

Sets the list and sale prices of offerings and runs the discounts that apply at checkout.

Business functions: Manage Pricing and Terms; Manage Marketing Campaigns.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Price | Simple | List and sale prices with effective dates; the price shown at checkout is the one kept on the order line, with its version. | [Price](../model/subjects/product/offering/price.md) |
| Promotion | Standard | Automatic and code-based discounts with priority, exclusivity, stacking groups, and redemption limits; order-level benefits are allocated to lines so partial returns refund what was actually paid. | [Promotion](../model/subjects/product/offering/promotion.md) |
| Price List | Enterprise | A set of prices for a market, currency, or customer group (business customers, members); one price list applies to an order. | [Price List](../model/subjects/product/offering/price-list.md) |

Relationships: an Offering has Prices. A Promotion targets Offerings (M:M) and produces Order Adjustments (1:M).

Lifecycles:

- Promotion: Draft → Scheduled → Active (↔ Paused) → Exhausted → Ended.

Rules:

- Promotions follow stacking, exclusivity, and code-use limits, and order-level discounts are allocated to lines so that refunds and returns reverse them.

Events: Price Activated. Promotion Activated, Paused, or Ended. Promotion Code Redeemed or Redemption Released.

Questions:

1. Are prices global, channel-specific, customer-specific, quantity-based, or contract-based? **Default:** list and sale price per channel and currency; contract prices only for business customers.
2. How are promotions qualified, combined, prioritized, and limited? **Default:** at most one order-level and one line-level promotion per order, exclusive promotions win, best benefit within a stacking group, single-use codes per customer — state the policy, since stacking is where margin leaks.

### Customers and Shopping

Knows the customers, registered or guest, and lets them collect offerings in a cart before checkout.

Business functions: Manage Prospects.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Customer | Simple | A registered customer with an account, or a guest known only by email and addresses on the order; promotion limits and fraud checks count guests by email and payment instrument. | [Customer](../model/subjects/party/party/customer.md) |
| Cart | Simple | Holds estimated prices and does not reserve stock; checkout reprices it, and a guest cart merges into the customer's cart at sign-in. | [Cart](../model/subjects/request/order/cart.md) |
| Cart Line | Simple | One offering and quantity in the cart, limited to the offering's maximum per order. | [Cart Line](../model/subjects/request/order/cart-line.md) |
| Shopping Session | Standard | A period of customer interaction that provides context for browsing and shopping. The browsing context (channel, device, referral, entry campaign) that links a cart to the visit that created it; it feeds conversion and attribution reporting and is discarded after the retention period, while the order keeps only the campaign it was attributed to. | Not in the model. An application record; feeds analytics, not the order |
| Saved List | Standard | A named collection of Products or Offerings retained for later consideration, such as a wish list. A wish list or save-for-later list owned by a registered customer; moving an item to the cart reprices it at the current price, and a list may be shared or used for back-in-stock and price-drop notices. | Not in the model. An application collection of [Offerings](../model/subjects/product/offering/offering.md) |

Relationships: a Customer owns Carts (1:M). A Cart contains Cart Lines (1:M), each selecting one Offering. A Cart converts to at most one Order.

Lifecycles:

- Cart: Active → Checked Out, Merged, Abandoned (recoverable), or Expired.

Events: Item Added to Cart; Cart Abandoned; Cart Merged.

Candidate use cases: Maintain Cart.

Questions:

1. Are Customers people, organizations, or both? **Default:** people, with guest checkout allowed; business buyers add accounts with several users, approval, and payment on invoice.
2. Is guest checkout allowed, and how are guests recognized? **Default:** yes; guests are identified by email on the order, and a later account with the same email can claim past guest orders after email verification.

### Checkout and Orders

Turns the cart into an accepted order: reprices it, applies promotions, calculates tax, and screens for fraud. The order keeps what was accepted. It also takes cancellations of what is not yet packed.

Business functions: Prepare and Accept Orders.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Order | Simple | The accepted checkout, with totals as accepted; it is released to fulfillment only after payment authorization and fraud review, and its status summarizes payment, fulfillment, and returns rather than replacing them. | [Order](../model/subjects/request/order/order.md) |
| Order Line | Simple | One SKU with its price, allocated discounts, tax, ship-to, and fulfillment method; fulfilled, cancelled, and returned quantities are kept on it. | [Order Line](../model/subjects/request/order/order-line.md) |
| Order Address | Standard | An immutable address snapshot used for billing, shipping, pickup, or service delivery; it decides the tax jurisdiction. The billing and ship-to addresses copied onto the order at checkout, so later edits to the customer's address book never change where a placed order ships or how it was taxed; a change of ship-to before shipment recalculates tax and shipping. | Not in the model. A snapshot of a [Contact Mechanism](../model/subjects/party/contact-mechanism/contact-mechanism.md) |
| Order Adjustment | Standard | Discounts from promotions, shipping charges, gift-wrap fees, and goodwill credits, each naming its source so totals can be reproduced. | [Adjustment](../model/subjects/finance/invoice/adjustment.md) |
| Tax | Standard | Tax per order line and per shipping charge, calculated for the ship-to address (or the pickup store) in each jurisdiction where the merchant is registered to collect; the jurisdiction and rate used are kept for returns and audits. | [Price Component](../model/subjects/product/offering/price-component.md) |
| Fraud Review | Standard | The accept, review, or reject decision on an order from risk screening (velocity, address mismatch, device, 3-D Secure result); an order in review is held and not released until a reviewer decides, within a set time (default 24 hours) after which the authorization is at risk of expiring. | [Decision](../model/subjects/case/decision/decision.md) |
| Cancellation | Standard | Accepted only for quantity not yet packed; it releases stock and voids the uncaptured authorization. | [Cancellation](../model/subjects/request/order/cancellation.md) |

Relationships: a Customer places Orders (1:M). An Order contains Order Lines, each a snapshot of one Offering. An Order uses Order Addresses (1:M; under review in the model) and receives Fraud Reviews (1:M). An Order Line bears Tax (1:M). An Order and an Order Line each receive Cancellations (1:M).

Lifecycles:

- Order: Draft → Submitted → Accepted (↔ Held) → In Fulfillment → Completed → Closed, or Cancelled before fulfillment. A status such as "Shipped" is derived from its lines and fulfillments, not set by hand.
- Order Line: quantities ordered, allocated, backordered, cancelled, fulfilled, and returned, not one status.

Rules:

- Checkout reprices, revalidates promotion codes, recalculates tax for the ship-to address, and rechecks availability; changed values are confirmed by the customer.
- An accepted Order keeps the price, promotion, tax, and address snapshots that reproduce its totals: line totals + shipping + tax − discounts.
- Tax is calculated per line by jurisdiction and kept as calculated.
- Fulfilled plus cancelled quantity never exceeds ordered quantity.

Events: Checkout Started; Order Submitted. Fraud Review Requested; Order Held, Released, Accepted, or Rejected. Cancellation Requested, Accepted, or Rejected.

Use cases: [Check Out Cart](../model/subjects/request/use-cases/check-out-cart.md) (price snapshot, promotions, tax, fraud review). Candidates: Cancel Order.

Questions:

1. Which taxes, duties, trade restrictions, privacy requirements, and jurisdictions apply? **Default:** destination-based sales tax or VAT calculated per line for the ship-to address in jurisdictions where the merchant is registered (has nexus); cross-border duties only when shipping internationally.
2. How are orders screened for fraud? **Default:** automatic screening at checkout with accept, review, or reject; review holds the order for up to 24 hours; rejected orders are cancelled and the authorization voided.

### Payments

Authorizes each tender at checkout, captures the money when goods ship, and applies it to the order.

Business functions: Collect and Disburse Payments.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Order Payment | Simple | Each tender on the order with its authorized, captured, voided, refunded, and charged-back amounts; it decides capture per shipment, void versus refund, and refund to the original tender. | [Order Payment](../model/subjects/request/order/order-payment.md) |
| Payment | Simple | A capture: money actually taken, normally per shipment for physical goods. | [Payment](../model/subjects/finance/payment/payment.md) |
| Payment Method | Standard | Card, wallet, bank transfer, buy-now-pay-later, or cash on delivery; card details are held only as a provider token with masked display data. | [Payment Method](../model/subjects/finance/payment/payment-method.md) |
| Gift Card or Store Credit | Standard | Stored-value tenders redeemed at checkout and refundable to; gift cards sold are a liability until redeemed, so selling one is not revenue. | [Payment Method](../model/subjects/finance/payment/payment-method.md) |
| Payment Authorization | Standard | The issuer's approval to hold funds; it expires (commonly after about 7 days for cards), so backorders and preorders need reauthorization before capture. | [Payment Authorization](../model/subjects/finance/payment/payment-authorization.md) |
| Payment Allocation | Standard | Applies captured money to the order, or to the invoice for business customers who pay on account. | [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md) |

Refunds are in [Returns and Refunds](#returns-and-refunds); disputed payments are in [Chargebacks](#chargebacks).

Relationships: an Order is paid through Order Payments (1:M). An Order Payment uses one Payment Method, is authorized by Payment Authorizations (1:M), and is captured as Payments (1:M). A Payment Authorization may produce Payments (1:M). A Payment applies through Payment Allocations (1:M), each settling one Order.

Lifecycles:

- Order Payment: Pending → Authorized → Partially Captured → Captured → Partially Refunded → Refunded, with Voided, Expired, and Charged Back.

Rules:

- Capture never exceeds the authorized amount unless incremental authorization is supported; capture happens at shipment for physical goods; expired authorizations are reauthorized, not captured.
- Raw card credentials are never stored; only provider tokens and masked display data are kept.

Events: Payment Authorized, Declined, Reauthorized, Captured, Voided, or Expired.

Use cases: [Authorize and Capture Payment](../model/subjects/request/use-cases/authorize-and-capture-payment.md). Candidates: Redeem Gift Card.

Questions:

1. When is payment authorized and captured? **Default:** authorize at checkout, capture at dispatch for physical goods and at delivery of the code for digital goods and gift cards; reauthorize when the authorization expires before capture.
2. Are partial payment, multiple tenders, invoicing, or payment-on-delivery allowed? **Default:** one card or wallet plus any number of gift cards or store credit; gift cards are redeemed first, invoicing only for approved business customers.
3. Are gift cards and store credit sold or issued? **Default:** gift cards sold as digital or physical items and accepted as tender; store credit issued for refunds only with the customer's choice; neither expires where the law forbids expiry.

### Fulfillment and Delivery

Sends the order's lines to the locations that will ship them, dispatches the shipments, and records delivery. One order may split into several fulfillment orders and shipments.

Business functions: Plan Fulfillment; Deliver Products; Manage Returns and Delivery Exceptions.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Shipment | Simple | A dispatch with carrier and tracking; dispatch triggers capture of the value of its lines and the shipping notification. | [Shipment](../model/subjects/fulfillment/fulfillment/shipment.md) |
| Fulfillment Order | Standard | The work sent to one location; splitting an order across locations or dates creates several, each with its own promised date. | [Fulfillment Order](../model/subjects/fulfillment/fulfillment/fulfillment-order.md) |
| Fulfillment Line | Standard | The quantity of an order line a location must ship; short picks go back to sourcing. | [Fulfillment Line](../model/subjects/fulfillment/fulfillment/fulfillment-line.md) |
| Shipment Item | Standard | What was physically shipped, with serial numbers where tracked; returns are checked against it. | [Shipment Item](../model/subjects/fulfillment/fulfillment/shipment-item.md) |
| Delivery | Standard | Proof of delivery, which starts the return window and is the main evidence against "item not received" chargebacks. | [Delivery](../model/subjects/fulfillment/fulfillment/delivery.md) |
| Package | Enterprise | Each parcel with its own tracking number. | [Package](../model/subjects/fulfillment/fulfillment/package.md) |

It uses Fulfillment Location and Inventory Reservation from [Inventory and Availability](#inventory-and-availability).

Relationships: an Order releases Fulfillment Orders (1:M). A Fulfillment Order contains Fulfillment Lines (1:M), each satisfying one Order Line, is sourced from one Fulfillment Location, and ships as Shipments (1:M). A Shipment contains Shipment Items (1:M), each fulfilling one Fulfillment Line, and results in Deliveries (1:M).

Lifecycles:

- Fulfillment Order: Created → Released → Picking → Packed → Shipped, or Ready for Pickup → Picked Up, then Completed; Rejected by Location (re-sourced) or Cancelled.
- Shipment: Planned → Packed → Dispatched → In Transit → Delivered, with Exception and Lost. Failed attempts and refusals are on the Delivery.

Rules:

- An Order Line may be split across Fulfillment Orders and Shipments.

Events: Fulfillment Order Released, Rejected by Location, or Re-sourced. Ready for Pickup; Picked Up. Shipment Dispatched; Carrier Event Received; Delivery Exception; Delivered; Declared Lost.

Use cases: [Allocate and Ship Order](../model/subjects/fulfillment/use-cases/allocate-and-ship-order.md) (split shipments, backorders). Candidates: Track Delivery.

Questions:

1. Which fulfillment methods exist: shipment, pickup, digital delivery, activation, or service? **Default:** shipment plus store pickup if there are stores.
2. Can one Order split across sellers, locations, shipments, or delivery dates? **Default:** yes — ship what is available, split at most into two shipments per order, and capture per shipment.

### Returns and Refunds

Authorizes returns within the return window, inspects what comes back, and refunds, exchanges, or gives store credit.

Business functions: Manage Returns and Delivery Exceptions; Collect and Disburse Payments.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Return | Simple | The authorized return (RMA) within the return window, resolved by refund, exchange, or store credit. | [Sales Return](../model/subjects/fulfillment/return/sales-return.md) |
| Refund | Simple | Money returned against a capture, never more than captured less earlier refunds and chargebacks; uncaptured money is voided instead. | [Refund](../model/subjects/finance/payment/refund.md) |
| Return Line | Standard | The returned quantity of one order line, its condition grade, disposition, and refund amount. | [Return Line](../model/subjects/fulfillment/return/return-line.md) |
| Disposition | Standard | The decision about a returned item (restock, open box, refurbish, return to vendor, scrap). The decision taken at return inspection on what happens to the returned unit (restock as new, sell as open box, refurbish, return to vendor, scrap); it decides whether the unit goes back to available stock and whether a restocking fee or damage deduction applies to the refund. | Not in the model. Held as the disposition of its [Return Line](../model/subjects/fulfillment/return/return-line.md) from a merchant-defined [Classification](../model/subjects/classification/classification/classification.md) |

Relationships: an Order receives Returns (1:M). A Return contains Return Lines (1:M), each referring to one Order Line. A Return may cause Refunds (1:M) and may produce at most one Order. An Order Payment is refunded by Refunds (1:M).

Lifecycles:

- Return: Requested → Authorized → In Transit → Received → Inspected → Resolved, or Rejected, Cancelled, or Expired.

Rules:

- Returns are accepted within the return window, inspected before refund, and may carry restocking fees and promotion clawbacks.
- Returned quantity never exceeds delivered quantity net of earlier returns.
- Refunds go to the original tender, never exceed captured value net of earlier refunds, and are issued within the legal deadline.

Events: Return Requested, Authorized, Received, Inspected, or Resolved. Refund Issued; Store Credit Issued.

Use cases: [Process Return and Refund](../model/subjects/fulfillment/use-cases/process-return-and-refund.md) (refund to original tender, exchanges). Candidates: Exchange Item.

Questions:

1. What cancellation, return, exchange, and refund policies apply? **Default:** cancellation until packed; returns within 30 days of delivery (or the statutory period where longer); refunds to the original tender; free exchanges for size and color; restocking fees only for opened electronics and only when published.

### Inventory and Availability

Tracks stock of each SKU at each location and allocates it to order lines, or backorders them.

Business functions: Manage Inventory; Plan Fulfillment.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Inventory Item | Standard | Stock of one SKU at one location: on hand, reserved, and the available-to-promise quantity that checkout and allocation use. | [Inventory Item](../model/subjects/resource/inventory-item/inventory-item.md) |
| Inventory Reservation | Standard | The allocation of stock to an order line at a location, made at order acceptance (or a short hold during checkout for limited releases) and released by cancellation or shipment. | [Reservation](../model/subjects/scheduling/reservation/reservation.md) |
| Fulfillment Location | Enterprise | Warehouses, stores that ship or offer pickup, and drop-ship suppliers; sourcing chooses among them. | [Facility](../model/subjects/location/facility/facility.md) |
| Availability Promise | Standard | A calculated promise that a quantity can be delivered or made available by a stated date, from available-to-promise stock, inbound receipts, and carrier transit times. The delivery date shown on the product page and at checkout ("order in 3 hours, delivered Thursday"), calculated from available-to-promise stock by fulfillment location, cut-off times and carrier transit; the promise given is kept on the order line so a late delivery can be measured against it. | Not in the model. Derived from [Inventory Item](../model/subjects/resource/inventory-item/inventory-item.md) |

Relationships: an Inventory Item stocks one Product Variant and is held at one Fulfillment Location. An Inventory Reservation reserves one Inventory Item. An Order Line receives Inventory Reservations (1:M).

Rules:

- Allocation never exceeds available-to-promise unless backorder or preorder is allowed.

Events: Inventory Allocated, Released, or Backordered.

Candidate use cases: Release Backorder.

Questions:

1. Is inventory tracked, and at which locations and units? **Default:** tracked per SKU per location; available-to-promise = on hand − allocated − safety stock, with inbound receipts added only for preorder and backorder promises.
2. Are backorders, preorders, reservations, or substitutions permitted? **Default:** preorders for announced items and no backorders otherwise; stock is allocated at order acceptance, not in the cart; substitutions only for grocery with customer consent.

### Chargebacks

Receives payment disputes raised by cardholders through the issuer and accepts them or contests them with evidence.

Business functions: Collect and Disburse Payments.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Chargeback | Standard | A cardholder's dispute raised through the issuer: the funds are taken back first, and the merchant has a scheme deadline to accept or represent with evidence such as proof of delivery. | [Dispute](../model/subjects/case/case/dispute.md) |

Relationships: a Chargeback disputes one Order Payment.

Lifecycles:

- Chargeback: follows the [Dispute lifecycle](../model/subjects/case/case/dispute.md#lifecycle).

Rules:

- Chargebacks are recorded against the Order Payment and answered with evidence before the network deadline.

Events: Chargeback Received, Represented, Won, or Lost.

Use cases: [Handle Chargeback](../model/subjects/request/use-cases/handle-chargeback.md).

Questions:

1. How are chargebacks handled? **Default:** represent with evidence when proof of delivery, matching address, or 3-D Secure authentication exists and the amount exceeds a threshold (for example 25 in the order currency); accept otherwise; never refund an order that is already charged back.

### Customer Service

Handles the customer's questions and complaints after the order is placed.

Business functions: Provide Customer and Member Support.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Customer Case | Standard | "Where is my order", damaged item, and complaint cases, linked to the order, shipment, or return they concern. | [Case](../model/subjects/case/case/case.md) |

Relationships: a Customer opens Customer Cases (1:M).

### Digital Goods and Subscriptions

Grants access to digital goods on payment, and runs subscriptions that create recurring orders.

Business functions: Deliver Products.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Digital Entitlement | Enterprise | Access to downloads, licences, or streaming granted on payment; a downloaded item is usually not returnable. | [Digital Entitlement](../model/subjects/agreement/agreement/digital-entitlement.md) |
| Subscription | Enterprise | Replenishment and membership subscriptions that create recurring orders and recurring captures. | [Subscription](../model/subjects/agreement/agreement/subscription.md) |

### Settlement and Seller Payouts

Reconciles what the payment provider settles to the orders. In a marketplace, takes commission on each seller's sale and pays the sellers.

Business functions: Collect and Disburse Payments.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Settlement | Enterprise | Payment-provider settlements (captures less refunds, chargebacks, and fees) and marketplace settlements with sellers, reconciled to orders. | [Settlement](../model/subjects/finance/payment/settlement.md) |
| Commission | Enterprise | The marketplace's fee on each seller's sale, reversed proportionally on refunds. | [Commission](../model/subjects/finance/invoice/commission.md) |
| Payout | Enterprise | Money paid to marketplace sellers after commission and a holding period that covers returns and chargebacks. | [Disbursement](../model/subjects/finance/payment/disbursement.md) |

Events: Seller Payout Settled.

Candidate use cases: Settle Marketplace Seller.

Questions:

1. Is this single-merchant commerce or a multi-seller marketplace? **Default:** single merchant — a marketplace adds Seller, Seller Offer, Commission, Settlement, and Payout, and splits every order by seller.

### Across capabilities

Rules:

- Every financial adjustment keeps its reason, source, currency, and calculation evidence.
- Cart, Order, payment, fulfillment, shipment, and return each have their own lifecycle.
- Events record what happened; lifecycle transitions define what changes are allowed because of those events.

Questions:

1. Which events and measures must be retained for audit and analytics? **Default:** order, payment, shipment, return, refund, and chargeback events with the amounts and versions used; tax calculations for the statutory retention period.

## First slice

The first vertical slice to specify and build, from cart to money and back:

1. Check Out Cart, with price snapshot, promotions, tax, and fraud review ([Checkout and Orders](#checkout-and-orders))
2. Authorize and Capture Payment ([Payments](#payments))
3. Allocate and Ship Order, with split shipments and backorders ([Fulfillment and Delivery](#fulfillment-and-delivery))
4. Process Return and Refund, with refund to original tender and exchanges ([Returns and Refunds](#returns-and-refunds))
5. Handle Chargeback ([Chargebacks](#chargebacks))

Next after this slice: backorder and preorder release, exchanges, gift card sale and redemption, and marketplace seller settlement.

## Modeling guidance

- Use the Cross-Industry Party and Party Role pattern; do not equate Customer with login identity.
- Treat Catalog data as current merchandising knowledge and Order Lines as historical commercial evidence.
- Keep Product, Product Variant, Offering, and Price separate whenever they change independently.
- Keep Order, Order Payment, Fulfillment, and Return as separate lifecycles; do not overload Order Status with every downstream condition.
- Model splits explicitly through Fulfillment Lines, Shipment Items, Order Payments, Payment Allocations, and Return Lines.
- Put calculation and eligibility rules on the operations they govern; use cases orchestrate choices and outcomes.
- Add marketplace Seller, Commission, Settlement, and Payout only when multiple commercial principals exist.
- Application-specific UI, architecture, and executable tests belong in the consuming application.

## Anti-patterns

- **Product Equals SKU Equals Offering.** This prevents several variants, channels, markets, prices, or availability windows from representing the same product cleanly.
- **Cart as the Order.** A Cart is mutable and estimated; an accepted Order is durable commercial evidence.
- **One Order, One Shipment, One Payment.** This fails under partial shipment, split fulfillment, backorders, partial capture, multiple tenders, and refunds.
- **Order Status as Everything.** Payment, fulfillment, shipment, return, and refund each need their own lifecycle and evidence.
- **Current Catalog Reconstructs History.** Catalog descriptions and prices change. Historical Orders require accepted snapshots and traceable adjustments.
- **Refund Instead of Void.** Refunding money that was only authorized costs fees and leaves a hold on the customer's card; uncaptured amounts are voided.
- **Refund at List Price.** Refunding a returned item at its list price ignores the order-level discount the customer received; the refund uses the discount allocated to that line.

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named. Seller, Marketplace Listing, Seller Offer, Contract Price, Sourcing Rule, Carrier Service, Currency Conversion, and Trade Compliance belong to Enterprise.

| Concept | Capability | What it is | Specializes or relates to |
|---|---|---|---|
| Seller | Settlement and Seller Payouts | A marketplace party selling through the merchant's storefront. | Specializes [Party Role](../model/subjects/party/party/party-role.md) |
| Marketplace Listing and Seller Offer | Catalog and Offers | A seller's offer of a catalog product at its own price and stock. | Specialize [Offering](../model/subjects/product/offering/offering.md) |
| Contract Price | Pricing and Promotions | A negotiated price for a business customer. | Specializes [Price](../model/subjects/product/offering/price.md) |
| Sourcing Rule | Fulfillment and Delivery | The merchant's rules for choosing a fulfillment location and limiting splits. | An application rule on [Fulfillment Order](../model/subjects/fulfillment/fulfillment/fulfillment-order.md) sourcing |
| Carrier Service | Fulfillment and Delivery | A carrier's delivery service level with its transit time and cost. | An application reference used by [Shipment](../model/subjects/fulfillment/fulfillment/shipment.md) |
| Tax Registration | Checkout and Orders | The jurisdictions where the merchant is registered to collect tax (nexus), with registration numbers. | An application record on the Merchant ([Catalog and Offers](#catalog-and-offers)) |
| Currency Conversion | Checkout and Orders | The exchange rate used to present or settle an order in another currency. | An application record on the order |
| Trade Compliance | Checkout and Orders | Export-control and restricted-party screening of cross-border orders. | Specializes [Decision](../model/subjects/case/decision/decision.md) |
| Promotion Code Batch | Pricing and Promotions | A generated set of single-use codes for one promotion. | Groups codes of a [Promotion](../model/subjects/product/offering/promotion.md) |
