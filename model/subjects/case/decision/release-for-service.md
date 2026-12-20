---
type: entity
title: "Release for Service"
---

# Release for Service

Subject: [Cases and Decisions](../README.md). ABE: [Decision](README.md).

Specializes: [Decision](decision.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Release for Service (Crane Rental).

## Definition and detail

A [Decision](decision.md) by an authorized Party that a specific item of Equipment, in a stated configuration, may be put into or returned to service for a stated scope and period, based on its current inspection, certification, and maintenance evidence. Withdrawing the release takes the equipment out of service.

Logical attributes: Release Identifier; Release Status; Equipment; Configuration; Scope; Released At; Released By; Releaser's Qualification; Valid Through; Conditions or Restrictions; Inspections Relied On; Withdrawn At; Withdrawal Reason.

### In industries

- **Release for Service** (Crane Rental): The decision that a crane, as assembled and configured at the site or in the yard, may be used. It relies on an inspection program; under US rules for construction cranes (OSHA 1926.1412 and 1926.1413, with ASME B30.5 for mobile cranes) that program is: a **shift inspection** by a competent person before each shift; a **monthly** inspection, documented; an **annual** comprehensive inspection by a qualified person; a **post-assembly** inspection by a qualified person each time the crane is assembled, before first use; an inspection after any repair or adjustment of a safety device or load-bearing part; and wire rope inspections on the same shift, monthly, and annual cadence. A load test is required after repair or modification of load-bearing parts where the manufacturer or a qualified person requires it, and annually by a third-party certifier where the jurisdiction or the customer's site rules require it. Attributes: Job Order; Fleet Number; Configuration (boom, jib, counterweight, reeving); Annual Inspection Due; Load Test Certificate Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#release-for-service) | Release for Service |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Release for Service | applies to | [Crane Asset](../../resource/equipment-model/equipment.md) | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Release for Service | applies to | [Crane Configuration](../../resource/equipment-model/equipment-configuration.md) | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Release for Service | relies on | [Inspection](../../quality/quality-plan/inspection.md) | M:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |

## Lifecycle

- **Requested → Released**: the releaser confirms the required inspections are current and no blocking finding is open.
- **Requested → Refused**: a condition in the rules below is not met; the refusal lists what is missing.
- **Released → Restricted**: the equipment may be used only within stated limits (for example a reduced chart or a disabled function) until a finding is corrected.
- **Released or Restricted → Expired**: Valid Through passes (the end of the shift, or the earliest inspection due date); terminal.
- **Released or Restricted → Withdrawn**: a defect, overload, incident, or configuration change takes the equipment out of service; terminal. A new release needs new inspection evidence.

## Operations

- request
- grant
- refuse
- restrict
- withdraw
- expire

## Integrity rules

1. A release is refused while any [Inspection Finding](../../quality/quality-plan/inspection-finding.md) on the equipment or its configuration is open and classed as blocking.
2. A release is refused while any inspection the equipment's inspection program requires is past due, or its certification has expired, on any date within the release period; Valid Through cannot be later than the earliest due date.
3. Only a Party holding the qualification the inspection program names for that release (a competent or qualified person) may grant it; a release by anyone else is not valid.
4. A release covers one configuration. Reassembly or a change of boom length, jib, counterweight, or reeving ends it; a new release follows the post-change inspection.
5. An incident involving the equipment, an overload, or a reported safety defect withdraws the release at once; the equipment may not be used, rented, or put on rent until a new release is granted on inspection evidence dated after the event.
