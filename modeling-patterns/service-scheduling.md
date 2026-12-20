---
type: modeling-pattern
title: "Recurring Service and Scheduling"
description: "Recurring service demand matched to constrained people, teams, places and equipment."
---

# Recurring Service and Constraint-Based Scheduling Pattern

## Purpose

This pattern models businesses that repeatedly or on demand fulfill service needs by matching demand to constrained resources. It applies across health care, field service, equipment maintenance, inspections, home services, facilities, room reservations, transportation, and other service operations.

The stable abstraction is not an appointment calendar. It is a configurable resource-allocation model:

```text
Service Need / Request / Plan
        ↓
      Demand
        ↓
    Scheduling
        ↓
  Feasible Assignment
        ↓
   Service Event
        ↓
      Outcome
```

## Recognition signals

Consider this pattern when requirements include several of the following:

- services occur repeatedly on a cadence, according to a trigger, or on demand;
- demand must be matched against limited resource supply;
- a valid assignment depends on time, capability, location, capacity, equipment, team composition, or similar requirements;
- several resources must be available simultaneously;
- users care about backlog, bottlenecks, utilization, missed commitments, or future capacity;
- scheduling rules differ by organization or change over time;
- users need to configure new resource types, requirements, or scheduling policies without changing application code.

Examples include physical therapy visits, chiropractic treatment, lawn mowing, snow removal, equipment service calls, recurring maintenance, inspections, conference-room reservations, home care, and crane service.

## Core concepts

### Service

Canonical concept: [Service](../model/subjects/product/product/service.md).

What is to be delivered (a therapy visit type, a lawn cut, an annual crane inspection); its definition carries the default duration and the requirements every occurrence inherits.

### Service Request

Canonical concept: [Service Request](../model/subjects/request/request/service-request.md).

Demand that arises when the need does: a breakdown call, an ad-hoc booking. It is assessed (urgency, entitlement, feasibility) before it becomes Demand.

### Service Plan

Canonical concept: [Service Plan](../model/subjects/request/request/service-plan.md).

A governing plan that generates Demand over time (twice weekly for six weeks, every 250 operating hours); it stays in force and is paused, changed, or ended, rather than disappearing once appointments exist.

### Demand

Canonical concept: [Demand](../model/subjects/scheduling/demand/demand.md).

The unit the scheduler works on: one occurrence of need with its window, priority, and requirements, whatever created it.

### Resource

Canonical concept: [Resource](../model/subjects/resource/resource/resource.md).

Anything with limited capacity that can be allocated: a person, team, room, vehicle, crane, or device.

### Requirement

Canonical concept: [Requirement](../model/subjects/scheduling/demand/requirement.md).

What a Demand needs from the resources serving it (a skill, a capacity, a room type, a certification), stated as hard or soft.

### Capability

Canonical concept: [Resource Capability](../model/subjects/resource/resource/resource-capability.md).

What a resource can do, with its effective dates and evidence; matching it to Requirements is one of the scheduling constraints.

### Availability

Canonical concept: [Availability](../model/subjects/resource/resource/availability.md).

When a resource can be used, derived from its working schedule less reservations and absences; it is calculated, not set by hand.

### Constraint

Canonical concept: [Constraint](../model/subjects/scheduling/demand/constraint.md).

A business rule a schedule must satisfy (hard) or should prefer (soft): time windows, travel, workload limits, continuity of provider.

### Assignment

Canonical concept: [Assignment](../model/subjects/work/work-effort/assignment.md).

The planned allocation of resources to a Demand, checked against every hard constraint; it is not proof that the service happened.

### Service Event

Canonical concept: [Service Event](../model/subjects/work/service-event/service-event.md).

What actually happened: arrival, start, end, who attended, and the result; it closes the Demand and is the basis for billing and outcome tracking.

### Reservation

Canonical concept: [Reservation](../model/subjects/scheduling/reservation/reservation.md).

A hold on a resource's capacity for a Demand, tentative or confirmed; confirmed reservations are what availability is reduced by, and a resource never carries a status "reserved".

### Schedule

Canonical concept: [Schedule](../model/subjects/scheduling/appointment/schedule.md).

