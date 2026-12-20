---
type: entity
title: "Procedure"
---

# Procedure

Subject: [Health Care](../README.md). ABE: [Observation](README.md).

Also known as: Intervention Delivery (Physical Therapy).

## Definition and detail

A clinical intervention or diagnostic action actually performed for a Patient, by a performer, at a time.

Logical attributes: Procedure Identifier; Procedure Code (code system and version: CPT/HCPCS, ICD-10-PCS, SNOMED CT); Procedure Status; Patient; Encounter; Performed Start; Performed End; Performer and role; Location; Body Site and Laterality; Reason; Based-On Request; Outcome; Complication.

### In industries

- **Intervention Delivery** (Physical Therapy): One therapeutic intervention performed in a [Therapy Visit](../encounter/therapy-visit.md) (therapeutic exercise, manual therapy, neuromuscular re-education, gait training, modality), with its service code, the minutes of direct one-on-one time, who performed it (therapist or assistant), its parameters (sets, repetitions, load, settings) and the Patient's response. Its minutes feed the visit's unit calculation; it does not itself carry billable units. A timed intervention counts only direct one-on-one time; time the Patient spends unattended on equipment is not timed minutes. Attributes: Intervention Delivery Identifier; Intervention Definition; Service Code; Timed or Untimed; Minutes; Performed By; Parameters; Patient Response; Goals supported.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#procedure) | Procedure |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#intervention-delivery) | Intervention Delivery |
| HL7 FHIR (standard) | Procedure |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Encounter](../encounter/encounter.md) | records | Procedure | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| [Service Request](../../request/request/health-care-service-request.md) | is basis for | Procedure | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| [Therapy Visit](../encounter/therapy-visit.md) | contains | Intervention Delivery | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Intervention Delivery | instantiates | [Intervention Definition](../../../../industry-patterns/physical-therapy-clinic.md#concepts-applications-typically-add) | M:1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Intervention Delivery | supports | [Therapy Goal](../care-plan/care-goal.md) | M:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

- **Preparation → In Progress → Completed**; **In Progress → Stopped** (abandoned part-way, with reason and the part performed); **Preparation → Not Done** (with reason); **Any → Entered in Error**. Completed, Stopped, Not Done and Entered in Error are terminal; a completed procedure's documentation is corrected by amendment.

## Operations

- prepare
- perform
- complete
- stop
- record-not-done
- correct

## Integrity rules

1. A completed procedure identifies its performer, start and end (or performed date), code and Patient; its performer must act within an active scope that includes the procedure ([provider-must-act-within-active-scope](../rules/provider-must-act-within-active-scope.md)).
2. A procedure marked not done or stopped records the reason; a not-done procedure produces no charge, and a stopped one is billed only for the part performed where the code allows it.
