---
type: entity
title: "Appointment"
---

# Appointment

Subject: [Scheduling and Reservations](../README.md). ABE: [Appointment](README.md).

Also known as: Service Appointment (Scheduling), Appointment (Health Care), Therapy Appointment (Physical Therapy).

## Definition and detail

A planned, time-bound commitment to provide one or more services to a customer or recipient at an agreed time, consuming the availability of the providers, facilities, and equipment it needs. It references the party served, the service offering, an optional service site, and the resource assignments it requires. It is distinct from the [Service Event](../../work/service-event/service-event.md) that records what was actually delivered.

Logical attributes: Appointment Identifier; Appointment Type; Appointment Status; Service; Recipient; Scheduled Start; Scheduled End; Location; Priority; Reason; Channel; Cancellation Reason.

### In industries

- **Appointment** (Health Care): A planned allocation of time and resources for a Patient to receive or discuss care, with the Patient, Provider, Location and other participants; it may result in Encounters. Health care names the statuses as FHIR does: *proposed* and *pending* (Requested), *booked* (Confirmed), *arrived* and *checked-in*, *fulfilled* (Completed), *cancelled*, *no-show*, *waitlist*. Arrival is a status of its own because check-in work (identity, coverage, copayment, forms) happens between arrival (**Confirmed → Arrived**) and the start of care; a Patient with no suitable slot can be **Waitlisted** before confirmation. Rules: an appointment for a service that needs a referral or prior authorization under the Patient's coverage is flagged when booked without one, and the flag is cleared or overridden with a reason before check-in; a no-show or late-cancellation fee may be charged to the Patient only under a written policy applied the same way to all patients, and is never billed to Medicare or Medicaid (Medicaid programs generally prohibit charging their enrollees for missed appointments). Attributes: Appointment Identifier; Appointment Type; Appointment Status; Scheduled Start; Scheduled End; Priority; Reason; Channel; Referral; Service Request; Cancellation Reason; Cancelled By; Cancellation Notice (hours before start).
- **Therapy Appointment** (Physical Therapy): One treatment slot in a series booked to the plan-of-care frequency (for example 2 visits a week for 6 weeks). A late cancellation (inside the notice period the clinic sets, commonly 24 hours) and a no-show are recorded as [Attendance Events](attendance-event.md); repeated ones can lead to administrative discharge under the clinic's attendance policy. Attributes: Appointment Identifier; Series reference; Visit Type; Therapist; Treatment Area or Resource; Scheduled Start; Scheduled End; Status; Cancellation Reason; Notice Hours.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#appointment) | Appointment |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#therapy-appointment) | Therapy Appointment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Appointment | includes | [Appointment Participant](../../party/party/party-role.md) | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| Appointment | may result in | [Encounter](../../care/encounter/encounter.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| Therapy Appointment | may result in | [Therapy Visit](../../care/encounter/therapy-visit.md) | 1:0..1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

- **Requested → Confirmed**: the provider accepts the booking against available capacity.
- **Requested or Confirmed → Cancelled**: the recipient or provider cancels; terminal.
- **Confirmed → Completed**: the service is delivered, recorded by a Service Event; terminal.
- **Confirmed → No-Show**: the recipient does not attend; terminal.
- A reschedule keeps the Appointment and its history; it does not create a new Appointment.

## Operations

- request
- book
- reschedule
- cancel
- check-in
- mark-no-show

## Integrity rules

1. An Appointment's resource assignments cannot consume capacity beyond the published [Availability](../../resource/resource/availability.md) of those resources; a booking that would exceed it is refused.
2. Booking, deposit, cancellation, and no-show conditions are those of the [Appointment Policy](appointment-policy.md) version in force when the Appointment was booked.

## Rules

Health Care rule pages:

- [appointment-must-respect-availability](../../care/rules/appointment-must-respect-availability.md)
