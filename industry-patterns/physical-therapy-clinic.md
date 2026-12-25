---
type: industry-pattern
title: "Physical Therapy Clinic"
description: "Referrals and intake, plans of care, therapy visits and their billing in an outpatient clinic; specializes Health Care."
---

# Physical Therapy Clinic Model Pattern

Domain: [Health Care Clinics](../domains/function-matrix.md#health-care-clinics): the business functions to discover first ([all functions](../business-functions/functions.md)).

## Classification

**Applied industry extension — outside the original industry subject list.**

This pattern specializes the [Health Care model pattern](health-care.md) for outpatient, hospital-based, home-based, and virtual physical therapy clinics. It reuses cross-industry Party, Role, Organization, Location, Scheduling, Agreement, Charge, Payment, Document, Status, and Event concepts, and the health-care concepts for patients, episodes, plans, encounters, coverage and claims.

## Intent

Model a physical therapy clinic that receives referrals or direct-access patients; verifies eligibility and authorization; schedules care; evaluates impairments and functional limitations; establishes and certifies a plan of care with measurable goals; delivers and documents therapeutic interventions; derives billable units; assigns home programs; measures outcomes; bills payers and patients; works remittances and denials; and discharges or transitions the patient safely.

This is a logical business and clinical operations pattern. It is not a clinical-practice guideline, coding standard, interoperability profile, privacy rule, or jurisdiction-specific regulatory model. Where rules come from Medicare Part B outpatient therapy policy (certification, progress reports, the 8-minute rule, the KX threshold, the CQ modifier), the pattern says so: many commercial payers follow them, others set their own, and state practice acts set direct-access and supervision rules.

## Business overview

**Need/Referral → Intake → Eligibility/Authorization → Initial Evaluation → Plan of Care → Certification → Scheduled Visits → Treatment/Exercise → Unit Derivation and Charges → Progress Report → Claim → Remittance/Denial → Discharge/Follow-up**

A Patient enters through a Referral or direct access. Clinic staff register the Patient, collect intake information, identify the referring and treating Providers, verify coverage, therapy benefits and financial responsibility, and determine whether authorization is required. A Physical Therapist performs an Initial Evaluation, records the presenting condition, functional history, precautions, tests, measures, assessment and prognosis, and sets its complexity. The therapist then establishes a Plan of Care with measurable Therapy Goals, planned interventions, frequency and duration; for Medicare and payers that follow it, a physician or non-physician practitioner certifies the plan for up to 90 days.

Appointments organize availability, but each attended treatment date becomes a Therapy Visit. During a Visit, the treating Provider records each intervention actually delivered with its minutes, Patient response, education and any adverse event. When the visit is signed, its timed minutes are converted into billable units under the Payer's rule and Therapy Charges are created. The clinic may issue a Home Exercise Program and track adherence. Progress Reports at least every 10 treatment days compare results with baselines and goals, support recertification and authorization extensions, and lead to continuing, revising, placing on hold, or discharging. Charges are billed on Claims; remittances are posted, denials worked, and the remaining patient responsibility is invoiced.

## Pattern variants

### Simple

Use for a single-location cash-pay clinic or prototype.

Core concepts: Patient; Therapy Provider; Therapy Appointment; Therapy Evaluation; Plan of Care; Therapy Goal; Therapy Visit; Intervention Delivery; Home Exercise Program; Patient Invoice; Payment; Discharge Summary.

### Standard

Use as the default for an operational clinic.

Adds: Physical Therapy Clinic; Clinic Location; Referral; Patient Intake; Therapy Episode; Coverage; Eligibility Verification; Therapy Authorization; Advance Beneficiary Notice; Precaution or Contraindication; Functional Limitation; Clinical Finding; Treatment Diagnosis; Outcome Measure Definition; Outcome Measure Result; Treatment Plan Item; Plan Approval or Certification; Visit Note; Exercise Prescription; Progress Report; Attendance Event; Therapy Charge; Claim; Claim Line; Adjudication; Remittance Advice; Denial; Appeal; Consent and Audit Event (bound in the [Health Care pattern](health-care.md)).

### Enterprise

Use for multi-location groups, hospital departments, home health, occupational health, payer contracts, specialized programs, or integrated care networks.

Adds: Organization Network; Department; Provider Credential; Supervision Arrangement; Therapy Resource and Equipment Schedule; Waitlist; Care Pathway; Program Enrollment; Multidisciplinary Care Team; Referral Network; Payer Contract; Fee Schedule; Authorization Utilization; Utilization Review; Quality Measure; Patient-Reported Outcome; Clinical Registry; Remote Monitoring; Work Injury Case; Legal Case; Data Sharing Agreement; Terminology Mapping. Those without a section below are listed under [Concepts applications typically add](#concepts-applications-typically-add), or are covered by the [Health Care pattern](health-care.md): Fee Schedule and Care Team are bound there; Organization Network, Department, Referral Network (as Organization Network), Payer Contract, Utilization Review (as Utilization Management), Terminology Mapping and Data Sharing Agreement are in its list of concepts applications add; Provider Credential is the licenses and payer enrollments of [Provider](../model/subjects/care/health-care-organization/provider.md).

## Actors and roles

See [canonical actors and roles](behavior/physical-therapy.md#actors-and-roles).

## Organization, provider, and resource concepts

### Physical Therapy Clinic

Canonical concept: [Health Care Organization](../model/subjects/care/health-care-organization/health-care-organization.md) (as Physical Therapy Clinic).

The clinic's setting (private practice, hospital outpatient department, rehabilitation agency) decides which Medicare supervision rules apply and which claim form it bills on.

### Clinic Location

Canonical concept: [Facility](../model/subjects/location/facility/facility.md) (as Clinic Location).

Each location is enrolled with Payers and appears on the claim as the service facility; home visits and telehealth are billed with their own place of service.

### Therapy Provider

Canonical concept: [Provider](../model/subjects/care/health-care-organization/provider.md) (as Therapy Provider).

The discipline matters for every visit: only a physical therapist evaluates, writes the plan and progress reports; an assistant's treatment needs supervision and the CQ modifier; an aide's time is not billable as therapy.

### Provider Assignment

Canonical concept: [Assignment](../model/subjects/work/work-effort/assignment.md) (as Provider Assignment).

Assigning a primary therapist to an episode, and an assistant to treat under that therapist, is what supervision and co-signature rules are checked against.

### Therapy Resource

Canonical concept: [Resource](../model/subjects/resource/resource/resource.md) (as Therapy Resource).

Treatment tables, pools and devices limit how many patients can be booked in the same hour, independently of therapist availability.

## Access, referral, and intake

### Referral

Canonical concept: [Referral](../model/subjects/care/care-plan/referral.md).

A referral may be required by the state (beyond a direct-access limit), by the Payer (gatekeeper plans, often with a visit limit), or by neither; the clinic tracks each requirement separately from the plan-of-care certification.

### Patient Intake

Canonical concept: [Application](../model/subjects/request/request/application.md) (as Patient Intake).

Intake collects history, red-flag screening, insurance cards, consent and financial-responsibility signatures before the evaluation, so that the first visit is not spent on paperwork.

### Intake Response

Canonical concept: [Application Answer](../model/subjects/request/request/application-answer.md) (as Intake Response).

Answers to intake questionnaires (including baseline outcome-measure questionnaires) are kept as the Patient's own report with the date answered.

### Eligibility Verification

Canonical concept: [Eligibility Verification](../model/subjects/coverage/coverage/eligibility-verification.md).

Verify for the physical therapy service type: visit limits and used visits, therapy copayment, the visit after which authorization is required, and for Medicare the therapy amount accrued toward the KX threshold.

### Therapy Authorization

Canonical concept: [Prior Authorization](../model/subjects/case/decision/prior-authorization.md) (as Therapy Authorization).

Authorizations come in blocks of visits or units for a date range; each signed visit burns them down, and the clinic requests an extension with a progress report before the block runs out.

### Advance Beneficiary Notice

Canonical concept: [Consent](../model/subjects/information/consent/consent.md) (as Advance Beneficiary Notice).

For Medicare Patients, a signed notice before a service the clinic expects Medicare not to cover (for example care beyond medical necessity) is what lets the clinic bill the Patient if Medicare denies; it is recorded per service and period and drives the GA modifier.

### Attendance Event

Canonical concept: [Attendance Event](../model/subjects/scheduling/appointment/attendance-event.md).

Late cancellations and no-shows are counted against the clinic's attendance policy, may lead to administrative discharge, and may carry a fee that is never billed to Medicare or Medicaid.

## Episode and care context

### Therapy Episode

Canonical concept: [Episode of Care](../model/subjects/care/encounter/episode-of-care.md) (as Therapy Episode).

The episode is one course of therapy for one concern, from evaluation to discharge; it records the access basis (referral or direct access) and counts against direct-access limits.

### Presenting Concern

Canonical concept: [Condition](../model/subjects/care/observation/condition.md) (as Presenting Concern).

The concern (with onset or surgery date) is what the episode addresses; post-operative protocols are usually keyed to the surgery date.

### Precaution or Contraindication

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

Precautions (weight-bearing limits, range-of-motion limits after surgery, cardiac precautions) restrict which interventions and intensities a visit may include until they are lifted.

### Functional Limitation

Canonical concept: [Observation](../model/subjects/care/observation/observation.md) (as Functional Limitation).

Limitations in activity and participation are what goals are written against and what payers look for as evidence of the need for skilled care.

## Evaluation and clinical evidence

### Therapy Evaluation

Canonical concept: [Therapy Visit](../model/subjects/care/encounter/therapy-visit.md) (as Therapy Evaluation).

The initial evaluation is a visit of its own type, billed by complexity (low, moderate, high); re-evaluation is billed only when the Patient's condition changes or does not respond, not for routine reports.

### Subjective History

Canonical concept: [Observation](../model/subjects/care/observation/observation.md) (as Subjective History).

Pain, prior level of function and the Patient's own goals are recorded with the Patient as respondent.

### Clinical Finding

Canonical concept: [Observation](../model/subjects/care/observation/observation.md) (as Clinical Finding).

Tests and measures (range of motion, strength, special tests) are recorded with method, body site and side so that re-measurement compares like with like.

### Treatment Diagnosis

Canonical concept: [Diagnosis](../model/subjects/care/observation/diagnosis.md) (as Treatment Diagnosis).

The plan of care and the claim carry both the medical diagnosis from the referral and the therapist's treatment diagnosis; payers often require the medical diagnosis first.

### Outcome Measure Definition

Canonical concept: [Measure](../model/subjects/measurement/measure/measure.md) (as Outcome Measure Definition).

The clinic chooses its standard instruments by body region (LEFS, ODI, NDI, DASH, PSFS) with their scoring and minimal clinically important difference, and governs their versions and licenses.

### Outcome Measure Result

Canonical concept: [Observation](../model/subjects/care/observation/observation.md) (as Outcome Measure Result).

Results are taken at evaluation, at each progress report and at discharge; the change from baseline against the instrument's minimal clinically important difference is the evidence for goals, medical necessity and the clinic's outcome reporting.

### Therapy Assessment

Canonical concept: [Note](../model/subjects/document/evidence/note.md) (as Therapy Assessment).

The assessment is the therapist's reasoning about why skilled therapy is needed and what prognosis is expected; it is the part of the note a medical reviewer reads first.

## Plan of care and goals

### Plan of Care

Canonical concept: [Therapy Plan of Care](../model/subjects/care/care-plan/therapy-plan-of-care.md) (as Plan of Care).

The plan states diagnoses, long-term goals, and the type, amount, frequency and duration of therapy; its certification period decides which visits are billable, and significant changes need recertification.

### Therapy Goal

Canonical concept: [Care Goal](../model/subjects/care/care-plan/care-goal.md) (as Therapy Goal).

Short-term and long-term functional goals each have a baseline and target, usually from an outcome measure or a functional task, and are reassessed at each progress report.

### Goal Progress

Canonical concept: [Observation](../model/subjects/care/observation/observation.md) (as Goal Progress).

A goal's status is changed only on a measurement compared with its baseline, recorded on the date of the judgment.

### Treatment Plan Item

Canonical concept: [Planned Activity](../model/subjects/care/care-plan/planned-activity.md) (as Treatment Plan Item).

The intervention types in the plan (therapeutic exercise, manual therapy, gait training) bound what a visit may deliver without a plan revision.

### Plan Approval or Certification

Canonical concept: [Approval](../model/subjects/case/decision/approval.md) (as Plan Approval or Certification).

The certifying physician or non-physician practitioner's signature and date on the plan; a signature more than 30 days after the evaluation is a delayed certification with a reason.

## Scheduling and visit concepts

### Provider Schedule

Canonical concept: [Schedule](../model/subjects/scheduling/appointment/schedule.md) (as Provider Schedule).

Therapist templates usually allow overlapping patients in a gym setting but one-on-one slots for evaluations; the template, not the calendar, says which.

### Therapy Appointment

Canonical concept: [Appointment](../model/subjects/scheduling/appointment/appointment.md) (as Therapy Appointment).

Appointments are booked as a series to the plan's frequency; booking beyond the authorized visits or the certification end date is flagged.

### Therapy Visit

Canonical concept: [Therapy Visit](../model/subjects/care/encounter/therapy-visit.md).

The visit is where billable units are decided: the timed minutes of all interventions on the date are converted into units under the Payer's rule and the evidence is kept with the visit.

### Visit Note

Canonical concept: [Note](../model/subjects/document/evidence/note.md) (as Visit Note).

The daily note records what was done, for how long, by whom, and the Patient's response; it is signed the same day or within the period the clinic sets, and amended, never overwritten.

## Intervention and exercise concepts

### Intervention Definition

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The clinic's list of interventions maps each to its service code, whether it is timed, and the disciplines that may deliver it.

### Intervention Delivery

Canonical concept: [Procedure](../model/subjects/care/observation/procedure.md) (as Intervention Delivery).

Each intervention records its minutes and performer; it feeds the visit's unit derivation and does not carry units of its own.

### Exercise Definition

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

A library of exercises with instructions, images and videos, reused across patients.

### Exercise Prescription

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The Patient-specific dose of an exercise (sets, repetitions, load, frequency, progression).

### Home Exercise Program

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The versioned set of prescriptions given to the Patient; its issue and revisions are documented in the visit note.

### Home Program Activity

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

Patient-reported or remotely monitored adherence; remote therapeutic monitoring is billable only under its own codes and rules.

### Patient Education

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

Education is documented within the visit; billed as self-care or home-management training only when it is skilled, one-on-one and timed.

## Progress, safety, and discharge

### Progress Report

Canonical concept: [Note](../model/subjects/document/evidence/note.md) (as Progress Report).

Written by the physical therapist at least every 10 treatment days for Medicare; it compares measures with baseline and goals, justifies continued care, and is what payers ask for to extend an authorization.

### Adverse Event

Canonical concept: [Incident](../model/subjects/case/case/incident.md) (as Adverse Event).

A fall, a reaction or a red-flag finding during a visit interrupts treatment, is reported to the referring provider where needed, and may block further treatment until reviewed.

### Clinical Communication

Canonical concept: [Communication](../model/subjects/document/evidence/communication.md) (as Clinical Communication).

Letters and messages to the referring or certifying practitioner (evaluation summary, plan for signature, progress, discharge) are tracked until acknowledged or signed.

### Discharge

Application detail: the **finish** transition of the [Episode of Care](../model/subjects/care/encounter/episode-of-care.md) (*Therapy Episode*), with its reason and date; see [Discharge Therapy Episode](../model/subjects/care/use-cases/discharge-therapy-episode.md).

Discharge reasons (goals met, plateau, Patient choice, non-attendance, referred elsewhere) are tracked because they drive outcome reporting and whether a later return reopens the episode.

### Discharge Summary

Canonical concept: [Note](../model/subjects/document/evidence/note.md) (as Discharge Summary).

The final note compares discharge measures with baseline, states goal outcomes and the home program, and is sent to the referring practitioner.

## Billing and payment

### Coverage

Canonical concept: [Health Coverage](../model/subjects/coverage/coverage/health-coverage.md) (as Coverage).

Therapy benefits are limited by visit maximums, authorization requirements and, for Medicare, the annual therapy threshold; workers' compensation and auto coverage apply only to the accepted injury.

### Therapy Charge

Canonical concept: [Charge](../model/subjects/finance/invoice/charge.md) (as Therapy Charge).

Charges are created from the signed visit, one per service code with the derived units, at the clinic's standard fee.

### Claim

Canonical concept: [Health Care Claim](../model/subjects/coverage/coverage/health-care-claim.md) (as Claim).

A private practice bills on the professional claim with the certifying practitioner as referring provider; hospital departments bill on the institutional claim.

### Claim Line

Canonical concept: [Claim Line](../model/subjects/coverage/coverage/claim-line.md).

Every line carries GP; KX above the therapy threshold; CQ for assistant-furnished services; 59 or an X modifier only where the documentation shows distinct services.

### Adjudication

Canonical concept: [Claim Adjudication](../model/subjects/care/claim-adjudication/claim-adjudication.md) (as Adjudication).

Line decisions show unit reductions, bundling and the assistant payment reduction separately, which is what the clinic analyses to change its documentation or coding.

### Remittance Advice

Canonical concept: [Remittance Advice](../model/subjects/care/claim-adjudication/remittance-advice.md).

Weekly remittances from each Payer are posted in bulk; unmatched claims and recoupments are worked separately.

### Denial

Canonical concept: [Claim Denial](../model/subjects/care/claim-adjudication/claim-denial.md) (as Denial).

Therapy denials cluster around authorization, certification, units and modifiers; each is worked to a corrected claim, an appeal or a write-off before its deadline.

### Appeal

Canonical concept: [Appeal](../model/subjects/care/claim-adjudication/appeal.md).

Medical-necessity appeals rest on the progress reports and outcome measures; unit appeals rest on the documented minutes.

### Patient Invoice

Canonical concept: [Invoice](../model/subjects/finance/invoice/invoice.md) (as Patient Invoice).

Copayments are collected at each visit; the invoice bills deductible and coinsurance after adjudication, and any self-pay or ABN-covered services.

### Payment

Canonical concept: [Payment](../model/subjects/finance/payment/payment.md).

Payer payments arrive with remittances; patient payments are taken at the desk or against invoices and allocated to visits.

## Relationship model

See [canonical relationship model](behavior/physical-therapy.md#relationship-model).

## Lifecycle models

See [canonical lifecycle models](behavior/physical-therapy.md#lifecycle-models).

## Business events

See [canonical business events](behavior/physical-therapy.md#business-events).

## Baseline business and integrity rules

See [canonical baseline business and integrity rules](behavior/physical-therapy.md#baseline-business-and-integrity-rules).

## AI modeling questions

1. Is the clinic outpatient, hospital-based, home health, sports, pediatric, geriatric, neurological, orthopedic, pelvic health, occupational health, virtual, or multidisciplinary? **Default:** outpatient orthopedic private practice — hospital departments and home health bill on institutional claims under different Medicare rules.
2. Which jurisdictions govern direct access, referral, scope, delegation, supervision, documentation, privacy, and retention? **Default:** the state practice act of each location plus Medicare Part B rules for Medicare Patients — record each state's direct-access limit and assistant supervision level as configuration, not as code.
3. Which Provider types and credentials may evaluate, treat, supervise, sign, or bill? **Default:** physical therapists evaluate, plan, treat, write progress reports and discharge; assistants treat under a therapist's plan and supervision; aides support but are not billed.
4. How are Referrals received, validated, accepted, expired, renewed, and linked to Episodes? **Default:** received by fax or electronic referral, validated for Patient, referring provider NPI, diagnosis and requested service, accepted within one business day, and linked to one Therapy Episode.
5. What intake forms, consent, medical history, red-flag screening, and accessibility information are required? **Default:** consent to treat, notice of privacy practices acknowledgment, financial responsibility and assignment of benefits, health history with red-flag screening, and one baseline outcome questionnaire for the body region.
6. Which payer, employer, case-management, public-funding, or cash-pay arrangements are supported? **Default:** commercial plans, Medicare, Medicare Advantage, Medicaid, workers' compensation and auto, plus cash pay at a published rate.
7. How are eligibility, visit limits, prior authorization, unit authorization, certification, and utilization tracked? **Default:** eligibility checked before the evaluation and monthly; visit limits and authorizations burned down by each signed visit with an alert at two visits remaining; certification tracked per plan version.
8. Which evaluation templates, body regions, tests, measures, and clinical classifications are required? **Default:** a template per body region with standard tests and one standard outcome measure each; ICD-10-CM for diagnoses.
9. Which standardized outcome measures are used, and how are instrument versions and licenses governed? **Default:** LEFS (lower extremity), ODI (low back), NDI (neck), DASH or QuickDASH (upper extremity), PSFS (any region), each with its published MCID; licensed instruments only where the clinic holds the license.
10. How are Plans of Care authored, approved, certified, revised, and related to effective Visits? **Default:** authored by the evaluating therapist, sent the same day to the referring practitioner for certification, recertified at 90 days or on significant change; each visit references the plan version in force.
11. How are Therapy Goals measured, reviewed, met, deferred, or discontinued? **Default:** each long-term goal tied to an outcome measure or functional task, reviewed at every progress report, and closed at discharge as met, partly met or not met with the measurement.
12. Which intervention categories, service codes, timed-unit rules, modalities, supplies, and supervision rules apply? **Default:** CPT 97xxx codes with the CMS total-time (8-minute) rule for Medicare and payers that adopt it; supervised modalities billed untimed; supplies not billed separately unless the Payer pays for them.
13. How are Home Exercise Programs created, delivered, translated, acknowledged, and monitored? **Default:** created from the clinic's exercise library at the evaluation, delivered on paper or electronically in the Patient's language, reviewed at each visit, revised as a new version.
14. Which attendance, cancellation, lateness, and no-show policies apply? **Default:** 24-hour cancellation notice; a late-cancel or no-show fee under a written policy for all patients, never billed to Medicare or Medicaid; administrative discharge after three no-shows or after 30 days without a visit.
15. What conditions cause treatment to pause, require Provider contact, trigger emergency action, or cause referral elsewhere? **Default:** a red-flag finding, a new neurological deficit, chest pain or a fall stops treatment and is reported to the referring practitioner the same day; emergency services are called for an emergency.
16. How are progress reports, recertification, requests for additional visits, and discharge decisions handled? **Default:** progress report by the therapist at or before the 10th treatment day; authorization extension requested with it when two visits remain; discharge when goals are met or progress plateaus over two reports.
17. Which claims, invoices, remittances, denials, appeals, Patient balances, and payment workflows are needed? **Default:** professional claims, electronic remittances, denial worklists by category and deadline, first-level appeals, patient invoices after adjudication and copayments at each visit.
18. Which clinical, functional, operational, financial, safety, satisfaction, and quality outcomes must be measured? **Default:** change in outcome measure from evaluation to discharge and share reaching MCID, visits per episode, cancellation and no-show rates, units per visit, denial rate, and net collection per visit.
19. Which external systems are authoritative for identity, referrals, schedules, coverage, documentation, exercise content, claims, and payment? **Default:** the clinic's own record for patients, schedules, notes and charges; the Payer for coverage, authorization and adjudication; the exercise-content provider for exercise definitions.
20. What evidence must remain immutable for clinical, legal, payer, professional, and audit purposes? **Default:** signed notes and amendments, the plan of care with its certification, unit-derivation evidence, ABNs and consents, claims as sent and remittances as received.
21. Which unit-calculation rule does each Payer use? **Default:** the CMS total-time rule for Medicare, Medicare Advantage and Medicaid plans and for commercial payers unless their policy says the per-code rule — record the rule per Payer and keep the rule applied with each visit.
22. Who certifies the plan of care, and how are late or missing signatures handled? **Default:** the referring physician or non-physician practitioner; the clinic follows up at 7 and 14 days, holds Medicare claims until signed, and records a delayed certification with its reason when signed after 30 days.
23. How are the Medicare therapy threshold and non-covered care handled? **Default:** track the amount accrued this calendar year from eligibility responses and the clinic's own claims; add KX above the threshold when the documentation supports medical necessity; issue an Advance Beneficiary Notice before care the therapist judges no longer medically necessary.
24. Are workers' compensation and auto injury cases supported, and with which parties? **Default:** yes — record the carrier claim number, date of injury, adjuster, employer and case manager on the coverage; obtain the carrier's authorization before the evaluation where the state's rules require it.
25. Which assistant supervision level does each Payer and state require? **Default:** general supervision for Medicare in private practice unless the state requires more; record the stricter of the two per location.

## Candidate capabilities and use cases

The vertical slice from referral to payment for a therapy episode uses these use cases; the shared revenue-cycle ones come from Health Care. The [Physical Therapy Episode](../model/subjects/care/workflows/physical-therapy-episode.md) workflow puts them in order.

| Capability | Use cases |
|---|---|
| Patient Access | [Register Patient](../model/subjects/care/use-cases/register-patient.md); [Verify Eligibility and Benefits](../model/subjects/care/use-cases/verify-eligibility-and-benefits.md); [Request Prior Authorization](../model/subjects/care/use-cases/request-prior-authorization.md); Complete Intake; Capture Consent and Financial Responsibility |
| Evaluation | [Conduct Initial Evaluation](../model/subjects/care/use-cases/conduct-initial-evaluation.md) |
| Plan of Care | [Certify Plan of Care](../model/subjects/care/use-cases/certify-plan-of-care.md); Revise Plan of Care |
| Treatment | [Record Therapy Visit and Derive Billable Units](../model/subjects/care/use-cases/record-therapy-visit.md); [Check In Patient](../model/subjects/care/use-cases/check-in-patient.md) |
| Progress Management | [Report Therapy Progress](../model/subjects/care/use-cases/report-therapy-progress.md); Request Additional Authorization; Place Episode on Hold |
| Discharge | [Discharge Therapy Episode](../model/subjects/care/use-cases/discharge-therapy-episode.md); Reopen Episode |
| Revenue Cycle | [Submit Claim](../model/subjects/care/use-cases/submit-claim.md); [Post Remittance](../model/subjects/care/use-cases/post-remittance.md); [Work Claim Denial](../model/subjects/care/use-cases/work-claim-denial.md); Invoice Patient |
| Home Program | Create Home Exercise Program; Issue Program; Revise Prescription; Record Patient Adherence |
| Safety | Record Adverse Event; Escalate Red Flag; Communicate with Referring Provider |
| Governance | Amend Signed Note; [Review Access Audit](../model/subjects/care/use-cases/review-access-audit.md); Review Provider Credentials; Publish Quality Measures |

Use cases without a link are candidates an application defines itself; several are already alternatives of a linked use case: Revise Plan of Care (Certify Plan of Care, step 5), Request Additional Authorization (Report Therapy Progress, step 5), Reopen Episode (Discharge Therapy Episode, 5b), Amend Signed Note (Record Therapy Visit, 6b), Escalate Red Flag (Conduct Initial Evaluation, 3a). Recommended verification scenarios: direct access past the state limit, authorization required before treatment, authorization exhausted mid-series, Patient no-show, delayed certification, recertification at 90 days, significant plan change, assistant treatment with CQ, 8-minute rule with mixed timed and untimed codes, per-code rule payer, progress report due on the 10th treatment day, KX threshold crossed, ABN on file, unit reduction on remittance, claim denial and appeal, goals-met discharge, and administrative discharge for non-attendance.

## MDE modeling guidance

- Specialize the Health Care pattern; do not fork duplicate definitions of Patient, Provider, Organization, Encounter, Consent, Coverage, Claim, or Payment without a material therapy-specific difference.
- Keep Referral, Appointment, Therapy Visit, Episode, Evaluation, Plan of Care, Certification and Authorization distinct: each has its own dates and its own reason for refusing a visit.
- Keep planned Treatment Plan Items separate from Intervention Deliveries actually performed.
- Derive billable units at the visit from the interventions' minutes; never store units on each intervention.
- Keep reusable Exercise Definitions separate from Patient-specific Exercise Prescriptions and versioned Home Exercise Programs.
- Keep Clinical Findings, Outcome Measure Results, Therapy Assessments, and Goal Progress separate so their provenance and meaning remain clear.
- Attach business rules to authoritative entity operations such as certify plan, start visit, derive units, sign note, consume authorization, submit claim, and finish episode.
- Let use cases orchestrate actor goals and branching; do not hide clinical or billing rules inside use-case prose.
- Model jurisdiction, payer, contract, credential, coding, and terminology differences as governed configurations or effective-dated rules.
- Treat imported referrals, histories, coverage responses, and external clinical documents as sourced assertions until verified.
- Apply data minimization and do not collect sensitive information merely because a generic health record can store it.

## Anti-patterns

### Appointment Equals Treatment

An Appointment reserves time. A Therapy Visit records actual care, and Intervention Delivery records what occurred.

### Evaluation Equals Plan of Care

The Evaluation supplies evidence and clinical reasoning. The Plan of Care is the governed, effective-dated plan that follows from it.

### Treatment Plan Equals Billing Codes

A Plan describes clinical intent and goals. Billing codes classify documented services after delivery under payer rules.

### One Free-Text Visit Note

A narrative alone cannot reliably support provenance, goal tracking, outcome comparison, intervention dosage, unit calculation, authorization consumption, or analytics.

### Current Plan Reconstructs Historical Care

Plan revisions change goals and interventions. Each Visit must retain the Plan version and rules effective when care occurred.

### Exercise Equals Home Program

An Exercise is reusable content. A Prescription is Patient-specific, and a Home Exercise Program is a versioned collection with instructions and effective dates.

### Goal Status Without Evidence

“Met” or “not met” must link to measurements, observations, Patient reports, clinical reasoning, and assessment date.

### Authorization Equals Clinical Approval

Payer permission does not establish clinical appropriateness, Patient consent, valid referral, or Provider scope.

### Certification Equals Referral

A referral asks for therapy; certification approves the therapist's plan for a period. Medicare requires certification even when the state allows direct access without a referral.

### Scheduled Minutes Equal Billable Units

Scheduled duration, attended time, treatment time, timed minutes, untimed services, and billable units are different measures.

### Units per Intervention

Rounding each intervention's minutes into units separately overbills or underbills under the CMS total-time rule, which counts the timed minutes of the whole visit; per-intervention rounding is right only for payers that use the per-code rule.

### Patient Equals Portal User

A Patient may have no account, and a caregiver or representative may use the portal under scoped authority.

## Physical mapping examples

| Logical name | Example physical name |
|---|---|
| Therapy Episode | `therapy_episode` |
| Patient Intake | `patient_intake` |
| Eligibility Verification | `eligibility_verification` |
| Therapy Authorization | `therapy_authorization` |
| Therapy Evaluation | `therapy_evaluation` |
| Clinical Finding | `clinical_finding` |
| Outcome Measure Result | `outcome_measure_result` |
| Plan of Care | `plan_of_care` |
| Therapy Goal | `therapy_goal` |
| Therapy Visit | `therapy_visit` |
| Intervention Delivery | `intervention_delivery` |
| Home Exercise Program | `home_exercise_program` |
| Exercise Prescription | `exercise_prescription` |
| Progress Report | `progress_report` |
| Discharge Summary | `discharge_summary` |

Logical names remain authoritative. Stack, jurisdiction, payer, coding, and clinic rules generate physical names only after the logical model is accepted.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | Subject |
|---|---|---|
| Physical Therapy Clinic | [Physical Therapy Clinic](../model/subjects/care/health-care-organization/health-care-organization.md) | [Health Care](../model/subjects/care/README.md) |
| Clinic Location | [Clinic Location](../model/subjects/location/facility/facility.md) | [Locations and Sites](../model/subjects/location/README.md) |
| Therapy Provider | [Therapy Provider](../model/subjects/care/health-care-organization/provider.md) | [Health Care](../model/subjects/care/README.md) |
| Provider Assignment | [Provider Assignment](../model/subjects/work/work-effort/assignment.md) | [Work and Projects](../model/subjects/work/README.md) |
| Therapy Resource | [Therapy Resource](../model/subjects/resource/resource/resource.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Referral | [Referral](../model/subjects/care/care-plan/referral.md) | [Health Care](../model/subjects/care/README.md) |
| Patient Intake | [Patient Intake](../model/subjects/request/request/application.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Intake Response | [Intake Response](../model/subjects/request/request/application-answer.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Eligibility Verification | [Eligibility Verification](../model/subjects/coverage/coverage/eligibility-verification.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Therapy Authorization | [Therapy Authorization](../model/subjects/case/decision/prior-authorization.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Advance Beneficiary Notice | [Advance Beneficiary Notice](../model/subjects/information/consent/consent.md) | [Information Governance](../model/subjects/information/README.md) |
| Attendance Event | [Attendance Event](../model/subjects/scheduling/appointment/attendance-event.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Therapy Episode | [Therapy Episode](../model/subjects/care/encounter/episode-of-care.md) | [Health Care](../model/subjects/care/README.md) |
| Presenting Concern | [Presenting Concern](../model/subjects/care/observation/condition.md) | [Health Care](../model/subjects/care/README.md) |
| Precaution or Contraindication | [Precaution or Contraindication](#concepts-applications-typically-add) | Application |
| Functional Limitation | [Functional Limitation](../model/subjects/care/observation/observation.md) | [Health Care](../model/subjects/care/README.md) |
| Therapy Evaluation | [Therapy Evaluation](../model/subjects/care/encounter/therapy-visit.md) | [Health Care](../model/subjects/care/README.md) |
| Subjective History | [Subjective History](../model/subjects/care/observation/observation.md) | [Health Care](../model/subjects/care/README.md) |
| Clinical Finding | [Clinical Finding](../model/subjects/care/observation/observation.md) | [Health Care](../model/subjects/care/README.md) |
| Treatment Diagnosis | [Treatment Diagnosis](../model/subjects/care/observation/diagnosis.md) | [Health Care](../model/subjects/care/README.md) |
| Outcome Measure Definition | [Outcome Measure Definition](../model/subjects/measurement/measure/measure.md) | [Measurement and Usage](../model/subjects/measurement/README.md) |
| Outcome Measure Result | [Outcome Measure Result](../model/subjects/care/observation/observation.md) | [Health Care](../model/subjects/care/README.md) |
| Therapy Assessment | [Therapy Assessment](../model/subjects/document/evidence/note.md) | [Documents and Evidence](../model/subjects/document/README.md) |
| Plan of Care | [Plan of Care](../model/subjects/care/care-plan/therapy-plan-of-care.md) | [Health Care](../model/subjects/care/README.md) |
| Therapy Goal | [Therapy Goal](../model/subjects/care/care-plan/care-goal.md) | [Health Care](../model/subjects/care/README.md) |
| Goal Progress | [Goal Progress](../model/subjects/care/observation/observation.md) | [Health Care](../model/subjects/care/README.md) |
| Treatment Plan Item | [Treatment Plan Item](../model/subjects/care/care-plan/planned-activity.md) | [Health Care](../model/subjects/care/README.md) |
| Plan Approval or Certification | [Plan Approval or Certification](../model/subjects/case/decision/approval.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Provider Schedule | [Provider Schedule](../model/subjects/scheduling/appointment/schedule.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Therapy Appointment | [Therapy Appointment](../model/subjects/scheduling/appointment/appointment.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Therapy Visit | [Therapy Visit](../model/subjects/care/encounter/therapy-visit.md) | [Health Care](../model/subjects/care/README.md) |
| Visit Note | [Visit Note](../model/subjects/document/evidence/note.md) | [Documents and Evidence](../model/subjects/document/README.md) |
| Intervention Definition | [Intervention Definition](#concepts-applications-typically-add) | Application |
| Intervention Delivery | [Intervention Delivery](../model/subjects/care/observation/procedure.md) | [Health Care](../model/subjects/care/README.md) |
| Exercise Definition | [Exercise Definition](#concepts-applications-typically-add) | Application |
| Exercise Prescription | [Exercise Prescription](#concepts-applications-typically-add) | Application |
| Home Exercise Program | [Home Exercise Program](#concepts-applications-typically-add) | Application |
| Home Program Activity | [Home Program Activity](#concepts-applications-typically-add) | Application |
| Patient Education | [Patient Education](#concepts-applications-typically-add) | Application |
| Progress Report | [Progress Report](../model/subjects/document/evidence/note.md) | [Documents and Evidence](../model/subjects/document/README.md) |
| Adverse Event | [Adverse Event](../model/subjects/case/case/incident.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Clinical Communication | [Clinical Communication](../model/subjects/document/evidence/communication.md) | [Documents and Evidence](../model/subjects/document/README.md) |
| Discharge | Application detail: [Episode of Care](../model/subjects/care/encounter/episode-of-care.md) finish | [Health Care](../model/subjects/care/README.md) |
| Discharge Summary | [Discharge Summary](../model/subjects/document/evidence/note.md) | [Documents and Evidence](../model/subjects/document/README.md) |
| Coverage | [Coverage](../model/subjects/coverage/coverage/health-coverage.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Therapy Charge | [Therapy Charge](../model/subjects/finance/invoice/charge.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Claim | [Claim](../model/subjects/coverage/coverage/health-care-claim.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Claim Line | [Claim Line](../model/subjects/coverage/coverage/claim-line.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Adjudication | [Adjudication](../model/subjects/care/claim-adjudication/claim-adjudication.md) | [Health Care](../model/subjects/care/README.md) |
| Remittance Advice | [Remittance Advice](../model/subjects/care/claim-adjudication/remittance-advice.md) | [Health Care](../model/subjects/care/README.md) |
| Denial | [Denial](../model/subjects/care/claim-adjudication/claim-denial.md) | [Health Care](../model/subjects/care/README.md) |
| Appeal | [Appeal](../model/subjects/care/claim-adjudication/appeal.md) | [Health Care](../model/subjects/care/README.md) |
| Patient Invoice | [Patient Invoice](../model/subjects/finance/invoice/invoice.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment | [Payment](../model/subjects/finance/payment/payment.md) | [Billing and Payments](../model/subjects/finance/README.md) |

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, specializing the canonical concept named.

- **Precaution or Contraindication**: a condition or protocol restriction (weight-bearing, range-of-motion, cardiac) that limits which interventions and intensities a visit may include until lifted; specializes [Condition](../model/subjects/care/observation/condition.md), and a visit that would include a restricted intervention is refused until the precaution is reviewed.
- **Intervention Definition**: a governed type of therapeutic service, with its service code, timed or untimed indicator and permitted disciplines; specializes [Health Care Service](../model/subjects/care/health-care-service/health-care-service.md).
- **Exercise Definition**: a reusable definition of a movement or activity with instructions and media; specializes [Health Care Service](../model/subjects/care/health-care-service/health-care-service.md) content.
- **Exercise Prescription**: a Patient-specific dose of an exercise (sets, repetitions, load, frequency, progression); specializes [Planned Activity](../model/subjects/care/care-plan/planned-activity.md).
- **Home Exercise Program**: a versioned set of exercise prescriptions, education and precautions for the Patient to follow outside visits; specializes [Care Plan](../model/subjects/care/care-plan/care-plan.md) as a sub-plan of the plan of care.
- **Home Program Activity**: a Patient-reported or remotely observed record of home-program performance; specializes [Observation](../model/subjects/care/observation/observation.md).
- **Patient Education**: education delivered to the Patient or caregiver, documented in the visit; specializes [Procedure](../model/subjects/care/observation/procedure.md) when billed as self-care training.
- **Supervision Arrangement**: the standing arrangement under which a therapist supervises named assistants at a location, with the level required; specializes [Practitioner Role](../model/subjects/care/health-care-organization/practitioner-role.md).
- **Waitlist**: patients waiting for a first evaluation slot, by priority and referral date; a view of [Appointment](../model/subjects/scheduling/appointment/appointment.md) in waitlisted status.
- **Program Enrollment** and **Care Pathway**: enrollment in a protocol-driven program (post-operative ACL, vestibular) with its standard plan; specializes [Care Plan](../model/subjects/care/care-plan/care-plan.md).
- **Work Injury Case** and **Legal Case**: the employer, adjuster, case manager or attorney matter around an injury; specializes [Medical Case](../model/subjects/care/encounter/medical-case.md).
- **Authorization Utilization**: a report of authorized, used and remaining visits per authorization; derived from [Prior Authorization](../model/subjects/case/decision/prior-authorization.md).
- **Remote Monitoring**: remote therapeutic monitoring device data and billing periods; specializes [Observation](../model/subjects/care/observation/observation.md).
- **Quality Measure**, **Patient-Reported Outcome** reporting and **Clinical Registry** submission: specialize [Measure](../model/subjects/measurement/measure/measure.md).
