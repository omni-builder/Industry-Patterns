---
type: industry-behavior
title: "Physical Therapy Clinic: behavior"
description: "The roles, relationships, lifecycles, business events and baseline rules of physical therapy clinic, linking to the definitions in the model."
---

# Physical Therapy Clinic Model Pattern: business definitions

This page is the overview of the physical therapy relationships, lifecycles, events and rules. The detail lives on the concept pages linked from each section; the [industry pattern](../physical-therapy-clinic.md) supplies context, variants, selection guidance, and modeling questions. Everything in the [Health Care overview](health-care.md) applies as well. Applications select and specialize these requirements and define their own architecture.

Relationships retain their source expressions and original cardinalities; consult [the manifest](../../model/model.json) and [semantic review](../../model/integration-review.md) before interpreting unresolved compound endpoints. Lifecycle descriptions are business guidance, not implementation state machines.

## Actors and roles

| Role | Meaning |
|---|---|
| Patient | Person receiving physical therapy evaluation or treatment. |
| Physical Therapist | Licensed Provider accountable for evaluation, the plan of care, progress reports, discharge, and supervision of assistants. |
| Physical Therapist Assistant | Provider delivering treatment under a therapist's plan and the supervision level the Payer and state require; cannot evaluate, write the plan or progress reports. |
| Therapy Aide | Support staff; time is not billable as skilled therapy. |
| Referring or Certifying Practitioner | Physician or non-physician practitioner who refers the Patient and, for Medicare, certifies the plan of care. |
| Front-Desk and Billing Staff | Register Patients, verify benefits, track authorizations, collect copayments, bill and post. |
| Caregiver or Representative | Party supporting the Patient or acting under legal authority. |
| Payer | Party adjudicating or funding covered services. |
| Guarantor | Party responsible for amounts not paid by a Payer. |
| Employer, Adjuster or Case Manager | Party coordinating workers' compensation, auto or disability-related care and authorizing it. |
| Interpreter | Party supporting accessible communication. |

Rule: Person, Patient, Provider, employee, application user, and billing Party are distinct roles. One Party may perform several roles, and every clinical role must be supported by active credentials, organization context, scope, and effective dates.

## Relationship model

| Source | Relationship | Target | Cardinality |
|---|---|---|---|
| Physical Therapy Clinic | operates | Clinic Location | 1:M |
| Therapy Provider | receives | Provider Assignment | 1:M |
| Patient | has | Therapy Episode | 1:0..M |
| Referral | may initiate | Therapy Episode | 1:0..M |
| Therapy Episode | concerns | Presenting Concern | 1:1..M |
| Therapy Episode | has | Precaution or Contraindication | 1:0..M |
| Therapy Episode | has | Functional Limitation | 1:0..M |
| Therapy Episode | begins with | Therapy Evaluation | 1:1..M |
| Therapy Evaluation | records | Clinical Finding | 1:0..M |
| Therapy Evaluation | produces | Therapy Assessment | 1:1..M |
| Therapy Episode | has | Outcome Measure Result | 1:0..M |
| Therapy Episode | governed by | Plan of Care | 1:0..M versions |
| Plan of Care | contains | Therapy Goal | 1:1..M |
| Therapy Goal | receives | Goal Progress | 1:0..M |
| Plan of Care | contains | Treatment Plan Item | 1:1..M |
| Plan of Care | receives | Plan Approval or Certification | 1:0..M |
| Plan of Care | requires | Progress Report | 1:0..M |
| Therapy Appointment | may result in | Therapy Visit | 1:0..1 |
| Therapy Episode | contains | Therapy Visit | 1:1..M |
| Therapy Visit | is furnished under | Plan of Care | M:1 |
| Therapy Visit | has | Visit Note | 1:1..M versions |
| Therapy Visit | contains | Intervention Delivery | 1:0..M |
| Intervention Delivery | instantiates | Intervention Definition | M:1 |
| Intervention Delivery | supports | Therapy Goal | M:M |
| Therapy Visit | consumes | Therapy Authorization | M:0..1 |
| Therapy Visit | produces | Therapy Charge | 1:0..M |
| Home Exercise Program | contains | Exercise Prescription | 1:M |
| Exercise Prescription | references | Exercise Definition | M:1 |
| Therapy Episode | has | Home Exercise Program | 1:0..M versions |
| Home Exercise Program | receives | Home Program Activity | 1:M |
| Therapy Episode | concludes with | Discharge Summary | 1:0..1 |
| Eligibility Verification | evaluates | Coverage | M:1 |
| Claim | contains | Claim Line | 1:M |
| Claim Line | references | Therapy Charge | M:M |
| Claim | receives | Adjudication | 1:0..M |
| Remittance Advice | explains | Payment | 1:0..1 |
| Patient Invoice | is settled by | Payment | 1:0..M |

