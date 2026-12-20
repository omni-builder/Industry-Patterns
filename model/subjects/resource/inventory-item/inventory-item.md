---
type: entity
title: "Inventory Item"
---

# Inventory Item

Subject: [Resources and Assets](../README.md). ABE: [Inventory Item](README.md).

Also known as: Inventory Item (E-Commerce), Inventory Item (Manufacturing).

## Definition and detail

A controlled stock of a product or part held at a location, distinguished where it matters by status, lot, serial, or owner.

Logical attributes: Inventory Item Identifier; Product or Part; Location; Lot; Serial; Inventory Status; Ownership; Quantity; Unit.

### In industries

- **Inventory Item** (Manufacturing): Stock of a Part Revision at a Facility and location, by lot, serial, status, and ownership. Attributes: Inventory Item Identifier; Part Revision; Facility; Location; Lot; Serial; Inventory Status; Ownership; Quantity; Unit.
- **Inventory Item** (E-Commerce): Stock or capacity for a Product Variant at a fulfillment location. Attributes: Inventory Item Identifier; SKU; Location reference; Inventory Status; Quantity On Hand; Quantity Reserved; Quantity Available; Reorder Level; Updated At.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#inventory-item) | Inventory Item |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#inventory-item) | Inventory Item |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Inventory Item | stocks | [Product Variant](../../product/product/product-variant.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Inventory Reservation](../../scheduling/reservation/reservation.md) | reserves | Inventory Item | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
