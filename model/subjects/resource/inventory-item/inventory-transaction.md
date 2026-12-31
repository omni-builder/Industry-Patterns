---
type: entity
title: "Inventory Transaction"
---

# Inventory Transaction

Subject: [Resources and Assets](../README.md).

Also known as: Parts Used (Equipment Service), Material Issue (Manufacturing), Stock Movement (Wholesale and Distribution).

## Definition and detail

A posted movement or change of inventory: a receipt, issue, return, adjustment, transfer, status change, or disposition (scrap, return to supplier). Each transaction changes the quantity or status of one Inventory Item and is the evidence for its balance and value.

Logical attributes: Transaction Identifier; Transaction Type; Status; Transaction Time; Posting Date; Product or Part; Quantity; Unit; From Location; To Location; From Status; To Status; Lot or Serial; Reason Code; Value; Source Reference (order, requirement, work order, return); Posted By; Reversal Of.

### In industries

- **Stock Movement** (Wholesale and Distribution): every receipt from a supplier, shipment to a customer, transfer between warehouses (through an in-transit location when goods travel), count adjustment, return, and scrap; each valued stock movement is accounted for in the general ledger when it is posted (perpetual inventory).
- **Parts Used** (Equipment Service): A part consumed on a [Service Work Order](../../work/work-effort/service-work-order.md), issued from van stock or a branch, or a part returned from it: unused, or removed and defective (a core or warranty return to the manufacturer). Attributes: Transaction Identifier; Service Work Order; Service Visit; Part; Serial Number (for serialized parts installed or removed); Quantity; Source Location; Used By; Used At; Return Reason; Defective Part Return Required; Coverage (covered or billable).
- **Material Issue** (Manufacturing): Evidence that material was supplied to production. Attributes: Issue Identifier; Order; Operation; Part Revision; Lot or Serial; Quantity; Unit; Issued At; Issued By; Source Location.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#inventory-and-material-control) | Inventory Transaction |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#inventory-and-material-control) | Material Issue |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#parts) | Parts Used (Standard) |
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#warehouses-and-stock) | Stock Movement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Operation Execution](../../production/production-run/operation-execution.md) | consumes | Material Issue | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Material Requirement](../../production/manufacturing-order/material-requirement.md) | is satisfied by | Material Issue | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Parts Requirement](../../production/manufacturing-order/material-requirement.md) | is satisfied by | Parts Used | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Goods Receipt Line](../../fulfillment/fulfillment/goods-receipt-line.md) | posts | Stock Movement | 1:1..M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Stock Movement | consumes | [Inventory Cost Layer](inventory-cost-layer.md) | M:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Stock Movement | is accounted by | [Journal Entry](../../accounting/journal-entry/journal-entry.md) | M:0..1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Posted**: the transaction has changed the inventory balance. It is not edited.
- **Posted → Reversed**: a reversing transaction with opposite quantity is posted with a reason; both remain. Terminal.

## Operations

- post
- reverse

## Integrity rules

1. A posted transaction is never edited or deleted; corrections are reversing transactions that reference the original.
2. Quantity is greater than zero; the transaction type gives the direction.
3. A transaction cannot be posted into a closed accounting period; it takes the first open period's date.
4. An issue, shipment, or consumption may draw only on stock in available status, of the stated lot or serial where the part is lot- or serial-controlled.
5. A part used on a service work order whose part is flagged for defective-part return creates an expected return; the expected return stays open until the removed part is received or written off with a reason.
6. A transaction may be dated in the past only within an open accounting period; it then re-values the later transactions of the same item and location in open periods, and it is refused if it would make any later balance negative ([Inventory Item](inventory-item.md) rule 2).
7. A transfer names a source and a different destination location; it leaves the source and arrives at the destination at the same cost, and goods that travel are held in an in-transit location (status in transit, not available) until received.
8. Where inventory is accounted perpetually, each posted transaction of valued stock is accounted in the same step by a [Journal Entry](../../accounting/journal-entry/journal-entry.md): a receipt debits inventory and credits received-not-invoiced; a shipment to a customer debits cost of goods sold and credits inventory; an adjustment debits or credits inventory against the adjustment account; a transfer between locations of one legal entity moves value between inventory accounts only where they differ.
