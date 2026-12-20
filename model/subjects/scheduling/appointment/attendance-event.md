---
type: entity
title: "Attendance Event"
---

# Attendance Event

Subject: [Scheduling and Reservations](../README.md). ABE: [Appointment](README.md).

## Definition and detail

A record of arrival, cancellation, rescheduling, lateness, or failure to attend.

Logical attributes: Attendance Event Identifier; Event Type; Event Time; Appointment; Recorded By; Reason; Notice Duration; Policy Outcome.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#attendance-event) | Attendance Event |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Therapy Appointment](appointment.md) | records | Attendance Event | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
