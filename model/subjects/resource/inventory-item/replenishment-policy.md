---
type: entity
title: "Replenishment Policy"
---

# Replenishment Policy

Subject: [Resources and Assets](../README.md).

Also known as: Reorder Level (Wholesale and Distribution).

## Definition and detail

The rule by which stock of a Product at a location is replenished: when projected availability falls to the reorder point, request enough to bring it back to the target, by purchase from a preferred supplier or by transfer from another location.

Logical attributes: Policy Identifier; Product; Location; Method (reorder point, min-max, periodic review); Reorder Point; Reorder Quantity or Maximum; Safety Stock; Lead Time; Review Period; Replenishment Source (purchase, transfer); Preferred Supplier Account; Source Location; Status.

### In industries

- **Reorder Level** (Wholesale and Distribution): set per item and warehouse and reviewed from recent demand and supplier lead time; it raises purchase requisitions for central stock and transfer requests for branches.
- **Van Stock replenishment** (Equipment Service): a technician's vehicle is topped up to its target from a branch (see [Inventory Item](inventory-item.md)).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#replenishment-policy) | Replenishment Policy |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Replenishment Policy | applies to | [Inventory Item](inventory-item.md) | 1:1..M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Replenishment Policy | raises | [Purchase Requisition](../../request/request/purchase-requisition.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

**Draft → Active ↔ Suspended → Retired**. Only an active policy raises requisitions.

## Operations

- define
- evaluate
- revise
- suspend

## Integrity rules

1. Evaluation uses projected availability, never on-hand alone: on hand (available status) + on order + requested − reserved − committed to other demand ([Inventory Item](inventory-item.md) rule 6).
2. When projected availability is at or below the reorder point, the policy raises one requisition for the reorder quantity (or up to the maximum), rounded up to the supplier's minimum order quantity and pack size; while that requisition is open it raises no other for the same Product and location ([Purchase Requisition](../../request/request/purchase-requisition.md) rule 2).
3. The reorder point is at least the expected demand over the lead time plus safety stock; a policy below it is flagged at review.
