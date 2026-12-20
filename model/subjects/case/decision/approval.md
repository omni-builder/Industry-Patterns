---
type: entity
title: "Approval"
---

# Approval

Subject: [Cases and Decisions](../README.md). ABE: [Decision](README.md).

Also known as: Plan Approval or Certification (Physical Therapy).

## Definition and detail

A recorded acceptance, by an authorized Party, of an item submitted for approval so that it can proceed, or its rejection with a reason. Unlike an [Authorization](authorization.md), which permits future action within limits, an Approval accepts something already prepared.

Logical attributes: Approval Identifier; Approval Subject Type; Approval Status; Requested Date; Decision Date; Approving Party; Rejection Reason; Approval Notes.

### In industries

- **Approval** (Professional Services): Formal approval of time, expense, deliverable, invoice, or project change. Attributes: Approval Identifier; Approval Subject Type; Approval Status; Requested Date; Approved Date; Rejection Reason; Approval Notes.
- **Plan Approval or Certification** (Physical Therapy): An attestation, approval, or certification of a Plan of Care when required. Attributes: Approval Identifier; Approval Type; Approval Status; Requested Date; Decision Date; Approving Party; Effective From; Effective Through; Conditions; Signature Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#plan-approval-or-certification) | Plan Approval or Certification |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#detailed-logical-model) | Approval |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#approval) | Approval |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Timesheet](../../workforce/time-entry/timesheet.md) | receives | Approval | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Expense](../../finance/invoice/expense.md) | receives | Approval | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Deliverable](../../work/project/deliverable.md) | receives | Approval | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
