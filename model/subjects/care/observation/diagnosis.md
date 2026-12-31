---
type: entity
title: "Diagnosis"
---

# Diagnosis

Subject: [Health Care](../README.md).

Also known as: Treatment Diagnosis (Physical Therapy).

## Definition and detail

A Provider's diagnostic assertion made in a particular Encounter, Episode, or Case, in a stated role (why the Patient was seen, what was treated, what is billed) and rank.

Logical attributes: Diagnosis Identifier; Diagnosis Code (code system and version, for example ICD-10-CM in the United States); Diagnosis Role (chief complaint, admission, principal or billing, treatment, discharge, comorbidity); Rank; Diagnosis Status; Present on Admission Indicator (inpatient); Diagnosed Date; Diagnosing Provider; Condition reference; Evidence reference.

Keep the longitudinal Condition separate from the encounter-specific Diagnosis when both meanings are required.

### In industries

- **Diagnosis** (Physical Therapy): Two roles matter: the medical diagnosis from the referral or certifying practitioner, and the therapist's treatment diagnosis (for example "difficulty in walking" or "muscle weakness"). Payers often require the medical diagnosis first on the claim and some do not pay for symptom codes alone.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#encounters-and-clinical-documentation) | Diagnosis |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#evaluation-and-outcome-measures) | Treatment Diagnosis |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Diagnosis | may assert | [Condition](condition.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Encounter](../encounter/encounter.md) | records | Diagnosis | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| [Claim Line](../../coverage/coverage/claim-line.md) | points to | Diagnosis | M:M | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

- **Provisional → Confirmed**, or **Provisional → Ruled Out**; **Any → Entered in Error**. Ruled Out and Entered in Error are terminal. A diagnosis already billed is changed only by correcting the claim.

## Operations

- assert
- confirm
- rule-out
- rank
- mark-entered-in-error

## Integrity rules

1. A diagnosis code must be valid in its code system version on the date of service; a code that is not billable at its level of detail (a category header rather than a complete code) is refused for billing roles.
2. Within one Encounter, exactly one diagnosis holds rank 1 in each role used.
3. A ruled-out diagnosis is never placed on a claim.
