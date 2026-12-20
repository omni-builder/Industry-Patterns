---
type: entity
title: "Patient"
---

# Patient

Subject: [Health Care](../README.md). ABE: [Patient](README.md).

Specializes: [Party Role](../../party/party/party-role.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A Person acting as the subject or recipient of health care.

Logical attributes: Patient Identifier (medical record number per organization); Patient Status; Legal Name; Preferred Name; Date of Birth; Administrative Sex; Gender Identity (where collected); Preferred Language and Interpreter Need; Deceased Indicator; Deceased Date; Primary Contact reference; Guarantor reference; Identity Confidence (verified, unverified, provisional); Merged Into reference.

### In industries

- **Patient** (Physical Therapy): Usually registered from a referral or a self-referral with the Patient's insurance cards and photo identification; employer, adjuster and attorney contacts are added for work-injury and auto cases.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#patient) | Patient |
| HL7 FHIR (standard) | Patient |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Person](../../party/party/person.md) | performs role of | Patient | 1:M over time | [health-care](../../../../industry-patterns/health-care.md) |
| Patient | has | [Patient Identifier](../../information/external-identifier/external-identifier.md) | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| Patient | relates to | [Related Person](related-person.md) | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| Patient | participates in | [Encounter](../encounter/encounter.md) | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Medical Case](../encounter/medical-case.md) | concerns | Patient | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| Patient | has | [Condition](../observation/condition.md) | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Coverage](../../coverage/coverage/health-coverage.md) | covers | Patient | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Episode of Care](../encounter/episode-of-care.md) | concerns | Patient | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Care Plan](../care-plan/care-plan.md) | concerns | Patient | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Consent](../../information/consent/consent.md) | given by | Patient | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Audit Event](../../information/consent/audit-event.md) | records access or action upon | Patient | M:0..1 | [health-care](../../../../industry-patterns/health-care.md) |
| Patient | has | [Therapy Episode](../encounter/episode-of-care.md) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

- **Provisional → Active**: an emergency or unidentified Patient ("Unknown Male 4") is identified and the provisional record is completed or merged into an existing one.
- **Active → Inactive**: no care for the period the organization sets; reactivated on the next registration.
- **Active → Deceased**: a date of death is recorded from a trusted source; terminal for scheduling and statements, while the record is retained.
- **Active → Merged**: the record is found to duplicate another and is merged into the surviving record; it is kept, read-only, pointing to the survivor. **Merged → Active** only by an unmerge.
- **Any → Entered in Error**: the record never represented a real person (a test or mistaken registration); terminal.

## Operations

- register
- search
- update-demographics
- reconcile-identity
- merge
- unmerge
- record-related-person
- record-death

## Integrity rules

1. Every identifier assigned to a Patient keeps its issuer, source and effective dates; identity changes never overwrite history ([patient-identity-must-be-traceable](../rules/patient-identity-must-be-traceable.md)).
2. Registration searches for possible matches on name, date of birth, sex, address, phone and identifiers before creating a record; a candidate above the matching threshold the organization sets must be reviewed, not bypassed.
3. A merge keeps the surviving record's identifier and moves every encounter, order, result, document, coverage, account and claim of the merged record to it, recording what moved; the merged record's identifiers become alternate identifiers of the survivor.
4. A merge is refused while the two records have overlapping inpatient stays, different recorded dates of death, or either is under a legal hold; these go to identity review.
5. An unmerge restores exactly what the merge moved and what was added to the merged record's history since, and notifies every recipient that received merged data.
6. Access to a Patient's record is limited to its purpose ([minimum-necessary-access](../rules/minimum-necessary-access.md)) and recorded ([protected-access-must-be-audited](../rules/protected-access-must-be-audited.md)).
