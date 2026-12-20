---
type: entity
title: "Service Plan"
---

# Service Plan

Subject: [Requests, Quotes, and Orders](../README.md). ABE: [Request](README.md).

Specializes: [Request](request.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Service Plan (Equipment Service).

## Definition and detail

A continuing or planned need for one or more Services.

A Service Plan may generate repeated Demand according to a cadence, quantity, condition, or event trigger.

Logical attributes: Service Plan Identifier; Subject (the Party, equipment item, site, or episode the plan serves); Service; Trigger Type (calendar, meter, condition, event, or whichever comes first); Interval or Cadence; Planned Quantity or Number of Occurrences; Start Date; End Date; Last Performed; Next Due; Plan Status; Governing Agreement or Order; Version.

Examples:

- physical therapy twice weekly for six weeks;
- lawn mowing every seven days during a season;
- annual safety inspection;
- maintenance every 500 operating hours;
- snow removal when snowfall exceeds a configured threshold.

### In industries

- **Service Plan** (Equipment Service): Equipment-specific application of Maintenance Requirements: next due date or meter value, last performed, and status. Binds the **Service Plan** role; generates Service Requests (Demand) or Service Work Orders when due and remains a governing object afterwards. Each due occurrence is tracked as Upcoming, Due (inside the generation lead time, default 14 days), Generated, then completed on time, completed late, or Overdue against the window the [Maintenance Requirement](../../resource/equipment-model/maintenance-requirement.md) sets. A plan for regulated inspections cannot be suspended while an occurrence is overdue; the equipment is taken out of service instead.

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/service-scheduling.md](../../../../modeling-patterns/service-scheduling.md#service-plan) | Service Plan |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#service-plan-standard) | Service Plan (Standard) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Service Plan | applies | [Maintenance Requirement](../../resource/equipment-model/maintenance-requirement.md) | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Plan | generates | [Service Work Order](../../work/work-effort/service-work-order.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Draft → Active**: the plan is agreed with the customer, clinician, or owner of the subject (and, where it implements an Agreement or Order, that is in force); it starts generating occurrences from its start date.
- **Active → Suspended → Active**: generation pauses for a stated reason and period (the equipment is laid up, the patient is on hold, the season is over) and resumes with the next due point recomputed.
- **Active → Completed**: the planned number of occurrences or the end date is reached. Terminal.
- **Draft, Active or Suspended → Cancelled**: the need ends early (the agreement ends, the equipment is retired, the episode is discharged); occurrences not yet started are cancelled with it. Terminal.
- **Active → Revised**: a change to cadence, quantity or service creates a new version from an effective date; occurrences already generated keep the version they came from.

## Operations

- draft
- activate
- generate-occurrence
- skip-occurrence
- suspend
- resume
- revise
- complete
- cancel

## Integrity rules

1. A plan generates occurrences only while Active and only within its start and end dates and planned quantity; generating an occurrence beyond them is refused.
2. A subject has at most one open occurrence per plan; the next is generated only after the open one is completed, skipped, or cancelled.
3. Every generated Request, Appointment, or Work Order references the plan and the plan version it came from.
4. Skipping an occurrence records the reason and who decided; under a fixed cadence the next due point does not move, under a floating cadence it is computed from the last actual completion.
5. A plan that implements an Agreement or Order (a service contract, a certified plan of care) cannot run past that Agreement's or Order's end date; extending it requires the Agreement or Order to be extended first.
