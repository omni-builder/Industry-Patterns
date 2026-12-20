---
type: entity
title: "Appointment"
---

# Appointment

Subject: [Scheduling and Reservations](../README.md). ABE: [Appointment](README.md).

Also known as: Service Appointment (Scheduling), Appointment (Health Care).

## Definition and detail

A planned, time-bound commitment to provide one or more services to a customer or recipient at an agreed time, consuming the availability of the providers, facilities, and equipment it needs. It references the party served, the service offering, an optional service site, and the resource assignments it requires. It is distinct from the [Service Event](../../work/service-event/service-event.md) that records what was actually delivered.

Logical attributes: Appointment Identifier; Appointment Type; Appointment Status; Service; Recipient; Scheduled Start; Scheduled End; Location; Priority; Reason; Channel; Cancellation Reason.

### In industries

- **Appointment** (Health Care): A planned allocation of time and resources for a Patient to receive or discuss care. It includes the Patient, Provider, Location, and other participants, and may result in Encounters. Its statuses follow FHIR: proposed; booked; arrived; in-progress; fulfilled; waitlisted; no-show; cancelled. Attributes: Appointment Identifier; Appointment Type; Appointment Status; Scheduled Start; Scheduled End; Priority; Reason; Channel; Cancellation Reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#appointment) | Appointment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Appointment | includes | [Appointment Participant](../../party/party/party-role.md) | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| Appointment | may result in | [Encounter](../../care/encounter/encounter.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |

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
