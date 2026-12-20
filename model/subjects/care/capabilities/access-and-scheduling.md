---
type: capability
title: "Access And Scheduling"
description: "Connect Patient needs with suitable Provider, service, time, channel, and Location availability."
tags: [health-care, canonical-model, capability]
---

# Access And Scheduling

## Purpose

Connect Patient needs with suitable Provider, service, time, channel, and Location availability.

## Scope

Appointment requests, booking (including therapy visit series), rescheduling, cancellation and no-show policy, referral intake, authorization and referral visit limits, arrival with identity, coverage and copayment checks.

## Actors / Roles

- [patient](../roles/patient.md)
- [related-person](../roles/related-person.md)
- [scheduler](../roles/scheduler.md)
- [provider](../roles/provider.md)

## Entities

- [patient](../patient/patient.md)
- [provider](../health-care-organization/provider.md)
- [facility](../../location/facility/facility.md)
- [appointment](../../scheduling/appointment/appointment.md)
- [health-care-service-request](../../request/request/health-care-service-request.md)
- [referral](../care-plan/referral.md)
- [prior-authorization](../../case/decision/prior-authorization.md)

## Use Cases

- [schedule-appointment](../use-cases/schedule-appointment.md)
- [check-in-patient](../use-cases/check-in-patient.md)
- [request-prior-authorization](../use-cases/request-prior-authorization.md)

## Rules

- [appointment-must-respect-availability](../rules/appointment-must-respect-availability.md)
- [minimum-necessary-access](../rules/minimum-necessary-access.md)
- [service-location-must-be-operational](../rules/service-location-must-be-operational.md)
- [provider-must-act-within-active-scope](../rules/provider-must-act-within-active-scope.md)

## Relationships to other capabilities

Precedes Care Delivery and may initiate Care Coordination.
