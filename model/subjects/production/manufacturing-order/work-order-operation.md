---
type: entity
title: "Work Order Operation"
---

# Work Order Operation

Subject: [Production](../README.md). ABE: [Manufacturing Order](README.md).

## Definition and detail

An order-specific copy of an [Operation Definition](../routing/operation-definition.md): the step of one Manufacturing Order at one work center, with its planned times, its quantities, and how it is reported.

Logical attributes: Work Operation Identifier; Manufacturing Order; Sequence; Operation Definition; Work Center; Control Key (reporting point, inspection point, subcontracted, milestone with backflush); Status; Planned Setup Time; Planned Run Time; Queue Time; Move Time; Planned Start; Planned End; Actual Start; Actual End; Planned Quantity; Good Quantity; Scrapped Quantity; Rework Quantity.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#work-order-operation) | Work Order Operation |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Manufacturing Order](manufacturing-order.md) | contains | Work Order Operation | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Work Order Operation | receives | [Operation Execution](../production-run/operation-execution.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Created → Ready**: the order is released, the previous reporting operation has confirmed enough quantity (or overlap is allowed), and material and tooling are staged.
- **Ready → In Setup → Running**: the operator starts setup, then production.
- **Running → Partially Confirmed**: some quantity is confirmed; work continues.
- **Running or Partially Confirmed → Confirmed**: the operator declares the operation complete. Terminal unless reversed by a correcting confirmation.
- A blocked operation (no material, machine down, awaiting inspection) keeps its status and records a block reason; blocking is not a status of its own.

## Operations

- start-setup
- start-run
- report-completion
- confirm
- block

## Integrity rules

1. An operation cannot confirm more good quantity than the good quantity confirmed on the previous reporting operation, plus any overlap quantity the routing allows. The first operation is limited by the order quantity plus the over-completion tolerance.
2. Every scrapped quantity carries a scrap reason; scrap on an inspection point or above the operation's planned scrap raises a [Nonconformance](../../quality/quality-plan/nonconformance.md) when the Quality Plan requires it.
3. An operation marked as an inspection point cannot be confirmed until its in-process Inspection is decided.
4. Confirming the last reporting operation receives the good quantity into inventory, in quality-inspection status when the Quality Plan requires final inspection, otherwise in available status.
5. A subcontracted operation is confirmed only by the receipt of the parts back from the subcontractor, for the quantity received.
6. Operations of an order on hold cannot start or report.
