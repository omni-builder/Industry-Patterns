---
type: entity
title: "Network Component"
---

# Network Component

Subject: [Service Provisioning and Networks](../README.md). ABE: [Network Resource](README.md).

## Definition and detail

A device, module, port, card, antenna, fiber, cable, server, function, or other part of a Network Resource.

Logical attributes: Component Identifier; Component Type; Model; Serial or Logical Identifier; Status; Parent Resource; Slot or Position; Location.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#network-component) | Network Component |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Network Resource](network-resource.md) | contains | Network Component | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. A component occupies at most one position (slot, port, rack unit) in one parent resource at a time; moves are recorded with dates.
2. A component's model must be compatible with its parent's Resource Specification.
