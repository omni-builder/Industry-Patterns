---
type: use-case
title: "Transfer Stock Between Warehouses"
description: "Move stock from one warehouse to another through an in-transit location, at cost, so that it is never available in two places or in neither, and receive it at the destination."
tags: [wholesale-distribution, canonical-model, use-case]
---

# Transfer Stock Between Warehouses

## Goal

Rebalance stock between the business's own warehouses without creating or losing quantity or value, with the goods visible as in transit while they travel.

## Actors

Warehouse staff at the source and destination (for the Distributor); Replenishment planner.

## Trigger

A transfer requisition from a branch's replenishment policy ([Replenish Stock](replenish-stock.md)), or a planner's decision.

## Preconditions

The source holds the quantity in available status; both warehouses belong to the same legal entity.

## Input

Product; quantity; source and destination warehouses; lot or serial where tracked.

## Context

The north branch needs 40 boxes of screws; the central warehouse holds 600 boxes in two cost layers (500 at 4.80 and 100 at 5.00, first-in first-out). The truck takes a day.

## Flow

1. Issue the stock at the source into the in-transit location: source and destination differ, and the goods travel: [Inventory Item.transfer](../inventory-item/inventory-item.md#operations); [Inventory Transaction.post](../inventory-item/inventory-transaction.md#operations). Enforces [Inventory Transaction](../inventory-item/inventory-transaction.md#integrity-rules) rule 7 and [Inventory Item](../inventory-item/inventory-item.md#integrity-rules) rules 2–3.
2. Move the cost with the goods: 40 boxes from the oldest layer at 4.80; no gain or loss: [Inventory Cost Layer.consume](../inventory-item/inventory-cost-layer.md#operations); [Inventory Cost Layer.create](../inventory-item/inventory-cost-layer.md#operations). Enforces [Inventory Cost Layer](../inventory-item/inventory-cost-layer.md#integrity-rules) rule 4.
3. While in transit, the 40 boxes are neither available at the source nor at the branch; they count as inbound for the branch's projected availability (Inventory Item rule 6).
4. Receive at the branch: the stock moves from in transit to available at the destination: [Inventory Item.receive](../inventory-item/inventory-item.md#operations); [Inventory Transaction.post](../inventory-item/inventory-transaction.md#operations).
5. Where the two warehouses carry inventory in different ledger accounts, account for the move between them: [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations). Enforces Inventory Transaction rule 8.

## Alternatives / Conditions

1. **Short or damaged on arrival** (step 4): the branch receives what arrived; the difference stays in transit and is investigated, then adjusted with a reason and approval above the threshold ([Count and Adjust Stock](count-and-adjust-stock.md)).
2. **Same-site move** (between storage locations of one warehouse): a single transfer with no in-transit step.
3. **Transfer between legal entities**: not a transfer but a sale and a purchase between the entities, priced at the transfer price (an application decision).
4. **Recorded in error**: [Inventory Transaction.reverse](../inventory-item/inventory-transaction.md#operations).

## Outcome

The stock is available at the branch at the cost it had at the source.

## Output

Transfer transactions (out to transit, in from transit); cost layers moved.

## Postconditions

Total quantity and value of the item across the business are unchanged.

## Related Use Cases

[Replenish Stock](replenish-stock.md); [Count and Adjust Stock](count-and-adjust-stock.md).

## Invoked Entity Operations

[Inventory Item.transfer](../inventory-item/inventory-item.md#operations); [Inventory Transaction.post](../inventory-item/inventory-transaction.md#operations); [Inventory Cost Layer.consume](../inventory-item/inventory-cost-layer.md#operations); [Inventory Cost Layer.create](../inventory-item/inventory-cost-layer.md#operations); [Inventory Item.receive](../inventory-item/inventory-item.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations); [Inventory Transaction.reverse](../inventory-item/inventory-transaction.md#operations)