Billable units are decided on the [Therapy Visit](../../model/subjects/care/encounter/therapy-visit.md), not on each Intervention Delivery: under the Medicare total-time (8-minute) rule the timed minutes of the whole date of service determine the units, so charges are produced by the visit. A Therapy Appointment results in at most one Therapy Visit, a narrowing of the health-care rule that an Appointment may result in several Encounters.

```mermaid
erDiagram
    PATIENT ||--o{ THERAPY_EPISODE : has
    REFERRAL ||--o{ THERAPY_EPISODE : initiates
    THERAPY_EPISODE ||--|{ THERAPY_VISIT : contains
    THERAPY_EPISODE ||--o{ PLAN_OF_CARE : governed_by
    PLAN_OF_CARE ||--|{ THERAPY_GOAL : contains
    PLAN_OF_CARE ||--o{ CERTIFICATION : receives
    PLAN_OF_CARE ||--o{ PROGRESS_REPORT : requires
    THERAPY_VISIT }o--|| PLAN_OF_CARE : furnished_under
    THERAPY_VISIT ||--o{ INTERVENTION_DELIVERY : contains
    THERAPY_VISIT ||--|{ VISIT_NOTE : documents
    THERAPY_VISIT }o--o| THERAPY_AUTHORIZATION : consumes
    THERAPY_VISIT ||--o{ THERAPY_CHARGE : produces
    THERAPY_EPISODE ||--o{ OUTCOME_MEASURE_RESULT : measures
    THERAPY_EPISODE ||--o{ HOME_EXERCISE_PROGRAM : prescribes
    HOME_EXERCISE_PROGRAM ||--o{ EXERCISE_PRESCRIPTION : contains
    THERAPY_EPISODE ||--o| DISCHARGE_SUMMARY : concludes
    CLAIM ||--o{ CLAIM_LINE : contains
    CLAIM_LINE }o--o{ THERAPY_CHARGE : references
```

## Lifecycle models

