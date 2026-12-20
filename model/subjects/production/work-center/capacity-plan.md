---
type: entity
title: "Capacity Plan"
---

# Capacity Plan

Subject: [Production](../README.md). ABE: [Work Center](README.md).

## Definition and detail

A time-phased comparison, by work center and period, of the capacity that released and planned orders require against the capacity available, used to find overloads before they become late orders. Rough-cut capacity planning checks the Master Production Schedule against key work centers; detailed capacity planning loads every operation.

Logical attributes: Capacity Plan Identifier; Planning Run; Planning Level (rough-cut, detailed); Work Center; Period; Available Capacity; Load from Released Orders; Load from Firm Planned Orders; Load from Planned Orders; Unit; Load Percent; Overload; Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#capacity-plan) | Capacity Plan |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Capacity Plan | loads | [Work Center](work-center.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Integrity rules

1. Load for a period is the sum of standard setup and run hours of the operations scheduled in it, divided by the work center's efficiency; available capacity comes from the work center's calendar, parallel units, and utilization for the same period.
2. A period whose load exceeds available capacity is flagged as an overload; the plan records how it was resolved (overtime, alternate work center, rescheduling, subcontracting) or that it was accepted.
3. A capacity plan is a result of one planning run; it is regenerated, not edited.
