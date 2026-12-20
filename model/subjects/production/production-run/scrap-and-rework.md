---
type: entity
title: "Scrap and Rework"
---

# Scrap and Rework

Subject: [Production](../README.md). ABE: [Production Run](README.md).

## Definition and detail

The scrapping or reworking of nonconforming or rejected material or output, carried out under the disposition decided for it. Scrap removes the quantity from use and records its loss and cost; rework sends it through additional work so that it meets its requirement.

The disposition decision itself (use as is, rework, repair, scrap, return to supplier) is made on the [Nonconformance](../../quality/quality-plan/nonconformance.md); Scrap and Rework records what was done to carry it out. Scrap reported at a reporting operation within the routing's planned scrap needs no Nonconformance; it is recorded here with its reason.

Logical attributes: Scrap or Rework Identifier; Type (Scrap or Rework); Quantity; Unit; Reason Code; Source Output, Lot, or Serial; Operation; Nonconformance; Rework Order or Rework Operation; Authorized By; Destination; Cost.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#scrap-and-rework) | Scrap and Rework |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Nonconformance](../../quality/quality-plan/nonconformance.md) | results in | Scrap and Rework | 1:0..M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Scrap and Rework | applies to | [Production Output](production-output.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Operations

- record-scrap
- start-rework
- complete-rework

## Integrity rules

1. Every scrap record carries a reason code. Scrap above the operation's planned scrap, or of material that was not on a reporting operation, requires a Nonconformance disposition of scrap.
2. Rework is performed on a rework order or added rework operations with their own instructions; it consumes recorded labor and material and keeps the unit's lot or serial and genealogy.
3. Reworked quantity returns to quality-inspection status and must pass re-inspection against the original requirement before it is available.
4. Scrapped serial numbers and lots are never reused; their stock is removed by an inventory transaction at the cost recorded here.
