---
type: capability
title: "Care Delivery"
description: "Assess the Patient, order and deliver services, record clinical evidence, and reach meaningful outcomes."
tags: [health-care, canonical-model, capability]
---

# Care Delivery

## Purpose

Assess the Patient, order and deliver services, record clinical evidence, and reach meaningful outcomes.

## Scope

Encounters, conditions, observations, service requests, service delivery, and clinical documentation; for therapy, the initial evaluation with its complexity and baselines, and treatment visits with timed minutes, derived units and assistant supervision.

## Actors / Roles

- [patient](../roles/patient.md)
- [provider](../roles/provider.md)
- [related-person](../roles/related-person.md)

## Entities

- [encounter](../encounter/encounter.md)
- [condition](../observation/condition.md)
- [observation](../observation/observation.md)
- [health-care-service-request](../../request/request/health-care-service-request.md)
- [service-delivery](../../fulfillment/fulfillment/fulfillment.md)
- [therapy-visit](../encounter/therapy-visit.md)
- [procedure](../observation/procedure.md)

## Use Cases

- [conduct-encounter](../use-cases/conduct-encounter.md)
- [record-observation](../use-cases/record-observation.md)
- [order-service](../use-cases/order-service.md)
- [complete-service-delivery](../use-cases/complete-service-delivery.md)
- [conduct-initial-evaluation](../use-cases/conduct-initial-evaluation.md)
- [record-therapy-visit](../use-cases/record-therapy-visit.md)

## Rules

- [provider-must-act-within-active-scope](../rules/provider-must-act-within-active-scope.md)
- [finalized-records-preserve-history](../rules/finalized-records-preserve-history.md)
- [service-delivery-must-trace-to-request-or-plan](../rules/service-delivery-must-trace-to-request-or-plan.md)
- [observation-requires-subject-time-source](../rules/observation-requires-subject-time-source.md)
- [encounter-end-cannot-precede-start](../rules/encounter-end-cannot-precede-start.md)

## Relationships to other capabilities

Uses Access and Scheduling; contributes to Care Coordination and Revenue Cycle.
