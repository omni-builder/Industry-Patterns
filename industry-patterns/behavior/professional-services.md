---
type: industry-behavior
title: "Professional Services: behavior"
description: "The roles, relationships, lifecycles, business events and baseline rules of professional services, linking to the definitions in the model."
---

# Professional Services Pattern: business definitions

An overview of the professional-services roles, relationships, lifecycles, events, and rules. The [industry pattern](../professional-services.md) supplies context, variants, selection guidance, and modeling questions. The detail lives on the canonical concept pages linked below: each lifecycle and integrity rule has one home, on the concept it governs.

Relationships retain their source expressions and original cardinalities; consult [the manifest](../../model/model.json) and [semantic review](../../model/integration-review.md) before interpreting unresolved endpoints. Lifecycle descriptions are business guidance, not implementation state machines.

## Actors and roles

| Role | Meaning |
|---|---|
| Client | Organization or person the firm works for and bills. |
| Client Contact | Person at the Client in a stated capacity: sponsor, invoice recipient, deliverable approver, Change Order signatory. |
| Engagement Partner | Professional accountable for the Engagement's commercial result: signs it, approves budgets, Change Orders, and write-downs above threshold, and owns collection. |
| Engagement Manager or Project Manager | Professional who runs delivery: budget and forecast, staffing requests, approval of the project's time and expenses, billing review. |
| Resource Manager | Books Professionals onto Staffing Requests within capacity and skills. |
| Professional | Consultant, lawyer, accountant, engineer, or subcontractor who records time and expenses. |
| Project Accountant or Billing Specialist | Prepares bills, applies retainers, and runs revenue recognition each period. |
| Controller | Approves the period's revenue, estimates, and contract asset and liability balances. |

Rule: a person may hold several of these roles, but never approves their own time, expenses, or write-downs.

## Relationship model

| Source | Relationship | Target | Cardinality |
|---|---|---|---|
| Client | has | Client Contact | 1:M |
| Client | sponsors | Engagement | 1:M |
| Service Agreement | governs | Engagement | 1:M |
| Professional | manages | Engagement | 1:M |
| Engagement | uses | Rate Card | M:0..1 |
| Rate Card | contains | Billing Rate | 1:M |
| Engagement | has | Billing Milestone | 1:M |
| Engagement | is amended by | Change Order | 1:M |
| Engagement | authorizes | Project | 1:M |
| Project | has | Project Budget | 1:M |
| Project | contains | Task | 1:M |
| Project | produces | Deliverable | 1:M |
| Billing Milestone | depends on | Deliverable | M:0..1 |
| Project | raises | Staffing Request | 1:M |
| Staffing Request | requires | Skill | M:M |
| Staffing Request | is filled by | Project Assignment | 1:M |
| Project | has | Project Assignment | 1:M |
| Professional | participates through | Project Assignment | 1:M |
| Billing Rate | prices | Project Assignment | 1:M |
| Professional | submits | Timesheet | 1:M |
| Timesheet | contains | Time Entry | 1:M |
| Professional | records | Time Entry | 1:M |
| Project | receives | Time Entry | 1:M |
| Task | is supported by | Time Entry | 1:M |
| Project | incurs | Expense | 1:M |
| Professional | submits | Expense | 1:M |
| Timesheet | receives | Approval | 1:M |
| Expense | receives | Approval | 1:M |
| Deliverable | receives | Approval | 1:M |
| Time Entry | produces | Billing Event | 1:0..1 |
| Expense | produces | Billing Event | 1:0..1 |
| Billing Milestone | produces | Billing Event | 1:0..1 |
| Write-down or Write-up | adjusts | Billing Event | M:1 |
| Client | receives | Invoice | 1:M |
| Project | is billed by | Invoice | M:M |
| Invoice | contains | Invoice Line | 1:M |
| Invoice Line | bills | Billing Event | 1:M |
| Billing Rate | prices | Invoice Line | 1:M |
| Invoice | is settled by | Payment | M:M through Payment Allocation |
| Engagement | contains | Performance Obligation | 1:1..M |
| Engagement | has | Contract Balance | 1:M |

