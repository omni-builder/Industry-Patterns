---
type: entity
title: "Project"
---

# Project

Subject: [Work and Projects](../README.md). ABE: [Project](README.md).

Also known as: Project (Crane Rental); Project (Professional Services); Matter (Legal / Professional Services).

## Definition and detail

A temporary, bounded body of work undertaken to reach stated objectives within a planned period and budget, with a sponsor accountable for it. The sponsor may be an external customer or client, or the organization itself (an internal project).

Logical attributes: Project Identifier; Project Name; Project Description; Project Type; Project Status; Sponsor; Start Date; Target End Date; Actual End Date; Budget Amount.

### In industries

- **Project** (Professional Services): Body of work performed for a Client under an Engagement, made up of Tasks, staffed through Project Assignments, and billed according to its billing method. Attributes: Project Identifier; Project Name; Project Description; Project Status; Start Date; Target End Date; Actual End Date; Billing Method; Budget Amount.
- **Matter** (Legal / Professional Services): A legal matter: the billable body of work for a client under an Engagement, identified by a matter number, led by a responsible attorney, and opened only after a conflicts check. Attributes: Matter Identifier; Matter Number; Matter Name; Matter Type; Matter Status; Client; Responsible Attorney; Practice Area; Conflicts Check Status; Opened Date; Closed Date.
- **Project** (Crane Rental): A Customer initiative or construction, industrial, infrastructure, energy, maintenance, or event context containing one or more crane Jobs. Attributes: Project Identifier; Project Name; Project Type; Project Status; Customer; General Contractor; Start Date; End Date; Primary Site.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#project) | Project |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#detailed-logical-model) | Project |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#detailed-logical-model) | Matter |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Customer (review) | sponsors | Project | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Project | contains | [Job Order](../work-effort/work-order.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Engagement](../../agreement/agreement/engagement.md) | authorizes | Project | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | has | [Project Assignment](../work-effort/assignment.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | contains | [Task](../work-effort/work-effort.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | receives | [Time Entry](../../workforce/time-entry/time-entry.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | incurs | [Expense](../../finance/invoice/expense.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | produces | [Deliverable](deliverable.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Project | is billed by | [Invoice](../../finance/invoice/invoice.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