The published working pattern of a resource, service, or location from which availability starts; revising it lists the bookings it displaces instead of cancelling them silently.

## Recurring service

Recurring Service is the demand-generation layer above Scheduling.

```text
Recurring Service Plan
        ↓ generates
      Demand[]
        ↓
    Scheduling
        ↓
    Assignment[]
```

Recurrence may be:

- calendar-based;
- quantity-based;
- condition-based;
- event-triggered.

A recurring plan should remain a governing object rather than disappearing after appointments are created. It may be paused, changed, extended, terminated, or reassessed.

Where continuity matters, a schedule may reserve future capacity through a recurring commitment rather than optimizing every occurrence independently.

## Scheduling as the umbrella pattern

Capability matching is not a separate peer to scheduling. It is one scheduling constraint alongside time, location, capacity, equipment, and team requirements.

The scheduling problem is:

```text
Demand
  +
Resource Supply
  +
Constraints
  ↓
Feasible Assignments
  ↓
Selection / Optimization
  ↓
Schedule
```

Availability and suitability are different dimensions:

- available + suitable -> candidate;
- available + unsuitable -> reject;
- suitable + unavailable -> reject for that period;
- valid + preferred -> stronger candidate.

## Dynamic configuration

Scheduling rules differ by organization and change over time, so they are business data, not fixed facts of the model. The stable concepts are Demand, Resource, Requirement, Constraint, Availability, Reservation, Assignment, Service Event, and Recurrence; each business states its own:

- resource types and capabilities;
- demand types and the requirements each carries;
- constraint rules, marked hard or soft;
- scheduling policies (booking horizon, lead time, overbooking, cancellation);
- preferences and the priority among them.

Examples of configuration-time rules:

- an initial physical therapy evaluation requires 60 minutes;
- shoulder rehabilitation requires an appropriately qualified therapist;
- a treatment may require both a room and a particular device;
- an annual crane inspection requires a certified inspector;
- no technician may exceed a configured daily workload;
- a boardroom request requires capacity for at least twelve people and video conferencing;
- preserve the same provider for a recurring series when possible.

Rules are effective-dated where a change can affect future assignments or must explain past ones.

## AI configuration role

AI should state and evolve the explicit business rules rather than act as an opaque scheduler.

A user may describe operations conversationally. AI translates that description into explicit rules for the business to review.

Example:

> Patients usually attend twice a week. Sports injuries must use a qualified therapist. Some treatments require a private room. Keep the same therapist when possible.

AI may derive:

```text
Resource Types
  Therapist
  Treatment Room

Capabilities
  Sports Injury
  Shoulder Rehabilitation

Constraints
  Therapist must satisfy required capability
  Required room must be available
  All required resources must overlap for session duration

Preferences
  Prefer same therapist
  Prefer stable recurring time
```

Each Assignment should then be explainable: which rules accepted it, rejected the alternatives, or made it preferred.

## Operational questions and measures

Each role in a scheduling operation is judged by a few factors; the measures that matter follow from them, not from the list of concepts. Useful critical-success perspectives include:

- **Flow:** backlog, aging work, urgent unscheduled demand;
- **Bottlenecks:** scarce capabilities, constrained locations, unavailable equipment, congested periods;
- **Capacity:** utilization, idle capacity, overload, future available capacity;
- **Commitments:** on-time fulfillment, missed visits, overdue maintenance, service-level exposure;
- **Schedule quality:** cancellations, rescheduling, continuity, travel inefficiency, instability;
- **Forward risk:** future demand versus supply, emerging capability shortages, recurring commitments that exceed capacity;
- **Economics:** revenue, margin, billable utilization, resource return, maintenance cost, downtime, cash-flow implications where relevant.

Derive measures in this order: role → responsibilities and goals → critical success factors → management questions → [Measures](../model/subjects/measurement/measure/measure.md). Backlog, utilization, bottleneck, capacity shortfall, and schedule risk are derived measures with lineage to the operational records, not concepts of their own.

## Example bindings

### Physical therapy

