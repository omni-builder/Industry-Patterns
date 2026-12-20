---
type: entity
title: "Schedule"
---

# Schedule

Subject: [Scheduling and Reservations](../README.md). ABE: [Appointment](README.md).

Also known as: Schedule (Health Care), Production Schedule (Manufacturing), Schedule (Travel).

## Definition and detail

A planned, effective-dated pattern of time for a resource, service, facility, or location: when it is available to be booked, when work is planned to run on it, or when a service operates. The dated slots, runs, or departures it governs are recorded separately.

Logical attributes: Schedule Identifier; Schedule Type; Effective From; Effective Through; Time Zone; Capacity; Schedule Status.

### In industries

- **Schedule** (Health Care): The planned availability of a Provider, service, or Location, from which appointment slots are offered and against which Appointments are booked.
- **Production Schedule** (Manufacturing): A time-phased commitment or proposal for manufacturing work. Attributes: Schedule Identifier; Schedule Type; Period; Facility; Status; Frozen Horizon; Planned Quantity.
- **Schedule** (Travel): A governed pattern of planned Service Instances. Attributes: Schedule Identifier; Schedule Type; Operating Days; Start Time; End Time; Time Zone; Effective From; Effective Through; Schedule Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#schedule) | Schedule |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#production-schedule) | Production Schedule |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#schedule) | Schedule |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Schedule | allocates availability for | Provider, Service, or Location (review) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| Schedule | generates or governs | [Service Instance](../../travel/scheduled-service/scheduled-service.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
