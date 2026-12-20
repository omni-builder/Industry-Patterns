---
type: entity
title: "Product Variant"
---

# Product Variant

Subject: [Products, Offerings, and Prices](../README.md). ABE: [Product](README.md).

## Definition and detail

A sellable variation of a Product distinguished by selected characteristics.

Logical attributes: Variant Identifier; SKU; Variant Name; Variant Status; Barcode; Weight; Dimensions; Effective From; Effective Through.

Examples: size, color, capacity, format, license tier, or package size.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#product-variant) | Product Variant |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Product](product.md) | has | Product Variant | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Inventory Item](../../resource/inventory-item/inventory-item.md) | stocks | Product Variant | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Lifecycle

- **Draft → Active**: the SKU is approved for sale and can be offered.
- **Active → Discontinued**: no new Offerings or replenishment; existing stock can still be sold out and returned. Terminal once stock and open returns are zero.

## Operations

- activate
- discontinue

## Integrity rules

1. A SKU is unique across the merchant's catalog, and two variants of one Product differ in at least one variant characteristic (size, color, capacity).
2. A discontinued variant stays on historical orders, returns, and inventory records under its SKU; the SKU is never reused for a different item.
