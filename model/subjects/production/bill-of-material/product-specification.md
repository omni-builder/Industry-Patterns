---
type: entity
title: "Product Specification"
---

# Product Specification

Subject: [Production](../README.md). ABE: [Bill of Material](README.md).

## Definition and detail

A controlled requirement for form, fit, function, material, performance, labeling, packaging, or acceptance of a Product Version or Part Revision. Quality Plans turn it into [Inspection Characteristics](../../quality/quality-plan/inspection-characteristic.md) with limits and methods.

Logical attributes: Specification Identifier; Specification Type; Version; Status; Requirement; Nominal; Unit; Tolerance; Customer or Regulatory Source; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#product-specification) | Product Specification |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Product Version](../../product/product/product-version.md) | has | Product Specification | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Engineering Change Order](engineering-change-order.md) | changes | Product Specification | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Integrity rules

1. A released specification is changed only through an [Engineering Change Order](engineering-change-order.md); the inspection limits derived from it change with the new version, not retroactively.
2. Inspection Characteristic limits may be tighter than the specification tolerance (an internal control limit) but never wider.
