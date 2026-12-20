---
type: entity
title: "Production Output"
---

# Production Output

Subject: [Production](../README.md). ABE: [Production Run](README.md).

## Definition and detail

A quantity of a Part Revision, or one serialized unit, produced by an Operation Execution or a Production Run and received from the order into inventory. The main product, co-products, and by-products are each a separate output.

Logical attributes: Output Identifier; Manufacturing Order; Source Operation; Part Revision; Output Type (main product, co-product, by-product); Quantity; Unit; Material Lot; Serial Number; Produced At; Received To Location; Inventory Status at Receipt; Output Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#production-output) | Production Output |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Operation Execution](operation-execution.md) | produces | Production Output | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Production Output | receives | [Inspection](../../quality/quality-plan/inspection.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Production Output | becomes | [Inventory Item](../../resource/inventory-item/inventory-item.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Nonconformance](../../quality/quality-plan/nonconformance.md) | concerns | Production Output | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Received → In Inspection**: the Quality Plan requires final inspection; the stock is in quality-inspection status.
- **Received or In Inspection → Accepted**: the inspection is accepted (or none is required); the stock becomes available.
- **In Inspection → Rejected**: the inspection is rejected and a Nonconformance holds the quantity until it is dispositioned. Terminal for this output; what follows is the disposition.
- **Received → Reversed**: a receipt posted in error is reversed by a correcting transaction. Terminal.

## Operations

- receive
- accept
- reject
- reverse

## Integrity rules

1. Output of a lot-controlled part is received into a [Material Lot](../../resource/inventory-item/material-lot.md); output of a serial-controlled part is received as one [Serialized Unit](../../resource/inventory-item/serialized-unit.md) per unit, each with its own serial number.
2. Output in quality-inspection status cannot be shipped, transferred to another plant, or consumed by another order.
3. Main-product output beyond the yield the routing expects from the material issued (planned yield plus tolerance) requires a recorded explanation before receipt (for example a co-product, a recovered quantity, or a counting correction).
4. Receipt of lot- or serial-controlled output requires its [Product Genealogy](product-genealogy.md) links.
