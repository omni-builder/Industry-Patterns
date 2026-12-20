---
type: entity
title: "Worker"
---

# Worker

Subject: [Workforce](../README.md). ABE: [Worker](README.md).

Also known as: Technician (Equipment Service), Professional (Professional Services).

## Definition and detail

A person who performs work for an organization, as an employee, contractor, partner, or other engaged party, under an [Employment](employment.md) or other engagement.

Logical attributes: Worker Identifier; Person; Worker Type; Worker Status; Home Organization Unit; Start Date; End Date.

### In industries

- **Technician** (Equipment Service): A staff member who performs service work, holding Skills and assigned to Service Requests. A Technician is Active or Inactive and never deleted, so that service history keeps who did the work.

- **Professional** (Professional Services): Staff member, contractor, partner, consultant, lawyer, accountant, or other service provider, staffed on Projects by role and level and measured on utilization: billable hours ÷ available hours, where available hours are standard hours less holidays and approved absence. A subcontractor is a Professional engaged through a Supplier; their time is billed to the Client like an employee's and their cost arrives on the Supplier's invoice. Attributes: Professional Identifier; Professional Name; Professional Role; Level or Grade; Professional Status; Employing Legal Entity; Home Practice Area; Standard Weekly Hours; Utilization Target; Standard Billing Rate; Standard Cost Rate; Supplier (for a subcontractor); Email Address.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#technician) | Technician |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#professional) | Professional |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Professional | manages | [Engagement](../../agreement/agreement/engagement.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Professional | participates through | [Project Assignment](../../work/work-effort/assignment.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Professional | records | [Time Entry](../time-entry/time-entry.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Professional | submits | [Expense](../../finance/invoice/expense.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Professional | submits | [Timesheet](../time-entry/timesheet.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |

## Integrity rules

1. A Worker is never deleted once they have recorded time or been assigned; an Ended Worker keeps their history so that it shows who did the work.
2. A Worker's cost rate and billing rate are effective-dated; a change applies from its effective date and never revalues time already approved.
3. A Worker engaged through a Supplier (a contractor or subcontractor) records time only within the period and hours their purchase commitment covers.
