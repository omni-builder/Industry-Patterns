---
type: use-case
title: "Replenish Stock"
description: "Evaluate replenishment policies against projected availability, raise purchase requisitions or transfers for items at or below their reorder point, and source new or irregular needs through a request for quotation."
tags: [wholesale-distribution, canonical-model, use-case]
---

# Replenish Stock

## Goal

Keep enough of each item at each warehouse to meet demand within the supplier's lead time, without double ordering, by acting on projected availability rather than stock on hand.

## Actors

Replenishment planner or buyer (for the Distributor); Suppliers (for quotes).

## Trigger

The periodic replenishment review (daily for fast movers), or a customer order backordered for lack of stock.

## Preconditions

Each stocked item and warehouse has an active [Replenishment Policy](../inventory-item/replenishment-policy.md).

## Input

Replenishment policies; on hand, on order, requested, reserved, and committed quantities; supplier lead times, minimum order quantities, and pack sizes.

## Context

Plasterboard at the central warehouse: reorder point 20 pallets, reorder quantity 30, supplier minimum 24. On hand 18, on order 0, requested 0, reserved for customer orders 8: projected availability 10.

## Flow

1. Evaluate each active policy against projected availability, not on hand: [Replenishment Policy.evaluate](../inventory-item/replenishment-policy.md#operations). Enforces [Replenishment Policy](../inventory-item/replenishment-policy.md#integrity-rules) rule 1 and [Inventory Item](../inventory-item/inventory-item.md#integrity-rules) rule 6.
2. Projected 10 is below the reorder point of 20: raise one purchase requisition for 30 pallets from the preferred supplier, recording the policy and the projected quantity that triggered it: [Purchase Requisition.raise](../../request/request/purchase-requisition.md#operations). Enforces Replenishment Policy rule 2 and [Purchase Requisition](../../request/request/purchase-requisition.md#integrity-rules) rule 2.
3. Approve the requisition where the purchasing policy requires it: [Purchase Requisition.approve](../../request/request/purchase-requisition.md#operations).
4. The requisition now counts as requested quantity, so tomorrow's review raises nothing further for the same item and warehouse (Purchase Requisition rule 3).
5. Hand the requisition to purchasing ([Place Purchase Order](../../request/use-cases/place-purchase-order.md)).

## Alternatives / Conditions

1. **Branch replenished from the central warehouse**: the policy's source is a transfer; the requisition is a transfer request ([Transfer Stock Between Warehouses](transfer-stock-between-warehouses.md)).
2. **New item or irregular quantity**: the buyer invites quotes: [Request for Quotation.issue](../../request/quote/request-for-quotation.md#operations); records the answers: [Supplier Quote.record](../../request/quote/supplier-quote.md#operations); after the deadline closes the request ([Request for Quotation.close](../../request/quote/request-for-quotation.md#operations)), compares landed prices and awards: [Supplier Quote.evaluate](../../request/quote/supplier-quote.md#operations); [Supplier Quote.award](../../request/quote/supplier-quote.md#operations). Enforces [Request for Quotation](../../request/quote/request-for-quotation.md#integrity-rules) rules 1–2 and [Supplier Quote](../../request/quote/supplier-quote.md#integrity-rules) rule 3.
3. **Need disappears** (a large order is cancelled): the planner closes the requisition with a reason: [Purchase Requisition.close](../../request/request/purchase-requisition.md#operations).
4. **Policy out of date** (demand has grown): the review flags a reorder point below lead-time demand plus safety stock and the planner revises it: [Replenishment Policy.revise](../inventory-item/replenishment-policy.md#operations). Enforces Replenishment Policy rule 3.

## Outcome

Every item at or below its reorder point has exactly one open requisition or transfer for its reorder quantity.

## Output

Purchase requisitions or transfer requests; requests for quotation where needed.

## Postconditions

Requested quantity is part of projected availability until ordered or closed.

## Related Use Cases

[Place Purchase Order](../../request/use-cases/place-purchase-order.md); [Transfer Stock Between Warehouses](transfer-stock-between-warehouses.md); [Accept Customer Order](../../request/use-cases/accept-customer-order.md).

## Invoked Entity Operations

[Replenishment Policy.evaluate](../inventory-item/replenishment-policy.md#operations); [Purchase Requisition.raise](../../request/request/purchase-requisition.md#operations); [Purchase Requisition.approve](../../request/request/purchase-requisition.md#operations); [Request for Quotation.issue](../../request/quote/request-for-quotation.md#operations); [Supplier Quote.record](../../request/quote/supplier-quote.md#operations); [Request for Quotation.close](../../request/quote/request-for-quotation.md#operations); [Supplier Quote.evaluate](../../request/quote/supplier-quote.md#operations); [Supplier Quote.award](../../request/quote/supplier-quote.md#operations); [Purchase Requisition.close](../../request/request/purchase-requisition.md#operations); [Replenishment Policy.revise](../inventory-item/replenishment-policy.md#operations)
