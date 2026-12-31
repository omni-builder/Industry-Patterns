---
type: entity
title: "Condition"
---

# Condition

Subject: [Health Care](../README.md).

Also known as: Presenting Concern (Physical Therapy).

## Definition and detail

A health concern, problem, disease, symptom, or other condition associated with a Patient, followed over time on the Patient's problem list or as the concern an encounter or episode addresses.

Logical attributes: Condition Identifier; Condition Code (with code system and version); Category (problem-list item, encounter diagnosis, health concern); Clinical Status; Verification Status; Patient; Onset Date; Abatement Date; Severity; Body Site and Laterality; Recorded Date; Recorder; Asserter.

### In industries

- **Presenting Concern** (Physical Therapy): The reason the Patient seeks therapy and its effect on function (for example right knee pain after total knee arthroplasty, with onset or surgery date); it is the condition the Therapy Episode addresses. The medical diagnosis from the referral and the therapist's treatment diagnosis are both recorded as Diagnoses against it.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#encounters-and-clinical-documentation) | Condition |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#evaluation-and-outcome-measures) | Presenting Concern |
| HL7 FHIR (standard) | Condition |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Patient](../patient/patient.md) | has | Condition | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Diagnosis](diagnosis.md) | may assert | Condition | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Episode of Care](../encounter/episode-of-care.md) | addresses | Condition | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Care Plan](../care-plan/care-plan.md) | addresses | Condition | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Therapy Episode](../encounter/episode-of-care.md) | concerns | Presenting Concern | 1:1..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

Clinical status and verification status are two independent dimensions; a condition carries one value of each at any time.

- **Clinical status**: active → recurrence or relapse → active; active → inactive → remission → resolved. Resolved records the abatement date. A resolved condition that returns moves to recurrence, not to a new record, when it is the same problem.
- **Verification status**: unconfirmed → provisional or differential → confirmed; any → refuted (it was considered and ruled out); any → entered in error (recorded for the wrong Patient or never true). Refuted and entered in error are terminal and the condition is no longer shown as a current problem, though it is kept.

## Operations

- record
- verify
- refute
- update-clinical-status
- resolve
- mark-entered-in-error

## Integrity rules

1. Every condition identifies its asserter or source, recorded date and both statuses ([clinical-assertion-requires-provenance](../rules/clinical-assertion-requires-provenance.md)); a condition received from another organization is recorded with its source and unconfirmed until a local Provider verifies it.
2. A condition with verification status refuted or entered in error cannot have clinical status active and cannot be addressed by an active Care Plan or Episode of Care.
3. A resolved condition requires an abatement date not earlier than its onset date.
