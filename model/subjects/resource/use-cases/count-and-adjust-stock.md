---
type: use-case
title: "Count and Adjust Stock"
description: "Count stock at a warehouse, post each difference as an adjustment with a reason, approve adjustments above the value threshold, revalue where a counted rate is asserted, and keep stock value equal to the inventory accounts."
tags: [wholesale-distribution, canonical-model, use-case]
---

# Count and Adjust Stock

## Goal

Make recorded stock equal physical stock, with every difference explained, approved where material, and accounted for, so that availability and inventory value can be trusted.

## Actors

Stock counter and warehouse supervisor (for the Distributor); Inventory controller (approval).

## Trigger

A cycle count is due for a group of items, or the year-end count.

## Preconditions

No receipts, shipments, or transfers for the counted items and locations are left unposted for the count date.

## Input

Count list (items, locations, lots); counted quantities; the adjustment value threshold.

## Context

A cycle count of fasteners at the central warehouse finds 548 boxes of screws where 560 are recorded. The adjustment threshold needing approval is 50.

## Flow

1. Record the count for each item and location as at the count date: [Inventory Item.count](../inventory-item/inventory-item.md#operations).
2. The difference is −12 boxes, valued from the cost layers at 57.60: above the threshold, so the inventory controller approves it with the reason (breakage found in the aisle): [Approval.request](../../case/decision/approval.md#operations); [Approval.approve](../../case/decision/approval.md#operations). Enforces [Inventory Item](../inventory-item/inventory-item.md#integrity-rules) rule 1 and [Approval](../../case/decision/approval.md#integrity-rules) rule 1.
3. Post the adjustment with its reason; on hand becomes 548, never typed directly: [Inventory Item.adjust](../inventory-item/inventory-item.md#operations); [Inventory Transaction.post](../inventory-item/inventory-transaction.md#operations); [Inventory Cost Layer.consume](../inventory-item/inventory-cost-layer.md#operations). Enforces Inventory Item rules 1–2.
4. Account for it: inventory credited, stock adjustment expense debited: [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations). Enforces [Inventory Transaction](../inventory-item/inventory-transaction.md#integrity-rules) rule 8.
5. At period end, compare the value of all items with the inventory ledger accounts; they agree (Inventory Item rule 7).

## Alternatives / Conditions

1. **Count higher than recorded**: the surplus is received by adjustment at the item's current cost, after the same approval above the threshold.
2. **Count dated in the past**: allowed only within an open period; later transactions are revalued and the count is refused if a later balance would become negative ([Inventory Transaction](../inventory-item/inventory-transaction.md#integrity-rules) rule 6).
3. **Revaluation**: where the business counts value as well as quantity (opening balances, a write-down of obsolete stock), the cost layers are revalued and the difference posted to the revaluation account with approval: [Inventory Cost Layer.revalue](../inventory-item/inventory-cost-layer.md#operations).
4. **Damaged stock found**: moved to on-hold or rejected status instead of adjusted, pending disposition: [Inventory Item.change-status](../inventory-item/inventory-item.md#operations).
5. **Stock value and ledger disagree** (step 5): the difference is investigated and corrected at its source, not plugged.

## Outcome

Recorded stock equals the count, every difference explained and approved where material.

## Output

Count record; adjustment transactions; approvals; adjustment journal entries.

## Postconditions

On hand equals counted quantity; inventory value equals the inventory ledger accounts.

## Related Use Cases

[Transfer Stock Between Warehouses](transfer-stock-between-warehouses.md); [Receive Goods](../../fulfillment/use-cases/receive-goods.md).

## Invoked Entity Operations

[Inventory Item.count](../inventory-item/inventory-item.md#operations); [Approval.request](../../case/decision/approval.md#operations); [Approval.approve](../../case/decision/approval.md#operations); [Inventory Item.adjust](../inventory-item/inventory-item.md#operations); [Inventory Transaction.post](../inventory-item/inventory-transaction.md#operations); [Inventory Cost Layer.consume](../inventory-item/inventory-cost-layer.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations); [Inventory Cost Layer.revalue](../inventory-item/inventory-cost-layer.md#operations); [Inventory Item.change-status](../inventory-item/inventory-item.md#operations)
