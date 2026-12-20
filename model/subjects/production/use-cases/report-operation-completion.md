---
type: use-case
title: "Report Operation Completion"
description: "An operator reports good, scrap, and rework quantity and time for an operation; the last reporting operation receives the output into inventory with its genealogy."
tags: [manufacturing, canonical-model, use-case]
---

# Report Operation Completion

## Goal

The shop floor's actual work is recorded where it happened: quantities by outcome, labor and machine time, who did it on which machine, scrap with reasons, and at the last operation the finished output in inventory with its lot or serial and genealogy.

## Actors

Operator ([Operator](../../../../industry-patterns/behavior/manufacturing.md#roles)) (primary); production supervisor; quality inspector (for inspection points).

## Trigger

The operator finishes setup, a shift, a batch, or the whole operation quantity.

## Preconditions

The Manufacturing Order is Released and not on hold; the Work Order Operation is in the work center's dispatch list.

## Input

Work Order Operation; operator and machine; start and end time; good, scrap, and rework quantity; scrap reasons; process parameter readings.

## Context

Operation reporting drives three things at once: the order's progress, the operation's actual cost (time and backflushed material), and quality evidence. It is often captured by a manufacturing execution system at level 3 and summarized to the planning system; the canonical model keeps each execution as an immutable record so totals are always derivable.

## Flow

1. The operator starts setup or run on the operation ([Work Order Operation.start-setup](../manufacturing-order/work-order-operation.md#operations), [Work Order Operation.start-run](../manufacturing-order/work-order-operation.md#operations)); the execution starts ([Operation Execution.start](../production-run/operation-execution.md#operations)). *Rules:* [Operation Execution](../production-run/operation-execution.md#integrity-rules) rule 2; [Work Order Operation](../manufacturing-order/work-order-operation.md#integrity-rules) rule 6.
2. The operator records the time, quantities, and parameter readings ([Operation Execution.record](../production-run/operation-execution.md#operations)). *Rules:* [Operation Execution](../production-run/operation-execution.md#integrity-rules) rules 3 and 4.
3. The operator reports the quantities on the operation ([Work Order Operation.report-completion](../manufacturing-order/work-order-operation.md#operations)); backflushed components are issued for good plus scrap ([Material Requirement.backflush](../manufacturing-order/material-requirement.md#operations)). *Rules:* [Work Order Operation](../manufacturing-order/work-order-operation.md#integrity-rules) rule 1.
4. Scrap is recorded with its reason ([Scrap and Rework.record-scrap](../production-run/scrap-and-rework.md#operations)). *Rules:* [Scrap and Rework](../production-run/scrap-and-rework.md#integrity-rules) rule 1; [Work Order Operation](../manufacturing-order/work-order-operation.md#integrity-rules) rule 2.
5. The supervisor or the system confirms the operation when its quantity is complete ([Work Order Operation.confirm](../manufacturing-order/work-order-operation.md#operations)); the next operation becomes available. *Rules:* [Work Order Operation](../manufacturing-order/work-order-operation.md#integrity-rules) rule 3.
6. At the last reporting operation, the good quantity is received into inventory under a new lot or serial ([Production Output.receive](../production-run/production-output.md#operations)) with its genealogy links ([Product Genealogy.link](../production-run/product-genealogy.md#operations)). *Rules:* [Work Order Operation](../manufacturing-order/work-order-operation.md#integrity-rules) rule 4; [Production Output](../production-run/production-output.md#integrity-rules) rules 1 and 4; [Product Genealogy](../production-run/product-genealogy.md#integrity-rules) rule 1.
7. Output that requires final inspection is in quality-inspection status until the inspection is decided; then it is accepted into available stock ([Production Output.accept](../production-run/production-output.md#operations)). *Rules:* [Production Output](../production-run/production-output.md#integrity-rules) rule 2.

## Alternatives / Conditions

- 1a. The operator lacks the required qualification, or the machine is not released (calibration overdue): the start is refused; the supervisor reassigns.
- 2a. A critical parameter is out of limits: the output goes on hold and a Nonconformance is raised ([Nonconformance.open](../../quality/quality-plan/nonconformance.md#operations); [Record Nonconformance and Disposition](../../quality/use-cases/record-nonconformance-and-disposition.md)).
- 3a. Good quantity reported exceeds what the previous operation passed: refused unless the routing allows overlap.
- 3b. Missing tool, material, or instruction: the operation is blocked with a reason ([Work Order Operation.block](../manufacturing-order/work-order-operation.md#operations)), which shows on the supervisor's list.
- 4a. Rework: the reworked quantity goes to a rework operation or order ([Scrap and Rework.start-rework](../production-run/scrap-and-rework.md#operations), [Scrap and Rework.complete-rework](../production-run/scrap-and-rework.md#operations)) and returns to inspection. *Rules:* [Scrap and Rework](../production-run/scrap-and-rework.md#integrity-rules) rules 2 and 3.
- 5a. Wrong report: it is reversed and re-entered ([Operation Execution.reverse](../production-run/operation-execution.md#operations)). *Rules:* [Operation Execution](../production-run/operation-execution.md#integrity-rules) rule 1.
- 6a. Co-products and by-products are received on their own BOM output lines at their planned share.
- 7a. Final inspection fails: the output is rejected ([Production Output.reject](../production-run/production-output.md#operations)) and a Nonconformance decides its disposition.

## Outcome

The operation's quantities, times, and scrap are recorded; at the last operation the finished output is in inventory.

## Output

Operation Executions; confirmed Work Order Operations; scrap records; Production Output lots or serials; Product Genealogy links; backflush Inventory Transactions.

## Postconditions

The order's completed quantity equals the output received; actual time and material are on the order for costing.

## Related Use Cases

[Issue Material](issue-material.md) runs alongside; [Record Nonconformance and Disposition](../../quality/use-cases/record-nonconformance-and-disposition.md) handles failures; [Close Manufacturing Order](close-manufacturing-order.md) follows.

## Invoked Entity Operations

[Work Order Operation.start-setup](../manufacturing-order/work-order-operation.md#operations); [Work Order Operation.start-run](../manufacturing-order/work-order-operation.md#operations); [Work Order Operation.report-completion](../manufacturing-order/work-order-operation.md#operations); [Work Order Operation.confirm](../manufacturing-order/work-order-operation.md#operations); [Work Order Operation.block](../manufacturing-order/work-order-operation.md#operations); [Operation Execution.start](../production-run/operation-execution.md#operations); [Operation Execution.record](../production-run/operation-execution.md#operations); [Operation Execution.reverse](../production-run/operation-execution.md#operations); [Material Requirement.backflush](../manufacturing-order/material-requirement.md#operations); [Scrap and Rework.record-scrap](../production-run/scrap-and-rework.md#operations); [Scrap and Rework.start-rework](../production-run/scrap-and-rework.md#operations); [Scrap and Rework.complete-rework](../production-run/scrap-and-rework.md#operations); [Production Output.receive](../production-run/production-output.md#operations); [Production Output.accept](../production-run/production-output.md#operations); [Production Output.reject](../production-run/production-output.md#operations); [Product Genealogy.link](../production-run/product-genealogy.md#operations); [Nonconformance.open](../../quality/quality-plan/nonconformance.md#operations)
