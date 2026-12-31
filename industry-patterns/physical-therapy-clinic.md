---
type: industry-pattern
title: "Physical Therapy Clinic"
description: "Referrals and intake, plans of care, therapy visits and their billing in an outpatient clinic; specializes Health Care."
---

# Physical Therapy Clinic

Everything needed to elicit the requirements of this kind of business is on this page: its capabilities, and for each one its entities, lifecycles, rules, use cases, and the questions to ask with their defaults. The linked canonical concepts give attribute-level detail when a concept needs it; nothing here requires opening them.

## When to use

The business is a physical therapy clinic: outpatient, hospital-based, home-based, or virtual. It receives referrals or direct-access patients; verifies eligibility and authorization; schedules care; evaluates impairments and functional limitations; establishes and certifies a plan of care with measurable goals; delivers and documents therapeutic interventions; derives billable units; assigns home programs; measures outcomes; bills payers and patients; works remittances and denials; and discharges or transitions the patient safely.

This pattern specializes the [Health Care pattern](health-care.md). It reuses cross-industry Party, Role, Organization, Location, Scheduling, Agreement, Charge, Payment, Document, Status, and Event concepts, and the health-care concepts for patients, episodes, plans, encounters, coverage and claims. Everything in the [Health Care behavior overview](health-care.md) applies as well.

Not this pattern:

- A health care provider that is not a therapy clinic: [Health Care](health-care.md).
- A clinical-practice guideline, coding standard, interoperability profile, privacy rule, or jurisdiction-specific regulatory model. This is a logical business and clinical operations pattern.

Where rules come from Medicare Part B outpatient therapy policy (certification, progress reports, the 8-minute rule, the KX threshold, the CQ modifier), the pattern says so: many commercial payers follow them, others set their own, and state practice acts set direct-access and supervision rules.

## How the business works

**Need/Referral → Intake → Eligibility/Authorization → Initial Evaluation → Plan of Care → Certification → Scheduled Visits → Treatment/Exercise → Unit Derivation and Charges → Progress Report → Claim → Remittance/Denial → Discharge/Follow-up**

A Patient enters through a Referral or direct access. Clinic staff register the Patient, collect intake information, identify the referring and treating Providers, verify coverage, therapy benefits and financial responsibility, and determine whether authorization is required. A Physical Therapist performs an Initial Evaluation, records the presenting condition, functional history, precautions, tests, measures, assessment and prognosis, and sets its complexity. The therapist then establishes a Plan of Care with measurable Therapy Goals, planned interventions, frequency and duration; for Medicare and payers that follow it, a physician or non-physician practitioner certifies the plan for up to 90 days.

Appointments organize availability, but each attended treatment date becomes a Therapy Visit. During a Visit, the treating Provider records each intervention actually delivered with its minutes, Patient response, education and any adverse event. When the visit is signed, its timed minutes are converted into billable units under the Payer's rule and Therapy Charges are created. The clinic may issue a Home Exercise Program and track adherence. Progress Reports at least every 10 treatment days compare results with baselines and goals, support recertification and authorization extensions, and lead to continuing, revising, placing on hold, or discharging. Charges are billed on Claims; remittances are posted, denials worked, and the remaining patient responsibility is invoiced.

## Levels

Choose one level for the application. Each capability and entity below is marked with the level it enters at; a higher level includes the lower ones. A relationship, lifecycle, rule, or event that names an entity applies from the level at which that entity enters.

