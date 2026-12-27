---
type: industry-behavior
title: "Wholesale and Distribution: behavior"
description: "The roles, relationships, lifecycles, business events and baseline rules of wholesale distribution, linking to the definitions in the model."
---

# Wholesale and Distribution Model Pattern: business definitions

This page is the overview of wholesale and distribution behavior. The [industry pattern](../wholesale-distribution.md) supplies context, variants, selection guidance, and modeling questions. Each lifecycle and rule summarized here is defined on the concept page it governs; follow the links for the detail. Applications select and specialize these requirements and define their own architecture.

Relationships retain their source expressions and original cardinalities; consult [the manifest](../../model/model.json) and [semantic review](../../model/integration-review.md) before interpreting unresolved endpoints. Lifecycle descriptions are business guidance, not implementation state machines.

## Actors and roles

| Role | Meaning |
|---|---|
| Distributor | Legal entity that buys, stocks, sells, and keeps the accounts and ledgers. |
| Customer | Business buying on a trade account; its buyers order within limits the customer sets. |
| Sales Representative | Role that quotes, takes orders, and prices within discount authority. |
| Credit Controller | Role that sets credit limits, places and releases credit holds, and overrides within its limit. |
| Buyer | Role that sources, raises purchase orders within purchasing authority, and resolves supplier differences. |
| Purchasing Manager | Role that approves purchase orders and supplier awards above a buyer's authority. |
| Replenishment Planner | Role that maintains replenishment policies and reviews requisitions. |
| Warehouse Staff | Roles that receive, inspect, put away, pick, pack, ship, transfer, and count stock. |
| Inventory Controller | Role that approves stock adjustments and revaluations above the threshold. |
| Accounts Payable Clerk | Role that records and matches supplier invoices and schedules payments. |
| Billing and Cash Application Clerk | Role that invoices customers and applies their payments. |
| Supplier | Party that quotes, accepts purchase orders, delivers, invoices, authorizes returns, and issues credits. |
| Carrier | Party that transports shipments and inbound deliveries. |

Rule: one Party may be both a customer and a supplier of the distributor; each relationship keeps its own account, terms, and balances.

## Standard relationship model

