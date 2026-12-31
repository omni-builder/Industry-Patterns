---
type: entity
title: "Schedule"
---

# Schedule

Subject: [Scheduling and Reservations](../README.md).

Also known as: Schedule (Health Care), Production Schedule (Manufacturing), Schedule (Travel), Provider Schedule (Physical Therapy).

## Definition and detail

A planned, effective-dated pattern of time for a resource, service, facility, or location: when it is available to be booked, when work is planned to run on it, or when a service operates. The dated slots, runs, or departures it governs are recorded separately.

Logical attributes: Schedule Identifier; Schedule Type; Effective From; Effective Through; Time Zone; Capacity; Schedule Status.

### In industries

- **Schedule** (Health Care): The planned availability of a Provider, service, or Location, from which appointment slots are offered and against which Appointments are booked.
- **Production Schedule** (Manufacturing): A time-phased commitment or proposal for manufacturing work. Attributes: Schedule Identifier; Schedule Type; Period; Facility; Status; Frozen Horizon; Planned Quantity.
- **Schedule** (Travel): A governed pattern of planned Service Instances. Attributes: Schedule Identifier; Schedule Type; Operating Days; Start Time; End Time; Time Zone; Effective From; Effective Through; Schedule Status.
- **Business Day Calendar** (Financial Services): The days and cut-off times on which an institution, a currency's payment system, or a market processes business, with the date-adjustment conventions for non-business days: see [Business Day Calendar](../../accounts/financial-institution/business-day-calendar.md).
- **Provider Schedule** (Physical Therapy): A therapist's working template by location, with slot lengths by appointment type (evaluation commonly 45 to 60 minutes, follow-up 30 to 60) and blocks for documentation. Medicare timed codes need one-on-one contact, so overlapping Patients in one slot are billed as group therapy or not at all; the schedule records whether a slot allows overlap. See [Provider Schedule](../../../../industry-patterns/physical-therapy-clinic.md#scheduling-and-attendance).

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/service-scheduling.md](../../../../modeling-patterns/service-scheduling.md#schedule) | Schedule |
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#scheduling-and-access) | Schedule |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#planning) | Production Schedule |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#services-schedules-and-availability) | Schedule |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#scheduling-and-attendance) | Provider Schedule |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Schedule | allocates availability for | Provider, Service, or Location (review) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| Schedule | generates or governs | [Service Instance](../../travel/scheduled-service/scheduled-service.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

- **Draft → Published**: the schedule is approved for booking or for planning from its effective date.
- **Published → Superseded**: a revised schedule for the same resource and type is published; terminal for this version.
- **Published → Withdrawn**: the resource, service, or location stops operating; terminal.

## Operations

- define
- publish
- revise
- block-time
- withdraw

## Integrity rules

1. A resource, service, or location has at most one published schedule of a given type in force on any date.
2. Revising or blocking time on a published schedule does not cancel existing bookings or reservations silently: those that fall outside the revised availability are listed for rebooking and their holders told.
3. Times are stated in the schedule's time zone; a daylight-saving change does not shorten or lengthen a booked period.