| Concept | Lifecycle in brief |
|---|---|
| [Referral](../../model/subjects/care/care-plan/referral.md#lifecycle) | Received → Under Review ⇄ More Information Required → Accepted → Fulfilled → Expired; Declined; Redirected. |
| Patient intake ([Application](../../model/subjects/request/request/application.md)) | Started → In Progress → Ready for Review → Complete; On Hold; Withdrawn. |
| [Therapy Authorization](../../model/subjects/case/decision/prior-authorization.md#lifecycle) | Requested ⇄ Pended → Approved or Partially Approved → Exhausted or Expired; Denied → peer-to-peer or Appeal; an extension is a new request. |
| [Therapy Episode](../../model/subjects/care/encounter/episode-of-care.md#lifecycle) | Planned → Active ⇄ On Hold → Finished (discharge with reason) → reopened within the period the clinic sets. |
| [Plan of Care](../../model/subjects/care/care-plan/therapy-plan-of-care.md#lifecycle) | Draft → Established → Certified → Recertification Due → Certified (new version); Revised; Discontinued; Superseded. |
| [Therapy Goal](../../model/subjects/care/care-plan/care-goal.md#lifecycle) | Lifecycle status (Proposed → Active → Completed or Cancelled) and achievement status (improving, no change, achieved, not achieved) are separate. |
| [Therapy Appointment](../../model/subjects/scheduling/appointment/appointment.md#lifecycle) | Requested → Confirmed → Arrived → Completed; Cancelled (late cancellation recorded as an Attendance Event); No-Show. |
| [Therapy Visit](../../model/subjects/care/encounter/therapy-visit.md#lifecycle) | Planned → In Progress → Documentation Pending → Signed → Co-signed; Amended; Cancelled; Interrupted. |
| Visit note ([Note](../../model/subjects/document/evidence/note.md)) | Draft → Signed; corrected by amendment or superseding version, never edited after signing. |
| Discharge | The finish transition of the Therapy Episode, with reason, discharge measures and a discharge summary. |

## Business events

- Referral Received, Accepted, Declined, Expired, or Fulfilled
- Patient Intake Started or Completed
- Eligibility and Therapy Benefits Verified
- Authorization Requested, Approved, Denied, Extended, Exhausted, or Expired; Authorization Alert Raised
- Appointment Requested, Booked, Confirmed, Rescheduled, Cancelled, Late-Cancelled, or Missed
- Patient Arrived; Copayment Collected
- Initial Evaluation Signed (with complexity) or Amended
- Precaution or Contraindication Identified or Lifted
- Plan of Care Established, Certified, Delayed-Certified, Revised, Recertified, or Discontinued
- Therapy Goal Activated, Progressed, Met, Not Met, or Discontinued
- Therapy Visit Started, Signed, Co-signed, or Amended; Units Derived
- Intervention Delivered
- Home Exercise Program Issued or Revised
- Outcome Measure Recorded
- Progress Report Due or Completed
- KX Threshold Reached; Advance Beneficiary Notice Signed
- Adverse Event Recorded or Escalated
- Patient Placed on Hold, Transferred, or Discharged
- Charge Created, Corrected, or Voided
- Claim Submitted, Rejected, Adjudicated, Denied, or Appealed
- Remittance Posted; Patient Invoice Issued
- Payment Received, Reversed, or Allocated
- Clinical Record Accessed, Disclosed, Signed, or Amended

## Baseline business and integrity rules

Each rule is stated on the concept it governs; this list is the overview.

1. A Therapy Episode identifies the Patient, clinic, presenting concern, managing therapist, start date, and access basis; a direct-access episode stops at the state's limit without a referral ([Episode of Care](../../model/subjects/care/encounter/episode-of-care.md#in-industries)).
2. A Provider may evaluate, treat, delegate, supervise, or sign only within an active role, credential, organization, jurisdiction, and scope ([Provider](../../model/subjects/care/health-care-organization/provider.md#integrity-rules)).
3. Referral requirements are evaluated independently from payer authorization, plan certification and clinical need ([Referral](../../model/subjects/care/care-plan/referral.md#integrity-rules)).
4. An initial evaluation precedes treatment and records its complexity; re-evaluation is billed only on a change in condition ([Therapy Visit](../../model/subjects/care/encounter/therapy-visit.md#integrity-rules), rule 3).
5. A plan of care states diagnoses, long-term goals, type, amount, frequency and duration; one version is in force per date; certification for Medicare within 30 days or delayed with a reason, recertification at 90 days or on significant change ([Therapy Plan of Care](../../model/subjects/care/care-plan/therapy-plan-of-care.md#integrity-rules)).
6. Each Therapy Goal has a baseline, a target and a date, and changes status only on a measurement ([Care Goal](../../model/subjects/care/care-plan/care-goal.md#integrity-rules)).
7. A Therapy Appointment is a plan; a Therapy Visit records actual care. Billing never relies on Appointment status ([Therapy Visit](../../model/subjects/care/encounter/therapy-visit.md#integrity-rules), rule 7).
8. Units for timed services are derived from the visit's total timed minutes under the Payer's rule (CMS total-time rule or per-code rule), with the evidence kept; untimed services are one unit ([Therapy Visit](../../model/subjects/care/encounter/therapy-visit.md#integrity-rules), rules 1–2).
9. Assistant-furnished services carry CQ above the 10 % threshold and need the required supervision ([Therapy Visit](../../model/subjects/care/encounter/therapy-visit.md#integrity-rules), rules 4–5).
10. Progress reports by the therapist at least every 10 treatment days where Medicare rules apply ([Therapy Plan of Care](../../model/subjects/care/care-plan/therapy-plan-of-care.md#integrity-rules), rule 5).
11. Outcome measure results keep instrument, version, respondent and score, and change is judged against the instrument's MCID ([Observation](../../model/subjects/care/observation/observation.md#integrity-rules)).
12. Each signed visit consumes its authorization; services beyond the remaining quantity or dates are refused for that Payer unless an extension, a financial agreement or another payer applies ([Prior Authorization](../../model/subjects/case/decision/prior-authorization.md#integrity-rules)).
13. Lines carry GP; KX above the Medicare therapy threshold with documented necessity; GA only with a signed ABN ([Claim Line](../../model/subjects/coverage/coverage/claim-line.md#integrity-rules)).
14. A precaution, contraindication, red flag, or adverse event requiring escalation prevents incompatible treatment until reviewed ([concepts applications typically add](../physical-therapy-clinic.md#concepts-applications-typically-add)).
15. Signed clinical notes are immutable; corrections are attributed amendments; a change in units after billing is a replacement claim ([Therapy Visit](../../model/subjects/care/encounter/therapy-visit.md#integrity-rules), rule 8).
16. No-show and late-cancellation fees follow a written policy for all patients and are never billed to Medicare or Medicaid ([Appointment](../../model/subjects/scheduling/appointment/appointment.md#in-industries)).
17. Discharge records reason, functional status, goal outcomes, remaining limitations, home program and follow-up ([Discharge Therapy Episode](../../model/subjects/care/use-cases/discharge-therapy-episode.md)).
18. Patient information access and disclosure follow the [Health Care rules](health-care.md#baseline-business-and-integrity-rules).
