---
type: entity
title: "Operation Execution"
---

# Operation Execution

Subject: [Production](../README.md). ABE: [Production Run](README.md).

## Definition and detail

The record of one actual performance of a [Work Order Operation](../manufacturing-order/work-order-operation.md): who did it, on which machine, when, and with what result. One operation may be performed in several executions (shifts, machines, partial quantities).

Logical attributes: Execution Identifier; Work Operation; Production Run; Status; Start Time; End Time; Work Center; Machine Asset; Tools Used; Operator; Good Quantity; Scrapped Quantity with Reason; Rework Quantity; Recorded At; Recorded By; Reversal Of.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#operation-execution) | Operation Execution |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Work Order Operation](../manufacturing-order/work-order-operation.md) | receives | Operation Execution | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Operation Execution | consumes | [Material Issue](../../resource/inventory-item/inventory-transaction.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Operation Execution | produces | [Production Output](production-output.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Operation Execution | records | [Labor Entry](../../workforce/time-entry/time-entry.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Operation Execution | records | [Machine Entry](../../measurement/usage-record/usage-record.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Operation Execution | records | [Process Measurement](../../measurement/measure/measurement.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Nonconformance](../../quality/quality-plan/nonconformance.md) | concerns | Operation Execution | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Started → Completed**: the operator ends the execution and reports quantities.
- **Completed → Reversed**: a correcting execution with opposite quantities is posted; the original stays. Terminal.

## Operations

- start
- record
- reverse

## Integrity rules

1. A posted execution is not edited. A correction is a reversing execution that references the original, with the reason and who made it.
2. The operator must hold an active qualification for the operation on the execution date when the Operation Definition requires one, and the machine and tools used must not be under a blocking maintenance or calibration condition; otherwise the execution is refused.
3. End time is after start time, and executions of the same operator may not overlap in time unless the operation allows multi-machine operation.
4. A critical [Recipe or Process Parameter](../routing/recipe-or-process-parameter.md) measured outside its limits during the execution puts the output on hold and requires a Nonconformance before the output can be accepted.