```mermaid
erDiagram
    CLIENT ||--o{ CLIENT_CONTACT : has
    CLIENT ||--o{ ENGAGEMENT : sponsors
    SERVICE_AGREEMENT ||--o{ ENGAGEMENT : governs
    ENGAGEMENT }o--o| RATE_CARD : uses
    RATE_CARD ||--o{ BILLING_RATE : contains
    ENGAGEMENT ||--o{ BILLING_MILESTONE : has
    ENGAGEMENT ||--o{ CHANGE_ORDER : amended_by
    ENGAGEMENT ||--o{ PROJECT : authorizes
    PROJECT ||--o{ PROJECT_BUDGET : has
    PROJECT ||--o{ TASK : contains
    PROJECT ||--o{ DELIVERABLE : produces
    BILLING_MILESTONE }o--o| DELIVERABLE : depends_on
    PROJECT ||--o{ STAFFING_REQUEST : raises
    STAFFING_REQUEST ||--o{ PROJECT_ASSIGNMENT : filled_by
    PROFESSIONAL ||--o{ PROJECT_ASSIGNMENT : participates
    PROFESSIONAL ||--o{ TIMESHEET : submits
    TIMESHEET ||--o{ TIME_ENTRY : contains
    TASK ||--o{ TIME_ENTRY : supported_by
    PROJECT ||--o{ EXPENSE : incurs
    TIME_ENTRY ||--o| BILLING_EVENT : produces
    EXPENSE ||--o| BILLING_EVENT : produces
    BILLING_MILESTONE ||--o| BILLING_EVENT : produces
    INVOICE ||--o{ INVOICE_LINE : contains
    INVOICE_LINE ||--o{ BILLING_EVENT : bills
    PROJECT }o--o{ INVOICE : billed_by
    INVOICE }o--o{ PAYMENT : settled_by
```

## Lifecycle models

Each lifecycle is defined on its concept page. Approval status and billing status of time are separate dimensions, as are a Project's delivery status and its Engagement's commercial status.

