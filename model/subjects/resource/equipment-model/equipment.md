---
type: entity
title: "Equipment"
---

# Equipment

Subject: [Resources and Assets](../README.md).

Also known as: Crane Asset (Crane Rental), Equipment (Equipment Service), Test Equipment (Equipment Service), Machine Asset (Manufacturing), Tool (Manufacturing).

## Definition and detail

An individually identified physical item, such as a machine, vehicle, device, or tool, that performs work. It may be owned by the provider, by a customer, or by another party; it is an instance of an [Equipment Model](equipment-model.md) and keeps its own identity, location, condition, and service history.

Logical attributes: Equipment Identifier; Serial Number; Equipment Model; Owner; Ownership Type; Operator; Installed At Site; Equipment Status; Current Location; Commissioned Date; Meters; Certification Status; Retired Date.

Owner, operator, and the party billed for its service are separate roles: a leasing company may own a machine that a customer operates at a third party's site, and the service is billed to whoever the work order names. Accumulated use is counted by its [Equipment Meters](equipment-meter.md). A manufactured unit that is installed and serviced keeps the serial identity of its [Serialized Unit](../inventory-item/serialized-unit.md).

### In industries

- **Crane Asset** (Crane Rental): An individually controlled fleet asset of the rental provider (a crane or support unit) that is reserved, dispatched, and rented. Attributes: Asset Identifier; Fleet Number; Serial Number; Equipment Model; Ownership Type; Asset Status; Home Branch; Current Location; Commissioned Date; Meter Reading; Certification Status. Asset Status records condition (serviceable, inspection due, out of service, quarantined, retired) and custody (in yard, in transit, on site); it is never "Reserved": availability is derived from [Reservations](../../scheduling/reservation/reservation.md#integrity-rules).
- **Equipment** (Equipment Service): A customer's installed item that the provider services, identified by serial number, instance of one Equipment Model, owned by one party, operated by another where they differ, and installed at a service [Site](../../location/site/site.md). It carries the installed base: service history, meters, warranty and contract entitlements, and the agreements under which it was sold or leased. Attributes: Equipment Identifier; Serial Number; Equipment Model; Equipment Category; Owner; Operator; Installed At Site; Installation Date; Warranty Start Date; Equipment Status; Meters; Parent Equipment (for a component installed in a larger unit).
- **Test Equipment** (Equipment Service): A meter, gauge, analyzer, or calibration tool a technician uses to diagnose and verify work; readings taken with it are valid only while its calibration is current. Attributes: Equipment Identifier; Serial Number; Equipment Model; Assigned Technician or Branch; Calibration Due; Equipment Status.
- **Machine Asset** (Manufacturing): An individual production machine, line, cell, device, or equipment asset. Attributes: Asset Identifier; Asset Number; Asset Type; Model; Serial Number; Status; Work Center; Commissioned Date; Meter Reading.
- **Tool** (Manufacturing): A controlled die, fixture, mold, gauge, cutter, program, or other production aid. Attributes: Tool Identifier; Tool Type; Tool Number; Revision; Status; Current Location; Life Limit; Usage Count; Calibration Due.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#fleet-and-configurations) | Crane Asset |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#customers-and-installed-equipment) | Equipment |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#plants-and-production-resources) | Machine Asset |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#plants-and-production-resources) | Tool |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#technicians-and-skills) | Test Equipment (Enterprise) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Work Center](../../production/work-center/work-center.md) | contains | Machine Asset | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Nonconformance](../../quality/quality-plan/nonconformance.md) | concerns | Machine Asset | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Customer](../../party/party/customer.md) | owns | Equipment | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Customer](../../party/party/customer.md) | operates | Equipment | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Equipment | is installed at | [Service Site](../../location/site/site.md) | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Equipment | is an instance of | [Equipment Model](equipment-model.md) | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Equipment | has | [Equipment Meter](equipment-meter.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Equipment | is identified by | [Serialized Unit](../inventory-item/serialized-unit.md) | 1:0..1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Equipment Agreement](../../agreement/agreement/agreement.md) | covers | Equipment | M:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Warranty or Service Entitlement](../../agreement/agreement/warranty-or-service-entitlement.md) | covers | Equipment | M:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Service Work Order](../../work/work-effort/service-work-order.md) | services | Equipment | M:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Registered → In Service**: the item is commissioned or installed and may be used, assigned, or serviced.
- **In Service → Out of Service**: a breakdown, a failed inspection, an expired certification, or a blocking maintenance condition is recorded, with its reason.
- **Out of Service → In Service**: the responsible person records the release decision after the condition is cleared.
- **In Service or Out of Service → Retired**: the item is scrapped, sold out of the fleet, or no longer serviced. Terminal.

Ownership, operator, and site changes are effective-dated facts on the item, not statuses.

## Operations

- register
- commission
- transfer-ownership
- relocate
- take-out-of-service
- return-to-service
- retire

## Integrity rules

1. A serial number is unique within its manufacturer and Equipment Model; registering a duplicate is refused.
2. Equipment that has service, usage, or agreement history is never deleted; it is retired.
3. Ownership changes only by a recorded transfer with an effective date and its cause (a sale [Agreement](../../agreement/agreement/agreement.md) activated, a lease ended, a documented transfer); the previous owners stay on record.
4. Equipment that is Out of Service, has an overdue regulated [Maintenance Requirement](maintenance-requirement.md), or lacks a required current certification cannot be assigned, reserved, dispatched, or scheduled for work that depends on it until it is returned to service.
5. Installation at a site is effective-dated; relocating the item ends the previous installation on the same date, so the item is installed at no more than one site at a time.
