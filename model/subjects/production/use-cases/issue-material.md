---
type: use-case
title: "Issue Material"
description: "Issue components to a released Manufacturing Order, by pick or by backflush, from available stock of the right lot or serial, and record the inventory transaction."
tags: [manufacturing, canonical-model, use-case]
---

# Issue Material

## Goal

Every component consumed by an order is taken out of inventory once, from usable stock, with the lot or serial recorded, so that inventory, work-in-process cost, and genealogy are right.

## Actors

Materials handler or operator ([Operator](../../../../industry-patterns/behavior/manufacturing.md#roles)) (primary); production supervisor (approves over-issues); quality (for blocked stock).

## Trigger

The pick list for a released order is worked; or an operation is reported and its components are set to backflush.

## Preconditions

The Manufacturing Order is Released and not on hold; its Material Requirements exist.

## Input

Material Requirement (part, required quantity, issue method, operation); stock location, lot or serial; quantity.

## Context

Two issue methods coexist. Picked components are issued explicitly when they are moved to the line, which gives exact lot traceability. Backflushed components are issued automatically when an operation reports quantity, which saves transactions on low-value or high-volume parts but needs a rule to choose the lot. Stock that is in inspection, on hold, rejected, or expired must never reach the line.

## Flow

1. The handler picks the component from the location the pick list names, scanning the part and the lot or serial.
2. The issue is validated: the stock is in available status, the lot is Released and not past expiry, and the quantity is within the requirement plus the over-issue tolerance. *Rules:* [Material Requirement](../manufacturing-order/material-requirement.md#integrity-rules) rules 3 and 4; [Material Lot](../../resource/inventory-item/material-lot.md#integrity-rules) rule 2.
3. The issue is recorded against the requirement ([Material Requirement.issue](../manufacturing-order/material-requirement.md#operations)), which posts the inventory transaction from stock to the order's work in process ([Inventory Transaction.post](../../resource/inventory-item/inventory-transaction.md#operations)). *Rules:* [Inventory Transaction](../../resource/inventory-item/inventory-transaction.md#integrity-rules) rules 2, 3 and 4.
4. The reservation for the requirement is reduced by the issued quantity; the requirement shows the open quantity.
5. When the order's output is received, the issued lots and serials are linked to it as genealogy inputs ([Product Genealogy.link](../production-run/product-genealogy.md#operations)). *Rules:* [Product Genealogy](../production-run/product-genealogy.md#integrity-rules) rules 1 and 3.

## Alternatives / Conditions

- 1a. Backflushed component: when the consuming operation reports good and scrap quantity, the component is issued for that quantity times the quantity per, plus component scrap ([Material Requirement.backflush](../manufacturing-order/material-requirement.md#operations)). *Rules:* [Material Requirement](../manufacturing-order/material-requirement.md#integrity-rules) rules 1 and 2.
- 1b. Backflush finds too little available stock at the line location: the issue is posted as a backflush error for the materials handler to resolve; the operation's report is not refused.
- 2a. The scanned lot is on hold, rejected, or expired: the issue is refused and the handler picks another lot.
- 2b. More than the tolerance is needed (damage, setup loss): the supervisor approves with a reason; the excess is reported as a material usage variance.
- 2c. The component is not available but an approved alternate is: the issue is recorded as a substitution ([Material Requirement.substitute](../manufacturing-order/material-requirement.md#operations)). *Rules:* [Material Requirement](../manufacturing-order/material-requirement.md#integrity-rules) rule 5.
- 3a. Wrong part or lot issued: the transaction is reversed and reissued ([Inventory Transaction.reverse](../../resource/inventory-item/inventory-transaction.md#operations)). *Rules:* [Inventory Transaction](../../resource/inventory-item/inventory-transaction.md#integrity-rules) rule 1.
- 4a. Material left over at order end: it is returned with its lot or serial ([Material Requirement.return-unused](../manufacturing-order/material-requirement.md#operations)). *Rules:* [Material Requirement](../manufacturing-order/material-requirement.md#integrity-rules) rule 6.

## Outcome

The components are in the order's work in process; inventory and reservations are reduced.

## Output

Inventory Transactions; updated Material Requirement issued and open quantities; genealogy inputs.

## Postconditions

Every issued lot or serial can be traced forward to the order's output.

## Related Use Cases

[Release Manufacturing Order](release-manufacturing-order.md) precedes it; [Report Operation Completion](report-operation-completion.md) runs alongside; [Close Manufacturing Order](close-manufacturing-order.md) settles the issued cost.

## Invoked Entity Operations

[Material Requirement.issue](../manufacturing-order/material-requirement.md#operations); [Material Requirement.backflush](../manufacturing-order/material-requirement.md#operations); [Material Requirement.substitute](../manufacturing-order/material-requirement.md#operations); [Material Requirement.return-unused](../manufacturing-order/material-requirement.md#operations); [Inventory Transaction.post](../../resource/inventory-item/inventory-transaction.md#operations); [Inventory Transaction.reverse](../../resource/inventory-item/inventory-transaction.md#operations); [Product Genealogy.link](../production-run/product-genealogy.md#operations)
