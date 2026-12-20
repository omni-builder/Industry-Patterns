---
type: entity
title: "Package"
---

# Package

Subject: [Fulfillment and Logistics](../README.md). ABE: [Fulfillment](README.md).

## Definition and detail

A physical container within a Shipment, labeled and tracked by the carrier.

Logical attributes: Package Identifier; Package Type; Weight; Dimensions; Tracking Reference; Label Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#package) | Package |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Shipment](shipment.md) | contains | Package | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Integrity rules

1. Each package of a parcel shipment has its own tracking reference; the shipment is Delivered only when every package is delivered.
