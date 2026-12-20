---
type: entity
title: "Material Lot"
---

# Material Lot

Subject: [Resources and Assets](../README.md). ABE: [Inventory Item](README.md).

## Definition and detail

A quantity of one part produced or received under common conditions (same production run, same supplier batch, same raw material), identified by a lot number so that it can be inspected, held, released, and traced as one. Its stock may sit in several locations; a hold or release of the lot applies to all of it.

Logical attributes: Lot Identifier; Lot Number; Part Revision; Supplier; Supplier Lot Number; Origin (produced, received); Manufactured Date; Received Date; Expiration Date; Retest Date; Lot Quality Status; Hold Reason; Characteristics (potency, grade, color); Quantity Produced or Received.

Reservation is not a lot status. The quantity reserved from a lot is the sum of its open [Reservations](../../scheduling/reservation/reservation.md); its quantity on hand and consumed come from its [Inventory Transactions](inventory-transaction.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#material-lot) | Material Lot |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Product Genealogy](../../production/production-run/product-genealogy.md) | links input | Material Lot | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Product Genealogy](../../production/production-run/product-genealogy.md) | links output | Material Lot | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Nonconformance](../../quality/quality-plan/nonconformance.md) | concerns | Material Lot | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Inspection](../../quality/quality-plan/inspection.md) | evaluates | Material Lot | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

The lot's quality status:

- **Quality Inspection → Released**: incoming or final inspection accepts the lot (or the Quality Plan requires none, or skip-lot applies); its stock becomes available.
- **Quality Inspection → Rejected**: inspection rejects it; a Nonconformance decides the disposition.
- **Released → On Hold**: quality places a hold (suspect supplier lot, customer complaint, recall investigation); stock cannot be used.
- **On Hold → Released or Rejected**: the investigation concludes.
- **Released → Expired**: the expiration date passes without a retest extending it.
- **Any state → Consumed**: the last stock is issued, shipped, or scrapped; the lot remains for traceability. Terminal.

## Operations

- create
- release
- hold
- reject
- extend-expiry
- expire

## Integrity rules

1. A lot number is unique within its part; a received lot records the supplier's lot number.
2. Stock of a lot can be issued, shipped, or reserved only while the lot is Released and not past its expiration date.
3. A received lot of a shelf-life part with less remaining shelf life than the part's minimum at receipt (default 75 percent of total shelf life) is refused or received directly on hold.
4. A hold or rejection applies to all stock of the lot in every location and to open reservations of it, which are released.
5. An expiry extension requires a passed retest by quality, recorded with the new expiration or retest date; extension without it is refused.
