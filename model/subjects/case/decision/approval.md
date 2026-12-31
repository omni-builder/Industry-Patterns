---
type: entity
title: "Approval"
---

# Approval

Subject: [Cases and Decisions](../README.md).

Also known as: Plan Approval or Certification (Physical Therapy).

## Definition and detail

A recorded acceptance, by an authorized Party, of an item submitted for approval so that it can proceed, or its rejection with a reason. Unlike an [Authorization](authorization.md), which permits future action within limits, an Approval accepts something already prepared.

Logical attributes: Approval Identifier; Approval Subject Type; Approval Status; Requested Date; Decision Date; Approving Party; Rejection Reason; Approval Notes.

### In industries

- **Commercial Document Approval** (Wholesale and Distribution): approval of a purchase order, sales order, discount, credit override, price variance, or stock adjustment whose amount exceeds the preparer's authority; each role has an amount limit per document type, and the approval records the version and amount approved.
- **Approval** (Professional Services): Formal approval of time, expense, deliverable, invoice, or project change. Attributes: Approval Identifier; Approval Subject Type; Approval Status; Requested Date; Approved Date; Rejection Reason; Approval Notes.
- **Plan Approval or Certification** (Physical Therapy): An attestation, approval, or certification of a Plan of Care when required. Attributes: Approval Identifier; Approval Type; Approval Status; Requested Date; Decision Date; Approving Party; Effective From; Effective Through; Conditions; Signature Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#plan-of-care-and-goals) | Plan Approval or Certification |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#time-and-expense) | Approval |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#corporate-travel) | Approval |
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#suppliers-and-purchase-orders) | Commercial Document Approval |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Timesheet](../../workforce/time-entry/timesheet.md) | receives | Approval | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Expense](../../finance/invoice/expense.md) | receives | Approval | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Deliverable](../../work/project/deliverable.md) | receives | Approval | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Purchase Order](../../request/order/purchase-order.md) | receives | Approval | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Requested → Approved** or **Rejected** (with the reason); **Requested → Withdrawn** when the item is changed or withdrawn before a decision. Approved, Rejected, and Withdrawn are terminal; a changed item needs a new approval.

## Operations

- request
- approve
- reject
- withdraw

## Integrity rules

1. The approver is a Party other than the requester, holding a role whose authority (amount limit, document type, legal entity) covers the item as submitted.
2. An approval covers the version and amount submitted; a later change that raises the amount or alters the terms beyond what was approved needs a new approval.
3. Where an item needs several approvals (for example above a second threshold), it proceeds only when all of them are recorded.