```text
Service Plan       -> Plan of Care
Demand             -> Required Therapy Visit
Resource           -> Therapist / Room / Equipment
Capability         -> Specialty / Qualification
Assignment         -> Therapy Appointment
Service Event      -> Therapy Visit
Outcome            -> Functional Progress / Discharge
```

### Equipment service and maintenance

See the [Equipment Service and Field Service model pattern](../industry-patterns/equipment-service.md) for the full industry specialization.

```text
Service Request    -> On-Demand Service Request
Service Plan       -> Maintenance / Inspection Plan
Demand             -> Service or Inspection Demand
Resource           -> Technician / Team / Vehicle / Equipment
Capability         -> Skill / Certification
Location           -> Client Site
Assignment         -> Service Assignment
Service Event      -> Service Visit / Inspection
Outcome            -> Repair / Maintenance / Inspection Result
```

### Room reservation

```text
Demand             -> Meeting / Event Need
Resource           -> Room
Capability         -> Capacity / Layout / AV / Accessibility
Availability       -> Reservable Time
Reservation        -> Room Booking
```

### Crane rental

See the [crane rental pattern](../industry-patterns/crane-rental-orchestration.md).

```text
Service Request    -> Lift Request
Demand             -> Job Order and its Resource Requirements
Resource           -> Crane Asset / Component / Operator / Rigger
Capability         -> Capacity Class / Configuration / Operator Certification
Reservation        -> Crane Reservation (tentative against a quote, confirmed against an agreement)
Assignment         -> Crew Assignment
Service Event      -> Lift Activity
```

## Invariants

1. Every Assignment must satisfy all hard constraints effective for that Demand.
2. Every allocated Resource must be available for the required interval and capacity.
3. Resource requirements that must act together must overlap for the entire required interval.
4. Capability and requirement definitions are effective-dated or versioned when their meaning changes over time.
5. Planned Assignment and actual Service Event remain distinct.
6. Recurring plans remain traceable to the Demand occurrences they generate.
7. The origin of Demand remains traceable even when every source feeds the same scheduling process.
8. The rule versions used to produce or validate a schedule are recorded when rule changes matter.
9. Derived operational measures retain lineage to authoritative operational data.
10. Industry-specific terminology specializes the pattern without changing these underlying semantics.
11. Availability is derived from the Schedule, confirmed Reservations, and absences; it is never a status set on the Resource.

## AI recognition and application

When this pattern is recognized, AI should:

1. identify how Demand is created;
2. identify available Resource types;
3. discover scheduling constraints rather than assuming fixed ones;
4. separate hard constraints from preferences;
5. identify simultaneous resource bundles;
6. determine whether recurrence is calendar-, quantity-, condition-, or event-driven;
7. identify each role's critical success factors and the measures that follow;
8. state business-specific rules explicitly, as hard or soft constraints;
9. reuse existing domain concepts before introducing new generic entities;
10. validate the model with representative scheduling scenarios.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Industry lifecycles, events, baseline rules, and variant choices continue to constrain the selected concepts.

| Source term | Canonical concept | Subject |
|---|---|---|
| Service | [Service](../model/subjects/product/product/service.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Service Request | [Service Request](../model/subjects/request/request/service-request.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Service Plan | [Service Plan](../model/subjects/request/request/service-plan.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Demand | [Demand](../model/subjects/scheduling/demand/demand.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Resource | [Resource](../model/subjects/resource/resource/resource.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Requirement | [Requirement](../model/subjects/scheduling/demand/requirement.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Capability | [Resource Capability](../model/subjects/resource/resource/resource-capability.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Availability | [Availability](../model/subjects/resource/resource/availability.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Constraint | [Constraint](../model/subjects/scheduling/demand/constraint.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Assignment | [Assignment](../model/subjects/work/work-effort/assignment.md) | [Work and Projects](../model/subjects/work/README.md) |
| Service Event | [Service Event](../model/subjects/work/service-event/service-event.md) | [Work and Projects](../model/subjects/work/README.md) |
| Reservation | [Reservation](../model/subjects/scheduling/reservation/reservation.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Schedule | [Schedule](../model/subjects/scheduling/appointment/schedule.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
