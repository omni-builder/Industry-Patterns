---
type: entity
title: "Site"
---

# Site

Subject: [Locations and Sites](../README.md).

Also known as: Service Site (Service Management), Job Site (Crane Rental), Service Location (Telecommunications).

## Definition and detail

An identifiable location where work or services are planned or delivered. The service site is not necessarily owned by the customer, nor is it the customer's billing address.

Logical attributes: Site Identifier; Site Name; Site Type; Address or Coordinates; Geographic Location; Jurisdiction; Access Instructions; Operating Hours; Site Contact; Site Status.

A Site references a canonical [Geographic Location](../geographic-location/geographic-location.md) and may refer to facilities or spaces. Customers and responsible parties relate to it through roles; service requests, service plans, and visits reference it. Equipment installed at the site keeps its own identity and service history.

### In industries

- **Job Site** (Crane Rental): A physical location where equipment is delivered, assembled, operated, stored, or removed. Its jurisdiction decides which permits, operator certifications, and inspection rules apply; the conditions for setting up a crane are recorded on the [Site Survey](site-assessment.md), not on the site. Attributes: Site Identifier; Site Name; Address or Coordinates; Site Type; Access Window; Operating Hours; Site Contact; Controlling Contractor; Jurisdiction; Status.
- **Service Location** (Telecommunications): A physical, geographic, virtual, or logical place where service is delivered or terminated. Attributes: Location Identifier; Location Type; Address or Coordinates; Premises; Building; Floor; Room; Coverage Zone; Validation Status.
- **Service Site** (Equipment Service): Where a customer's equipment is installed and serviced: the address, access instructions and hours, site contact, safety requirements, and the service territory it falls in; the customer billed may be another party. Attributes: Site Identifier; Site Name; Address or Coordinates; Territory; Access Instructions; Access Hours; Site Contact; Safety Requirements; Time Zone.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#customers-and-job-sites) | Job Site |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#service-qualification) | Service Location |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#customers-and-installed-equipment) | Service Site (Standard) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Lift Request](../../request/request/service-request.md) | concerns | Job Site | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Equipment](../../resource/equipment-model/equipment.md) | is installed at | Service Site | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Proposed → Active**: the address or coordinates are verified and the site may be used for orders and visits.
- **Active → Inactive → Active**: work at the site is paused (a project between phases, a seasonal site).
- **Active or Inactive → Closed**: no further work will be done there; history stays attached; terminal.

## Operations

- register
- verify-location
- update-access
- deactivate
- close

## Integrity rules

1. A Site is never assumed to be the customer's billing address; an order or visit names its site explicitly.
2. A change of occupant, owner, or customer role at a site does not move or remove the service history recorded there.
3. A Site used for regulated work records its jurisdiction, because permits, certifications, and inspection rules are decided by it.
4. A closed Site cannot be named on a new order, reservation, or visit.