| Concept | Lifecycle on | Main path | Exceptions |
|---|---|---|---|
| Engagement | [Engagement](../../model/subjects/agreement/agreement/engagement.md#lifecycle) | Proposed → Contracted → Active → Completed → Closed | Lost or Withdrawn; Suspended; new version on each Change Order |
| Project or Matter | [Project](../../model/subjects/work/project/project.md#lifecycle) | Proposed → Approved → Active → Completed → Closed | On Hold; Cancelled |
| Project Budget | [Project Budget](../../model/subjects/work/project/project-budget.md#lifecycle) | Draft → Submitted → Approved (baseline) → Superseded | Rejected |
| Deliverable | [Deliverable](../../model/subjects/work/project/deliverable.md#lifecycle) | Planned → In Progress → Submitted → Accepted | Rejected (rework); Deemed Accepted; Cancelled |
| Staffing Request | [Staffing Request](../../model/subjects/workforce/staffing-request/staffing-request.md#lifecycle) | Draft → Open → Soft-Booked → Filled | Partially Filled; Cancelled; Expired |
| Timesheet | [Timesheet](../../model/subjects/workforce/time-entry/timesheet.md#lifecycle) | Open → Submitted → Approved → Locked | Rejected; Recalled |
| Time Entry (approval) | [Time Entry](../../model/subjects/workforce/time-entry/time-entry.md#lifecycle) | Draft → Submitted → Approved | Rejected; Reversed |
| Time Entry (billing) | [Time Entry](../../model/subjects/workforce/time-entry/time-entry.md#in-industries) | Unbilled → Billed | On Hold; Written Off; Non-billable |
| Change Order | [Change Request](../../model/subjects/request/order/change-request.md) (as Change Order) | Requested → Approved → Applied | Declined; Withdrawn |
| Invoice and Payment | [Invoice](../../model/subjects/finance/invoice/invoice.md); [Payment](../../model/subjects/finance/payment/payment.md) | as defined there | |

## Business events

- Engagement Proposed, Contracted, Activated, Amended, Suspended, Resumed, Completed, or Closed; At-Risk Start Approved
- Project Approved, Activated, Put on Hold, Completed, or Closed
- Budget Approved, Revised, or Reforecast; Overrun Escalated
- Staffing Request Opened, Soft-Booked, Hard-Booked, Released, or Cancelled
- Time Recorded; Timesheet Submitted, Approved, Rejected, Late, or Locked; Time Reversed or Transferred
- Expense Submitted, Approved, or Rejected
- Deliverable Submitted, Accepted, Rejected, or Deemed Accepted
- Milestone Became Billable; Cap Threshold Reached
- Bill Drafted, Reviewed, Written Down, or Issued; Retainer Drawn Down
- Revenue Recognized; Expected Loss Recognized
- Payment Received and Applied; Receivable Overdue

## Baseline business and integrity rules

The rules live on the concepts they govern. The baseline, with where each is defined:

1. No billable time or expense before the Engagement is signed, except under an approved at-risk start. See [Engagement](../../model/subjects/agreement/agreement/engagement.md#integrity-rules) rule 1.
2. Bill rate precedence: assignment rate, then the Engagement's role rate, then the Client's rate card, then the standard rate card, in effect on the work date and fixed at approval. See [Engagement](../../model/subjects/agreement/agreement/engagement.md#integrity-rules) rule 2.
3. Billing follows the contract type: time and materials, capped, fixed fee, milestone, or retainer. See [Engagement](../../model/subjects/agreement/agreement/engagement.md#integrity-rules) rules 3–7.
4. Expenses are billed only as the Engagement's expense policy allows, with receipts above the threshold. See [Engagement](../../model/subjects/agreement/agreement/engagement.md#integrity-rules) rule 8.
5. Write-downs above threshold need the Engagement Partner's approval, and standard value is kept for realization. See [Engagement](../../model/subjects/agreement/agreement/engagement.md#integrity-rules) rule 9.
6. Revenue is recognized by the Engagement's method, expected losses at once, and the difference from billing reported as a contract asset or liability. See [Engagement](../../model/subjects/agreement/agreement/engagement.md#integrity-rules) rules 10–12.
7. Commercial terms change only through a Change Order creating a new Engagement version. See [Engagement](../../model/subjects/agreement/agreement/engagement.md#integrity-rules) rule 14.
8. Time only against an Active Project and open Task, by a hard-booked Professional. See [Project](../../model/subjects/work/project/project.md#integrity-rules) rule 1 and [Staffing Request](../../model/subjects/workforce/staffing-request/staffing-request.md#integrity-rules) rule 6.
9. Approved time is never edited; corrections are reversals, and billed time is credited before it moves. See [Time Entry](../../model/subjects/workforce/time-entry/time-entry.md#integrity-rules) rules 5–6.
10. Timesheets are weekly, due after the period, complete where required, approved line by line, never self-approved. See [Timesheet](../../model/subjects/workforce/time-entry/timesheet.md#integrity-rules).
11. Hard bookings stay within capacity and require won work and the required skills. See [Staffing Request](../../model/subjects/workforce/staffing-request/staffing-request.md#integrity-rules) rules 1–4.
12. One approved budget baseline per Project; revisions that change what was sold need a Change Order; estimates to complete are refreshed monthly. See [Project Budget](../../model/subjects/work/project/project-budget.md#integrity-rules).
13. Deliverables are accepted only by authorized Client Parties; deemed acceptance only where the contract provides it. See [Deliverable](../../model/subjects/work/project/deliverable.md#integrity-rules).
14. An Engagement closes only with zero unbilled work in progress, no pending approvals, zero retainer balance, and revenue equal to billing. See [Engagement](../../model/subjects/agreement/agreement/engagement.md#integrity-rules) rule 13.
