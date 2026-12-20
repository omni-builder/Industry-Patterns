---
type: entity
title: "Encounter"
---

# Encounter

Subject: [Health Care](../README.md). ABE: [Encounter](README.md).

Specializes: [Service Event](../../work/service-event/service-event.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A bounded interaction in which care is assessed, discussed, delivered, or documented.

Logical attributes: Encounter Identifier; Encounter Class (ambulatory, emergency, inpatient, observation, home health, virtual); Encounter Type; Encounter Status; Patient; Start Date/Time; End Date/Time; Service Provider Organization; Location; Place of Service; Participants and their roles (attending, rendering, supervising, referring); Episodes of Care; Reasons; Diagnoses with role (admission, billing, discharge) and rank; Priority; Disposition.

Examples: office visit, emergency visit, inpatient stay, telehealth visit, home visit, or asynchronous consultation.

Specializations: [Therapy Visit](therapy-visit.md) (one physical therapy date of service and the billable units derived from it).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#encounter) | Encounter |
| HL7 FHIR (standard) | Encounter |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Appointment](../../scheduling/appointment/appointment.md) | may result in | Encounter | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| [Patient](../patient/patient.md) | participates in | Encounter | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Provider](../health-care-organization/provider.md) | participates in | Encounter | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Episode of Care](episode-of-care.md) | groups | Encounter | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| Encounter | records | [Observation](../observation/observation.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| Encounter | records | [Diagnosis](../observation/diagnosis.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| Encounter | records | [Procedure](../observation/procedure.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| Encounter | records | [Clinical Note](../../document/evidence/note.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| Encounter | takes place at | [Location](../../location/geographic-location/geographic-location.md) | M:0..1 | [health-care](../../../../industry-patterns/health-care.md) |
| Encounter | is provided by | [Health Care Organization](../health-care-organization/health-care-organization.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Service Delivery](../../fulfillment/fulfillment/fulfillment.md) | occurs within | Encounter | M:0..1 | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

- **Planned → Arrived**: the Patient checks in for the Appointment, or a walk-in or emergency Patient is registered.
- **Arrived → In Progress**: the first Provider begins care; for a virtual visit, when both parties join.
- **In Progress → On Hold** and back: care is suspended (the Patient leaves the room for imaging, a transfer is awaited).
- **In Progress → Completed**: the Provider records the disposition and the end time. Completed is terminal for care; documentation may still be finished and corrected by amendment.
- **Planned or Arrived → Cancelled**: the Patient leaves before being seen or the visit is cancelled; terminal.
- **Any → Entered in Error**: the Encounter was recorded for the wrong Patient or never happened; it is kept, excluded from care and billing, and its evidence is moved or voided with provenance; terminal.

## Operations

- start
- add-participant
- record-evidence
- complete
- correct
- mark-entered-in-error

## Integrity rules

1. The end time cannot precede the start time ([encounter-end-cannot-precede-start](../rules/encounter-end-cannot-precede-start.md)).
2. An Encounter concerns exactly one Patient; moving it to another Patient is done by marking it entered in error or by a patient merge, never by editing the Patient reference.
3. An Encounter cannot be completed without a disposition and at least one reason or diagnosis; a billable Encounter also needs a rendering Provider active in a [Practitioner Role](../health-care-organization/practitioner-role.md) for the service provider organization and Location on the service date ([provider-must-act-within-active-scope](../rules/provider-must-act-within-active-scope.md)).
4. Diagnoses on an Encounter carry a role and a rank; exactly one has rank 1 for each role used (the principal diagnosis for billing).
5. Finalized evidence recorded in the Encounter is corrected by amendment ([finalized-records-preserve-history](../rules/finalized-records-preserve-history.md)).
6. An Encounter entered in error cannot produce charges; charges already billed from it are reversed and the claim voided or replaced.
