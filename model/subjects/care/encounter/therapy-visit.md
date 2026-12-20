---
type: entity
title: "Therapy Visit"
---

# Therapy Visit

Subject: [Health Care](../README.md). ABE: [Encounter](README.md).

Specializes: [Encounter](encounter.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Therapy Visit (Physical Therapy); Therapy Evaluation (Physical Therapy).

## Definition and detail

One date of service on which a Patient receives physical therapy evaluation or treatment in an [Episode of Care](episode-of-care.md) under a [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md): the interventions performed with their minutes, who performed and supervised them, and the billable units derived from them. An initial evaluation, a re-evaluation and a discharge visit are Therapy Visits of their own type.

Logical attributes: Visit Identifier; Episode of Care; Therapy Plan of Care version; Appointment; Visit Type (initial evaluation; re-evaluation; treatment; discharge); Evaluation Complexity (low, moderate or high; initial evaluations only); Date of Service; Start Time; End Time; Total Treatment Minutes; Treating Provider; Supervising Physical Therapist; Supervision Level (general, direct, personal); Place of Service; Total Timed Minutes; Timed Minutes per Service Code; Assistant Minutes per Service Code; Untimed Services; Unit Calculation Rule and version; Derived Units per Service Code; Treatment Day Number in Progress Reporting Period; Status.

### In industries

- **Therapy Visit** (Physical Therapy): The visit, not the individual intervention, is where billable units are decided. Each intervention performed is a [Procedure](../observation/procedure.md) (*Intervention Delivery*) with its service code and minutes; the visit adds the minutes up, applies the Payer's unit rule, and produces the [Therapy Charges](../../finance/invoice/charge.md). Evaluations are billed by complexity (CPT 97161 low, 97162 moderate, 97163 high) and re-evaluation as 97164.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#therapy-visit) | Therapy Visit |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#therapy-evaluation) | Therapy Evaluation |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Therapy Appointment](../../scheduling/appointment/appointment.md) | may result in | Therapy Visit | 1:0..1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Therapy Episode](episode-of-care.md) | contains | Therapy Visit | 1:1..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Therapy Episode](episode-of-care.md) | begins with | Therapy Evaluation | 1:1..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Evaluation | records | [Clinical Finding](../observation/observation.md) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Evaluation | produces | [Therapy Assessment](../../document/evidence/note.md) | 1:1..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Visit | has | [Visit Note](../../document/evidence/note.md) | 1:1..M versions | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Visit | contains | [Intervention Delivery](../observation/procedure.md) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Visit | is furnished under | [Plan of Care](../care-plan/therapy-plan-of-care.md) | M:1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Visit | consumes | [Therapy Authorization](../../case/decision/prior-authorization.md) | M:0..1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Visit | produces | [Therapy Charge](../../finance/invoice/charge.md) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

- **Planned → In Progress**: the Patient is checked in from the Appointment and treatment starts.
- **In Progress → Documentation Pending**: treatment ends; start and end time are recorded.
- **Documentation Pending → Signed**: the treating provider signs the visit note; minutes are locked, units are derived and charges are created.
- **Signed → Co-signed**: a supervising physical therapist co-signs an assistant's visit where the Payer or state requires it.
- **Signed or Co-signed → Amended**: a late entry or correction creates a new note version with author, time and reason; if minutes or units change, charges are re-derived and a submitted claim is replaced.
- **Planned → Cancelled** (no-show or cancellation; see the Appointment) and **In Progress → Interrupted** (the Patient leaves or an adverse event stops treatment; only the time actually spent is billable). Both terminal.

## Operations

- start
- record-intervention
- derive-units
- sign
- co-sign
- amend
- cancel

## Integrity rules

1. Billable units for timed services are derived from the visit's minutes, not from each intervention record, under the unit rule of the Payer billed. Under the CMS total-time rule (the "8-minute rule"), the total timed minutes of all timed codes on the date of service give the total units: 8–22 minutes 1 unit, 23–37 2 units, 38–52 3 units, 53–67 4 units, and one more unit per further 15 minutes; fewer than 8 total timed minutes give no timed unit. Full 15-minute units go to each code first; the remaining units go to the codes with the most remaining minutes. Under the per-code rule some commercial payers use, each code is assessed alone and needs 8 minutes or more for a unit. Example: 33 minutes of therapeutic exercise and 7 minutes of manual therapy are 3 units under the total-time rule (2 + 1) and 2 units under the per-code rule (2 + 0). The rule, its version, the input minutes and the result are kept with the visit.
2. Untimed services (evaluations and re-evaluations, unattended electrical stimulation, mechanical traction and other supervised modalities) are billed once per visit regardless of time, and their minutes are not counted in the total timed minutes.
3. An initial evaluation records its complexity, supported by the documented history (personal factors and comorbidities), the body systems examined, the clinical presentation and the clinical decision-making. A re-evaluation is billable only for new clinical findings, a significant change in condition, or failure to respond to treatment, not for a routine progress report.
4. Evaluations, re-evaluations, progress reports and the plan of care are performed by a physical therapist. When a physical therapist assistant furnishes more than 10 % of a timed service's minutes on the date, that service's charges carry the CQ modifier, and Medicare pays them at 85 % of the fee schedule.
5. Assistant-furnished treatment requires the supervision level the Payer and state require (Medicare private practice: general supervision; some states require on-site supervision); a visit whose supervision is not satisfied cannot be signed for billing. Time of aides is not billable as skilled therapy.
6. A visit outside the certified period of its [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md) (when certification applies), or beyond the remaining visits or units of the applicable [Prior Authorization](../../case/decision/prior-authorization.md), produces no charge to that Payer unless an Advance Beneficiary Notice, another payer, or a self-pay agreement is on record.
7. A Therapy Visit is one date of service for one Patient and one therapy discipline, and one Therapy Appointment results in at most one Therapy Visit.
8. After signing, minutes and units change only by amendment; when a claim with the visit's charges is already submitted, the change is billed as a replacement claim.
