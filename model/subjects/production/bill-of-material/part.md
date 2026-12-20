---
type: entity
title: "Part"
---

# Part

Subject: [Production](../README.md). ABE: [Bill of Material](README.md).

Specializes: [Product](../../product/product/product.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A material, component, subassembly, consumable, packaging item, or finished item that is bought, made, stocked, or consumed in manufacturing, identified by a part number that does not change while the item stays interchangeable. Its controlled revisions are [Part Revisions](../../product/product/product-version.md); its plant-specific planning data are [Planning Parameters](../planned-order/planning-parameters.md).

Logical attributes: Part Identifier; Part Number; Part Name; Part Type (raw material, purchased component, manufactured subassembly, finished good, phantom, consumable, packaging, tool); Base Unit of Measure; Alternative Units with Conversion; Lot Control; Serial Control; Shelf Life and Minimum Remaining Shelf Life at Receipt; Hazard or Regulatory Class; Lifecycle Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#part) | Part |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Engineering Change Order](engineering-change-order.md) | changes | Part | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Planning Parameters](../planned-order/planning-parameters.md) | govern planning of | Part | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Standard Cost](../standard-cost/standard-cost.md) | values | Part | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Prototype → Released**: engineering releases the first revision; the part may be planned, bought, made, and used on released BOMs.
- **Released → Phase-Out**: a replacement is announced; existing stock may be consumed and open orders completed, but planning creates no new supply.
- **Phase-Out → Obsolete**: stock is consumed or dispositioned and no released BOM uses the part. Terminal.

## Operations

- create
- release
- phase-out
- make-obsolete

## Integrity rules

1. A part number is unique and is never reused, even after the part is obsolete.
2. Only a Released part may be added to a released BOM or ordered; a Phase-Out part may be issued and received against existing orders but generates no new planned supply.
3. Lot control, serial control, and the base unit of measure cannot change while the part has stock, open orders, or open Material Requirements.
4. Obsolete is refused while any released, unsuperseded BOM still uses the part or any stock of it remains undispositioned.
