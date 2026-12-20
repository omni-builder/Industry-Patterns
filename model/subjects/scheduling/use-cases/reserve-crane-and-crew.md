---
type: use-case
title: "Reserve Crane and Crew"
description: "Hold a suitable crane, its components, and a qualified crew for a job, tentatively against a quote and firmly against an executed agreement."
tags: [crane-rental, canonical-model, use-case]
---

# Reserve Crane and Crew

## Goal

Secure a crane that meets the job's requirements, the components and support units its configuration needs, and an operator and rigging crew qualified for it, for the whole period the job takes them away from other work, without double-booking any of them.

## Actors

Dispatcher (primary); Sales Representative; Fleet Manager.

## Trigger

A Lift Request is qualified (tentative hold) or a Rental Agreement is executed (confirmation).

## Preconditions

The demand has Resource Requirements with dates, including travel, assembly, and dismantling days.

## Input

Demand and Resource Requirements; candidate cranes by class and branch; components; crew roster with qualifications.

## Context

Resource planning. A crane holds many future reservations; whether it is free on a date is derived from them, its working calendar, and its out-of-service periods.

## Flow

1. List candidate cranes whose model and configuration meet the requirement and whose derived availability covers the full reserved period ([Reservation](../reservation/reservation.md#integrity-rules) rules 4 and 5).
2. Exclude units whose release for service or annual inspection will lapse during the period, or that are due for scheduled maintenance in it ([Release for Service](../../case/decision/release-for-service.md#integrity-rules) rule 2).
3. Hold the chosen crane and its components tentatively, with the quote's expiry as the hold's expiry — [Reservation.hold](../reservation/reservation.md#operations). Enforces Reservation rules 2 and 3.
4. When the agreement is executed, confirm the reservation — [Reservation.confirm](../reservation/reservation.md#operations). Enforces Reservation rule 1; holders of overlapping tentative holds are told.
5. Book the rental line against the confirmed unit or its class — [Rental Agreement Line.book](../../agreement/agreement/rental-agreement-line.md#operations), then [Rental Agreement Line.assign-unit](../../agreement/agreement/rental-agreement-line.md#operations).
6. For operated rental and managed lifts, propose the operator, oiler, riggers, and signal person, checking each person's certification or qualification for the crane type and capacity on each work date and the hours their labor agreement allows — [Assignment.propose](../../work/work-effort/assignment.md#operations).
7. Confirm the crew assignments — [Assignment.confirm](../../work/work-effort/assignment.md#operations).
8. Mark the demand Scheduled — [Demand.schedule](../demand/demand.md#operations).

## Alternatives / Conditions

1. **No own unit available** (step 1): offer a larger crane at the requested rate with the customer's agreement, or cross-hire one: a hire-in Rental Agreement with another rental company, linked line to line ([Rental Agreement Line](../../agreement/agreement/rental-agreement-line.md#integrity-rules) rule 8; [Rental Agreement](../../agreement/agreement/rental-agreement.md#integrity-rules) rule 8).
2. **Confirmation conflicts with another confirmed booking** (step 4): refused by Reservation rule 1; choose another unit — [Reservation.substitute](../reservation/reservation.md#operations) — that meets every hard requirement (Reservation rule 6).
3. **Tentative hold expires** (step 3): the hold lapses — [Reservation.expire](../reservation/reservation.md#operations) — and the sales representative is told.
4. **Customer moves the dates** (any step): extend or move the reservation — [Reservation.extend](../reservation/reservation.md#operations) — subject to rule 1; a move outside the quote validity needs a revised quote.
5. **No qualified operator** (step 6): the job cannot be confirmed as operated; offer bare rental only if the customer has certified operators of its own.
6. **Job cancelled**: cancel the reservations — [Reservation.cancel](../reservation/reservation.md#operations) — and the demand — [Demand.cancel](../demand/demand.md#operations) — which releases every hold (Demand rule 3).

## Outcome

The crane, components, and crew are confirmed for the job, or the gap is known and a substitute or cross-hire is under way.

## Output

Confirmed reservations; booked rental lines with assigned units; confirmed crew assignments.

## Postconditions

Availability of each reserved unit reflects the job for the whole reserved period; no unit is confirmed twice for one period.

## Related Use Cases

Follows [Submit Lift Request](submit-lift-request.md) and [Build and Accept Rental Quote](../../agreement/use-cases/build-and-accept-rental-quote.md); followed by [Approve Lift Plan](../../document/use-cases/approve-lift-plan.md).

## Invoked Entity Operations

[Reservation.hold](../reservation/reservation.md#operations); [Reservation.confirm](../reservation/reservation.md#operations); [Reservation.substitute](../reservation/reservation.md#operations); [Reservation.expire](../reservation/reservation.md#operations); [Reservation.extend](../reservation/reservation.md#operations); [Reservation.cancel](../reservation/reservation.md#operations); [Rental Agreement Line.book](../../agreement/agreement/rental-agreement-line.md#operations); [Rental Agreement Line.assign-unit](../../agreement/agreement/rental-agreement-line.md#operations); [Assignment.propose](../../work/work-effort/assignment.md#operations); [Assignment.confirm](../../work/work-effort/assignment.md#operations); [Demand.schedule](../demand/demand.md#operations); [Demand.cancel](../demand/demand.md#operations)

## Role definitions

- [Dispatcher, Crane Operator, Rigger, Signal Person](../../../../industry-patterns/behavior/crane-rental.md#actors-and-roles)