The cross-industry relationships are not repeated here: Order contains Order Line, Invoice contains Invoice Line, Shipment contains Shipment Item, and Payment applies through Payment Allocation are on [Order](../../model/subjects/request/order/order.md#relationships), [Invoice](../../model/subjects/finance/invoice/invoice.md#relationships), [Shipment](../../model/subjects/fulfillment/fulfillment/shipment.md#relationships), and [Payment](../../model/subjects/finance/payment/payment.md#relationships). The table lists the relationships this pattern binds, with its own terms.

| Source | Relationship | Target | Cardinality |
|---|---|---|---|
| [Customer](../../model/subjects/party/party/customer.md) | owns | [Trade Account](../../model/subjects/party/customer-account/customer-account.md) | 1:M |
| [Trade Account](../../model/subjects/party/customer-account/customer-account.md) | has | [Credit Limit](../../model/subjects/party/customer-account/credit-limit.md) | 1:M |
| [Trade Account](../../model/subjects/party/customer-account/customer-account.md) | uses | [Payment Terms](../../model/subjects/finance/invoice/payment-terms.md) | M:0..1 |
| [Trade Account](../../model/subjects/party/customer-account/customer-account.md) | uses | [Price List](../../model/subjects/product/offering/price-list.md) | M:0..1 |
| [Supplier](../../model/subjects/party/customer-account/supplier-account.md) | uses | [Payment Terms](../../model/subjects/finance/invoice/payment-terms.md) | M:0..1 |
| [Product](../../model/subjects/product/product/product.md) | has | [Unit Conversion](../../model/subjects/measurement/measure/unit-conversion.md) | 1:M |
| [Unit Conversion](../../model/subjects/measurement/measure/unit-conversion.md) | converts from | [Unit of Measure](../../model/subjects/measurement/measure/unit-of-measure.md) | M:1 |
| [Unit Conversion](../../model/subjects/measurement/measure/unit-conversion.md) | converts to | [Unit of Measure](../../model/subjects/measurement/measure/unit-of-measure.md) | M:1 |
| [Trade Account](../../model/subjects/party/customer-account/customer-account.md) | places | [Sales Order](../../model/subjects/request/order/order.md) | 1:M |
| [Sales Order](../../model/subjects/request/order/order.md) | contains | [Sales Order Line](../../model/subjects/request/order/order-line.md) | 1:M |
| [Sales Order Line](../../model/subjects/request/order/order-line.md) | receives | [Inventory Reservation](../../model/subjects/scheduling/reservation/reservation.md) | 1:M |
| [Sales Order](../../model/subjects/request/order/order.md) | releases | [Fulfillment Order](../../model/subjects/fulfillment/fulfillment/fulfillment-order.md) | 1:M |
| [Sales Order](../../model/subjects/request/order/order.md) | is billed by | [Sales Invoice](../../model/subjects/finance/invoice/invoice.md) | M:M |
| [Sales Invoice](../../model/subjects/finance/invoice/invoice.md) | is scheduled by | [Payment Instalment](../../model/subjects/finance/invoice/payment-instalment.md) | 1:M |
| [Payment Terms](../../model/subjects/finance/invoice/payment-terms.md) | produces | [Payment Instalment](../../model/subjects/finance/invoice/payment-instalment.md) | 1:M |
| [Sales Invoice](../../model/subjects/finance/invoice/invoice.md) | creates | [Receivable](../../model/subjects/accounting/ledger-account/receivable.md) | 1:1 |
| [Replenishment Policy](../../model/subjects/resource/inventory-item/replenishment-policy.md) | applies to | [Stock Item](../../model/subjects/resource/inventory-item/inventory-item.md) | 1:1..M |
| [Replenishment Policy](../../model/subjects/resource/inventory-item/replenishment-policy.md) | raises | [Purchase Requisition](../../model/subjects/request/request/purchase-requisition.md) | 1:M |
| [Purchase Requisition](../../model/subjects/request/request/purchase-requisition.md) | is sourced through | [Request for Quotation](../../model/subjects/request/quote/request-for-quotation.md) | M:M |
| [Request for Quotation](../../model/subjects/request/quote/request-for-quotation.md) | invites | [Supplier](../../model/subjects/party/customer-account/supplier-account.md) | M:M |
| [Request for Quotation](../../model/subjects/request/quote/request-for-quotation.md) | receives | [Supplier Quote](../../model/subjects/request/quote/supplier-quote.md) | 1:M |
| [Supplier Quote](../../model/subjects/request/quote/supplier-quote.md) | may become | [Purchase Order](../../model/subjects/request/order/purchase-order.md) | 1:0..M |
| [Supplier](../../model/subjects/party/customer-account/supplier-account.md) | receives | [Purchase Order](../../model/subjects/request/order/purchase-order.md) | 1:M |
| [Purchase Order](../../model/subjects/request/order/purchase-order.md) | contains | [Purchase Order Line](../../model/subjects/request/order/purchase-order-line.md) | 1:M |
| [Purchase Order](../../model/subjects/request/order/purchase-order.md) | receives | [Approval](../../model/subjects/case/decision/approval.md) | 1:M |
| [Purchase Order Line](../../model/subjects/request/order/purchase-order-line.md) | satisfies | [Purchase Requisition](../../model/subjects/request/request/purchase-requisition.md) | M:M |
| [Goods Receipt](../../model/subjects/fulfillment/fulfillment/goods-receipt.md) | contains | [Goods Receipt Line](../../model/subjects/fulfillment/fulfillment/goods-receipt-line.md) | 1:M |
| [Goods Receipt](../../model/subjects/fulfillment/fulfillment/goods-receipt.md) | is received at | [Warehouse](../../model/subjects/location/facility/facility.md) | M:1 |
| [Goods Receipt Line](../../model/subjects/fulfillment/fulfillment/goods-receipt-line.md) | receives | [Purchase Order Line](../../model/subjects/request/order/purchase-order-line.md) | M:1 |
| [Goods Receipt Line](../../model/subjects/fulfillment/fulfillment/goods-receipt-line.md) | posts | [Stock Movement](../../model/subjects/resource/inventory-item/inventory-transaction.md) | 1:1..M |
| [Goods Receipt Line](../../model/subjects/fulfillment/fulfillment/goods-receipt-line.md) | creates | [Inventory Cost Layer](../../model/subjects/resource/inventory-item/inventory-cost-layer.md) | 1:0..1 |
| [Landed Cost](../../model/subjects/resource/inventory-item/landed-cost.md) | is allocated to | [Goods Receipt Line](../../model/subjects/fulfillment/fulfillment/goods-receipt-line.md) | M:M |
| [Supplier](../../model/subjects/party/customer-account/supplier-account.md) | sends | [Supplier Invoice](../../model/subjects/finance/invoice/supplier-invoice.md) | 1:M |
| [Supplier Invoice](../../model/subjects/finance/invoice/supplier-invoice.md) | is checked by | [Invoice Match](../../model/subjects/finance/invoice/invoice-match.md) | 1:M |
| [Invoice Match](../../model/subjects/finance/invoice/invoice-match.md) | compares | [Purchase Order Line](../../model/subjects/request/order/purchase-order-line.md) | M:1 |
| [Invoice Match](../../model/subjects/finance/invoice/invoice-match.md) | compares | [Goods Receipt Line](../../model/subjects/fulfillment/fulfillment/goods-receipt-line.md) | M:M |
| [Supplier Invoice](../../model/subjects/finance/invoice/supplier-invoice.md) | creates | [Payable](../../model/subjects/accounting/ledger-account/payable.md) | 1:1 |
| [Supplier Invoice](../../model/subjects/finance/invoice/supplier-invoice.md) | is scheduled by | [Payment Instalment](../../model/subjects/finance/invoice/payment-instalment.md) | 1:M |
| [Supplier Return](../../model/subjects/fulfillment/return/supplier-return.md) | refers to | [Goods Receipt Line](../../model/subjects/fulfillment/fulfillment/goods-receipt-line.md) | M:M |
| [Stock Item](../../model/subjects/resource/inventory-item/inventory-item.md) | is held at | [Warehouse](../../model/subjects/location/facility/facility.md) | M:1 |
| [Stock Item](../../model/subjects/resource/inventory-item/inventory-item.md) | is valued by | [Inventory Cost Layer](../../model/subjects/resource/inventory-item/inventory-cost-layer.md) | 1:M |
| [Stock Movement](../../model/subjects/resource/inventory-item/inventory-transaction.md) | consumes | [Inventory Cost Layer](../../model/subjects/resource/inventory-item/inventory-cost-layer.md) | M:M |
| [Stock Movement](../../model/subjects/resource/inventory-item/inventory-transaction.md) | is accounted by | [Journal Entry](../../model/subjects/accounting/journal-entry/journal-entry.md) | M:0..1 |

```mermaid
erDiagram
    TRADE_ACCOUNT ||--o{ CREDIT_LIMIT : has
    TRADE_ACCOUNT ||--o{ SALES_ORDER : places
    SALES_ORDER ||--o{ SALES_ORDER_LINE : contains
    SALES_ORDER_LINE ||--o{ INVENTORY_RESERVATION : receives
    SALES_ORDER ||--o{ FULFILLMENT_ORDER : releases
    SALES_ORDER }o--o{ SALES_INVOICE : is_billed_by
    SALES_INVOICE ||--o{ PAYMENT_INSTALMENT : is_scheduled_by
    REPLENISHMENT_POLICY ||--o{ PURCHASE_REQUISITION : raises
    SUPPLIER ||--o{ PURCHASE_ORDER : receives
    PURCHASE_ORDER ||--o{ PURCHASE_ORDER_LINE : contains
    GOODS_RECEIPT ||--o{ GOODS_RECEIPT_LINE : contains
    GOODS_RECEIPT_LINE }o--|| PURCHASE_ORDER_LINE : receives
    GOODS_RECEIPT_LINE ||--o| INVENTORY_COST_LAYER : creates
    SUPPLIER_INVOICE ||--o{ INVOICE_MATCH : is_checked_by
    INVOICE_MATCH }o--|| PURCHASE_ORDER_LINE : compares
    SUPPLIER_INVOICE ||--|| PAYABLE : creates
    STOCK_ITEM ||--o{ INVENTORY_COST_LAYER : is_valued_by
    STOCK_MOVEMENT }o--o| JOURNAL_ENTRY : is_accounted_by
```

## Lifecycle models

Orders, receipts, invoices, and stock each keep their own lifecycle; an order's delivery and invoicing progress is derived from its line quantities, and holds are separate from that progress. The lifecycles are on the concept pages:

- [Customer Account](../../model/subjects/party/customer-account/customer-account.md#lifecycle): credit status Good Standing ↔ Credit Hold, separate from Active → Suspended → Closed.
- [Credit Limit](../../model/subjects/party/customer-account/credit-limit.md#lifecycle): Proposed → Active → Superseded or Expired.
- [Order](../../model/subjects/request/order/order.md#lifecycle): Submitted → Accepted (↔ Held) → In Fulfillment → Completed (delivered and invoiced, or short-closed) → Closed.
- [Purchase Requisition](../../model/subjects/request/request/purchase-requisition.md#lifecycle): Draft → Submitted → Approved → Partially Ordered → Ordered, or Closed.
- [Request for Quotation](../../model/subjects/request/quote/request-for-quotation.md#lifecycle) and [Supplier Quote](../../model/subjects/request/quote/supplier-quote.md#lifecycle): Issued → Closed; Received → Under Evaluation → Awarded, Declined, or Expired.
- [Purchase Order](../../model/subjects/request/order/purchase-order.md#lifecycle): Draft → Pending Approval → Approved → Issued → Acknowledged → Partially Received → Received → Closed, with On Hold and Cancelled.
- [Goods Receipt](../../model/subjects/fulfillment/fulfillment/goods-receipt.md#lifecycle): Draft → Checked (↔ In Inspection) → Posted → Reversed.
- [Supplier Invoice](../../model/subjects/finance/invoice/supplier-invoice.md#lifecycle): Received → Matching (↔ On Hold) → Approved → Paid, or Rejected.
- [Supplier Return](../../model/subjects/fulfillment/return/supplier-return.md#lifecycle): Requested → Authorized → Shipped → Credited (↔ Disputed).
- [Invoice](../../model/subjects/finance/invoice/invoice.md#lifecycle): Draft → Issued → Partially Paid → Paid, or Overdue, Credited, Written Off.
- [Payable](../../model/subjects/accounting/ledger-account/payable.md#lifecycle): Open → Partially Settled → Settled, Past Due, On Hold.
- [Inventory Transaction](../../model/subjects/resource/inventory-item/inventory-transaction.md#lifecycle): Posted → Reversed; [Inventory Cost Layer](../../model/subjects/resource/inventory-item/inventory-cost-layer.md#lifecycle): Open → Consumed.

## Business events

- Trade Account Opened; Credit Limit Approved; Credit Hold Placed or Released; Credit Override Granted
- Quote Issued, Accepted, or Expired
- Sales Order Submitted, Accepted, Held, Released, Short-Closed, Completed
- Stock Reserved, Backordered, or Released
- Fulfillment Order Released; Picked; Shipment Dispatched; Delivered; Delivery Refused
- Sales Invoice Issued or Credited; Instalment Overdue; Customer Payment Received and Allocated
- Reorder Point Reached; Purchase Requisition Raised, Approved, or Closed
- Request for Quotation Issued; Supplier Quote Received, Awarded, or Expired
- Purchase Order Approved, Issued, Acknowledged, Revised, Held, Short-Closed, or Closed
- Goods Received; Goods Rejected; Inspection Passed or Failed; Receipt Posted or Reversed
- Landed Cost Allocated or Actualized
- Supplier Invoice Received, Matched, Held, Variance Accepted, Approved, or Rejected
- Supplier Return Authorized, Shipped, or Credited
- Stock Transferred, Received in Transit, Counted, Adjusted, or Revalued
- Supplier Placed on or Released from Hold

Events record what happened; lifecycle transitions define what changes are allowed because of those events.

## Baseline business and integrity rules

An overview; each rule is stated in full, testably, on the concept it governs.

1. Credit exposure is derived (receivables + accepted orders not invoiced + deliveries not invoiced), checked with the new order included, at acceptance and at release; over-limit orders are held, and overrides are per order by a credit authority ([Credit Limit](../../model/subjects/party/customer-account/credit-limit.md#integrity-rules), [Customer Account](../../model/subjects/party/customer-account/customer-account.md#integrity-rules)).
2. A second open order with the same customer purchase order number is held as a probable duplicate; an order is not closed while it holds reservations ([Order](../../model/subjects/request/order/order.md#integrity-rules)).
3. Delivered and invoiced quantities stay within ordered quantity plus tolerances stated per Product, where zero means exact; invoicing follows delivery unless the terms invoice in advance ([Order Line](../../model/subjects/request/order/order-line.md#integrity-rules)).
4. Every quantity carries its unit and converts to the stock unit by the Product's conversion; whole-number units refuse fractions ([Unit Conversion](../../model/subjects/measurement/measure/unit-conversion.md#integrity-rules), [Unit of Measure](../../model/subjects/measurement/measure/unit-of-measure.md#integrity-rules)).
5. Projected availability is derived; replenishment acts on it and raises at most one open requisition per policy ([Inventory Item](../../model/subjects/resource/inventory-item/inventory-item.md#integrity-rules), [Replenishment Policy](../../model/subjects/resource/inventory-item/replenishment-policy.md#integrity-rules)).
6. Purchase orders go only to suppliers not on an ordering hold, meet minimum order quantities, are approved within purchasing authority, and are changed by versions ([Purchase Order](../../model/subjects/request/order/purchase-order.md#integrity-rules), [Supplier Account](../../model/subjects/party/customer-account/supplier-account.md#integrity-rules)).
7. Receipts stay within the receiving tolerance; only accepted quantity becomes available; posting values the stock and records received-not-invoiced ([Goods Receipt](../../model/subjects/fulfillment/fulfillment/goods-receipt.md#integrity-rules), [Purchase Order Line](../../model/subjects/request/order/purchase-order-line.md#integrity-rules)).
8. A supplier invoice is unique per supplier and invoice number and is approved only when matched within tolerance or with the variance accepted by authority ([Supplier Invoice](../../model/subjects/finance/invoice/supplier-invoice.md#integrity-rules), [Invoice Match](../../model/subjects/finance/invoice/invoice-match.md#integrity-rules)).
9. Stock never goes negative at any date; backdating is allowed only into open periods; issues are costed by the valuation method; transfers move cost without gain or loss ([Inventory Item](../../model/subjects/resource/inventory-item/inventory-item.md#integrity-rules), [Inventory Transaction](../../model/subjects/resource/inventory-item/inventory-transaction.md#integrity-rules), [Inventory Cost Layer](../../model/subjects/resource/inventory-item/inventory-cost-layer.md#integrity-rules)).
10. Each valued stock movement is accounted when posted, and stock value equals the inventory accounts at period end ([Inventory Transaction](../../model/subjects/resource/inventory-item/inventory-transaction.md#integrity-rules), [Inventory Item](../../model/subjects/resource/inventory-item/inventory-item.md#integrity-rules)).
11. Payment terms' instalments sum exactly to the invoice total; due dates beyond the account's terms need a credit authority ([Payment Terms](../../model/subjects/finance/invoice/payment-terms.md#integrity-rules), [Payment Instalment](../../model/subjects/finance/invoice/payment-instalment.md#integrity-rules)).
12. Journal entries balance exactly; only bounded currency-conversion rounding is posted as an explicit rounding line ([Journal Entry](../../model/subjects/accounting/journal-entry/journal-entry.md#integrity-rules)).
13. Returns to suppliers never exceed what was received less earlier returns and are issued at received cost ([Supplier Return](../../model/subjects/fulfillment/return/supplier-return.md#integrity-rules)).
14. Approvals are by a different Party whose authority covers the amount, and cover only the version approved ([Approval](../../model/subjects/case/decision/approval.md#integrity-rules)).
