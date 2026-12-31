---
type: entity
title: "Unit of Measure"
---

# Unit of Measure

Subject: [Measurement and Usage](../README.md).

## Definition and detail

A named unit in which a quantity is counted or measured: an each, a box, a case, a pallet, a kilogram, a meter, an hour. A unit belongs to a dimension (count, mass, length, volume, time); units of the same physical dimension convert by fixed factors, while packaging units (box, case) convert only through a Product's [Unit Conversion](unit-conversion.md).

Logical attributes: Unit Identifier; Unit Code; Unit Name; Dimension; Whole Number Only; Decimal Precision; Standard Code (for example UN/CEFACT Recommendation 20); Status.

### In industries

- **Unit of Measure** (Wholesale and Distribution): goods are bought in cases or pallets, stocked in eaches or cases, and sold in whatever unit the customer orders; each Product names its stock unit.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#products-units-and-prices) | Unit of Measure |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Unit Conversion](unit-conversion.md) | converts from | Unit of Measure | M:1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Unit Conversion](unit-conversion.md) | converts to | Unit of Measure | M:1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Operations

- define
- retire

## Integrity rules

1. A quantity in a unit marked whole-number-only is an integer; a fractional quantity in it is refused, before and after conversion.
2. Every quantity is recorded with its unit; a quantity without a unit is not a quantity.
