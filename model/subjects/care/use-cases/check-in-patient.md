---
type: use-case
title: "Check In Patient"
description: "Confirm the Patient's identity, coverage, consents and prerequisites on arrival, collect what is due, and make the Patient ready for care."
tags: [health-care, canonical-model, use-case]
---

# Check In Patient

## Goal

The right Patient is ready for the right visit: identity confirmed, coverage and authorization still valid, required forms signed, copayment collected, and the care team told the Patient has arrived.

## Actors

Front-desk staff ([Scheduler](../roles/scheduler.md)) (primary); Patient or [Related Person](../roles/related-person.md); the Provider's team (notified).

## Trigger

The Patient arrives at the clinic, joins a virtual visit, or completes online pre-check-in.

## Preconditions

An Appointment exists for today, or the walk-in policy applies; the Patient is registered.

## Input

Appointment; photo identification and insurance cards; updated demographics; signatures; payment.

## Context

Check-in is the last point to catch a wrong Patient, a terminated coverage, an expired authorization or a missing signature before care is given and charges are created. Copayments are collected at arrival because collection after the visit drops sharply; the amount comes from the benefits recorded at verification.

## Flow

1. Staff confirm identity with two identifiers (name and date of birth) and, at the first visit of the year or episode, photo identification and cards. *Rules:* [patient-identity-must-be-traceable](../rules/patient-identity-must-be-traceable.md).
2. Staff confirm coverage is still verified for today and nothing has changed; if the last verification is too old, it is repeated ([Health Coverage.verify](../../coverage/coverage/health-coverage.md#operations)). *Rules:* [Eligibility Verification](../../coverage/coverage/eligibility-verification.md#integrity-rules) rule 1; [coverage-must-be-effective-on-service-date](../rules/coverage-must-be-effective-on-service-date.md).
3. Staff confirm prerequisites for the visit: referral and authorization for the service and date, and for therapy the remaining authorized visits. *Rules:* [Prior Authorization](../../case/decision/prior-authorization.md#integrity-rules) rule 3; [Referral](../care-plan/referral.md#integrity-rules) rule 2.
4. Staff obtain the signatures due: consent to treat, notice-of-privacy-practices acknowledgment at the first visit, financial responsibility and assignment of benefits, and an ABN when a Medicare service is expected not to be covered ([Consent.record-decision](../../information/consent/consent.md#operations)).
5. Staff collect the copayment (and any prior balance under the collection policy) and give a receipt; the payment is recorded and allocated to today's visit — [Payment.receive](../../finance/payment/payment.md#operations); [Payment.allocate](../../finance/payment/payment.md#operations) ([Payment](../../finance/payment/payment.md#integrity-rules) rules 1–2).
6. Staff record the arrival ([Appointment.check-in](../../scheduling/appointment/appointment.md#operations)) and the Encounter or Therapy Visit starts when the Provider begins ([Encounter.start](../encounter/encounter.md#operations)).

## Alternatives / Conditions

- 1a. Identity does not match the appointment: the visit is held until resolved; a possible duplicate is sent to [Merge Patient Records](merge-patient-records.md).
- 2a. Coverage now inactive: the Patient is asked for new coverage; otherwise the Patient chooses self-pay with the estimate, or reschedules.
- 3a. Authorization exhausted or expired: the visit proceeds only under the clinic's at-risk policy, a signed financial agreement, or after a same-day extension ([Request Prior Authorization](request-prior-authorization.md) 5a).
- 4a. The Patient refuses to sign the privacy acknowledgment: the refusal and the good-faith effort are recorded; care is not refused for it.
- 5a. The Patient cannot pay the copayment: care is not refused; the amount goes to patient balance under the collection policy.
- 6a. Late arrival beyond the clinic's limit: the visit is rescheduled and recorded as a late cancellation if the policy says so; the Patient is never refused emergency care.
- 6b. Walk-in: an appointment is created at arrival and the flow runs from step 1.

## Outcome

The Patient is checked in and ready for care, or the exception is resolved or routed.

## Output

Arrival time; verified coverage; signed forms; copayment payment; Encounter or Therapy Visit started.

## Postconditions

The Appointment and the Encounter are linked; the copayment is on the account for posting against the visit's charges.

## Related Use Cases

[Schedule Appointment](schedule-appointment.md) and [Verify Eligibility and Benefits](verify-eligibility-and-benefits.md) precede it; [Conduct Encounter](conduct-encounter.md) and [Record Therapy Visit and Derive Billable Units](record-therapy-visit.md) follow.

## Invoked Entity Operations

[Health Coverage.verify](../../coverage/coverage/health-coverage.md#operations); [Consent.record-decision](../../information/consent/consent.md#operations); [Appointment.check-in](../../scheduling/appointment/appointment.md#operations); [Encounter.start](../encounter/encounter.md#operations); [Payment.receive](../../finance/payment/payment.md#operations); [Payment.allocate](../../finance/payment/payment.md#operations)

## Role definitions

- [Patient](../roles/patient.md)
- [Related Person](../roles/related-person.md)
- [Scheduler](../roles/scheduler.md)
