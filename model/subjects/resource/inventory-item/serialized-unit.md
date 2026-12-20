---
type: entity
title: "Serialized Unit"
---

# Serialized Unit

Subject: [Resources and Assets](../README.md). ABE: [Inventory Item](README.md).

## Definition and detail

One individually identified unit of a serial-controlled part, tracked by its serial number from production or receipt through stock, shipment, installation, service, and return. It answers what this unit is, how it was built (its as-built revision and components), where it is, and who has it. When it is installed and serviced as a machine it is also an [Equipment](../equipment-model/equipment.md) item, which keeps the same serial identity.

Logical attributes: Serialized Unit Identifier; Serial Number; Part; As-Built Part Revision; Material Lot; Build Order; Build Date; Status; Current Location; Current Owner; Parent Unit; Shipped Date; Shipped To; Warranty Start Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#serialized-unit) | Serialized Unit |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Product Genealogy](../../production/production-run/product-genealogy.md) | links input | Serialized Unit | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Product Genealogy](../../production/production-run/product-genealogy.md) | links output | Serialized Unit | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Nonconformance](../../quality/quality-plan/nonconformance.md) | concerns | Serialized Unit | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Serialized Unit | records | [Product Usage](../../measurement/usage-record/usage-record.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Serialized Unit | has | [Warranty or Field Issue](../../case/case/case.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Equipment](../equipment-model/equipment.md) | is identified by | Serialized Unit | 1:0..1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **In Production → In Stock**: the unit is received from its Manufacturing Order (or from a supplier).
- **In Stock → Shipped**: the unit is shipped to a customer or another site; warranty may start here.
- **Shipped → Installed**: installation or commissioning is recorded; warranty starts here where the warranty terms say so.
- **Shipped or Installed → Returned**: the unit comes back under a return authorization, for repair, exchange, or credit.
- **Returned → In Stock**: the repaired or refurbished unit is restocked.
- **Any state → Scrapped**: the unit is scrapped. Terminal.

## Operations

- create
- receive
- ship
- install
- return
- scrap

## Integrity rules

1. A serial number is unique within its part number (or its manufacturer, where the business assigns serials across parts); a scrapped serial number is never reused.
2. A unit has exactly one status and one current location at a time; it cannot be shipped unless it is In Stock in available inventory status.
3. The as-built revision is fixed when the unit is received from production; later changes (upgrades, field retrofits) are recorded as genealogy removals and additions, never by editing the as-built revision.
4. A unit installed in a parent unit records the parent with the installation date; it has at most one parent at a time.
