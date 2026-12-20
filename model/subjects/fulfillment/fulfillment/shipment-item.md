---
type: entity
title: "Shipment Item"
---

# Shipment Item

Subject: [Fulfillment and Logistics](../README.md). ABE: [Fulfillment](README.md).

## Definition and detail

The quantity of a Fulfillment Line placed in a Shipment.

Logical attributes: Shipment Item Identifier; Quantity Shipped; Package reference; Serial or Lot Numbers.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#shipment-item) | Shipment Item |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Shipment](shipment.md) | contains | Shipment Item | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Shipment Item | fulfills | [Fulfillment Line](fulfillment-line.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Integrity rules

1. Quantities shipped across all Shipment Items of a Fulfillment Line never exceed the line's picked quantity.
2. Serialized goods record the serial numbers shipped; a return of a serialized item must match one of them.
