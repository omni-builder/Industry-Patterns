---
type: entity
title: "Staffing Request"
---

# Staffing Request

Subject: [Workforce](../README.md). ABE: [Staffing Request](README.md).

Specializes: [Demand](../../scheduling/demand/demand.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Resource Request; Role Request.

## Definition and detail

A request for people to work on a Project or other work: the role, level, skills, hours or share of time, location, and dates needed, which resource management fills by booking [Workers](../worker/worker.md) through [Assignments](../../work/work-effort/assignment.md).

Logical attributes: Staffing Request Identifier; Project; Role; Level or Grade; Required Skills; Required Hours or Allocation Percentage; Start Date; End Date; Work Location or Remote; Priority; Billable Indicator; Proposed Bill Rate; Probability (for unsigned work); Requested By; Staffing Request Status.

An Assignment that fills it is booked **soft** (tentative: a proposed candidate, or work not yet won) or **hard** (confirmed: the Worker's time is committed). Soft bookings show planned demand on a Worker's capacity; only hard bookings commit it and allow time to be recorded.

### In industries

- **Staffing Request** (Professional Services): A project manager's request for, say, "a senior consultant with the required skill, 60% from 1 March for 12 weeks", raised from the Project Budget's role lines and filled by a resource manager; the bookings it produces are the basis of capacity, utilization forecasts, and the bench.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#staffing-request) | Staffing Request |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Project](../../work/project/project.md) | raises | Staffing Request | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Staffing Request | is filled by | [Project Assignment](../../work/work-effort/assignment.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Staffing Request | requires | [Skill](../worker/skill.md) | M:M | [professional-services](../../../../industry-patterns/professional-services.md) |

## Lifecycle

- **Draft → Open**: the request is submitted to resource management.
- **Open → Soft-Booked**: one or more candidates are booked tentatively.
- **Soft-Booked → Filled**: a candidate is hard-booked for the full hours or allocation; **Partially Filled** when only part is booked.
- **Open or Soft-Booked → Cancelled**: the need goes away (scope change, work lost); its soft bookings are released.
- **Open → Expired**: the start date passes unfilled; the project manager re-raises or cancels it.

Filled, Cancelled, and Expired are terminal.

## Operations

- open
- propose-candidate
- soft-book
- hard-book
- release
- cancel

## Integrity rules

1. A hard booking is made only for an Approved or Active Project whose Engagement is Contracted or has an approved at-risk start; work not yet won is booked soft only.
2. A Worker's hard-booked hours in a week do not exceed their capacity (standard weekly hours less holidays and approved absence) unless a resource manager overrides it, with a recorded reason; soft bookings may exceed capacity.
3. A candidate is booked only if they hold each required Skill at the required proficiency and, where the Skill requires certification, a valid [Qualification](../worker/qualification.md) (see [Worker Skill](../worker/worker-skill.md) rule 1).
4. When one candidate is hard-booked, the competing soft bookings for the same request are released.
5. Soft bookings for unsigned work are released when the work is lost or its Probability falls to zero.
6. Unless the Project is open for time entry by any Professional, a Time Entry is accepted only from a Worker with a hard-booked Assignment on the Project covering the work date.
