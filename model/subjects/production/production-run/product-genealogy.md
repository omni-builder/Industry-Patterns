---
type: entity
title: "Product Genealogy"
---

# Product Genealogy

Subject: [Production](../README.md). ABE: [Production Run](README.md).

## Definition and detail

A recorded link from an input lot or serial number to the output lot or serial number made from it, at a stated operation, with the quantity consumed. The links together answer the two traceability questions: where did this unit's material come from (backward trace), and where did this supplier lot go (forward trace, where-used).

Logical attributes: Genealogy Identifier; Output Material Lot or Serialized Unit; Input Material Lot or Serialized Unit; Input Part Revision; Quantity Consumed; Unit; Operation Execution; Manufacturing Order; Linked At; Link Type (consumed, assembled, removed, replaced).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#product-genealogy) | Product Genealogy |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Product Genealogy | links input | [Material Lot](../../resource/inventory-item/material-lot.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Product Genealogy | links output | [Material Lot](../../resource/inventory-item/material-lot.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Product Genealogy | links input | [Serialized Unit](../../resource/inventory-item/serialized-unit.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Product Genealogy | links output | [Serialized Unit](../../resource/inventory-item/serialized-unit.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Operations

- link
- unlink-by-removal

## Integrity rules

1. Output of a lot- or serial-controlled part cannot be received until every lot- or serial-controlled input consumed by its operations is linked to it, with the quantity consumed.
2. Links are never edited or deleted. A component removed from a serialized assembly in rework or in service is recorded as a removal link with the date, and its replacement as a new assembly link, so the as-built and as-maintained structures are both answerable.
3. The quantities linked from one input lot across all outputs cannot exceed the quantity issued from that lot.
4. A serialized unit has at most one current parent at a time.
