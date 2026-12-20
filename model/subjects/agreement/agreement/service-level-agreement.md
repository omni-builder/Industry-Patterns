---
type: entity
title: "Service Level Agreement"
---

# Service Level Agreement

Subject: [Agreements and Entitlements](../README.md). ABE: [Agreement](README.md).

## Definition and detail

A governed commitment, usually a term of a service contract, on how quickly or how reliably a service will be provided: response, arrival, restoration, resolution, or availability targets by priority, the calendar the targets run in, the conditions that pause or exclude them, how performance is measured, and the remedy when it falls short. Each target is applied to a single piece of work by a [Service Level Clock](../../work/work-effort/service-level-clock.md).

Logical attributes: SLA Identifier; SLA Type; Status; Agreement; Service Scope; Targets (target type, priority, duration); Calendar (around the clock, business hours, extended hours); Pause Conditions; Exclusions; Measurement Period; Measurement Rule; Compliance Threshold; Remedy (service credit, penalty); Effective From; Effective Through.

### In industries

- **Service Level Agreement** (Equipment Service): The response and restore commitments of a service contract, for example priority 1: response within 1 hour, technician on site within 4 business hours, restored within 8 business hours; with pauses allowed only while waiting for the customer.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#service-level-agreement) | Service Level Agreement |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#service-level-agreement-standard) | Service Level Agreement (Standard) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Service Level Agreement | sets targets for | [Warranty or Service Entitlement](warranty-or-service-entitlement.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Service Level Clock](../../work/work-effort/service-level-clock.md) | measures against | Service Level Agreement | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Draft → Active**: agreed as part of the contract; clocks started from its effective date use it.
- **Active → Expired**: the end date passes or the contract ends. Terminal.

## Operations

- define
- activate
- measure-period
- expire

## Integrity rules

1. Every target names its target type, the priority it applies to, a duration, and the calendar it runs in.
2. Clocks use the agreement version active when the work was logged; a later change does not alter running or finished clocks.
3. Period compliance is the share of clocks of a target that were Met in the measurement period; when it falls below the compliance threshold the remedy is calculated for that period.
