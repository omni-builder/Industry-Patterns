---
type: entity
title: "Operation Definition"
---

# Operation Definition

Subject: [Production](../README.md). ABE: [Routing](README.md).

## Definition and detail

One step of a Routing: the work to be done, the work center where it is done, its standard times, and how it is controlled and reported. Its standards are the basis of scheduling, capacity load, lead time, and standard labor and machine cost.

Logical attributes: Operation Identifier; Routing; Sequence; Operation Code; Description; Work Center; Alternate Work Centers; Control Key (reporting point, inspection point, subcontracted, milestone with backflush); Queue Time; Setup Time; Run Time per Unit or Rate per Hour; Wait Time; Move Time; Overlap Quantity; Planned Scrap Percent; Required Qualification; Required Tools; Work Instruction; Quality Plan Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#operation-definition) | Operation Definition |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Routing](routing.md) | contains | Operation Definition | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Operation Definition | has | [Resource Requirement](../../scheduling/demand/requirement.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Operation Definition | is performed at | [Work Center](../work-center/work-center.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Integrity rules

1. Sequence numbers are unique within the routing; a network routing states each operation's predecessors.
2. An alternate work center must have the capabilities the operation requires; scheduling to it uses the alternate's own run time where one is defined.
3. Planned scrap percent is between 0 and 100; the order quantity at an operation is the next operation's quantity grossed up by this operation's planned scrap.
4. A backflush milestone operation must be a reporting point; components set to backflush at this operation are issued when it confirms quantity.
