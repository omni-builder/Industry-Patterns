---
type: entity
title: "Facility"
---

# Facility

Subject: [Locations and Sites](../README.md). ABE: [Facility](README.md).

Also known as: Facility (Health Care), Manufacturing Facility (Manufacturing).

## Definition and detail

A physical or virtual place that an organization operates for a business purpose, such as a plant, warehouse, depot, office, clinic, or hospital. It contains the more specific Locations, Buildings, and Spaces where activity takes place.

Logical attributes: Facility Identifier; Facility Name; Facility Type; Facility Status; Operator Organization reference; Address; Time Zone; Contact reference.

### In industries

- **Facility** (Health Care): A physical or virtual environment operated for care delivery by a Health Care Organization. It contains Locations and hosts Appointments, Encounters, and Service Deliveries.
- **Manufacturing Facility** (Manufacturing): A plant, factory, workshop, laboratory, or contract-manufacturing location. Attributes: Facility Identifier; Facility Name; Facility Type; Status; Time Zone; Address; Operating Calendar.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#facility) | Facility |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#manufacturing-facility) | Manufacturing Facility |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Health Care Organization](../../care/health-care-organization/health-care-organization.md) | operates | Facility | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| Facility | contains | [Location](../geographic-location/geographic-location.md) | 1:M recursive | [health-care](../../../../industry-patterns/health-care.md) |

## Operations

- register
- activate
- suspend
- add-location

## Lifecycle

- **Planned → Active**: the facility opens for operation.
- **Active → Suspended**: operation is paused; no new activity is scheduled there.
- **Suspended → Active**: operation resumes.
- **Active or Suspended → Closed**: the facility stops operating; terminal.

## Rules

Health Care rule pages:

- [service-location-must-be-operational](../../care/rules/service-location-must-be-operational.md)
