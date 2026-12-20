---
type: entity
title: "Work Center"
---

# Work Center

Subject: [Production](../README.md). ABE: [Work Center](README.md).

Specializes: [Resource](../../resource/resource/resource.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A group of machines, people, or both at a plant, treated as one unit of capacity for scheduling, capacity planning, and costing, where Operations are performed. A work center may contain several identical machines ([Machine Assets](../../resource/equipment-model/equipment.md)) or none (a manual assembly bench).

Logical attributes: Work Center Identifier; Work Center Name; Work Center Type (machine, labor, line, subcontract); Plant or Facility; Calendar; Shifts per Day; Hours per Shift; Number of Parallel Units; Utilization Percent; Efficiency Percent; Capacity Unit; Labor Rate; Machine Rate; Overhead Rate; Default Queue Time; Status.

Available capacity is the calendar's working hours times the number of parallel units times utilization (the share of working time the work center actually produces). Load is the standard hours of operations scheduled on it divided by efficiency (actual output against standard).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#work-center) | Work Center |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Facility](../../location/facility/facility.md) | contains | Work Center | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Work Center | contains | [Machine Asset](../../resource/equipment-model/equipment.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Operation Definition](../routing/operation-definition.md) | is performed at | Work Center | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Capacity Plan](capacity-plan.md) | loads | Work Center | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Integrity rules

1. Utilization and efficiency are greater than zero; efficiency above 100 percent is allowed only where measured performance supports it and is approved by manufacturing engineering.
2. A work center cannot be made inactive while released operations are scheduled on it or a released routing uses it.
3. A change of rates takes effect from a stated date and applies to standard cost only at the next cost roll-up; actual cost uses the rate effective on the execution date.
