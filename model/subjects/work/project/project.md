---
type: entity
title: "Project"
---

# Project

Subject: [Work and Projects](../README.md).

Also known as: Project (Crane Rental); Project (Professional Services); Matter (Legal / Professional Services).

## Definition and detail

A temporary, bounded body of work undertaken to reach stated objectives within a planned period and budget, with a sponsor accountable for it. The sponsor may be an external customer or client, or the organization itself (an internal project).

Logical attributes: Project Identifier; Project Name; Project Description; Project Type; Project Status; Sponsor; Project Manager; Start Date; Target End Date; Actual End Date; Budget Amount; Billable Indicator.

A Project's plan and its measures against plan are its [Project Budget](project-budget.md); its work is broken down into [Work Efforts](../work-effort/work-effort.md) (phases and tasks); people are put on it through [Assignments](../work-effort/assignment.md).

### In industries

- **Project** (Professional Services): Body of client work under an [Engagement](../../agreement/agreement/engagement.md), made up of phases and Tasks, staffed through [Staffing Requests](../../workforce/staffing-request/staffing-request.md) and Project Assignments, and billed and recognized as its Engagement's contract type says. An Engagement may authorize several Projects (one per phase or workstream), each with its own budget and project manager. Internal projects (business development, training, practice investment) use the same structure, with all time non-billable. Attributes: Project Identifier; Project Name; Project Description; Project Status; Engagement; Project Manager; Practice Area; Start Date; Target End Date; Actual End Date; Billing Method; Budget Amount; Open for Time Entry Indicator (any Professional, or assigned Professionals only).
- **Matter** (Legal / Professional Services): A legal matter: the billable body of work for a client under an Engagement, identified by a matter number, led by a responsible attorney, and opened only after a conflicts check. Billing follows the matter's fee arrangement (hourly with task and activity codes, fixed, contingent, or capped), and client funds held for it are kept apart from the firm's own. Attributes: Matter Identifier; Matter Number; Matter Name; Matter Type; Matter Status; Client; Responsible Attorney; Originating Attorney; Practice Area; Conflicts Check Status; Opened Date; Closed Date.
- **Project** (Crane Rental): A Customer initiative or construction, industrial, infrastructure, energy, maintenance, or event context containing one or more crane Jobs. Attributes: Project Identifier; Project Name; Project Type; Project Status; Customer; General Contractor; Start Date; End Date; Primary Site.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#customers-and-job-sites) | Project |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#projects-and-delivery) | Project |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#projects-and-delivery) | Matter |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Customer](../../party/party/customer.md) | sponsors | Project | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Project | contains | [Job Order](../work-effort/work-order.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Engagement](../../agreement/agreement/engagement.md) | authorizes | Project | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | has | [Project Assignment](../work-effort/assignment.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | contains | [Task](../work-effort/work-effort.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | receives | [Time Entry](../../workforce/time-entry/time-entry.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | incurs | [Expense](../../finance/invoice/expense.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | produces | [Deliverable](deliverable.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | is billed by | [Invoice](../../finance/invoice/invoice.md) | M:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | has | [Project Budget](project-budget.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | raises | [Staffing Request](../../workforce/staffing-request/staffing-request.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |

## Lifecycle

- **Proposed → Approved**: the sponsor approves the Project (for client work, its Engagement is Contracted or an at-risk start is approved) with a baseline [Project Budget](project-budget.md).
- **Approved → Active**: work starts; time and cost are accepted.
- **Active → On Hold → Active**: work is paused and resumed; no new time is accepted while on hold.
- **Active → Completed**: the work is finished; no new time is accepted, but late costs, billing, and corrections continue.
- **Completed → Closed**: every cost, charge, and approval is settled; terminal.
- **Proposed, Approved, Active, or On Hold → Cancelled**: the Project is stopped; costs already incurred stay on it and it is then closed.

## Operations

- approve
- activate
- put-on-hold
- resume
- complete
- close
- cancel

## Integrity rules

1. Time is accepted only against an Active Project and an open Task on it. A Project On Hold, Completed, or Closed refuses new time; a Completed Project still accepts costs incurred before its completion date (late supplier invoices, expense claims) until it is Closed.
2. A Project is Closed only when no time or expense awaits approval, every billable amount is billed or written off, and its open purchase commitments are received or cancelled.
3. A Project starts work only with an approved baseline [Project Budget](project-budget.md).
4. An internal Project (sponsored by the organization itself) records all time and cost as non-billable and is never invoiced.
5. A Project with a Project Manager on leave or departed is reassigned before new time is approved on it; time on it is never approved by the person who recorded it.
