---
type: use-case
title: "Schedule Appointment"
description: "Book, reschedule or cancel a Patient's visit with an eligible Provider, room and time, respecting availability, referral and authorization limits, and the appointment policy."
tags: [health-care, canonical-model, use-case]
---

# Schedule Appointment

## Goal

The Patient gets a time with a Provider who can deliver the service, in a place that is open, within what the referral and authorization allow, and knows what to bring and what it may cost.

## Actors

[Scheduler](../roles/scheduler.md) (primary); Patient or [Related Person](../roles/related-person.md) (or self-scheduling online); Provider (owner of the schedule).

## Trigger

A Patient asks for a visit; a referral or order is received; a plan of care sets a visit frequency; a visit must be moved or cancelled.

## Preconditions

The Patient is registered; the service, the Provider schedules and the appointment types are set up.

## Input

Service or appointment type; preferred Provider, location and times; referral or order; coverage.

## Context

Appointment types fix the duration and the resources (a new evaluation is longer than a follow-up). For therapy, a plan of care sets the visit frequency (for example twice a week for six weeks), so the scheduler books a series; authorization and referral visit limits make visits beyond them unbillable. Cancellation and no-show policies set the notice required and any fee, and no-show rates of 10–20 % drive overbooking rules.

## Flow

1. The scheduler records the request with the service, reason and preferences ([Appointment.request](../../scheduling/appointment/appointment.md#operations)).
2. The system offers slots from Providers whose role and payer enrollment allow the service and who are available, in a location open at that time. *Rules:* [appointment-must-respect-availability](../rules/appointment-must-respect-availability.md); [provider-must-act-within-active-scope](../rules/provider-must-act-within-active-scope.md); [service-location-must-be-operational](../rules/service-location-must-be-operational.md).
3. The system shows the visits remaining on the referral and authorization and flags slots beyond them or past their end date. *Rules:* [Eligibility Verification](../../coverage/coverage/eligibility-verification.md#integrity-rules) rule 5; [Prior Authorization](../../case/decision/prior-authorization.md#integrity-rules) rule 4.
4. The Patient chooses; the appointment, or series, is booked under the appointment policy in force ([Appointment.book](../../scheduling/appointment/appointment.md#operations)). *Rules:* [Appointment](../../scheduling/appointment/appointment.md#integrity-rules) rules 1 and 2.
5. The Patient receives the confirmation, the preparation and arrival instructions, and the estimate when one is due (a good-faith estimate for self-pay or uninsured Patients); reminders are scheduled.

## Alternatives / Conditions

- 2a. No eligible slot in the period needed: the Patient is put on a wait list, or offered another Provider or location.
- 3a. No authorization yet: the first visit is booked only if the Payer exempts it, and later visits are held pending [Request Prior Authorization](request-prior-authorization.md).
- 4a. Reschedule: the appointment is moved, keeping its history ([Appointment.reschedule](../../scheduling/appointment/appointment.md#operations)).
- 4b. Cancel: the reason and the notice given are recorded and the policy's late-cancellation outcome applied ([Appointment.cancel](../../scheduling/appointment/appointment.md#operations)).
- 4c. The Patient does not arrive: the appointment is marked no-show and the policy applied; for a therapy episode repeated no-shows are flagged to the therapist ([Appointment.mark-no-show](../../scheduling/appointment/appointment.md#operations)).
- 5a. A self-pay or uninsured Patient books three or more business days ahead: a good-faith estimate is due within the No Surprises Act time limits.

## Outcome

A booked appointment, or series, that the Patient can attend and the clinic can bill.

## Output

Appointment or series; confirmation and reminders; estimate.

## Postconditions

Provider and room capacity are consumed; authorization and referral visits remaining are visible against the booked series.

## Related Use Cases

[Register Patient](register-patient.md) precedes it; [Check In Patient](check-in-patient.md) follows; [Verify Eligibility and Benefits](verify-eligibility-and-benefits.md) runs before the visit.

## Invoked Entity Operations

[Appointment.request](../../scheduling/appointment/appointment.md#operations); [Appointment.book](../../scheduling/appointment/appointment.md#operations); [Appointment.reschedule](../../scheduling/appointment/appointment.md#operations); [Appointment.cancel](../../scheduling/appointment/appointment.md#operations); [Appointment.mark-no-show](../../scheduling/appointment/appointment.md#operations)

## Role definitions

- [Patient](../roles/patient.md)
- [Related Person](../roles/related-person.md)
- [Scheduler](../roles/scheduler.md)
- [Provider](../roles/provider.md)
