---
type: entity
title: "Expense"
---

# Expense

Subject: [Billing and Payments](../README.md). ABE: [Invoice](README.md).

## Definition and detail

A cost a Party incurs in doing the business's work, recorded for reimbursement, rebilling to a customer, or cost tracking.

Logical attributes: Expense Identifier; Expense Date; Expense Type; Expense Amount; Billable Indicator; Expense Status; Expense Description.

### In industries

- **Expense** (Professional Services): Reimbursable or non-reimbursable project cost, billable to the Client when the Engagement allows. Attributes: Expense Identifier; Expense Date; Expense Type; Expense Amount; Billable Indicator; Expense Status; Expense Description.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#detailed-logical-model) | Expense |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Project](../../work/project/project.md) | incurs | Expense | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Professional](../../workforce/worker/worker.md) | submits | Expense | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Expense | receives | [Approval](../../case/decision/approval.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Expense | produces | [Billing Event](charge.md) | 1:0..1 | [professional-services](../../../../industry-patterns/professional-services.md) |
