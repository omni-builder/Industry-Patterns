---
type: industry-pattern
title: "Wholesale and Distribution"
description: "Buying stock from suppliers and selling it on credit to business customers: trade accounts and credit, price lists, orders, warehousing, replenishment, receiving, three-way matching, inventory valuation, invoicing and payment."
---

# Wholesale and Distribution

Everything needed to elicit the requirements of this kind of business is on this page: its capabilities, and for each one its entities, lifecycles, rules, use cases, and the questions to ask with their defaults. The linked canonical concepts give attribute-level detail when a concept needs it; nothing here requires opening them.

## When to use

The business buys goods in bulk from manufacturers and other suppliers, holds them in warehouses, and resells them to business customers (retailers, contractors, manufacturers, institutions) on credit, delivering from stock or by drop-ship. The same business is both a buyer and a seller of the same Products, so the pattern pairs every selling concept with its buying counterpart and keeps stock, its value, and the accounts consistent between them.

Not this pattern:

- Selling to consumers at a counter or online: [E-Commerce](e-commerce.md). This pattern takes its order-to-cash structure from there and adds business-to-business credit, purchasing, receiving, matching, and inventory valuation. Counter or online sales add that pattern's cart and payment concepts.
- Drop-ship, transfers between legal entities, customer and supplier rebates, electronic ordering, and tax determination. Applications add them, see [Concepts applications typically add](#concepts-applications-typically-add).

## How the business works

**Selling:** Trade Account (price list, payment terms, credit limit) → Quote → Sales Order (credit check, reservation) → Pick and Ship → Delivery → Sales Invoice → Payment → (Customer Return, credit note)

**Buying:** Replenishment Policy → Purchase Requisition → (Request for Quotation → Supplier Quote) → Purchase Order → Goods Receipt (inspection, cost layer, received-not-invoiced) → Supplier Invoice (three-way match) → Payable → Payment → (Supplier Return, supplier credit)

A Distributor keeps a Trade Account for each business customer, with the price list, payment terms, and credit limit it buys under. Customers order against their own purchase order numbers. An order is accepted only within credit, stock is reserved for it, and what is short is backordered and drives replenishment. Warehouses pick, pack, and ship. Each shipment issues stock at its cost under the item's valuation method, and the customer is invoiced for what was delivered, due by the account's terms.

On the buying side, replenishment policies watch projected availability (on hand plus on order and requested, less reserved) and raise requisitions. Buyers place purchase orders with approved suppliers, within purchasing authority and the suppliers' minimum order quantities. Goods are received and inspected against the order. Accepted stock is valued in a cost layer, landed cost is added, and the amount received but not invoiced is recorded until the supplier's invoice is matched to order and receipt and approved for payment.

## Levels

Choose one level for the application. Each capability and entity below is marked with the level it enters at; a higher level includes the lower ones. A relationship, lifecycle, rule, or event that names an entity applies from the level at which that entity enters.

| Level | Use for | In short |
|---|---|---|
| **Simple** | A single legal entity and warehouse, a small range, and manual purchasing | Trade accounts, products with units and price lists, sales orders, shipments, sales invoices, payments, suppliers, purchase orders, goods receipts, supplier invoices, warehouses, stock items, and stock movements. |
| **Standard** | The default: an operating distributor | Adds credit limits, payment terms and instalments, pricing rules, quotes, reservations, fulfillment orders, deliveries, customer and supplier returns, unit conversions, requisitions, replenishment policies, receipt lines, invoice matching, cost layers, batches, receivables, payables, journal entries, accounting periods, product categories, and approvals. |
| **Enterprise** | Several legal entities, warehouses, and channels, import purchasing, and formal sourcing | Adds requests for quotation, supplier quotes, landed cost, and storage locations. Drop-ship, transfers between legal entities, customer and supplier rebates, electronic ordering, and tax determination come from [Concepts applications typically add](#concepts-applications-typically-add). |

## Roles

| Role | What they do |
|---|---|
| Distributor | Legal entity that buys, stocks, sells, and keeps the accounts and ledgers. |
| Customer | Business buying on a trade account; its buyers order within limits the customer sets. |
| Sales Representative | Quotes, takes orders, and prices within discount authority. |
| Credit Controller | Sets credit limits, places and releases credit holds, and overrides within its limit. |
| Buyer | Sources, raises purchase orders within purchasing authority, and resolves supplier differences. |
| Purchasing Manager | Approves purchase orders and supplier awards above a buyer's authority. |
| Replenishment Planner | Maintains replenishment policies and reviews requisitions. |
| Warehouse Staff | Receive, inspect, put away, pick, pack, ship, transfer, and count stock. |
| Inventory Controller | Approves stock adjustments and revaluations above the threshold. |
| Accounts Payable Clerk | Records and matches supplier invoices and schedules payments. |
| Billing and Cash Application Clerk | Invoices customers and applies their payments. |
| Supplier | Party that quotes, accepts purchase orders, delivers, invoices, authorizes returns, and issues credits. |
| Carrier | Party that transports shipments and inbound deliveries. |

One Party may be both a customer and a supplier of the distributor; each relationship keeps its own account, terms, and balances.

## Capabilities

| Capability | Level | What the business does | Main entities |
|---|---|---|---|
| [Trade Accounts and Credit](#trade-accounts-and-credit) | Simple | Keeps the business customers, the accounts they buy on, and the credit it accepts on each | Customer, Trade Account |
| [Products, Units, and Prices](#products-units-and-prices) | Simple | Keeps the items it buys, stocks, and sells, their units, and their buying and selling prices | Product, Price List |
| [Quotes and Sales Orders](#quotes-and-sales-orders) | Simple | Quotes prices, accepts customer orders within credit, and reserves stock for them | Sales Order, Quote |
| [Warehouses and Stock](#warehouses-and-stock) | Simple | Holds stock in warehouses and records every movement of it | Stock Item, Stock Movement |
| [Picking, Shipping, and Delivery](#picking-shipping-and-delivery) | Simple | Picks, packs, ships, and delivers what customers ordered | Shipment, Fulfillment Order |
| [Customer Invoicing and Payment](#customer-invoicing-and-payment) | Simple | Invoices customers for what was delivered and applies their payments | Sales Invoice, Payment |
| [Suppliers and Purchase Orders](#suppliers-and-purchase-orders) | Simple | Keeps supplier accounts, sources supply, and places approved purchase orders | Supplier, Purchase Order |
| [Goods Receiving](#goods-receiving) | Simple | Counts and inspects suppliers' deliveries and takes accepted goods into stock | Goods Receipt |
| [Supplier Invoices and Payables](#supplier-invoices-and-payables) | Simple | Matches suppliers' invoices to order and receipt and approves them for payment | Supplier Invoice |
| [Replenishment](#replenishment) | Standard | Watches projected availability and raises the need to buy or transfer | Replenishment Policy, Purchase Requisition |
| [Returns](#returns) | Standard | Takes goods back from customers and sends goods back to suppliers, with credits | Customer Return, Supplier Return |
| [Stock Valuation and Accounting](#stock-valuation-and-accounting) | Standard | Values stock at cost, accounts for every movement, and closes periods | Inventory Cost Layer, Journal Entry |

Business functions each capability answers to, from the [function list](../business-functions/functions.md), are named under it. The main entities are a judgement of what a user starts from in that capability.

### Trade Accounts and Credit

Keeps the selling and buying legal entity, its business customers, the trade account each customer buys on, and the credit exposure the distributor accepts on that account.

Business functions: Manage Party Relationships; Manage Accounts and Contacts.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Distributor | Simple | The selling and buying legal entity (or entities): it owns the accounts, the warehouses, the stock, and the ledgers; credit limits, price lists, and purchasing authority are set per legal entity. | [Organization](../model/subjects/party/party/organization.md) |
| Customer | Simple | A business that buys for resale or use; its buyers are contacts who may order within limits the customer sets. | [Customer](../model/subjects/party/party/customer.md) |
| Trade Account | Simple | The customer's account with one selling legal entity: price list, payment terms, currency, credit status. Orders are taken on it, and credit holds stop it. | [Customer Account](../model/subjects/party/customer-account/customer-account.md) |
| Credit Limit | Standard | The exposure the distributor accepts on a trade account; exposure counts open receivables, accepted orders not invoiced, and deliveries not invoiced, and is checked at order acceptance and again at release. | [Credit Limit](../model/subjects/party/customer-account/credit-limit.md) |

It uses Price List from [Products, Units, and Prices](#products-units-and-prices) and Payment Terms from [Customer Invoicing and Payment](#customer-invoicing-and-payment).

Relationships: a Customer owns Trade Accounts (1:M). A Trade Account has Credit Limits (1:M), and uses at most one Payment Terms and at most one Price List (M:0..1 each).

Lifecycles:

- Trade Account: credit status Good Standing ↔ Credit Hold, separate from Active → Suspended → Closed.
- Credit Limit: Proposed → Active → Superseded or Expired.

Rules:

- Credit exposure is derived (receivables + accepted orders not invoiced + deliveries not invoiced), checked with the new order included, at acceptance and at release.
- Over-limit orders are held, and overrides are per order by a credit authority.

Events: Trade Account Opened. Credit Limit Approved. Credit Hold Placed or Released. Credit Override Granted.

Questions:

1. Does the business sell only to businesses, or also to consumers at a counter or online? **Default:** business customers on trade accounts; counter or online sales add the [E-Commerce](e-commerce.md) pattern's cart and payment concepts.
2. How many legal entities, warehouses, and currencies? **Default:** one legal entity and currency, one central warehouse with branches; each legal entity has its own accounts, credit limits, and ledgers.
3. Are customers sold on credit, and how is credit controlled? **Default:** yes; a credit limit per trade account (group default for new accounts), exposure = open receivables + accepted orders not invoiced + deliveries not invoiced, checked at acceptance and at release; over-limit orders are held, not refused.

### Products, Units, and Prices

Keeps the items the distributor buys, stocks, and sells, the units they are traded in, and the selling and buying prices, discounts, and tax that apply.

Business functions: Manage Pricing and Terms.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Product | Simple | The item the distributor buys, stocks, and sells, identified by its own item number with the supplier's and the customer's numbers as cross-references. | [Product](../model/subjects/product/product/product.md) |
| Unit of Measure | Simple | Each, box, case, pallet, kilogram: every quantity carries its unit, and whole-number units refuse fractions. | [Unit of Measure](../model/subjects/measurement/measure/unit-of-measure.md) |
| Price List | Simple | Selling lists per customer group and currency and buying lists per supplier, with prices by unit and quantity break. | [Price List](../model/subjects/product/offering/price-list.md) |
| Price | Simple | One effective-dated price of a Product on a list; an accepted order keeps the price it was accepted at. | [Price](../model/subjects/product/offering/price.md) |
| Tax | Simple | Sales and purchase tax per line, kept as calculated; tax determination rules are the application's. | [Price Component](../model/subjects/product/offering/price-component.md) |
| Unit Conversion | Standard | How a Product's purchasing and selling units convert to its stock unit (1 carton = 10 boxes); stock, reservations, receipts, and matching are counted in the stock unit. | [Unit Conversion](../model/subjects/measurement/measure/unit-conversion.md) |
| Pricing Rule | Standard | Customer- and group-specific discounts and special prices with priorities; overlapping rules of equal priority are refused when activated, not discovered at order entry. | [Price Rule](../model/subjects/product/offering/price-rule.md) |
| Product Category | Standard | The item group or brand hierarchy that pricing rules, tolerances, matching policies, and reporting use. | [Classification](../model/subjects/classification/classification/classification.md) |

Relationships: a Product has Unit Conversions (1:M). Each Unit Conversion converts from one Unit of Measure and converts to one Unit of Measure (M:1 each).

Rules:

- Every quantity carries its unit and converts to the stock unit by the Product's conversion.
- Whole-number units refuse fractions.

Candidate use cases: Settle Customer Rebates.

Questions:

1. How are selling prices set? **Default:** a price list per customer group and currency, customer-specific prices and quantity breaks as pricing rules, and a margin floor below which a sales manager must approve.
2. In which units are goods bought, stocked, and sold? **Default:** bought in cases or pallets, stocked and sold in eaches or boxes; each Product converts every unit it is traded in to its stock unit.

### Quotes and Sales Orders

Offers prices for a project or a large order, accepts the customer's order against its purchase order number within credit, and reserves stock for it. What is short is backordered.

Business functions: Prepare and Accept Orders.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Sales Order | Simple | The customer's order against its purchase order number, accepted within credit; delivery and invoicing progress separately and the order completes when both are done or short-closed. | [Order](../model/subjects/request/order/order.md) |
| Sales Order Line | Simple | One item in the customer's unit, with delivered and invoiced quantities kept separately and a delivery tolerance per Product that may be zero. | [Order Line](../model/subjects/request/order/order-line.md) |
| Quote | Standard | Prices offered for a project or a large order, valid to a date; an accepted quote's prices carry into the order unchanged. | [Quote](../model/subjects/request/quote/quote.md) |
| Inventory Reservation | Standard | Stock held for an order line at a warehouse; an order is not closed while it still holds reservations. | [Reservation](../model/subjects/scheduling/reservation/reservation.md) |

It uses Trade Account and Credit Limit from [Trade Accounts and Credit](#trade-accounts-and-credit), and Stock Item from [Warehouses and Stock](#warehouses-and-stock).

Relationships: a Trade Account places Sales Orders (1:M). A Sales Order contains Sales Order Lines (1:M). A Sales Order Line receives Inventory Reservations (1:M).

Lifecycles:

- Sales Order: Submitted → Accepted (↔ Held) → In Fulfillment → Completed (delivered and invoiced, or short-closed) → Closed. Delivery and invoicing progress is derived from the line quantities, and holds are separate from that progress.

Rules:

- A second open order with the same customer purchase order number is held as a probable duplicate.
- An order is not closed while it holds reservations.
- Delivered and invoiced quantities stay within ordered quantity plus tolerances stated per Product, where zero means exact.

Events: Quote Issued, Accepted, or Expired. Sales Order Submitted, Accepted, Held, Released, Short-Closed, Completed. Stock Reserved, Backordered, or Released.

Use cases: [Accept Customer Order](../model/subjects/request/use-cases/accept-customer-order.md) (customer PO, quote prices, credit, reservation).

Questions:

1. Is stock reserved at order acceptance? **Default:** yes for available stock, by warehouse; shortfalls are backordered with a promised date and allocated to backorders in order-date sequence as stock arrives.

### Warehouses and Stock

Holds stock of each Product at each warehouse, by lot where tracked, and records every receipt, shipment, transfer, adjustment, and return as a movement. Availability is derived from these records.

Business functions: Manage Inventory.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Warehouse | Simple | A stock-holding site of a legal entity, including in-transit and rejected-goods locations. | [Facility](../model/subjects/location/facility/facility.md) |
| Stock Item | Simple | Stock of one Product at one warehouse, by lot where tracked; projected availability is derived from on hand, on order, requested, and reserved quantities. | [Inventory Item](../model/subjects/resource/inventory-item/inventory-item.md) |
| Stock Movement | Simple | Every receipt, shipment, transfer, adjustment, and return, valued and accounted when posted; never edited, only reversed; backdated only into open periods. | [Inventory Transaction](../model/subjects/resource/inventory-item/inventory-transaction.md) |
| Batch | Standard | Lot-tracked goods (dated, recalled, or graded); expired or held lots are not picked. | [Material Lot](../model/subjects/resource/inventory-item/material-lot.md) |
| Storage Location | Enterprise | An aisle, rack, or bin inside a warehouse where stock is put away and picked. | [Space](../model/subjects/location/facility/space.md) |

Relationships: a Stock Item is held at one Warehouse (M:1).

Lifecycles:

- Stock Movement: Posted → Reversed.

Rules:

- Projected availability is derived.
- Stock never goes negative at any date.
- Backdating is allowed only into open periods (from Standard, where [Accounting Period](#stock-valuation-and-accounting) enters).

Events: Stock Transferred, Received in Transit, Counted, Adjusted, or Revalued.

Use cases: [Transfer Stock Between Warehouses](../model/subjects/resource/use-cases/transfer-stock-between-warehouses.md); [Count and Adjust Stock](../model/subjects/resource/use-cases/count-and-adjust-stock.md).

Questions:

1. Are lots or serial numbers tracked? **Default:** lots for dated, recalled, or graded goods (food, chemicals, building materials by batch); serials only for high-value items.

### Picking, Shipping, and Delivery

Releases pick-and-pack work to a warehouse, dispatches the goods on the distributor's own truck or a carrier, and records the signed proof of delivery.

Business functions: Fulfill Orders; Coordinate Logistics and Transportation.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Shipment | Simple | The dispatch on the distributor's own truck or a carrier; it issues stock at cost. | [Shipment](../model/subjects/fulfillment/fulfillment/shipment.md) |
| Fulfillment Order | Standard | The pick-and-pack work released to a warehouse for an order; picking draws on reserved stock and released lots only. | [Fulfillment Order](../model/subjects/fulfillment/fulfillment/fulfillment-order.md) |
| Delivery | Standard | Signed proof of delivery, which is what the customer is invoiced for. | [Delivery](../model/subjects/fulfillment/fulfillment/delivery.md) |

It uses Sales Order and Inventory Reservation from [Quotes and Sales Orders](#quotes-and-sales-orders), and Batch from [Warehouses and Stock](#warehouses-and-stock).

Relationships: a Sales Order releases Fulfillment Orders (1:M). The cross-industry relationship Shipment contains Shipment Item is on the canonical Shipment page and is not repeated here.

Events: Fulfillment Order Released. Picked. Shipment Dispatched. Delivered. Delivery Refused.

Use cases: [Pick and Ship Customer Order](../model/subjects/fulfillment/use-cases/pick-and-ship-customer-order.md) (release within credit, issue at cost, tolerance). Candidates: Drop-Ship Customer Order.

Questions:

1. Are partial deliveries and backorders allowed, and how are over-deliveries treated? **Default:** partial deliveries yes; over-delivery tolerance per Product (default 0 for counted items, a few percent for bulk); exceeding it needs an authorized override.

### Customer Invoicing and Payment

Invoices the customer for delivered quantities at accepted prices, schedules what falls due by the account's payment terms, and applies the customer's payments to the invoices.

Business functions: Bill and Invoice; Manage Payables and Receivables.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Sales Invoice | Simple | The customer's invoice for delivered quantities at accepted prices, corrected only by credit notes. | [Invoice](../model/subjects/finance/invoice/invoice.md) |
| Payment | Simple | Customer receipts and supplier payments, allocated to invoices. | [Payment](../model/subjects/finance/payment/payment.md) |
| Payment Allocation | Simple | The application of a payment to an invoice's instalments, oldest first unless remitted otherwise. | [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md) |
| Payment Terms | Standard | Named terms (net 30, 2/10 net 30) on accounts, orders, and invoices. | [Payment Terms](../model/subjects/finance/invoice/payment-terms.md) |
| Payment Instalment | Standard | The dated amounts an invoice falls due in, summing exactly to its total. | [Payment Instalment](../model/subjects/finance/invoice/payment-instalment.md) |
| Receivable | Standard | What a customer owes on an issued invoice, aged from its due dates. | [Receivable](../model/subjects/accounting/ledger-account/receivable.md) |

Relationships: a Sales Order is billed by Sales Invoices (M:M). A Sales Invoice is scheduled by Payment Instalments (1:M) and creates one Receivable (1:1). Payment Terms produce Payment Instalments (1:M). The cross-industry relationships Invoice contains Invoice Line and Payment applies through Payment Allocation are on the canonical Invoice and Payment pages and are not repeated here.

Lifecycles:

- Sales Invoice: Draft → Issued → Partially Paid → Paid, or Overdue, Credited, Written Off.

Rules:

- Invoicing follows delivery unless the terms invoice in advance.
- Payment terms' instalments sum exactly to the invoice total.
- Due dates beyond the account's terms need a credit authority.

Events: Sales Invoice Issued or Credited. Instalment Overdue. Customer Payment Received and Allocated.

Use cases: [Invoice Delivered Goods](../model/subjects/finance/use-cases/invoice-delivered-goods.md) (payment terms, instalments, receivable); [Apply Customer Payment](../model/subjects/finance/use-cases/apply-customer-payment.md) (discount, remainder on account, credit hold release).

Questions:

1. When are customers invoiced? **Default:** after delivery, for delivered quantities, one invoice per delivery or consolidated monthly for accounts that ask for it; advance invoicing only where the terms require prepayment.
2. Which payment terms apply? **Default:** net 30 for customers; suppliers' own terms, taking early-payment discounts where offered.

### Suppliers and Purchase Orders

Keeps the supplier accounts with their terms and holds, invites and compares supplier quotes where formal sourcing is used, and places purchase orders approved within purchasing authority.

Business functions: Manage Suppliers; Manage Purchasing.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Supplier | Simple | The account of a manufacturer or upstream distributor: its terms, matching policy, tolerances, lead times, and holds scoped to ordering, receiving, invoicing, or paying. | [Supplier Account](../model/subjects/party/customer-account/supplier-account.md) |
| Purchase Order | Simple | The distributor's order to a supplier, approved within purchasing authority, issued, acknowledged, and changed only by new versions. | [Purchase Order](../model/subjects/request/order/purchase-order.md) |
| Purchase Order Line | Simple | One item ordered, with received, returned, and invoiced quantities and the receiving and invoicing tolerances that bound them. | [Purchase Order Line](../model/subjects/request/order/purchase-order-line.md) |
| Approval | Standard | Approval by amount authority of purchase orders, discounts, credit overrides, price variances, and stock adjustments. | [Approval](../model/subjects/case/decision/approval.md) |
| Request for Quotation | Enterprise | An invitation to several suppliers to quote the same need by the same deadline. | [Request for Quotation](../model/subjects/request/quote/request-for-quotation.md) |
| Supplier Quote | Enterprise | A supplier's offer, compared on landed price, lead time, and standing, and awarded with a reason when not the cheapest. | [Supplier Quote](../model/subjects/request/quote/supplier-quote.md) |

It uses Payment Terms from [Customer Invoicing and Payment](#customer-invoicing-and-payment) and Purchase Requisition from [Replenishment](#replenishment).

Relationships: a Supplier uses at most one Payment Terms (M:0..1) and receives Purchase Orders (1:M). A Purchase Order contains Purchase Order Lines (1:M) and receives Approvals (1:M). A Purchase Requisition is sourced through Requests for Quotation (M:M). A Request for Quotation invites Suppliers (M:M) and receives Supplier Quotes (1:M). A Supplier Quote may become Purchase Orders (1:0..M).

Lifecycles:

- Request for Quotation: Issued → Closed.
- Supplier Quote: Received → Under Evaluation → Awarded, Declined, or Expired.
- Purchase Order: Draft → Pending Approval → Approved → Issued → Acknowledged → Partially Received → Received → Closed, with On Hold and Cancelled.

Rules:

- Purchase orders go only to suppliers not on an ordering hold.
- Purchase orders meet minimum order quantities, are approved within purchasing authority, and are changed by versions.
- Approvals are by a different Party whose authority covers the amount, and cover only the version approved. This holds for every approval, not only of purchase orders.

Events: Request for Quotation Issued. Supplier Quote Received, Awarded, or Expired. Purchase Order Approved, Issued, Acknowledged, Revised, Held, Short-Closed, or Closed. Supplier Placed on or Released from Hold.

Use cases: [Place Purchase Order](../model/subjects/request/use-cases/place-purchase-order.md) (supplier holds, minimum order quantity, authority). Candidates: Review Supplier Performance.

Questions:

1. When is a request for quotation used instead of ordering from the supplier's price list? **Default:** for new items, large or irregular quantities, and periodic re-tenders.
2. What purchasing authority applies? **Default:** amount limits per buyer role and legal entity; orders above the limit, or with prices above the quoted or listed price, need approval.

### Goods Receiving

Counts and inspects each supplier's delivery against the purchase order. Accepted goods become stock at cost, and their value is owed as received-not-invoiced until the supplier's invoice arrives.

Business functions: Manage Inventory; Coordinate Logistics and Transportation.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Goods Receipt | Simple | The counted and inspected arrival of a supplier's delivery; accepted goods become stock at cost and the value is owed as received-not-invoiced. | [Goods Receipt](../model/subjects/fulfillment/fulfillment/goods-receipt.md) |
| Goods Receipt Line | Standard | The accepted and rejected quantity of one purchase order line, where it was put, and at what cost. | [Goods Receipt Line](../model/subjects/fulfillment/fulfillment/goods-receipt-line.md) |

It uses Purchase Order Line from [Suppliers and Purchase Orders](#suppliers-and-purchase-orders), and Warehouse and Stock Movement from [Warehouses and Stock](#warehouses-and-stock).

Relationships: a Goods Receipt contains Goods Receipt Lines (1:M) and is received at one Warehouse (M:1). A Goods Receipt Line receives one Purchase Order Line (M:1) and posts Stock Movements (1:1..M).

Lifecycles:

- Goods Receipt: Draft → Checked (↔ In Inspection) → Posted → Reversed.

Rules:

- Receipts stay within the receiving tolerance.
- Only accepted quantity becomes available.
- Posting values the stock and records received-not-invoiced.

Events: Goods Received. Goods Rejected. Inspection Passed or Failed. Receipt Posted or Reversed.

Use cases: [Receive Goods](../model/subjects/fulfillment/use-cases/receive-goods.md) (tolerance, inspection, cost layer, landed cost).

### Supplier Invoices and Payables

Records the supplier's invoice, compares it with the order and the receipt, and approves it for payment only when it matches or the variance is accepted. The approved invoice is what the distributor owes.

Business functions: Manage Payables and Receivables.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Supplier Invoice | Simple | The supplier's invoice, unique per supplier and invoice number, approved only after matching. | [Supplier Invoice](../model/subjects/finance/invoice/supplier-invoice.md) |
| Invoice Match | Standard | The two- or three-way comparison of an invoice line with order and receipt, with quantity and price tolerances and variance acceptance by authority. | [Invoice Match](../model/subjects/finance/invoice/invoice-match.md) |
| Payable | Standard | What the distributor owes on an approved supplier invoice; held when the supplier or invoice is on hold. | [Payable](../model/subjects/accounting/ledger-account/payable.md) |

It uses Payment, Payment Allocation, Payment Terms, and Payment Instalment from [Customer Invoicing and Payment](#customer-invoicing-and-payment).

Relationships: a Supplier sends Supplier Invoices (1:M). A Supplier Invoice is checked by Invoice Matches (1:M), creates one Payable (1:1), and is scheduled by Payment Instalments (1:M). An Invoice Match compares one Purchase Order Line (M:1) and Goods Receipt Lines (M:M).

Lifecycles:

- Supplier Invoice: Received → Matching (↔ On Hold) → Approved → Paid, or Rejected.
- Payable: Open → Partially Settled → Settled, Past Due, On Hold.

Rules:

- A supplier invoice is unique per supplier and invoice number.
- A supplier invoice is approved only when matched within tolerance or with the variance accepted by authority.

Events: Supplier Invoice Received, Matched, Held, Variance Accepted, Approved, or Rejected.

Use cases: [Match and Approve Supplier Invoice](../model/subjects/finance/use-cases/match-and-approve-supplier-invoice.md) (duplicates, three-way match, variances). Candidates: Pay Suppliers (payment run).

Questions:

1. How are supplier invoices matched? **Default:** three-way (order, receipt, invoice) for stock, two-way for services and freight; price tolerance 1% or a small absolute amount per line, whichever is smaller; quantity tolerance zero for counted items.

### Replenishment

Watches the projected availability of each item at each warehouse and raises a requisition to buy or transfer when it falls to the reorder point.

Business functions: Plan Demand; Manage Purchasing.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Replenishment Policy | Standard | Reorder point and quantity per item and warehouse, acting on projected availability. | [Replenishment Policy](../model/subjects/resource/inventory-item/replenishment-policy.md) |
| Purchase Requisition | Standard | An internal need to buy or transfer, raised by a person or a replenishment policy; it counts as requested quantity until ordered. | [Purchase Requisition](../model/subjects/request/request/purchase-requisition.md) |

It uses Stock Item from [Warehouses and Stock](#warehouses-and-stock) and Purchase Order Line from [Suppliers and Purchase Orders](#suppliers-and-purchase-orders).

Relationships: a Replenishment Policy applies to Stock Items (1:1..M) and raises Purchase Requisitions (1:M). A Purchase Order Line satisfies Purchase Requisitions (M:M).

Lifecycles:

- Purchase Requisition: Draft → Submitted → Approved → Partially Ordered → Ordered, or Closed.

Rules:

- Replenishment acts on projected availability and raises at most one open requisition per policy.

Events: Reorder Point Reached. Purchase Requisition Raised, Approved, or Closed.

Use cases: [Replenish Stock](../model/subjects/resource/use-cases/replenish-stock.md) (projected availability, requisitions, request for quotation).

Questions:

1. How is replenishment planned? **Default:** reorder point and quantity per item and warehouse on projected availability; branches replenished by transfer from the central warehouse.

### Returns

Takes back goods a customer returns and credits them, and sends rejected or defective goods back to the supplier against its authorization. Each return is its own record referring to what it returns.

Business functions: Fulfill Orders; Manage Purchasing.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Customer Return | Standard | Goods a customer sends back under the distributor's return terms, credited by a credit note against the invoice. | [Sales Return](../model/subjects/fulfillment/return/sales-return.md) |
| Supplier Return | Standard | Goods sent back to a supplier against its authorization, issued at the cost at which they were received. | [Supplier Return](../model/subjects/fulfillment/return/supplier-return.md) |

Relationships: a Supplier Return refers to Goods Receipt Lines (M:M).

Lifecycles:

- Supplier Return: Requested → Authorized → Shipped → Credited (↔ Disputed).

Rules:

- Returns to suppliers never exceed what was received less earlier returns and are issued at received cost.

Events: Supplier Return Authorized, Shipped, or Credited.

Use cases: [Return Goods to Supplier](../model/subjects/fulfillment/use-cases/return-goods-to-supplier.md). Candidates: Accept Customer Return and Credit.

Questions:

1. Are goods returned to suppliers, and on what terms? **Default:** rejected and defective goods yes, against the supplier's authorization, issued at received cost; overstock returns only where the supplier's terms allow.

### Stock Valuation and Accounting

Values stock at the cost it was received at, costs every issue by the item's valuation method, accounts for each valued movement when it is posted, and closes the books for stock and accounting together.

Business functions: Manage Inventory.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Inventory Cost Layer | Standard | The cost at which stock was received, consumed by issues under first-in first-out, moving average, or standard cost. | [Inventory Cost Layer](../model/subjects/resource/inventory-item/inventory-cost-layer.md) |
| Journal Entry | Standard | The accounting of receipts, shipments, invoices, payments, and adjustments, generated by posting rules; balanced exactly, with explicit rounding lines only for currency conversion. | [Journal Entry](../model/subjects/accounting/journal-entry/journal-entry.md) |
| Landed Cost | Enterprise | Freight, duty, and handling added to the cost of the goods they brought in. | [Landed Cost](../model/subjects/resource/inventory-item/landed-cost.md) |
| Accounting Period | Standard | One period lifecycle closes the books for stock and accounting alike; no separate freeze dates. | [Accounting Period](../model/subjects/accounting/journal-entry/accounting-period.md) |

It uses Stock Item and Stock Movement from [Warehouses and Stock](#warehouses-and-stock), and Goods Receipt Line from [Goods Receiving](#goods-receiving).

Relationships: a Goods Receipt Line creates at most one Inventory Cost Layer (1:0..1). Landed Cost is allocated to Goods Receipt Lines (M:M). A Stock Item is valued by Inventory Cost Layers (1:M). A Stock Movement consumes Inventory Cost Layers (M:M) and is accounted by at most one Journal Entry (M:0..1).

Lifecycles:

- Inventory Cost Layer: Open → Consumed.

Rules:

- Issues are costed by the valuation method.
- Transfers move cost without gain or loss.
- Each valued stock movement is accounted when posted, and stock value equals the inventory accounts at period end.
- Journal entries balance exactly; only bounded currency-conversion rounding is posted as an explicit rounding line.

Events: Landed Cost Allocated or Actualized.

Candidate use cases: Revalue Inventory; Close Period.

Questions:

1. Which valuation method? **Default:** moving average per item and warehouse (first-in first-out where lots or tax rules require it); landed cost for imports; perpetual inventory accounting.
2. How are periods closed and can stock transactions be backdated? **Default:** monthly periods; backdating only into open periods, which revalues later movements; no separate freeze dates.

## Rules across capabilities

- Orders, receipts, invoices, and stock each keep their own lifecycle.
- Events record what happened; lifecycle transitions define what changes are allowed because of those events.

## First slice

The first vertical slice to specify and build, from demand to money on both sides:

1. Accept Customer Order ([Quotes and Sales Orders](#quotes-and-sales-orders))
2. Pick and Ship Customer Order ([Picking, Shipping, and Delivery](#picking-shipping-and-delivery))
3. Invoice Delivered Goods ([Customer Invoicing and Payment](#customer-invoicing-and-payment))
4. Apply Customer Payment ([Customer Invoicing and Payment](#customer-invoicing-and-payment))
5. Replenish Stock ([Replenishment](#replenishment))
6. Place Purchase Order ([Suppliers and Purchase Orders](#suppliers-and-purchase-orders))
7. Receive Goods ([Goods Receiving](#goods-receiving))
8. Match and Approve Supplier Invoice ([Supplier Invoices and Payables](#supplier-invoices-and-payables))
9. Return Goods to Supplier ([Returns](#returns))
10. Transfer Stock Between Warehouses ([Warehouses and Stock](#warehouses-and-stock))
11. Count and Adjust Stock ([Warehouses and Stock](#warehouses-and-stock))

Next: customer returns and credit notes, drop-ship, supplier payment runs, rebates, and period close for stock.

## Modeling guidance

- Model the business as both buyer and seller: selling and buying documents specialize the same Order, Quote, Return, and Invoice concepts; do not model purchase documents as negative sales documents or the reverse.
- Keep delivery and invoicing progress separate on orders, derived from line quantities; keep commercial holds (credit, customer request) separate from that progress.
- Keep fulfillment and billing as separate facts: a shipment moves stock, an invoice bills; record them together in one user step if the business wants, not as one record.
- Make returns their own records referencing what they return (Customer Return, Supplier Return), resolved by credit notes; never a negative-quantity copy of the original order or delivery.
- Correct accepted documents by versions and change requests, and posted ones by reversals; never cancel and copy.
- Derive availability and credit exposure from their sources; any stored figure is a cache that must reconcile.
- State matching, tolerance, and authority as named policies scoped to supplier, customer, Product, or category, with the business default; a stated zero is exact, not "use the default".
- Keep one accounting period lifecycle for stock and ledgers.

## Anti-patterns

- **Returns as Negative Orders.** Recording a customer return as a delivery with negative quantities (or a supplier return as a negative receipt) leaves no home for authorization, condition, and disposition, and forces every rule and report to handle signs.
- **Invoice That Moves Stock.** An invoice that also issues or receives stock creates two paths to the same fulfillment fact; rules and reports then have to look in both.
- **Cancel and Copy to Correct.** Cancelling an accepted order to recreate an edited copy breaks the chain of downstream documents and loses what was originally agreed; use versions and change requests.
- **One Status for Everything.** A single order status that mixes held, closed, delivered, and invoiced cannot express "delivered but not invoiced" or "invoiced in advance"; derive progress from quantities and keep holds separate.
- **Tolerance Zero Means Default.** Treating an item tolerance of zero as "not set" lets exact-quantity items be over-delivered or over-billed under the general tolerance.
- **Duplicate Supplier Invoices Within a Year Only.** Checking supplier invoice numbers only within a fiscal year, or only when a switch is on, lets the same invoice be paid twice.
- **Blocking That Depends on Something Else.** A supplier "do not order" flag that only works when a scorecard exists, or a hold whose scope does not name the document it blocks, protects nobody.
- **Silent Rounding.** Absorbing any small imbalance into a rounding account hides calculation errors; only currency-conversion rounding, bounded and explained, is a rounding line.
- **Several Period Locks.** Separate freeze dates, per-document-type period locks, and year-end closing records with different exemptions make it impossible to say whether a period is closed.
- **Availability Stored, Not Derived.** Keeping on-order, reserved, and projected quantities as running totals updated by side effects drifts from the documents and needs repair jobs.

## Concepts applications typically add

Not in the canonical model: specific to one business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named.

| Concept | Capability | What it is | Specializes or builds on |
|---|---|---|---|
| Customer Item Number | Products, Units, and Prices | The customer's own code for a Product, printed on its documents. | A cross-reference on [Product](../model/subjects/product/product/product.md), like an [External Identifier](../model/subjects/information/external-identifier/external-identifier.md) |
| Supplier Price Catalog | Products, Units, and Prices | A supplier's price file imported into its buying Price List. | [Price List](../model/subjects/product/offering/price-list.md) |
| Rebate Agreement | Products, Units, and Prices | Volume rebates owed to customers or earned from suppliers, settled periodically. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |
| Tax Determination | Products, Units, and Prices | The rules that choose tax rates by party, Product, and address, including withholding and regional e-invoicing. | An application rule producing [Tax](../model/subjects/product/offering/price-component.md) |
| Electronic Order | Quotes and Sales Orders | An order, acknowledgement, despatch advice, or invoice exchanged electronically (EDI), mapped to the canonical documents. | |
| Product Bundle | Products, Units, and Prices | A kit sold as one item and picked as its components. | An application structure on [Product Component](../model/subjects/product/product/product-component.md) |
| Delivery Route | Picking, Shipping, and Delivery | The distributor's own truck routes and drop sequence. | See [Service Route](../model/subjects/fulfillment/service-route/service-route.md) |
| Intercompany Transfer Price | Warehouses and Stock | The price at which one legal entity sells to another when stock moves between them. | An application price on a [Sales Order](../model/subjects/request/order/order.md) and [Purchase Order](../model/subjects/request/order/purchase-order.md) pair |
| Backorder Allocation Rule | Quotes and Sales Orders | The order in which arriving stock is allocated to waiting customer lines when it is not order-date sequence. | An application rule on [Inventory Reservation](../model/subjects/scheduling/reservation/reservation.md) |

## Provenance

The concepts and rules were informed by reviewing the business behavior of an open-source ERP (ERPNext 16, GPL-3.0) and by recurring distribution practice; they are modeled independently. No source code, interface, or data structure was copied; the trace from each addition to the reviewed behavior is kept in the research package, outside the catalog.
