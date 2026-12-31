---
type: entity
title: "Facility"
---

# Facility

Subject: [Locations and Sites](../README.md).

Also known as: Facility (Health Care), Manufacturing Facility (Manufacturing), Fulfillment Location (E-Commerce), Clinic Location (Physical Therapy), Warehouse (Wholesale and Distribution).

## Definition and detail

A physical or virtual place that an organization operates for a business purpose, such as a plant, warehouse, depot, office, clinic, or hospital. It contains the more specific Locations, Buildings, and Spaces where activity takes place.

Logical attributes: Facility Identifier; Facility Name; Facility Type; Facility Status; Operator Organization reference; Address; Time Zone; Contact reference.

### In industries

- **Fulfillment Location** (E-Commerce): A warehouse, a store that ships or offers pickup, or a drop-ship supplier from which orders are fulfilled; sourcing chooses among locations by stock, distance, cost, and capacity. Attributes: Location Identifier; Location Type; Address; Ships Indicator; Pickup Indicator; Daily Capacity; Cut-Off Time; Time Zone.
- **Warehouse** (Wholesale and Distribution): a stock-holding site of a legal entity (central warehouse, branch, in-transit location for goods between sites, rejected-goods location), whose storage locations are its [Spaces](space.md); stock is held, reserved, valued, and replenished per warehouse. Attributes: Warehouse Identifier; Warehouse Name; Warehouse Type (stock, in transit, rejected, consignment); Legal Entity; Address; Inventory Ledger Account; Status.
- **Facility** (Health Care): A physical or virtual environment operated for care delivery by a Health Care Organization. It contains Locations and hosts Appointments, Encounters, and Service Deliveries.
- **Manufacturing Facility** (Manufacturing): A plant, factory, workshop, laboratory, or contract-manufacturing location. Attributes: Facility Identifier; Facility Name; Facility Type; Status; Time Zone; Address; Operating Calendar.
- **Clinic Location** (Physical Therapy): A site where the clinic treats Patients (gym, treatment rooms, aquatic pool), with its own address, place-of-service code and, for Medicare, its own enrolled practice location; the claim reports the location where the service was furnished. See [Clinic Location](../../../../industry-patterns/physical-therapy-clinic.md#patients-providers-and-clinic).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#inventory-and-availability) | Fulfillment Location |
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#providers-facilities-and-services) | Facility |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#plants-and-production-resources) | Manufacturing Facility |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#patients-providers-and-clinic) | Clinic Location |
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#warehouses-and-stock) | Warehouse |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Inventory Item](../../resource/inventory-item/inventory-item.md) | is held at | Fulfillment Location | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Fulfillment Order](../../fulfillment/fulfillment/fulfillment-order.md) | is sourced from | Fulfillment Location | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Health Care Organization](../../care/health-care-organization/health-care-organization.md) | operates | Facility | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| Facility | contains | [Location](../geographic-location/geographic-location.md) | 1:M recursive | [health-care](../../../../industry-patterns/health-care.md) |
| Facility | contains | [Work Center](../../production/work-center/work-center.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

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
