---
type: capability
title: "Care Coordination"
description: "Coordinate multi-step and multi-participant care over Episodes, Cases, and Care Plans."
tags: [health-care, canonical-model, capability]
---

# Care Coordination

## Purpose

Coordinate multi-step and multi-participant care over Episodes, Cases, and Care Plans.

## Scope

Episodes, managed cases, care teams, goals, planned activities, follow-up, and transitions; for therapy, plan-of-care certification and recertification, progress reporting every 10 treatment days, and discharge with final outcomes.

## Actors / Roles

- [patient](../roles/patient.md)
- [care-coordinator](../roles/care-coordinator.md)
- [provider](../roles/provider.md)
- [related-person](../roles/related-person.md)

## Entities

- [episode-of-care](../encounter/episode-of-care.md)
- [medical-case](../encounter/medical-case.md)
- [care-plan](../care-plan/care-plan.md)
- [therapy-plan-of-care](../care-plan/therapy-plan-of-care.md)
- [care-goal](../care-plan/care-goal.md)
- [referral](../care-plan/referral.md)
- [health-care-service-request](../../request/request/health-care-service-request.md)
- [service-delivery](../../fulfillment/fulfillment/fulfillment.md)

## Use Cases

- [create-care-plan](../use-cases/create-care-plan.md)
- [coordinate-medical-case](../use-cases/coordinate-medical-case.md)
- [certify-plan-of-care](../use-cases/certify-plan-of-care.md)
- [report-therapy-progress](../use-cases/report-therapy-progress.md)
- [discharge-therapy-episode](../use-cases/discharge-therapy-episode.md)

## Rules

- [care-plan-must-identify-accountable-provider](../rules/care-plan-must-identify-accountable-provider.md)
- [case-resolution-requires-evidence](../rules/case-resolution-requires-evidence.md)
- [episode-must-concern-one-patient](../rules/episode-must-concern-one-patient.md)

## Relationships to other capabilities

Coordinates Care Delivery and may depend on Authorization.
