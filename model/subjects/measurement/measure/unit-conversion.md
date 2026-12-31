---
type: entity
title: "Unit Conversion"
---

# Unit Conversion

Subject: [Measurement and Usage](../README.md).

## Definition and detail

The factor by which a quantity in one [Unit of Measure](unit-of-measure.md) converts to another, either generally (1 kg = 1,000 g) or for one Product (1 case of this item = 12 each).

Logical attributes: Conversion Identifier; Product (blank for a general conversion); From Unit; To Unit; Factor; Effective From; Effective Through.

### In industries

- **Unit Conversion** (Wholesale and Distribution): each Product converts its purchasing and selling units to its stock unit; supplier pack sizes and customer order units are conversions of the same Product.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#products-units-and-prices) | Unit Conversion |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Unit Conversion | converts from | [Unit of Measure](unit-of-measure.md) | M:1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Unit Conversion | converts to | [Unit of Measure](unit-of-measure.md) | M:1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Product](../../product/product/product.md) | has | Unit Conversion | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Operations

- define
- revise

## Integrity rules

1. A Product has one conversion from each unit it is bought or sold in to its stock unit; a unit without one cannot be used for that Product.
2. Every transaction line keeps its quantity in the transaction unit, the factor used, and the quantity in the stock unit; stock, reservations, receipts, and matching are counted in the stock unit.
3. A factor change applies to lines created after it; quantities already recorded keep the factor they were recorded with.
