---
type: industry-pattern
title: "Wholesale and Distribution"
description: "Buying stock from suppliers and selling it on credit to business customers: trade accounts and credit, price lists, orders, warehousing, replenishment, receiving, three-way matching, inventory valuation, invoicing and payment."
---

# Wholesale and Distribution Model Pattern

Domain: [Wholesale and Distribution](../domains/function-matrix.md#wholesale-and-distribution): the business functions to discover first ([all functions](../business-functions/functions.md)).

## Intent

Model businesses that buy goods in bulk from manufacturers and other suppliers, hold them in warehouses, and resell them to business customers (retailers, contractors, manufacturers, institutions) on credit, delivering from stock or by drop-ship. The same business is both a buyer and a seller of the same Products, so the pattern pairs every selling concept with its buying counterpart and keeps stock, its value, and the accounts consistent between them.

This pattern specializes the Cross-Industry Party, Agreement, Product, Price, Order, Fulfillment, Inventory, Invoice, Payment, and Accounting concepts. It takes order-to-cash structure from [E-Commerce](e-commerce.md) and adds business-to-business credit, purchasing, receiving, matching, and inventory valuation.

## Business overview

**Selling:** Trade Account (price list, payment terms, credit limit) → Quote → Sales Order (credit check, reservation) → Pick and Ship → Delivery → Sales Invoice → Payment → (Customer Return, credit note)

**Buying:** Replenishment Policy → Purchase Requisition → (Request for Quotation → Supplier Quote) → Purchase Order → Goods Receipt (inspection, cost layer, received-not-invoiced) → Supplier Invoice (three-way match) → Payable → Payment → (Supplier Return, supplier credit)

A Distributor keeps a Trade Account for each business customer, with the price list, payment terms, and credit limit it buys under. Customers order against their own purchase order numbers; an order is accepted only within credit, stock is reserved for it, and what is short is backordered and drives replenishment. Warehouses pick, pack, and ship; each shipment issues stock at its cost under the item's valuation method, and the customer is invoiced for what was delivered, due by the account's terms. On the buying side, replenishment policies watch projected availability (on hand plus on order and requested, less reserved) and raise requisitions; buyers place purchase orders with approved suppliers, within purchasing authority and the suppliers' minimum order quantities. Goods are received and inspected against the order; accepted stock is valued in a cost layer, landed cost is added, and the amount received but not invoiced is recorded until the supplier's invoice is matched to order and receipt and approved for payment.

## Pattern variants

### Simple

Use for a single legal entity and warehouse, a small range, and manual purchasing.

Core concepts: Customer; Trade Account; Product; Unit of Measure; Price List; Sales Order; Sales Order Line; Shipment; Sales Invoice; Payment; Supplier; Purchase Order; Purchase Order Line; Goods Receipt; Supplier Invoice; Warehouse; Stock Item; Stock Movement.

### Standard

Use as the default for an operating distributor.

Adds: Credit Limit; Payment Terms; Payment Instalment; Pricing Rule; Quote; Inventory Reservation; Fulfillment Order; Delivery; Customer Return; Unit Conversion; Purchase Requisition; Replenishment Policy; Goods Receipt Line; Invoice Match; Supplier Return; Inventory Cost Layer; Batch; Receivable; Payable; Journal Entry; Approval.

### Enterprise

Use for several legal entities, warehouses, and channels, import purchasing, and formal sourcing.

Adds: Request for Quotation; Supplier Quote; Landed Cost; Storage Location; Accounting Period controls; Product Category hierarchies; drop-ship; transfers between legal entities, customer and supplier rebates, electronic ordering and tax determination (applications add them, see [Concepts applications typically add](#concepts-applications-typically-add)).

## Actors and roles

See [canonical actors and roles](behavior/wholesale-distribution.md#actors-and-roles).

## Parties and accounts concepts

### Distributor

Canonical concept: [Organization](../model/subjects/party/party/organization.md) (as Distributor).

The selling and buying legal entity (or entities): it owns the accounts, the warehouses, the stock, and the ledgers; credit limits, price lists, and purchasing authority are set per legal entity.

### Customer

Canonical concept: [Customer](../model/subjects/party/party/customer.md).

A business that buys for resale or use; its buyers are contacts who may order within limits the customer sets.

### Trade Account

Canonical concept: [Customer Account](../model/subjects/party/customer-account/customer-account.md) (as Trade Account).

The customer's account with one selling legal entity: price list, payment terms, currency, credit status. Orders are taken on it, and credit holds stop it.

### Credit Limit

Canonical concept: [Credit Limit](../model/subjects/party/customer-account/credit-limit.md).

The exposure the distributor accepts on a trade account; exposure counts open receivables, accepted orders not invoiced, and deliveries not invoiced, and is checked at order acceptance and again at release.

### Supplier

Canonical concept: [Supplier Account](../model/subjects/party/customer-account/supplier-account.md) (as Supplier).

The account of a manufacturer or upstream distributor: its terms, matching policy, tolerances, lead times, and holds scoped to ordering, receiving, invoicing, or paying.

## Product, unit, and price concepts

### Product

Canonical concept: [Product](../model/subjects/product/product/product.md).

The item the distributor buys, stocks, and sells, identified by its own item number with the supplier's and the customer's numbers as cross-references.

### Product Category

Canonical concept: [Classification](../model/subjects/classification/classification/classification.md) (as Product Category).

The item group or brand hierarchy that pricing rules, tolerances, matching policies, and reporting use.

### Unit of Measure

Canonical concept: [Unit of Measure](../model/subjects/measurement/measure/unit-of-measure.md).

Each, box, case, pallet, kilogram: every quantity carries its unit, and whole-number units refuse fractions.

### Unit Conversion

Canonical concept: [Unit Conversion](../model/subjects/measurement/measure/unit-conversion.md).

How a Product's purchasing and selling units convert to its stock unit (1 carton = 10 boxes); stock, reservations, receipts, and matching are counted in the stock unit.

### Price List

Canonical concept: [Price List](../model/subjects/product/offering/price-list.md).

Selling lists per customer group and currency and buying lists per supplier, with prices by unit and quantity break.

### Price

Canonical concept: [Price](../model/subjects/product/offering/price.md).

One effective-dated price of a Product on a list; an accepted order keeps the price it was accepted at.

### Pricing Rule

Canonical concept: [Price Rule](../model/subjects/product/offering/price-rule.md) (as Pricing Rule).

Customer- and group-specific discounts and special prices with priorities; overlapping rules of equal priority are refused when activated, not discovered at order entry.

### Tax

Canonical concept: [Price Component](../model/subjects/product/offering/price-component.md) (as Tax).

Sales and purchase tax per line, kept as calculated; tax determination rules are the application's.

## Selling concepts

### Quote

Canonical concept: [Quote](../model/subjects/request/quote/quote.md).

Prices offered for a project or a large order, valid to a date; an accepted quote's prices carry into the order unchanged.

### Sales Order

Canonical concept: [Order](../model/subjects/request/order/order.md) (as Sales Order).

The customer's order against its purchase order number, accepted within credit; delivery and invoicing progress separately and the order completes when both are done or short-closed.

### Sales Order Line

Canonical concept: [Order Line](../model/subjects/request/order/order-line.md) (as Sales Order Line).

One item in the customer's unit, with delivered and invoiced quantities kept separately and a delivery tolerance per Product that may be zero.

### Inventory Reservation

Canonical concept: [Reservation](../model/subjects/scheduling/reservation/reservation.md) (as Inventory Reservation).

Stock held for an order line at a warehouse; an order is not closed while it still holds reservations.

### Fulfillment Order

Canonical concept: [Fulfillment Order](../model/subjects/fulfillment/fulfillment/fulfillment-order.md).

The pick-and-pack work released to a warehouse for an order; picking draws on reserved stock and released lots only.

### Shipment

Canonical concept: [Shipment](../model/subjects/fulfillment/fulfillment/shipment.md).

The dispatch on the distributor's own truck or a carrier; it issues stock at cost.

### Delivery

Canonical concept: [Delivery](../model/subjects/fulfillment/fulfillment/delivery.md).

Signed proof of delivery, which is what the customer is invoiced for.

### Customer Return

Canonical concept: [Sales Return](../model/subjects/fulfillment/return/sales-return.md) (as Customer Return).

Goods a customer sends back under the distributor's return terms, credited by a credit note against the invoice.

## Purchasing concepts

### Purchase Requisition

Canonical concept: [Purchase Requisition](../model/subjects/request/request/purchase-requisition.md).

An internal need to buy or transfer, raised by a person or a replenishment policy; it counts as requested quantity until ordered.

### Request for Quotation

Canonical concept: [Request for Quotation](../model/subjects/request/quote/request-for-quotation.md).

An invitation to several suppliers to quote the same need by the same deadline.

### Supplier Quote

Canonical concept: [Supplier Quote](../model/subjects/request/quote/supplier-quote.md).

A supplier's offer, compared on landed price, lead time, and standing, and awarded with a reason when not the cheapest.

### Purchase Order

Canonical concept: [Purchase Order](../model/subjects/request/order/purchase-order.md).

The distributor's order to a supplier, approved within purchasing authority, issued, acknowledged, and changed only by new versions.

### Purchase Order Line

Canonical concept: [Purchase Order Line](../model/subjects/request/order/purchase-order-line.md).

One item ordered, with received, returned, and invoiced quantities and the receiving and invoicing tolerances that bound them.

### Goods Receipt

Canonical concept: [Goods Receipt](../model/subjects/fulfillment/fulfillment/goods-receipt.md).

The counted and inspected arrival of a supplier's delivery; accepted goods become stock at cost and the value is owed as received-not-invoiced.

### Goods Receipt Line

Canonical concept: [Goods Receipt Line](../model/subjects/fulfillment/fulfillment/goods-receipt-line.md).

The accepted and rejected quantity of one purchase order line, where it was put, and at what cost.

### Supplier Return

Canonical concept: [Supplier Return](../model/subjects/fulfillment/return/supplier-return.md).

Goods sent back to a supplier against its authorization, issued at the cost at which they were received.

### Approval

Canonical concept: [Approval](../model/subjects/case/decision/approval.md).

Approval by amount authority of purchase orders, discounts, credit overrides, price variances, and stock adjustments.

## Inventory concepts

### Warehouse

Canonical concept: [Facility](../model/subjects/location/facility/facility.md) (as Warehouse).

A stock-holding site of a legal entity, including in-transit and rejected-goods locations.

### Storage Location

Canonical concept: [Space](../model/subjects/location/facility/space.md) (as Storage Location).

An aisle, rack, or bin inside a warehouse where stock is put away and picked.

### Stock Item

Canonical concept: [Inventory Item](../model/subjects/resource/inventory-item/inventory-item.md) (as Stock Item).

Stock of one Product at one warehouse, by lot where tracked; projected availability is derived from on hand, on order, requested, and reserved quantities.

### Stock Movement

Canonical concept: [Inventory Transaction](../model/subjects/resource/inventory-item/inventory-transaction.md) (as Stock Movement).

Every receipt, shipment, transfer, adjustment, and return, valued and accounted when posted; never edited, only reversed; backdated only into open periods.

### Batch

Canonical concept: [Material Lot](../model/subjects/resource/inventory-item/material-lot.md) (as Batch).

Lot-tracked goods (dated, recalled, or graded); expired or held lots are not picked.

### Inventory Cost Layer

Canonical concept: [Inventory Cost Layer](../model/subjects/resource/inventory-item/inventory-cost-layer.md).

The cost at which stock was received, consumed by issues under first-in first-out, moving average, or standard cost.

### Landed Cost

Canonical concept: [Landed Cost](../model/subjects/resource/inventory-item/landed-cost.md).

Freight, duty, and handling added to the cost of the goods they brought in.

### Replenishment Policy

Canonical concept: [Replenishment Policy](../model/subjects/resource/inventory-item/replenishment-policy.md).

Reorder point and quantity per item and warehouse, acting on projected availability.

## Billing, payment, and accounting concepts

### Sales Invoice

Canonical concept: [Invoice](../model/subjects/finance/invoice/invoice.md) (as Sales Invoice).

The customer's invoice for delivered quantities at accepted prices, corrected only by credit notes.

### Supplier Invoice

Canonical concept: [Supplier Invoice](../model/subjects/finance/invoice/supplier-invoice.md).

The supplier's invoice, unique per supplier and invoice number, approved only after matching.

### Invoice Match

Canonical concept: [Invoice Match](../model/subjects/finance/invoice/invoice-match.md).

The two- or three-way comparison of an invoice line with order and receipt, with quantity and price tolerances and variance acceptance by authority.

### Payment Terms

Canonical concept: [Payment Terms](../model/subjects/finance/invoice/payment-terms.md).

Named terms (net 30, 2/10 net 30) on accounts, orders, and invoices.

### Payment Instalment

Canonical concept: [Payment Instalment](../model/subjects/finance/invoice/payment-instalment.md).

The dated amounts an invoice falls due in, summing exactly to its total.

### Payment

Canonical concept: [Payment](../model/subjects/finance/payment/payment.md).

Customer receipts and supplier payments, allocated to invoices.

### Payment Allocation

Canonical concept: [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md).

The application of a payment to an invoice's instalments, oldest first unless remitted otherwise.

### Receivable

Canonical concept: [Receivable](../model/subjects/accounting/ledger-account/receivable.md).

What a customer owes on an issued invoice, aged from its due dates.

### Payable

Canonical concept: [Payable](../model/subjects/accounting/ledger-account/payable.md).

What the distributor owes on an approved supplier invoice; held when the supplier or invoice is on hold.

### Journal Entry

Canonical concept: [Journal Entry](../model/subjects/accounting/journal-entry/journal-entry.md).

The accounting of receipts, shipments, invoices, payments, and adjustments, generated by posting rules; balanced exactly, with explicit rounding lines only for currency conversion.

### Accounting Period

Canonical concept: [Accounting Period](../model/subjects/accounting/journal-entry/accounting-period.md).

One period lifecycle closes the books for stock and accounting alike; no separate freeze dates.

## Standard relationship model

See [canonical standard relationship model](behavior/wholesale-distribution.md#standard-relationship-model).

## Lifecycle models

See [canonical lifecycle models](behavior/wholesale-distribution.md#lifecycle-models).

## Business events

See [canonical business events](behavior/wholesale-distribution.md#business-events).

## Baseline business and integrity rules

See [canonical baseline business and integrity rules](behavior/wholesale-distribution.md#baseline-business-and-integrity-rules).

## AI modeling questions

1. Does the business sell only to businesses, or also to consumers at a counter or online? **Default:** business customers on trade accounts; counter or online sales add the [E-Commerce](e-commerce.md) pattern's cart and payment concepts.
2. How many legal entities, warehouses, and currencies? **Default:** one legal entity and currency, one central warehouse with branches; each legal entity has its own accounts, credit limits, and ledgers.
3. Are customers sold on credit, and how is credit controlled? **Default:** yes; a credit limit per trade account (group default for new accounts), exposure = open receivables + accepted orders not invoiced + deliveries not invoiced, checked at acceptance and at release; over-limit orders are held, not refused.
4. How are selling prices set? **Default:** a price list per customer group and currency, customer-specific prices and quantity breaks as pricing rules, and a margin floor below which a sales manager must approve.
5. In which units are goods bought, stocked, and sold? **Default:** bought in cases or pallets, stocked and sold in eaches or boxes; each Product converts every unit it is traded in to its stock unit.
6. Is stock reserved at order acceptance? **Default:** yes for available stock, by warehouse; shortfalls are backordered with a promised date and allocated to backorders in order-date sequence as stock arrives.
7. Are partial deliveries and backorders allowed, and how are over-deliveries treated? **Default:** partial deliveries yes; over-delivery tolerance per Product (default 0 for counted items, a few percent for bulk); exceeding it needs an authorized override.
8. When are customers invoiced? **Default:** after delivery, for delivered quantities, one invoice per delivery or consolidated monthly for accounts that ask for it; advance invoicing only where the terms require prepayment.
9. Which payment terms apply? **Default:** net 30 for customers; suppliers' own terms, taking early-payment discounts where offered.
10. How is replenishment planned? **Default:** reorder point and quantity per item and warehouse on projected availability; branches replenished by transfer from the central warehouse.
11. When is a request for quotation used instead of ordering from the supplier's price list? **Default:** for new items, large or irregular quantities, and periodic re-tenders.
12. What purchasing authority applies? **Default:** amount limits per buyer role and legal entity; orders above the limit, or with prices above the quoted or listed price, need approval.
13. How are supplier invoices matched? **Default:** three-way (order, receipt, invoice) for stock, two-way for services and freight; price tolerance 1% or a small absolute amount per line, whichever is smaller; quantity tolerance zero for counted items.
14. Which valuation method? **Default:** moving average per item and warehouse (first-in first-out where lots or tax rules require it); landed cost for imports; perpetual inventory accounting.
15. Are lots or serial numbers tracked? **Default:** lots for dated, recalled, or graded goods (food, chemicals, building materials by batch); serials only for high-value items.
16. Are goods returned to suppliers, and on what terms? **Default:** rejected and defective goods yes, against the supplier's authorization, issued at received cost; overstock returns only where the supplier's terms allow.
17. How are periods closed and can stock transactions be backdated? **Default:** monthly periods; backdating only into open periods, which revalues later movements; no separate freeze dates.

## Candidate capabilities and use cases

The first vertical slice, from demand to money on both sides, is written as canonical use cases:

1. [Accept Customer Order](../model/subjects/request/use-cases/accept-customer-order.md) (customer PO, quote prices, credit, reservation)
2. [Pick and Ship Customer Order](../model/subjects/fulfillment/use-cases/pick-and-ship-customer-order.md) (release within credit, issue at cost, tolerance)
3. [Invoice Delivered Goods](../model/subjects/finance/use-cases/invoice-delivered-goods.md) (payment terms, instalments, receivable)
4. [Apply Customer Payment](../model/subjects/finance/use-cases/apply-customer-payment.md) (discount, remainder on account, credit hold release)
5. [Replenish Stock](../model/subjects/resource/use-cases/replenish-stock.md) (projected availability, requisitions, request for quotation)
6. [Place Purchase Order](../model/subjects/request/use-cases/place-purchase-order.md) (supplier holds, minimum order quantity, authority)
7. [Receive Goods](../model/subjects/fulfillment/use-cases/receive-goods.md) (tolerance, inspection, cost layer, landed cost)
8. [Match and Approve Supplier Invoice](../model/subjects/finance/use-cases/match-and-approve-supplier-invoice.md) (duplicates, three-way match, variances)
9. [Return Goods to Supplier](../model/subjects/fulfillment/use-cases/return-goods-to-supplier.md)
10. [Transfer Stock Between Warehouses](../model/subjects/resource/use-cases/transfer-stock-between-warehouses.md)
11. [Count and Adjust Stock](../model/subjects/resource/use-cases/count-and-adjust-stock.md)

Further candidates: Accept Customer Return and Credit; Drop-Ship Customer Order; Pay Suppliers (payment run); Revalue Inventory; Close Period; Settle Customer Rebates; Review Supplier Performance.

## MDE modeling guidance

- Model the business as both buyer and seller: selling and buying documents specialize the same Order, Quote, Return, and Invoice concepts; do not model purchase documents as negative sales documents or the reverse.
- Keep delivery and invoicing progress separate on orders, derived from line quantities; keep commercial holds (credit, customer request) separate from that progress.
- Keep fulfillment and billing as separate facts: a shipment moves stock, an invoice bills; record them together in one user step if the business wants, not as one record.
- Make returns their own records referencing what they return (Customer Return, Supplier Return), resolved by credit notes; never a negative-quantity copy of the original order or delivery.
- Correct accepted documents by versions and change requests, and posted ones by reversals; never cancel and copy.
- Derive availability and credit exposure from their sources; any stored figure is a cache that must reconcile.
- State matching, tolerance, and authority as named policies scoped to supplier, customer, Product, or category, with the business default; a stated zero is exact, not "use the default".
- Keep one accounting period lifecycle for stock and ledgers.

## Anti-patterns

### Returns as Negative Orders

Recording a customer return as a delivery with negative quantities (or a supplier return as a negative receipt) leaves no home for authorization, condition, and disposition, and forces every rule and report to handle signs.

### Invoice That Moves Stock

An invoice that also issues or receives stock creates two paths to the same fulfillment fact; rules and reports then have to look in both.

### Cancel and Copy to Correct

Cancelling an accepted order to recreate an edited copy breaks the chain of downstream documents and loses what was originally agreed; use versions and change requests.

### One Status for Everything

A single order status that mixes held, closed, delivered, and invoiced cannot express "delivered but not invoiced" or "invoiced in advance"; derive progress from quantities and keep holds separate.

### Tolerance Zero Means Default

Treating an item tolerance of zero as "not set" lets exact-quantity items be over-delivered or over-billed under the general tolerance.

### Duplicate Supplier Invoices Within a Year Only

Checking supplier invoice numbers only within a fiscal year, or only when a switch is on, lets the same invoice be paid twice.

### Blocking That Depends on Something Else

A supplier "do not order" flag that only works when a scorecard exists, or a hold whose scope does not name the document it blocks, protects nobody.

### Silent Rounding

Absorbing any small imbalance into a rounding account hides calculation errors; only currency-conversion rounding, bounded and explained, is a rounding line.

### Several Period Locks

Separate freeze dates, per-document-type period locks, and year-end closing records with different exemptions make it impossible to say whether a period is closed.

### Availability Stored, Not Derived

Keeping on-order, reserved, and projected quantities as running totals updated by side effects drifts from the documents and needs repair jobs.

## Physical mapping examples

| Logical name | Example physical name |
|---|---|
| Trade Account | `trade_account` |
| Credit Limit | `credit_limit` |
| Sales Order Line | `sales_order_line` |
| Purchase Order Line | `purchase_order_line` |
| Goods Receipt Line | `goods_receipt_line` |
| Invoice Match | `invoice_match` |
| Payment Instalment | `payment_instalment` |
| Inventory Cost Layer | `inventory_cost_layer` |
| Replenishment Policy | `replenishment_policy` |
| Unit Conversion | `unit_conversion` |

Logical names remain authoritative; stack rules generate physical naming after logical acceptance.

## Provenance

The concepts and rules here were informed by reviewing the business behavior of an open-source ERP (ERPNext 16, GPL-3.0) and by recurring distribution practice; they are modeled independently. No source code, interface, or data structure was copied; the trace from each addition to the reviewed behavior is kept in the research package, outside this catalog.

## Future behavioral expansion

Future behavior belongs in the canonical subjects and references existing entities. Application-specific UI, architecture, and executable tests belong in the consuming application.

The demand-to-money slice is written (see [Candidate capabilities and use cases](#candidate-capabilities-and-use-cases)). Next: customer returns and credit notes, drop-ship, supplier payment runs, rebates, and period close for stock.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections above are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | Subject |
|---|---|---|
| Distributor | [Distributor](../model/subjects/party/party/organization.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Customer | [Customer](../model/subjects/party/party/customer.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Trade Account | [Trade Account](../model/subjects/party/customer-account/customer-account.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Credit Limit | [Credit Limit](../model/subjects/party/customer-account/credit-limit.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Supplier | [Supplier](../model/subjects/party/customer-account/supplier-account.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Product | [Product](../model/subjects/product/product/product.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Product Category | [Product Category](../model/subjects/classification/classification/classification.md) | [Classification](../model/subjects/classification/README.md) |
| Unit of Measure | [Unit of Measure](../model/subjects/measurement/measure/unit-of-measure.md) | [Measurement and Usage](../model/subjects/measurement/README.md) |
| Unit Conversion | [Unit Conversion](../model/subjects/measurement/measure/unit-conversion.md) | [Measurement and Usage](../model/subjects/measurement/README.md) |
| Price List | [Price List](../model/subjects/product/offering/price-list.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Price | [Price](../model/subjects/product/offering/price.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Pricing Rule | [Pricing Rule](../model/subjects/product/offering/price-rule.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Tax | [Tax](../model/subjects/product/offering/price-component.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Quote | [Quote](../model/subjects/request/quote/quote.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Sales Order | [Sales Order](../model/subjects/request/order/order.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Sales Order Line | [Sales Order Line](../model/subjects/request/order/order-line.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Inventory Reservation | [Inventory Reservation](../model/subjects/scheduling/reservation/reservation.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Fulfillment Order | [Fulfillment Order](../model/subjects/fulfillment/fulfillment/fulfillment-order.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Shipment | [Shipment](../model/subjects/fulfillment/fulfillment/shipment.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Delivery | [Delivery](../model/subjects/fulfillment/fulfillment/delivery.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Customer Return | [Customer Return](../model/subjects/fulfillment/return/sales-return.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Purchase Requisition | [Purchase Requisition](../model/subjects/request/request/purchase-requisition.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Request for Quotation | [Request for Quotation](../model/subjects/request/quote/request-for-quotation.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Supplier Quote | [Supplier Quote](../model/subjects/request/quote/supplier-quote.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Purchase Order | [Purchase Order](../model/subjects/request/order/purchase-order.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Purchase Order Line | [Purchase Order Line](../model/subjects/request/order/purchase-order-line.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Goods Receipt | [Goods Receipt](../model/subjects/fulfillment/fulfillment/goods-receipt.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Goods Receipt Line | [Goods Receipt Line](../model/subjects/fulfillment/fulfillment/goods-receipt-line.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Supplier Return | [Supplier Return](../model/subjects/fulfillment/return/supplier-return.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Approval | [Approval](../model/subjects/case/decision/approval.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Warehouse | [Warehouse](../model/subjects/location/facility/facility.md) | [Locations and Sites](../model/subjects/location/README.md) |
| Storage Location | [Storage Location](../model/subjects/location/facility/space.md) | [Locations and Sites](../model/subjects/location/README.md) |
| Stock Item | [Stock Item](../model/subjects/resource/inventory-item/inventory-item.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Stock Movement | [Stock Movement](../model/subjects/resource/inventory-item/inventory-transaction.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Batch | [Batch](../model/subjects/resource/inventory-item/material-lot.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Inventory Cost Layer | [Inventory Cost Layer](../model/subjects/resource/inventory-item/inventory-cost-layer.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Landed Cost | [Landed Cost](../model/subjects/resource/inventory-item/landed-cost.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Replenishment Policy | [Replenishment Policy](../model/subjects/resource/inventory-item/replenishment-policy.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Sales Invoice | [Sales Invoice](../model/subjects/finance/invoice/invoice.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Supplier Invoice | [Supplier Invoice](../model/subjects/finance/invoice/supplier-invoice.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Invoice Match | [Invoice Match](../model/subjects/finance/invoice/invoice-match.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment Terms | [Payment Terms](../model/subjects/finance/invoice/payment-terms.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment Instalment | [Payment Instalment](../model/subjects/finance/invoice/payment-instalment.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment | [Payment](../model/subjects/finance/payment/payment.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment Allocation | [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Receivable | [Receivable](../model/subjects/accounting/ledger-account/receivable.md) | [Accounting](../model/subjects/accounting/README.md) |
| Payable | [Payable](../model/subjects/accounting/ledger-account/payable.md) | [Accounting](../model/subjects/accounting/README.md) |
| Journal Entry | [Journal Entry](../model/subjects/accounting/journal-entry/journal-entry.md) | [Accounting](../model/subjects/accounting/README.md) |
| Accounting Period | [Accounting Period](../model/subjects/accounting/journal-entry/accounting-period.md) | [Accounting](../model/subjects/accounting/README.md) |

## Concepts applications typically add

Not in the canonical model: specific to one business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named.

- **Customer Item Number**: the customer's own code for a Product, printed on its documents (a cross-reference on [Product](../model/subjects/product/product/product.md), like an [External Identifier](../model/subjects/information/external-identifier/external-identifier.md)).
- **Supplier Price Catalog**: a supplier's price file imported into its buying [Price List](../model/subjects/product/offering/price-list.md).
- **Rebate Agreement**: volume rebates owed to customers or earned from suppliers, settled periodically (specializes [Agreement](../model/subjects/agreement/agreement/agreement.md)).
- **Tax Determination**: the rules that choose tax rates by party, Product, and address, including withholding and regional e-invoicing (an application rule producing [Tax](../model/subjects/product/offering/price-component.md)).
- **Electronic Order**: an order, acknowledgement, despatch advice, or invoice exchanged electronically (EDI), mapped to the canonical documents.
- **Product Bundle**: a kit sold as one item and picked as its components (an application structure on [Product Component](../model/subjects/product/product/product-component.md)).
- **Delivery Route**: the distributor's own truck routes and drop sequence (see [Service Route](../model/subjects/fulfillment/service-route/service-route.md)).
- **Intercompany Transfer Price**: the price at which one legal entity sells to another when stock moves between them (an application price on a [Sales Order](../model/subjects/request/order/order.md) and [Purchase Order](../model/subjects/request/order/purchase-order.md) pair).
- **Backorder Allocation Rule**: the order in which arriving stock is allocated to waiting customer lines when it is not order-date sequence (an application rule on [Inventory Reservation](../model/subjects/scheduling/reservation/reservation.md)).
