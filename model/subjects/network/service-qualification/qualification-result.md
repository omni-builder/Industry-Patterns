---
type: entity
title: "Qualification Result"
---

# Qualification Result

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Qualification](README.md).

## Definition and detail

An available, unavailable, conditionally available, or build-required outcome for one requested service or characteristic, with its evidence.

Logical attributes: Result Identifier; Result Type; Qualified Characteristics; Feasible Date; Available Capacity; Technology; Estimated Construction; Construction Charge; Constraint; Evidence Source; Serviceability Rule Version.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#qualification-result) | Qualification Result |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Service Qualification](service-qualification.md) | produces | Qualification Result | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. A conditional or build-required result states the condition (lower speed, construction, customer-side work) and any construction charge; an order on it must accept that condition explicitly.
2. A result records the evidence source and the Serviceability Rule version used, so a disputed result can be explained.