| Level | Use for | In short |
|---|---|---|
| **Simple** | A single-location cash-pay clinic or prototype | Patient, Therapy Provider, appointments, evaluation, plan of care with goals, visits with the interventions delivered, home exercise program, patient invoice and payment, discharge summary. |
| **Standard** | The default: an operational clinic | Adds the clinic and its locations, referral and intake, the therapy episode, coverage, eligibility and authorization, clinical findings and outcome measures, plan certification, visit notes, progress reports, attendance, charges, claims, remittances, denials and appeals, consent and audit. |
| **Enterprise** | Multi-location groups, hospital departments, home health, occupational health, payer contracts, specialized programs, or integrated care networks | Adds organization networks and departments, provider credentials, resource and equipment scheduling, care teams, payer contracts and fee schedules, utilization review, data sharing and terminology mapping, and the Enterprise concepts under [Concepts applications typically add](#concepts-applications-typically-add). |

In Simple, a late cancellation or no-show is only an outcome of the Appointment, and the Discharge Summary ends the Plan of Care. From Standard, each is an Attendance Event, and a Discharge ends the Therapy Episode.

## Roles

| Role | What they do |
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

Person, Patient, Provider, employee, application user, and billing Party are distinct roles. One Party may perform several roles, and every clinical role must be supported by active credentials, organization context, scope, and effective dates.

## Capabilities

| Capability | Level | What the business does | Main entities |
|---|---|---|---|
| [Patients, Providers and Clinic](#patients-providers-and-clinic) | Simple | Keeps who the patients are, who may treat them, and where | Patient, Therapy Provider |
| [Scheduling and Attendance](#scheduling-and-attendance) | Simple | Books appointments to the plan's frequency and tracks attendance | Therapy Appointment |
| [Evaluation and Outcome Measures](#evaluation-and-outcome-measures) | Simple | Evaluates the patient and records the clinical evidence and measures | Therapy Evaluation, Outcome Measure Result |
| [Plan of Care and Goals](#plan-of-care-and-goals) | Simple | Establishes, certifies, and revises the plan with measurable goals | Plan of Care, Therapy Goal |
| [Treatment Visits](#treatment-visits) | Simple | Delivers and documents interventions, and derives billable units | Therapy Visit, Intervention Delivery |
| [Home Exercise Program](#home-exercise-program) | Simple | Prescribes exercises for the patient to do at home and tracks adherence | Home Exercise Program |
| [Progress and Discharge](#progress-and-discharge) | Simple | Reports progress, communicates with the referring practitioner, and discharges | Progress Report, Discharge Summary |
| [Patient Billing and Payment](#patient-billing-and-payment) | Simple | Invoices the patient's responsibility and takes payments | Patient Invoice, Payment |
| [Referral, Intake and Episode](#referral-intake-and-episode) | Standard | Receives the referral, completes intake, and opens the therapy episode | Referral, Patient Intake, Therapy Episode |
| [Coverage and Authorization](#coverage-and-authorization) | Standard | Verifies benefits and obtains and tracks payer authorization | Coverage, Therapy Authorization |
| [Claims and Remittance](#claims-and-remittance) | Standard | Bills payers, posts remittances, and works denials | Therapy Charge, Claim |
| [Records and Governance](#records-and-governance) | Standard | Governs consent, access, evidence, and quality reporting | Consent, Audit Event |

Business functions each capability answers to, from the [function list](../business-functions/functions.md), are named under it. The main entities are a judgement of what a user starts from in that capability. Lifecycle descriptions are business guidance, not implementation state machines.

### Patients, Providers and Clinic

Keeps the patients, the clinic and its locations, and the providers with their discipline, credentials, and assignments. The discipline and its supervision decide who may evaluate, treat, sign, and bill.

Business functions: Manage Party Relationships; Manage Skills and Qualifications.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Patient | Simple | Person receiving physical therapy evaluation or treatment. Everything clinical and financial hangs on the Patient record, so the decisions that matter are identity ones: when registration may create a new record, when a likely duplicate must be reviewed, and how a merge or unmerge is carried out without losing history. | [Patient](../model/subjects/care/patient/patient.md) |
| Therapy Provider | Simple | The discipline matters for every visit: only a physical therapist evaluates, writes the plan and progress reports; an assistant's treatment needs supervision and the CQ modifier; an aide's time is not billable as therapy. | [Provider](../model/subjects/care/health-care-organization/provider.md) |
| Physical Therapy Clinic | Standard | The clinic's setting (private practice, hospital outpatient department, rehabilitation agency) decides which Medicare supervision rules apply and which claim form it bills on. | [Health Care Organization](../model/subjects/care/health-care-organization/health-care-organization.md) |
| Clinic Location | Standard | Each location is enrolled with Payers and appears on the claim as the service facility; home visits and telehealth are billed with their own place of service. | [Facility](../model/subjects/location/facility/facility.md) |
| Provider Assignment | Standard | Assigning a primary therapist to an episode, and an assistant to treat under that therapist, is what supervision and co-signature rules are checked against. | [Assignment](../model/subjects/work/work-effort/assignment.md) |
| Organization Network | Enterprise | An affiliation of provider organizations sharing patients or contracts. | [Party Relationship](../model/subjects/party/party/party-relationship.md) |
| Department | Enterprise | A clinical or administrative department. | [Organization Unit](../model/subjects/party/party/organization-unit.md) |
| Provider Credential | Enterprise | The licenses and payer enrollments of Provider. | [Provider](../model/subjects/care/health-care-organization/provider.md) |
| Multidisciplinary Care Team | Enterprise | Team membership is often what grants a clinician routine access to a Patient's record; it is dated so that access ends when the membership does. | [Care Team](../model/subjects/care/encounter/care-team.md) |

Relationships: a Physical Therapy Clinic operates Clinic Locations (1:M). A Therapy Provider receives Provider Assignments (1:M).

Rules:

- A Provider may evaluate, treat, delegate, supervise, or sign only within an active role, credential, organization, jurisdiction, and scope ([Provider](../model/subjects/care/health-care-organization/provider.md#integrity-rules)).

Use cases: [Register Patient](../model/subjects/care/use-cases/register-patient.md). Candidates: Review Provider Credentials.

Questions:

1. Is the clinic outpatient, hospital-based, home health, sports, pediatric, geriatric, neurological, orthopedic, pelvic health, occupational health, virtual, or multidisciplinary? **Default:** outpatient orthopedic private practice — hospital departments and home health bill on institutional claims under different Medicare rules.
2. Which jurisdictions govern direct access, referral, scope, delegation, supervision, documentation, privacy, and retention? **Default:** the state practice act of each location plus Medicare Part B rules for Medicare Patients — record each state's direct-access limit and assistant supervision level as configuration, not as code.
3. Which Provider types and credentials may evaluate, treat, supervise, sign, or bill? **Default:** physical therapists evaluate, plan, treat, write progress reports and discharge; assistants treat under a therapist's plan and supervision; aides support but are not billed.
4. Which assistant supervision level does each Payer and state require? **Default:** general supervision for Medicare in private practice unless the state requires more; record the stricter of the two per location.

### Scheduling and Attendance

Books appointments as a series to the plan's frequency, within therapist and resource availability, and records arrivals, late cancellations, and no-shows.

Business functions: Manage Appointments and Reservations; Manage Availability.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Therapy Appointment | Simple | Appointments are booked as a series to the plan's frequency; booking beyond the authorized visits or the certification end date is flagged. | [Appointment](../model/subjects/scheduling/appointment/appointment.md) |
| Provider Schedule | Standard | Therapist templates usually allow overlapping patients in a gym setting but one-on-one slots for evaluations; the template, not the calendar, says which. | [Schedule](../model/subjects/scheduling/appointment/schedule.md) |
| Attendance Event | Standard | Late cancellations and no-shows are counted against the clinic's attendance policy, may lead to administrative discharge, and may carry a fee that is never billed to Medicare or Medicaid. | [Attendance Event](../model/subjects/scheduling/appointment/attendance-event.md) |
| Therapy Resource | Enterprise | Treatment tables, pools and devices limit how many patients can be booked in the same hour, independently of therapist availability. Listed in the Enterprise level as Therapy Resource and Equipment Schedule. | [Resource](../model/subjects/resource/resource/resource.md) |

Relationships: a Therapy Appointment may result in a Therapy Visit (1:0..1). This is a narrowing of the health-care rule that an Appointment may result in several Encounters.

Lifecycles:

- [Therapy Appointment](../model/subjects/scheduling/appointment/appointment.md#lifecycle): Requested → Confirmed → Arrived → Completed; Cancelled (late cancellation recorded as an Attendance Event); No-Show.

Rules:

- No-show and late-cancellation fees follow a written policy for all patients and are never billed to Medicare or Medicaid ([Appointment](../model/subjects/scheduling/appointment/appointment.md#in-industries)).

Events: Appointment Requested, Booked, Confirmed, Rescheduled, Cancelled, Late-Cancelled, or Missed. Patient Arrived.

Use cases: [Check In Patient](../model/subjects/care/use-cases/check-in-patient.md).

Questions:

1. Which attendance, cancellation, lateness, and no-show policies apply? **Default:** 24-hour cancellation notice; a late-cancel or no-show fee under a written policy for all patients, never billed to Medicare or Medicaid; administrative discharge after three no-shows or after 30 days without a visit.

### Evaluation and Outcome Measures

The physical therapist evaluates the patient before treatment and records the concern, the history, the tests and measures, the diagnosis, the precautions, and the reasoning. Standard outcome measures give the baseline that later progress is judged against.

Business functions: Deliver Services; Define Quality and Outcome Measures.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Therapy Evaluation | Simple | The initial evaluation is a visit of its own type, billed by complexity (low, moderate, high); re-evaluation is billed only when the Patient's condition changes or does not respond, not for routine reports. | [Therapy Visit](../model/subjects/care/encounter/therapy-visit.md) |
| Presenting Concern | Standard | The concern (with onset or surgery date) is what the episode addresses; post-operative protocols are usually keyed to the surgery date. | [Condition](../model/subjects/care/observation/condition.md) |
| Precaution or Contraindication | Standard | A condition or protocol restriction (weight-bearing, range-of-motion, cardiac) that limits which interventions and intensities a visit may include until lifted. A visit that would include a restricted intervention is refused until the precaution is reviewed. Precautions (weight-bearing limits, range-of-motion limits after surgery, cardiac precautions) restrict which interventions and intensities a visit may include until they are lifted. | Not in the model. Specializes [Condition](../model/subjects/care/observation/condition.md) |
| Functional Limitation | Standard | Limitations in activity and participation are what goals are written against and what payers look for as evidence of the need for skilled care. | [Observation](../model/subjects/care/observation/observation.md) |
| Subjective History | Standard | Pain, prior level of function and the Patient's own goals are recorded with the Patient as respondent. | [Observation](../model/subjects/care/observation/observation.md) |
| Clinical Finding | Standard | Tests and measures (range of motion, strength, special tests) are recorded with method, body site and side so that re-measurement compares like with like. | [Observation](../model/subjects/care/observation/observation.md) |
| Treatment Diagnosis | Standard | The plan of care and the claim carry both the medical diagnosis from the referral and the therapist's treatment diagnosis; payers often require the medical diagnosis first. | [Diagnosis](../model/subjects/care/observation/diagnosis.md) |
| Therapy Assessment | Standard | The therapist's reasoning about why skilled therapy is needed and what prognosis is expected; it is the part of the note a medical reviewer reads first. | [Note](../model/subjects/document/evidence/note.md) |
| Outcome Measure Definition | Standard | The clinic chooses its standard instruments by body region (LEFS, ODI, NDI, DASH, PSFS) with their scoring and minimal clinically important difference, and governs their versions and licenses. | [Measure](../model/subjects/measurement/measure/measure.md) |
| Outcome Measure Result | Standard | Results are taken at evaluation, at each progress report and at discharge; the change from baseline against the instrument's minimal clinically important difference is the evidence for goals, medical necessity and the clinic's outcome reporting. | [Observation](../model/subjects/care/observation/observation.md) |

Relationships: a Therapy Episode concerns Presenting Concerns (1:1..M), has Precautions or Contraindications (1:0..M), has Functional Limitations (1:0..M), begins with a Therapy Evaluation (1:1..M), and has Outcome Measure Results (1:0..M). A Therapy Evaluation records Clinical Findings (1:0..M) and produces Therapy Assessments (1:1..M).

Rules:

- An initial evaluation precedes treatment and records its complexity; re-evaluation is billed only on a change in condition ([Therapy Visit](../model/subjects/care/encounter/therapy-visit.md#integrity-rules), rule 3).
- Outcome measure results keep instrument, version, respondent and score, and change is judged against the instrument's MCID ([Observation](../model/subjects/care/observation/observation.md#integrity-rules)).

Events: Initial Evaluation Signed (with complexity) or Amended. Precaution or Contraindication Identified or Lifted. Outcome Measure Recorded.

Use cases: [Conduct Initial Evaluation](../model/subjects/care/use-cases/conduct-initial-evaluation.md).

Questions:

1. Which evaluation templates, body regions, tests, measures, and clinical classifications are required? **Default:** a template per body region with standard tests and one standard outcome measure each; ICD-10-CM for diagnoses.
2. Which standardized outcome measures are used, and how are instrument versions and licenses governed? **Default:** LEFS (lower extremity), ODI (low back), NDI (neck), DASH or QuickDASH (upper extremity), PSFS (any region), each with its published MCID; licensed instruments only where the clinic holds the license.

### Plan of Care and Goals

The therapist establishes the plan that follows from the evaluation: diagnoses, measurable goals, and the type, amount, frequency and duration of therapy. A physician or non-physician practitioner certifies it where the Payer requires, and significant changes need recertification.

Business functions: Deliver Services.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Plan of Care | Simple | The plan states diagnoses, long-term goals, and the type, amount, frequency and duration of therapy; its certification period decides which visits are billable, and significant changes need recertification. | [Therapy Plan of Care](../model/subjects/care/care-plan/therapy-plan-of-care.md) |
| Therapy Goal | Simple | Short-term and long-term functional goals each have a baseline and target, usually from an outcome measure or a functional task, and are reassessed at each progress report. | [Care Goal](../model/subjects/care/care-plan/care-goal.md) |
| Goal Progress | Standard | A goal's status is changed only on a measurement compared with its baseline, recorded on the date of the judgment. | [Observation](../model/subjects/care/observation/observation.md) |
| Treatment Plan Item | Standard | The intervention types in the plan (therapeutic exercise, manual therapy, gait training) bound what a visit may deliver without a plan revision. | [Planned Activity](../model/subjects/care/care-plan/planned-activity.md) |
| Plan Approval or Certification | Standard | The certifying physician or non-physician practitioner's signature and date on the plan; a signature more than 30 days after the evaluation is a delayed certification with a reason. | [Approval](../model/subjects/case/decision/approval.md) |

Relationships: a Therapy Episode is governed by Plans of Care (1:0..M versions). A Plan of Care contains Therapy Goals (1:1..M) and Treatment Plan Items (1:1..M), and receives Plan Approvals or Certifications (1:0..M). A Therapy Goal receives Goal Progress (1:0..M).

Lifecycles:

- [Plan of Care](../model/subjects/care/care-plan/therapy-plan-of-care.md#lifecycle): Draft → Established → Certified → Recertification Due → Certified (new version); Revised; Discontinued; Superseded.
- [Therapy Goal](../model/subjects/care/care-plan/care-goal.md#lifecycle): Lifecycle status (Proposed → Active → Completed or Cancelled) and achievement status (improving, no change, achieved, not achieved) are separate.

Rules:

- A plan of care states diagnoses, long-term goals, type, amount, frequency and duration; one version is in force per date; certification for Medicare within 30 days or delayed with a reason, recertification at 90 days or on significant change ([Therapy Plan of Care](../model/subjects/care/care-plan/therapy-plan-of-care.md#integrity-rules)).
- Each Therapy Goal has a baseline, a target and a date, and changes status only on a measurement ([Care Goal](../model/subjects/care/care-plan/care-goal.md#integrity-rules)).

Events: Plan of Care Established, Certified, Delayed-Certified, Revised, Recertified, or Discontinued. Therapy Goal Activated, Progressed, Met, Not Met, or Discontinued.

Use cases: [Certify Plan of Care](../model/subjects/care/use-cases/certify-plan-of-care.md). Candidates: Revise Plan of Care (already an alternative of Certify Plan of Care, step 5).

Questions:

1. How are Plans of Care authored, approved, certified, revised, and related to effective Visits? **Default:** authored by the evaluating therapist, sent the same day to the referring practitioner for certification, recertified at 90 days or on significant change; each visit references the plan version in force.
2. How are Therapy Goals measured, reviewed, met, deferred, or discontinued? **Default:** each long-term goal tied to an outcome measure or functional task, reviewed at every progress report, and closed at discharge as met, partly met or not met with the measurement.
3. Who certifies the plan of care, and how are late or missing signatures handled? **Default:** the referring physician or non-physician practitioner; the clinic follows up at 7 and 14 days, holds Medicare claims until signed, and records a delayed certification with its reason when signed after 30 days.

### Treatment Visits

Each attended treatment date is a Therapy Visit. The treating Provider records each intervention delivered with its minutes, the Patient's response, education, and any adverse event. When the visit is signed, its timed minutes become billable units under the Payer's rule.

Business functions: Deliver Services; Manage Cases and Exceptions; Manage Documents and Records.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Therapy Visit | Simple | The visit is where billable units are decided: the timed minutes of all interventions on the date are converted into units under the Payer's rule and the evidence is kept with the visit. | [Therapy Visit](../model/subjects/care/encounter/therapy-visit.md) |
| Intervention Delivery | Simple | Each intervention records its minutes and performer; it feeds the visit's unit derivation and does not carry units of its own. | [Procedure](../model/subjects/care/observation/procedure.md) |
| Visit Note | Standard | The daily note records what was done, for how long, by whom, and the Patient's response; it is signed the same day or within the period the clinic sets, and amended, never overwritten. | [Note](../model/subjects/document/evidence/note.md) |
| Intervention Definition | Standard | A governed type of therapeutic service, with its service code, timed or untimed indicator and permitted disciplines. The clinic's list of interventions maps each to its service code, whether it is timed, and the disciplines that may deliver it. | Not in the model. Specializes [Health Care Service](../model/subjects/care/health-care-service/health-care-service.md) |
| Patient Education | Standard | Education delivered to the Patient or caregiver, documented in the visit. Education is documented within the visit; billed as self-care or home-management training only when it is skilled, one-on-one and timed. | Not in the model. Specializes [Procedure](../model/subjects/care/observation/procedure.md), when billed as self-care training |
| Adverse Event | Standard | A fall, a reaction or a red-flag finding during a visit interrupts treatment, is reported to the referring provider where needed, and may block further treatment until reviewed. | [Incident](../model/subjects/case/case/incident.md) |

Relationships: a Therapy Episode contains Therapy Visits (1:1..M). A Therapy Visit is furnished under one Plan of Care (M:1), has Visit Notes (1:1..M versions), and contains Intervention Deliveries (1:0..M). An Intervention Delivery instantiates one Intervention Definition (M:1) and supports Therapy Goals (M:M). Billable units are decided on the [Therapy Visit](../model/subjects/care/encounter/therapy-visit.md), not on each Intervention Delivery: under the Medicare total-time (8-minute) rule the timed minutes of the whole date of service determine the units, so charges are produced by the visit.

Lifecycles:

- [Therapy Visit](../model/subjects/care/encounter/therapy-visit.md#lifecycle): Planned → In Progress → Documentation Pending → Signed → Co-signed; Amended; Cancelled; Interrupted.
- Visit note ([Note](../model/subjects/document/evidence/note.md)): Draft → Signed; corrected by amendment or superseding version, never edited after signing.

Rules:

- A Therapy Appointment is a plan; a Therapy Visit records actual care. Billing never relies on Appointment status ([Therapy Visit](../model/subjects/care/encounter/therapy-visit.md#integrity-rules), rule 7).
- Units for timed services are derived from the visit's total timed minutes under the Payer's rule (CMS total-time rule or per-code rule), with the evidence kept; untimed services are one unit ([Therapy Visit](../model/subjects/care/encounter/therapy-visit.md#integrity-rules), rules 1–2).
- Assistant-furnished services carry CQ above the 10 % threshold and need the required supervision ([Therapy Visit](../model/subjects/care/encounter/therapy-visit.md#integrity-rules), rules 4–5).
- A precaution, contraindication, red flag, or adverse event requiring escalation prevents incompatible treatment until reviewed ([concepts applications typically add](#concepts-applications-typically-add)).
- Signed clinical notes are immutable; corrections are attributed amendments; a change in units after billing is a replacement claim ([Therapy Visit](../model/subjects/care/encounter/therapy-visit.md#integrity-rules), rule 8).

Events: Therapy Visit Started, Signed, Co-signed, or Amended; Units Derived. Intervention Delivered. Adverse Event Recorded or Escalated.

Use cases: [Record Therapy Visit and Derive Billable Units](../model/subjects/care/use-cases/record-therapy-visit.md). Candidates: Record Adverse Event; Escalate Red Flag (already an alternative of Conduct Initial Evaluation, 3a); Amend Signed Note (already an alternative of Record Therapy Visit, 6b).

Questions:

1. Which intervention categories, service codes, timed-unit rules, modalities, supplies, and supervision rules apply? **Default:** CPT 97xxx codes with the CMS total-time (8-minute) rule for Medicare and payers that adopt it; supervised modalities billed untimed; supplies not billed separately unless the Payer pays for them.
2. What conditions cause treatment to pause, require Provider contact, trigger emergency action, or cause referral elsewhere? **Default:** a red-flag finding, a new neurological deficit, chest pain or a fall stops treatment and is reported to the referring practitioner the same day; emergency services are called for an emergency.
3. Which unit-calculation rule does each Payer use? **Default:** the CMS total-time rule for Medicare, Medicare Advantage and Medicaid plans and for commercial payers unless their policy says the per-code rule — record the rule per Payer and keep the rule applied with each visit.

### Home Exercise Program

Gives the Patient a versioned set of exercise prescriptions to follow outside visits, built from the clinic's exercise library, and tracks adherence.

Business functions: Deliver Services.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Home Exercise Program | Simple | A versioned set of exercise prescriptions, education and precautions for the Patient to follow outside visits. The versioned set of prescriptions given to the Patient; its issue and revisions are documented in the visit note. | Not in the model. Specializes [Care Plan](../model/subjects/care/care-plan/care-plan.md), as a sub-plan of the plan of care |
| Exercise Prescription | Simple | The Patient-specific dose of an exercise (sets, repetitions, load, frequency, progression). | Not in the model. Specializes [Planned Activity](../model/subjects/care/care-plan/planned-activity.md) |
| Exercise Definition | Simple | A reusable definition of a movement or activity with instructions and media. A library of exercises with instructions, images and videos, reused across patients. | Not in the model. Specializes [Health Care Service](../model/subjects/care/health-care-service/health-care-service.md) content |
| Home Program Activity | Standard | A Patient-reported or remotely observed record of home-program performance. Patient-reported or remotely monitored adherence; remote therapeutic monitoring is billable only under its own codes and rules. | Not in the model. Specializes [Observation](../model/subjects/care/observation/observation.md) |

Relationships: a Therapy Episode has Home Exercise Programs (1:0..M versions). A Home Exercise Program contains Exercise Prescriptions (1:M) and receives Home Program Activities (1:M). An Exercise Prescription references one Exercise Definition (M:1).

Events: Home Exercise Program Issued or Revised.

Candidate use cases: Create Home Exercise Program; Issue Program; Revise Prescription; Record Patient Adherence.

Questions:

1. How are Home Exercise Programs created, delivered, translated, acknowledged, and monitored? **Default:** created from the clinic's exercise library at the evaluation, delivered on paper or electronically in the Patient's language, reviewed at each visit, revised as a new version.

### Progress and Discharge

The therapist reports progress against baselines and goals, keeps the referring or certifying practitioner informed, and decides to continue, revise, place on hold, or discharge. Discharge is the finish of the Therapy Episode kept in [Referral, Intake and Episode](#referral-intake-and-episode).

Business functions: Deliver Services; Manage Cases and Exceptions; Manage Documents and Records.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Discharge Summary | Simple | The final note compares discharge measures with baseline, states goal outcomes and the home program, and is sent to the referring practitioner. | [Note](../model/subjects/document/evidence/note.md) |
| Progress Report | Standard | Written by the physical therapist at least every 10 treatment days for Medicare; it compares measures with baseline and goals, justifies continued care, and is what payers ask for to extend an authorization. | [Note](../model/subjects/document/evidence/note.md) |
| Clinical Communication | Standard | Letters and messages to the referring or certifying practitioner (evaluation summary, plan for signature, progress, discharge) are tracked until acknowledged or signed. | [Communication](../model/subjects/document/evidence/communication.md) |
| Discharge | Standard | Discharge reasons (goals met, plateau, Patient choice, non-attendance, referred elsewhere) are tracked because they drive outcome reporting and whether a later return reopens the episode. | Application detail: the **finish** transition of the [Episode of Care](../model/subjects/care/encounter/episode-of-care.md) (*Therapy Episode*), with its reason and date |

Relationships: a Plan of Care requires Progress Reports (1:0..M). A Therapy Episode concludes with a Discharge Summary (1:0..1).

Lifecycles:

- Discharge: The finish transition of the Therapy Episode, with reason, discharge measures and a discharge summary.

Rules:

- Progress reports by the therapist at least every 10 treatment days where Medicare rules apply ([Therapy Plan of Care](../model/subjects/care/care-plan/therapy-plan-of-care.md#integrity-rules), rule 5).
- Discharge records reason, functional status, goal outcomes, remaining limitations, home program and follow-up ([Discharge Therapy Episode](../model/subjects/care/use-cases/discharge-therapy-episode.md)).

Events: Progress Report Due or Completed. Patient Placed on Hold, Transferred, or Discharged.

Use cases: [Report Therapy Progress](../model/subjects/care/use-cases/report-therapy-progress.md); [Discharge Therapy Episode](../model/subjects/care/use-cases/discharge-therapy-episode.md). Candidates: Request Additional Authorization (already an alternative of Report Therapy Progress, step 5); Place Episode on Hold; Reopen Episode (already an alternative of Discharge Therapy Episode, 5b); Communicate with Referring Provider.

Questions:

1. How are progress reports, recertification, requests for additional visits, and discharge decisions handled? **Default:** progress report by the therapist at or before the 10th treatment day; authorization extension requested with it when two visits remain; discharge when goals are met or progress plateaus over two reports.

### Patient Billing and Payment

Collects copayments at each visit, invoices the Patient for what remains their responsibility, and allocates payments.

Business functions: Bill and Invoice.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Patient Invoice | Simple | Copayments are collected at each visit; the invoice bills deductible and coinsurance after adjudication, and any self-pay or ABN-covered services. | [Invoice](../model/subjects/finance/invoice/invoice.md) |
| Payment | Simple | Payer payments arrive with remittances; patient payments are taken at the desk or against invoices and allocated to visits. | [Payment](../model/subjects/finance/payment/payment.md) |

Relationships: a Patient Invoice is settled by Payments (1:0..M).

Events: Copayment Collected. Patient Invoice Issued. Payment Received, Reversed, or Allocated.

Candidate use cases: Invoice Patient.

### Referral, Intake and Episode

Receives the Patient through a referral or direct access, collects intake information before the evaluation, and opens the Therapy Episode: one course of therapy for one concern, from evaluation to discharge.

Business functions: Receive and Evaluate Requests; Manage Applications and Eligibility; Manage Cases and Exceptions.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Referral | Standard | A referral may be required by the state (beyond a direct-access limit), by the Payer (gatekeeper plans, often with a visit limit), or by neither; the clinic tracks each requirement separately from the plan-of-care certification. | [Referral](../model/subjects/care/care-plan/referral.md) |
| Patient Intake | Standard | Intake collects history, red-flag screening, insurance cards, consent and financial-responsibility signatures before the evaluation, so that the first visit is not spent on paperwork. | [Application](../model/subjects/request/request/application.md) |
| Intake Response | Standard | Answers to intake questionnaires (including baseline outcome-measure questionnaires) are kept as the Patient's own report with the date answered. | [Application Answer](../model/subjects/request/request/application-answer.md) |
| Therapy Episode | Standard | The episode is one course of therapy for one concern, from evaluation to discharge; it records the access basis (referral or direct access) and counts against direct-access limits. | [Episode of Care](../model/subjects/care/encounter/episode-of-care.md) |
| Referral Network | Enterprise | An affiliation of referring practitioners and provider organizations sharing patients. | [Party Relationship](../model/subjects/party/party/party-relationship.md) |

Relationships: a Patient has Therapy Episodes (1:0..M). A Referral may initiate Therapy Episodes (1:0..M).

Lifecycles:

- [Referral](../model/subjects/care/care-plan/referral.md#lifecycle): Received → Under Review ⇄ More Information Required → Accepted → Fulfilled → Expired; Declined; Redirected.
- Patient intake ([Application](../model/subjects/request/request/application.md)): Started → In Progress → Ready for Review → Complete; On Hold; Withdrawn.
- [Therapy Episode](../model/subjects/care/encounter/episode-of-care.md#lifecycle): Planned → Active ⇄ On Hold → Finished (discharge with reason) → reopened within the period the clinic sets.

Rules:

- A Therapy Episode identifies the Patient, clinic, presenting concern, managing therapist, start date, and access basis; a direct-access episode stops at the state's limit without a referral ([Episode of Care](../model/subjects/care/encounter/episode-of-care.md#in-industries)).
- Referral requirements are evaluated independently from payer authorization, plan certification and clinical need ([Referral](../model/subjects/care/care-plan/referral.md#integrity-rules)).

Events: Referral Received, Accepted, Declined, Expired, or Fulfilled. Patient Intake Started or Completed.

Candidate use cases: Complete Intake; Capture Consent and Financial Responsibility.

Questions:

1. How are Referrals received, validated, accepted, expired, renewed, and linked to Episodes? **Default:** received by fax or electronic referral, validated for Patient, referring provider NPI, diagnosis and requested service, accepted within one business day, and linked to one Therapy Episode.
2. What intake forms, consent, medical history, red-flag screening, and accessibility information are required? **Default:** consent to treat, notice of privacy practices acknowledgment, financial responsibility and assignment of benefits, health history with red-flag screening, and one baseline outcome questionnaire for the body region.

### Coverage and Authorization

Verifies the Patient's therapy benefits, obtains the Payer's authorization where required, and burns it down with each signed visit. For Medicare it tracks the therapy threshold and the notices for care not expected to be covered.

Business functions: Manage Applications and Eligibility.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Coverage | Standard | Therapy benefits are limited by visit maximums, authorization requirements and, for Medicare, the annual therapy threshold; workers' compensation and auto coverage apply only to the accepted injury. | [Health Coverage](../model/subjects/coverage/coverage/health-coverage.md) |
| Eligibility Verification | Standard | Verify for the physical therapy service type: visit limits and used visits, therapy copayment, the visit after which authorization is required, and for Medicare the therapy amount accrued toward the KX threshold. | [Eligibility Verification](../model/subjects/coverage/coverage/eligibility-verification.md) |
| Therapy Authorization | Standard | Authorizations come in blocks of visits or units for a date range; each signed visit burns them down, and the clinic requests an extension with a progress report before the block runs out. | [Prior Authorization](../model/subjects/case/decision/prior-authorization.md) |
| Advance Beneficiary Notice | Standard | For Medicare Patients, a signed notice before a service the clinic expects Medicare not to cover (for example care beyond medical necessity) is what lets the clinic bill the Patient if Medicare denies; it is recorded per service and period and drives the GA modifier. | [Consent](../model/subjects/information/consent/consent.md) |
| Payer Contract | Enterprise | The agreement with a Payer that carries its fee schedule, timely-filing and appeal terms. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |
| Utilization Review | Enterprise | Payer- or organization-side review of the necessity of care. | [Medical Case](../model/subjects/care/encounter/medical-case.md) |

Relationships: an Eligibility Verification evaluates one Coverage (M:1). A Therapy Visit consumes at most one Therapy Authorization (M:0..1).

Lifecycles:

- [Therapy Authorization](../model/subjects/case/decision/prior-authorization.md#lifecycle): Requested ⇄ Pended → Approved or Partially Approved → Exhausted or Expired; Denied → peer-to-peer or Appeal; an extension is a new request.

Rules:

- Each signed visit consumes its authorization; services beyond the remaining quantity or dates are refused for that Payer unless an extension, a financial agreement or another payer applies ([Prior Authorization](../model/subjects/case/decision/prior-authorization.md#integrity-rules)).

Events: Eligibility and Therapy Benefits Verified. Authorization Requested, Approved, Denied, Extended, Exhausted, or Expired; Authorization Alert Raised. KX Threshold Reached; Advance Beneficiary Notice Signed.

Use cases: [Verify Eligibility and Benefits](../model/subjects/care/use-cases/verify-eligibility-and-benefits.md); [Request Prior Authorization](../model/subjects/care/use-cases/request-prior-authorization.md).

Questions:

1. Which payer, employer, case-management, public-funding, or cash-pay arrangements are supported? **Default:** commercial plans, Medicare, Medicare Advantage, Medicaid, workers' compensation and auto, plus cash pay at a published rate.
2. How are eligibility, visit limits, prior authorization, unit authorization, certification, and utilization tracked? **Default:** eligibility checked before the evaluation and monthly; visit limits and authorizations burned down by each signed visit with an alert at two visits remaining; certification tracked per plan version.
3. How are the Medicare therapy threshold and non-covered care handled? **Default:** track the amount accrued this calendar year from eligibility responses and the clinic's own claims; add KX above the threshold when the documentation supports medical necessity; issue an Advance Beneficiary Notice before care the therapist judges no longer medically necessary.
4. Are workers' compensation and auto injury cases supported, and with which parties? **Default:** yes — record the carrier claim number, date of injury, adjuster, employer and case manager on the coverage; obtain the carrier's authorization before the evaluation where the state's rules require it.

### Claims and Remittance

Creates charges from signed visits, bills them to Payers on claims, posts remittances, and works each denial to a corrected claim, an appeal, or a write-off.

Business functions: Bill and Invoice; Manage Cases and Exceptions.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Therapy Charge | Standard | Charges are created from the signed visit, one per service code with the derived units, at the clinic's standard fee. | [Charge](../model/subjects/finance/invoice/charge.md) |
| Claim | Standard | A private practice bills on the professional claim with the certifying practitioner as referring provider; hospital departments bill on the institutional claim. | [Health Care Claim](../model/subjects/coverage/coverage/health-care-claim.md) |
| Claim Line | Standard | Every line carries GP; KX above the therapy threshold; CQ for assistant-furnished services; 59 or an X modifier only where the documentation shows distinct services. | [Claim Line](../model/subjects/coverage/coverage/claim-line.md) |
| Adjudication | Standard | Line decisions show unit reductions, bundling and the assistant payment reduction separately, which is what the clinic analyses to change its documentation or coding. | [Claim Adjudication](../model/subjects/care/claim-adjudication/claim-adjudication.md) |
| Remittance Advice | Standard | Weekly remittances from each Payer are posted in bulk; unmatched claims and recoupments are worked separately. | [Remittance Advice](../model/subjects/care/claim-adjudication/remittance-advice.md) |
| Denial | Standard | Therapy denials cluster around authorization, certification, units and modifiers; each is worked to a corrected claim, an appeal or a write-off before its deadline. | [Claim Denial](../model/subjects/care/claim-adjudication/claim-denial.md) |
| Appeal | Standard | Medical-necessity appeals rest on the progress reports and outcome measures; unit appeals rest on the documented minutes. | [Appeal](../model/subjects/care/claim-adjudication/appeal.md) |
| Fee Schedule | Enterprise | Two kinds are needed: the organization's own charge master (one standard charge per code, billed to every payer) and each Payer's contracted fee schedule (the allowed amount per code and modifier), which is what estimates use and what underpayments are detected against. | [Price List](../model/subjects/product/offering/price-list.md) |

Relationships: a Therapy Visit produces Therapy Charges (1:0..M). A Claim contains Claim Lines (1:M) and receives Adjudications (1:0..M). A Claim Line references Therapy Charges (M:M). A Remittance Advice explains at most one Payment (1:0..1).

Rules:

- Lines carry GP; KX above the Medicare therapy threshold with documented necessity; GA only with a signed ABN ([Claim Line](../model/subjects/coverage/coverage/claim-line.md#integrity-rules)).

Events: Charge Created, Corrected, or Voided. Claim Submitted, Rejected, Adjudicated, Denied, or Appealed. Remittance Posted.

Use cases: [Submit Claim](../model/subjects/care/use-cases/submit-claim.md); [Post Remittance](../model/subjects/care/use-cases/post-remittance.md); [Work Claim Denial](../model/subjects/care/use-cases/work-claim-denial.md).

Questions:

1. Which claims, invoices, remittances, denials, appeals, Patient balances, and payment workflows are needed? **Default:** professional claims, electronic remittances, denial worklists by category and deadline, first-level appeals, patient invoices after adjudication and copayments at each visit.

### Records and Governance

Governs consent, access to and disclosure of Patient information, the evidence that must stay immutable, the systems that are authoritative for each kind of data, and the outcomes the clinic measures and publishes.

Business functions: Govern Information Access; Manage Documents and Records; Manage Business Information; Assess Program and Mission Impact.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Consent | Standard | Several distinct documents are kept, each with its own scope and period: consent to treat, acknowledgment of the notice of privacy practices, financial responsibility and assignment of benefits, HIPAA authorization for disclosures outside treatment, payment and operations, consent under 42 CFR Part 2 for substance-use-disorder records, and the Advance Beneficiary Notice for Medicare services expected not to be covered. | [Consent](../model/subjects/information/consent/consent.md) |
| Audit Event | Standard | Every access to and action on protected health information is recorded; the audit trail is what a privacy investigation, an emergency-access review and an accounting of disclosures are drawn from. | [Audit Event](../model/subjects/information/consent/audit-event.md) |
| Data Sharing Agreement | Enterprise | An agreement governing exchange of health information with another organization. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |
| Terminology Mapping | Enterprise | A governed map between code systems. | [Classification Scheme](../model/subjects/classification/classification/classification-scheme.md) |

Rules:

- Patient information access and disclosure follow the [Health Care rules](health-care.md#capabilities).

Events: Clinical Record Accessed, Disclosed, Signed, or Amended.

Use cases: [Review Access Audit](../model/subjects/care/use-cases/review-access-audit.md). Candidates: Publish Quality Measures.

Questions:

1. Which clinical, functional, operational, financial, safety, satisfaction, and quality outcomes must be measured? **Default:** change in outcome measure from evaluation to discharge and share reaching MCID, visits per episode, cancellation and no-show rates, units per visit, denial rate, and net collection per visit.
2. Which external systems are authoritative for identity, referrals, schedules, coverage, documentation, exercise content, claims, and payment? **Default:** the clinic's own record for patients, schedules, notes and charges; the Payer for coverage, authorization and adjudication; the exercise-content provider for exercise definitions.
3. What evidence must remain immutable for clinical, legal, payer, professional, and audit purposes? **Default:** signed notes and amendments, the plan of care with its certification, unit-derivation evidence, ABNs and consents, claims as sent and remittances as received.

## First slice

The vertical slice from referral to payment for a therapy episode uses these use cases; the shared revenue-cycle ones come from Health Care. The [Physical Therapy Episode](../model/subjects/care/workflows/physical-therapy-episode.md) workflow puts them in order.

- Register Patient ([Patients, Providers and Clinic](#patients-providers-and-clinic))
- Verify Eligibility and Benefits; Request Prior Authorization ([Coverage and Authorization](#coverage-and-authorization))
- Conduct Initial Evaluation ([Evaluation and Outcome Measures](#evaluation-and-outcome-measures))
- Certify Plan of Care ([Plan of Care and Goals](#plan-of-care-and-goals))
- Check In Patient ([Scheduling and Attendance](#scheduling-and-attendance))
- Record Therapy Visit and Derive Billable Units ([Treatment Visits](#treatment-visits))
- Report Therapy Progress; Discharge Therapy Episode ([Progress and Discharge](#progress-and-discharge))
- Submit Claim; Post Remittance; Work Claim Denial ([Claims and Remittance](#claims-and-remittance))

Use cases without a link in the capability sections are candidates an application defines itself.

## Modeling guidance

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

- **Appointment Equals Treatment.** An Appointment reserves time. A Therapy Visit records actual care, and Intervention Delivery records what occurred.
- **Evaluation Equals Plan of Care.** The Evaluation supplies evidence and clinical reasoning. The Plan of Care is the governed, effective-dated plan that follows from it.
- **Treatment Plan Equals Billing Codes.** A Plan describes clinical intent and goals. Billing codes classify documented services after delivery under payer rules.
- **One Free-Text Visit Note.** A narrative alone cannot reliably support provenance, goal tracking, outcome comparison, intervention dosage, unit calculation, authorization consumption, or analytics.
- **Current Plan Reconstructs Historical Care.** Plan revisions change goals and interventions. Each Visit must retain the Plan version and rules effective when care occurred.
- **Exercise Equals Home Program.** An Exercise is reusable content. A Prescription is Patient-specific, and a Home Exercise Program is a versioned collection with instructions and effective dates.
- **Goal Status Without Evidence.** “Met” or “not met” must link to measurements, observations, Patient reports, clinical reasoning, and assessment date.
- **Authorization Equals Clinical Approval.** Payer permission does not establish clinical appropriateness, Patient consent, valid referral, or Provider scope.
- **Certification Equals Referral.** A referral asks for therapy; certification approves the therapist's plan for a period. Medicare requires certification even when the state allows direct access without a referral.
- **Scheduled Minutes Equal Billable Units.** Scheduled duration, attended time, treatment time, timed minutes, untimed services, and billable units are different measures.
- **Units per Intervention.** Rounding each intervention's minutes into units separately overbills or underbills under the CMS total-time rule, which counts the timed minutes of the whole visit; per-intervention rounding is right only for payers that use the per-code rule.
- **Patient Equals Portal User.** A Patient may have no account, and a caregiver or representative may use the portal under scoped authority.

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, specializing the canonical concept named.

| Concept | Capability | What it is | Specializes |
|---|---|---|---|
| Supervision Arrangement | Patients, Providers and Clinic | The standing arrangement under which a therapist supervises named assistants at a location, with the level required. | [Practitioner Role](../model/subjects/care/health-care-organization/practitioner-role.md) |
| Waitlist | Scheduling and Attendance | Patients waiting for a first evaluation slot, by priority and referral date. | A view of [Appointment](../model/subjects/scheduling/appointment/appointment.md) in waitlisted status |
| Program Enrollment and Care Pathway | Plan of Care and Goals | Enrollment in a protocol-driven program (post-operative ACL, vestibular) with its standard plan. | [Care Plan](../model/subjects/care/care-plan/care-plan.md) |
| Work Injury Case and Legal Case | Coverage and Authorization | The employer, adjuster, case manager or attorney matter around an injury. | [Medical Case](../model/subjects/care/encounter/medical-case.md) |
| Authorization Utilization | Coverage and Authorization | A report of authorized, used and remaining visits per authorization. | Derived from [Prior Authorization](../model/subjects/case/decision/prior-authorization.md) |
| Remote Monitoring | Home Exercise Program | Remote therapeutic monitoring device data and billing periods. | [Observation](../model/subjects/care/observation/observation.md) |
| Quality Measure, Patient-Reported Outcome reporting and Clinical Registry submission | Records and Governance | Defined measures of care quality, outcomes reported by the patient, and submission of both to a clinical registry. | [Measure](../model/subjects/measurement/measure/measure.md) |

## Scenarios worth testing

Direct access past the state limit; authorization required before treatment; authorization exhausted mid-series; Patient no-show; delayed certification; recertification at 90 days; significant plan change; assistant treatment with CQ; 8-minute rule with mixed timed and untimed codes; per-code rule payer; progress report due on the 10th treatment day; KX threshold crossed; ABN on file; unit reduction on remittance; claim denial and appeal; goals-met discharge; administrative discharge for non-attendance.
