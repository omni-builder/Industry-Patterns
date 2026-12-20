---
type: entity
title: "Therapy Plan of Care"
---

# Therapy Plan of Care

Subject: [Health Care](../README.md). ABE: [Care Plan](README.md).

Specializes: [Care Plan](care-plan.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Plan of Care (Physical Therapy).

## Definition and detail

The plan a therapist establishes after evaluating a Patient, for one [Episode of Care](../encounter/episode-of-care.md): treatment diagnoses, long-term goals, and the type, amount, frequency and duration of therapy. Where the Payer requires it (Medicare Part B and the payers that follow it), a physician or non-physician practitioner certifies it for a period, and only visits within a certified period are billable. The same shape serves occupational therapy and speech-language pathology.

Logical attributes: Plan Identifier; Episode of Care; Version; Status; Establishing Therapist; Treatment Diagnoses; Long-Term Goals; Planned Intervention Types; Frequency; Duration; Plan Start Date; Plan End Date; Certification Period Start; Certification Period End; Certifying Practitioner and NPI; Certification Signed Date; Delayed Certification Reason; Recertification Due Date; Progress Reporting Period Start; Treatment Days in Progress Reporting Period; Change Significance (minor or significant); Previous Version reference.

### In industries

- **Plan of Care** (Physical Therapy): Its certification is recorded as an [Approval](../../case/decision/approval.md) (*Plan Approval or Certification*) by the certifying practitioner. Short-term goals, intervention details and home-program changes are revised by the therapist without recertification; changes to long-term goals, added intervention types, or frequency or duration beyond the certified plan are significant and need recertification.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#plan-of-care) | Plan of Care |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Therapy Episode](../encounter/episode-of-care.md) | governed by | Plan of Care | 1:0..M versions | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Plan of Care | contains | [Therapy Goal](care-goal.md) | 1:1..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Plan of Care | contains | [Treatment Plan Item](planned-activity.md) | 1:1..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Plan of Care | receives | [Plan Approval or Certification](../../case/decision/approval.md) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Plan of Care | requires | [Progress Report](../../document/evidence/note.md) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Therapy Visit](../encounter/therapy-visit.md) | is furnished under | Plan of Care | M:1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

- **Draft → Established**: the therapist signs the plan after the initial evaluation; the certification period and the first progress reporting period start on the evaluation date.
- **Established → Certified**: the certifying practitioner signs and dates the plan. For Medicare it is timely when signed within 30 days of the initial evaluation; later, it is a delayed certification and carries the reason for the delay.
- **Certified → Recertification Due**: at the end of the certification period, which never exceeds 90 calendar days, at the plan end date if earlier, or when a significant change is made.
- **Recertification Due → Certified**: the practitioner certifies a new version; its period starts the day after the previous period ends.
- **Established or Certified → Revised**: the therapist signs a minor change as a new version without recertification.
- **Any → Discontinued**: the Episode of Care is finished or the Patient transfers; terminal. A replaced version becomes **Superseded**; terminal.

## Operations

- establish
- certify
- record-delayed-certification
- revise
- recertify
- record-progress-report
- discontinue

## Integrity rules

1. A plan cannot be established without treatment diagnoses, at least one measurable long-term goal, and the type, amount, frequency and duration of therapy.
2. When the Payer requires certification, claims for visits under the plan are held until the plan is certified; a certification signed more than 30 days after the initial evaluation is accepted only with a delayed-certification reason.
3. A visit dated after the certification period end, or after a significant change that is not yet recertified, produces no billable charge for that Payer until recertification is signed.
4. Exactly one version is in force on any date; each [Therapy Visit](../encounter/therapy-visit.md) references the version in force on its date of service, and replaced versions are kept.
5. When Medicare progress reporting applies, a progress report written by a physical therapist (not an assistant) is due at least once every 10 treatment days of the progress reporting period; the visit that would be the 11th treatment day without one is flagged and the report must be completed at or before that visit. A report starts a new progress reporting period.
6. Goals on the plan are [Care Goals](care-goal.md) with a baseline and a target; a long-term goal cannot be marked met without a measurement compared with its baseline.
