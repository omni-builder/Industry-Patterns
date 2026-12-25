---
type: industry-pattern
title: "Health Care"
description: "Patients, providers and encounters, care plans, clinical evidence, coverage, prior authorization and claims."
---

# Health Care Model Pattern

Domain: [Health Care Clinics](../domains/function-matrix.md#health-care-clinics): the business functions to discover first ([all functions](../business-functions/functions.md)).

## Intent

Model organizations that register patients, coordinate providers and facilities, schedule and deliver care, record encounters and clinical evidence, manage care plans and cases, obtain consent and authorization, and bill for care through claims, remittances, denials and patient statements.

This is a logical business pattern, not a clinical terminology, interoperability, privacy, or regulatory standard. Where a rule depends on United States programs and law (Medicare, HIPAA, X12 transactions), the pattern says so; implementations map concepts to the standards and jurisdictional requirements that apply to them.

## Business overview

**Patient Need → Access/Appointment → Eligibility and Authorization → Encounter → Assessment → Order/Plan → Service Delivery → Outcome → Charge → Claim → Remittance → Denial or Patient Balance → Payment**

A Patient receives care from one or more Providers at a Facility or through a virtual Channel. Before care, the clinic verifies the Patient's Health Coverage and benefits for the service, obtains a referral or prior authorization where the Payer requires one, and estimates what the Patient will owe. An Appointment may schedule an Encounter. During the Encounter, Providers record observations, conditions, diagnoses, procedures, orders, and a plan of care. Consent, privacy, provenance, and access controls govern sensitive information. Delivered services generate Charges, which are assembled into Claims for each Payer in coverage order. The Payer's Remittance Advice reports a Claim Adjudication for each claim; the billing office posts payments and adjustments, works Denials and Appeals, bills the next Payer, and sends the guarantor a Patient Statement for what remains.

## Pattern variants

### Simple

Use for a focused clinic or prototype.

Core concepts: Patient; Provider; Facility; Appointment; Encounter; Clinical Note; Health Care Service; Patient Statement; Payment.

### Standard

Use as the default for operational health-care applications.

Adds: Patient Identifier; Related Person; Practitioner Role; Health Care Organization; Location; Schedule; Referral; Episode of Care; Medical Case; Care Team; Condition; Diagnosis; Observation; Procedure; Service Request; Medication Order; Care Plan; Consent; Disclosure; Coverage; Eligibility Verification; Authorization; Guarantor; Patient Account; Fee Schedule; Code System; Charge; Patient Responsibility Estimate; Claim; Claim Line; Adjudication; Claim Adjustment; Remittance Advice; Denial; Appeal; Supporting Document; Audit Event.

### Enterprise

Use for integrated delivery networks, hospitals, insurers, public health, research, multi-jurisdiction operations, or longitudinal records.

Adds: Organization Network; Department; Bed and Capacity Management; Transfer; Clinical Pathway; Cohort; Registry; Terminology Mapping; Master Patient Index; Provider Directory; Payer Contract; Risk Assessment; Utilization Management; Quality Measure; Population Measure; Research Consent; Data Sharing Agreement. These are listed under [Concepts applications typically add](#concepts-applications-typically-add).

## Actors and roles

See [canonical actors and roles](behavior/health-care.md#actors-and-roles).

## Identity and demographic concepts

### Patient

Canonical concept: [Patient](../model/subjects/care/patient/patient.md).

Everything clinical and financial hangs on the Patient record, so the decisions that matter are identity ones: when registration may create a new record, when a likely duplicate must be reviewed, and how a merge or unmerge is carried out without losing history.

### Patient Identifier

Canonical concept: [External Identifier](../model/subjects/information/external-identifier/external-identifier.md) (as Patient Identifier).

A Patient has a medical record number in each organization and also carries the identifiers others issue (member identifiers, a national or state identifier); each is kept with its issuer so that records received from outside can be matched and a merge keeps the retired numbers as alternates.

### Related Person

Canonical concept: [Related Person](../model/subjects/care/patient/related-person.md).

The question each Related Person answers is what they may do: give consent, receive information, sign for the Patient, or pay. That depends on recorded legal authority (parent of a minor, guardian, health-care agent), not on being listed as a contact.

### Patient Contact

Canonical concept: [Party Contact](../model/subjects/party/contact-mechanism/party-contact.md) (as Patient Contact).

Contacts carry the Patient's permission for each channel (for example whether voicemail or text messages may mention appointments or balances), which reminder and statement processes must respect.

## Organization, provider, facility, and location

### Health Care Organization

Canonical concept: [Health Care Organization](../model/subjects/care/health-care-organization/health-care-organization.md).

The organization is usually the billing provider on claims: its NPI and tax identifier, and its enrollment with each Payer, decide whether and where it is paid.

### Provider

Canonical concept: [Provider](../model/subjects/care/health-care-organization/provider.md).

One Provider can be the rendering, referring, ordering or supervising provider on different claims; payers check each against licensure and enrollment, so these capacities are recorded per service, not as a single "doctor" field.

### Practitioner Role

Canonical concept: [Practitioner Role](../model/subjects/care/health-care-organization/practitioner-role.md).

The role says where and for whom a Provider may practise (organization, locations, services, privileges, required supervision); scope checks on orders, signatures and claims are made against the role in force on the date.

### Facility

Canonical concept: [Facility](../model/subjects/location/facility/facility.md).

The facility where care happens decides the place of service on the claim (office, outpatient hospital, home, telehealth) and with it the fee the Payer pays.

### Location

Canonical concept: [Geographic Location](../model/subjects/location/geographic-location/geographic-location.md) (as Location).

Rooms, departments and service addresses within a facility are what schedules book and encounters record; the service facility address reported on claims comes from here.

## Access and scheduling concepts

### Schedule

Canonical concept: [Schedule](../model/subjects/scheduling/appointment/schedule.md).

Provider and room templates (new-patient slots, follow-up slots, blocked time) decide which appointments the front desk can offer and how far ahead.

### Appointment

Canonical concept: [Appointment](../model/subjects/scheduling/appointment/appointment.md).

Booking is where most revenue-cycle problems are prevented: the appointment is the trigger for eligibility verification, referral and authorization checks, and the patient estimate, and its arrival status is when the copayment is collected.

### Appointment Participant

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Appointment Participant).

Participants beyond the Patient and Provider (an interpreter, a caregiver, a room or device) must each be available for the booking to stand.

### Referral

Canonical concept: [Referral](../model/subjects/care/care-plan/referral.md).

A referral serves two purposes that must be kept apart: the clinical request from one Provider to another, and, for gatekeeper plans, a condition of payment with its own number, visit limit and expiration date.

## Care context

### Encounter

Canonical concept: [Encounter](../model/subjects/care/encounter/encounter.md).

The Encounter is the unit of documentation and of billing for professional services: its rendering Provider, place of service, diagnoses with their rank, and procedures become the claim's content.

### Episode of Care

Canonical concept: [Episode of Care](../model/subjects/care/encounter/episode-of-care.md).

Episodes group encounters for one concern under one responsible organization, for example a course of therapy or a pregnancy; an encounter may belong to more than one episode.

### Medical Case

Canonical concept: [Medical Case](../model/subjects/care/encounter/medical-case.md).

Use a Medical Case for managed work about the Patient that is not itself care: care management, utilization review, a work-injury case with an employer and adjuster.

### Care Team

Canonical concept: [Care Team](../model/subjects/care/encounter/care-team.md).

Team membership is often what grants a clinician routine access to a Patient's record; it is dated so that access ends when the membership does.

### Care Team Member

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Care Team Member).

Each member's role (attending, care manager, therapist, family caregiver) decides what they are responsible for and are told.

## Clinical evidence and assessment

### Clinical Note

Canonical concept: [Note](../model/subjects/document/evidence/note.md) (as Clinical Note).

The signed note is the legal record of the encounter and the evidence a Payer reviews in a records request or an appeal; it is corrected only by signed amendment.

### Supporting Document

Canonical concept: [Evidence](../model/subjects/document/evidence/evidence.md) (as Supporting Document).

Scanned referrals, outside records, insurance cards, signed consent forms and payer correspondence are kept as evidence with their source, and attached to the authorization, claim or appeal they support.

### Observation

Canonical concept: [Observation](../model/subjects/care/observation/observation.md).

Vital signs, results, scores and exam findings are recorded as observations with their method and performer, so that trends, outcome measures and quality reporting compare like with like.

### Condition

Canonical concept: [Condition](../model/subjects/care/observation/condition.md).

The problem list is maintained across encounters; its clinical status (active, resolved) and verification status (confirmed, refuted) are tracked separately.

### Diagnosis

Canonical concept: [Diagnosis](../model/subjects/care/observation/diagnosis.md).

Diagnoses are what claims point to: each has a role and a rank in its encounter, and each claim line points to the one to four diagnoses that justify it.

### Procedure

Canonical concept: [Procedure](../model/subjects/care/observation/procedure.md).

A procedure records what was actually done and by whom; its code and documented time are the source of the service code and units billed.

### Specimen

Canonical concept: [Specimen](../model/subjects/care/observation/specimen.md).

Specimens matter where the organization collects samples for a laboratory: the rule that matters is positive identification at collection and receipt.

## Requests, orders, and care planning

### Service Request

Canonical concept: [Health Care Service Request](../model/subjects/request/request/health-care-service-request.md) (as Service Request), a specialization of [Service Request](../model/subjects/request/request/service-request.md).

The signed order is both the clinical instruction and, for many services, the document the Payer requires before it pays; it is what a prior authorization is requested for.

### Medication Order

Canonical concept: [Medication Order](../model/subjects/care/care-plan/medication-order.md).

Applications that prescribe need the order and its signature; dispensing and administration are outside this pattern.

### Care Plan

Canonical concept: [Care Plan](../model/subjects/care/care-plan/care-plan.md).

A care plan answers who is accountable for which goals and activities and when the plan is reviewed; therapy plans of care add certification by a physician or practitioner (see [Physical Therapy Clinic](physical-therapy-clinic.md)).

### Care Goal

Canonical concept: [Care Goal](../model/subjects/care/care-plan/care-goal.md).

Goals carry a baseline and a target so that progress, and any claim that care is still needed, can be judged against measurements.

### Planned Activity

Canonical concept: [Planned Activity](../model/subjects/care/care-plan/planned-activity.md).

Planned activities are what orders and appointments are created from, and what delivered services are traced back to.

## Service delivery

### Health Care Service

Canonical concept: [Health Care Service](../model/subjects/care/health-care-service/health-care-service.md).

The organization's service catalog links each service to its billing codes, standard duration and the specialties that may deliver it.

### Service Delivery

Canonical concept: [Fulfillment](../model/subjects/fulfillment/fulfillment/fulfillment.md) (as Service Delivery).

A delivery is the documented performance of an ordered or planned service within an encounter; charges are created only from completed, signed deliveries.

### Authorization

Canonical concept: [Prior Authorization](../model/subjects/case/decision/prior-authorization.md) (as Authorization).

The Payer's approval before service, counted in visits, units or days for a period; it is consumed as services are delivered, cited on the claim, and its absence is the commonest preventable denial.

## Consent, privacy, and provenance

### Consent

Canonical concept: [Consent](../model/subjects/information/consent/consent.md).

Several distinct documents are kept, each with its own scope and period: consent to treat, acknowledgment of the notice of privacy practices, financial responsibility and assignment of benefits, HIPAA authorization for disclosures outside treatment, payment and operations, consent under 42 CFR Part 2 for substance-use-disorder records, and the Advance Beneficiary Notice for Medicare services expected not to be covered.

### Access Restriction

Canonical concept: [Access Restriction](../model/subjects/information/consent/access-restriction.md).

Restrictions record what the Patient or the law has limited: a Patient who paid in full may restrict disclosure of that service to the health plan, and sensitive categories (substance-use-disorder, some behavioral-health and reproductive-health records) may need segmentation.

### Provenance

Canonical concept: [Provenance](../model/subjects/information/consent/provenance.md).

Provenance distinguishes a fact recorded here from one received from outside, which stays an assertion of its source until a local clinician verifies it.

### Audit Event

Canonical concept: [Audit Event](../model/subjects/information/consent/audit-event.md).

Every access to and action on protected health information is recorded; the audit trail is what a privacy investigation, an emergency-access review and an accounting of disclosures are drawn from.

### Disclosure

Canonical concept: [Audit Event](../model/subjects/information/consent/audit-event.md) (as Disclosure).

A disclosure of protected health information outside the organization is recorded with recipient, purpose and description so the Patient's right to an accounting of disclosures can be met.

## Coverage, claim, and payment

### Coverage

Canonical concept: [Health Coverage](../model/subjects/coverage/coverage/health-coverage.md) (as Coverage).

Coverage drives who is billed, in which order, and what the Patient pays at the desk; the order of coverages (primary, secondary) is a decision with a recorded basis, not the order the cards were scanned.

### Eligibility Verification

Canonical concept: [Eligibility Verification](../model/subjects/coverage/coverage/eligibility-verification.md).

The Payer's response, recorded as received with its benefits per service type, is the evidence for the estimate, the copayment collected and the decision to treat; it is repeated when it is too old to rely on.

### Guarantor

Canonical concept: [Guarantor](../model/subjects/party/party/guarantor.md).

The guarantor receives statements for what insurance does not pay; for a minor it is usually a parent, and for a work injury the employer's carrier is billed instead.

### Patient Account

Canonical concept: [Billing Account](../model/subjects/finance/invoice/billing-account.md) (as Patient Account).

The account collects a guarantor's charges, insurance payments, adjustments and patient payments; its balance is split into insurance balance and patient balance, and aged on each.

### Fee Schedule

Canonical concept: [Price List](../model/subjects/product/offering/price-list.md) (as Fee Schedule).

Two kinds are needed: the organization's own charge master (one standard charge per code, billed to every payer) and each Payer's contracted fee schedule (the allowed amount per code and modifier), which is what estimates use and what underpayments are detected against.

### Code System

Canonical concept: [Classification Scheme](../model/subjects/classification/classification/classification-scheme.md) (as Code System).

Diagnoses, procedures and services are coded in versioned code sets (ICD-10-CM, CPT, HCPCS, place-of-service and adjustment reason codes); each code is valid for a period, and a service is coded with the version in effect on its date.

### Charge

Canonical concept: [Charge](../model/subjects/finance/invoice/charge.md).

A charge is created from a signed, completed service at the organization's standard fee; it is the same amount whichever Payer is billed, and corrected by reversal, never by editing a charge already billed.

### Patient Responsibility Estimate

Canonical concept: [Quote](../model/subjects/request/quote/quote.md) (as Patient Responsibility Estimate).

The estimate applies the Payer's contracted amount to the Patient's remaining deductible, coinsurance and copayment from the latest verification; for uninsured and self-pay Patients it is the good faith estimate federal law requires.

### Claim

Canonical concept: [Health Care Claim](../model/subjects/coverage/coverage/health-care-claim.md) (as Claim).

A claim is one submission to one Payer; a replacement, a void and a secondary payer's claim are separate claims linked to the original, and each is bound by that Payer's timely-filing limit.

### Claim Line

Canonical concept: [Claim Line](../model/subjects/coverage/coverage/claim-line.md).

The line is what the Payer adjudicates: code, modifiers, units, charge and diagnosis pointers; most denials are decided line by line.

## Remittance, denials, and patient balance

### Adjudication

Canonical concept: [Claim Adjudication](../model/subjects/care/claim-adjudication/claim-adjudication.md) (as Adjudication).

Each adjudication is posted as received, claim and line, so the account shows what the Payer allowed, paid and adjusted and what moved to the Patient; a reversal and the corrected decision are new adjudications, not edits.

### Claim Adjustment

Canonical concept: [Claim Adjustment](../model/subjects/care/claim-adjudication/claim-adjustment.md).

The group code on each adjustment decides what happens to the money: CO is written off, PR moves to the Patient (or the next Payer), and denial reason codes open work.

### Remittance Advice

Canonical concept: [Remittance Advice](../model/subjects/care/claim-adjudication/remittance-advice.md).

One remittance pays many claims; it is reconciled to the bank deposit before posting, and its provider-level adjustments (recoupments, interest) are posted to the claims they concern.

### Denial

Canonical concept: [Claim Denial](../model/subjects/care/claim-adjudication/claim-denial.md) (as Denial).

Denials are worked in queues by category and deadline; each is resolved by a corrected claim, an appeal, billing another party, or a write-off, and closed with its root cause so that prevention can be measured.

### Appeal

Canonical concept: [Appeal](../model/subjects/care/claim-adjudication/appeal.md).

Appeals follow the Payer's levels and deadlines (for Medicare, redetermination within 120 days of the initial decision); they apply to claim decisions and to prior-authorization denials.

### Patient Statement

Canonical concept: [Invoice](../model/subjects/finance/invoice/invoice.md) (as Patient Statement).

Statements bill the guarantor for patient balance only after every Payer that may pay has adjudicated; they follow the organization's statement cycle and its financial-assistance and collection policy.

### Payment

Canonical concept: [Payment](../model/subjects/finance/payment/payment.md).

Insurance payments arrive by remittance and are allocated to claim lines; patient payments (copayments at the desk, statement payments, payment plans) are allocated to the guarantor's oldest or designated balances.

## Relationship model

See [canonical relationship model](behavior/health-care.md#relationship-model).

## Lifecycle models

See [canonical lifecycle models](behavior/health-care.md#lifecycle-models).

## Business events

See [canonical business events](behavior/health-care.md#business-events).

## Baseline business and integrity rules

See [canonical baseline business and integrity rules](behavior/health-care.md#baseline-business-and-integrity-rules).

## Interoperability and terminology guidance

- Keep the logical MDE model independent of transport formats.
- Map concepts to applicable interoperability resources only at an integration boundary: FHIR for clinical and patient-access exchange, X12 270/271, 278, 837, 276/277 and 835 for eligibility, authorization, claims, claim status and remittance in the United States.
- Store terminology system, code, display, version, and mapping provenance when coded clinical meaning matters.
- Do not silently translate between terminology systems without retaining the source concept and mapping evidence.
- Treat externally received records as assertions with source and provenance, not automatically as locally verified truth.
- Use jurisdiction-specific profiles for required identifiers, consent, privacy, claims, and reporting.

## AI modeling questions

1. Is the scope clinic, hospital, laboratory, pharmacy, home care, insurer, public health, research, or a combination? **Default:** a provider organization (clinic or group practice) with outpatient encounters and professional claims — hospital, inpatient and payer-side scopes add concepts this pattern does not carry.
2. Which jurisdictions, privacy obligations, professional regulations, and data residency rules apply? **Default:** United States federal rules (HIPAA privacy and security, 42 CFR Part 2 where substance-use-disorder records are held) plus the state of each practice location — confirm state rules on minors' consent and record retention.
3. Which Party roles exist for Patients, guardians, Providers, guarantors, and Payers? **Default:** Patient, Related Person with recorded legal authority, Provider in its claim capacities (billing, rendering, referring), Guarantor, Payer — one Person may hold several roles.
4. How is Patient identity established, matched, merged, corrected, and audited? **Default:** search before registration on name, date of birth, sex, phone and identifiers; likely duplicates reviewed by a registration lead; merges and unmerges by the health-information-management team with full history ([Merge Patient Records](../model/subjects/care/use-cases/merge-patient-records.md)).
5. Which care settings and Encounter types are supported? **Default:** office, telehealth and home visits — inpatient and emergency settings add admission, bed and discharge concepts.
6. Are Episodes, Cases, and Care Plans distinct in this organization? **Default:** yes — an Episode groups care for one concern, a Medical Case is managed non-clinical work, a Care Plan is the accountable plan; collapse them only if the business never needs two of them at once.
7. Which services require clinical orders, consent, organizational approval, or payer authorization? **Default:** imaging, procedures and therapy require a signed order; procedures need written informed consent; payer authorization per the Payer's list (see question 15).
8. Which clinical observations, conditions, diagnoses, procedures, medications, and documents are in scope? **Default:** problem list, encounter diagnoses, vital signs, procedures and notes — medication administration, laboratory and imaging workflows are outside this pattern.
9. Which terminology systems and interoperability profiles are required? **Default:** ICD-10-CM for diagnoses, CPT and HCPCS for services, SNOMED CT and LOINC where clinical exchange needs them; US Core FHIR profiles and the X12 transaction set for payers.
10. What information may each actor access, for which purpose, and under which consent or policy? **Default:** role-based access for every workforce member; per-request minimum-necessary review for payment and operations disclosures; no minimum-necessary limit on disclosures for treatment or to the Patient; emergency access by explicit break-the-glass with Privacy Officer review ([Invoke Emergency Access](../model/subjects/care/use-cases/invoke-emergency-access.md)).
11. Does billing use direct invoices, insurance Claims, public funding, capitation, bundled payment, or several methods? **Default:** fee-for-service insurance claims to commercial plans, Medicare and Medicaid, with patient statements for the remainder and self-pay at a published cash price.
12. Which quality, safety, operational, financial, and population outcomes must be measured? **Default:** days in accounts receivable, clean-claim rate, denial rate by category, net collection rate, appointment no-show rate; clinical quality measures only where a program requires them.
13. What must be retained as immutable legal or clinical evidence? **Default:** signed notes and their amendments, consents and authorizations, submitted claims as sent, remittances as received, and audit events — retained for the longest of the state's medical-record period and six years for HIPAA documentation.
14. Which external systems are authoritative for identity, scheduling, clinical data, pharmacy, laboratory, imaging, claims, or payment? **Default:** the organization's own record is authoritative for its Patients, encounters and charges; the Payer is authoritative for coverage, authorization and adjudication, recorded as received.
15. Which Payers require prior authorization or a referral, for which services, counted in which unit? **Default:** keep a per-Payer, per-plan table of services needing authorization (unit: visits, units or days, and the date range) and of plans needing a primary-care referral; check it at booking — Payers change these lists every year.
16. Where does the order of coverages come from? **Default:** the Patient's answers to a coordination-of-benefits questionnaire at registration (and the Medicare Secondary Payer questionnaire for Medicare beneficiaries), confirmed by the eligibility response; injury-related services go to workers' compensation or auto coverage first.
17. What is the patient-responsibility collection policy at check-in? **Default:** collect the copayment, and any prior balance, at arrival; collect a deposit toward the estimated deductible or coinsurance for high-cost services; never refuse emergency care for payment.
18. What timely-filing and appeal deadlines apply per Payer? **Default:** Medicare 12 months from the date of service for claims and 120 days from the initial determination for redetermination; commercial deadlines from each payer contract, defaulting to 90 days for claims and 180 days for appeals when unknown.
19. When is a balance written off, sent to collections, or eligible for financial assistance? **Default:** small balances under a threshold the business sets are written off after the third statement; financial assistance is screened before collection referral; Medicare bad debt requires the same collection effort as for other patients.

## MDE modeling guidance

- Begin with Party and Party Role; do not duplicate Person as Patient, Provider, User, and Guarantor.
- Keep Appointment, Encounter, Episode, Case, and Care Plan distinct because they answer different questions.
- Separate clinical fact, Provider assertion, longitudinal condition, and billing classification.
- Keep the claim as submitted, the Payer's adjudication as received, and the provider's own postings as three records; never rewrite one from another.
- Put clinical and administrative rules on the operations they govern; use cases orchestrate actions and outcomes.
- Treat provenance, consent, authorization, access control, and audit as first-class knowledge.
- Keep operational concepts canonical and integration representations mapped and versioned.
- Apply data minimization: include sensitive attributes only when the application's purpose requires them.

## Anti-patterns

### Patient Equals Person Equals User

Patient is a business role. Some Patients have no application account, and guardians, Providers, or proxy users may act in the system.

### Appointment Equals Encounter

An Appointment is a plan; an Encounter is actual care interaction. Either may exist without the other.

### One Giant Medical Record

Combining observations, diagnoses, notes, orders, procedures, and documents destroys their distinct provenance, lifecycle, authorship, and meaning.

### Authorization Equals Consent

Payer authorization, clinical authorization, organizational approval, and Patient consent answer different questions.

### Claim as the Clinical Truth

A Claim is a financial request and may simplify or classify clinical activity for payment. It is not the authoritative clinical record.

### Mutable Final Notes

Overwriting finalized clinical evidence removes history required for safety, trust, and audit.

### One Payment per Claim

A remittance pays many claims and one claim can be paid, reversed and paid again across remittances. Modeling payment as a field on the claim loses reversals, recoupments and the reconciliation to the bank deposit.

### Claim Status as a Single Chain

Submission status (accepted, rejected) and the Payer's decision (paid, denied) are separate; a single status chain cannot represent a claim accepted, then denied on two lines, then partly paid on appeal.

### Minimum Necessary on Every Read

Applying a per-request minimum-necessary check to treatment disclosures blocks care; HIPAA exempts treatment disclosures and disclosures to the Patient. Restrict workforce access by role, and apply the per-request test to payment and operations.

## Physical mapping examples

| Logical name | Example physical name |
|---|---|
| Patient Identifier | `patient_identifier` |
| Practitioner Role | `practitioner_role` |
| Episode of Care | `episode_of_care` |
| Medical Case | `medical_case` |
| Care Team Member | `care_team_member` |
| Service Request | `service_request` |
| Service Delivery | `service_delivery` |
| Claim Line | `claim_line` |
| Remittance Advice | `remittance_advice` |
| Claim Adjustment | `claim_adjustment` |
| Access Restriction | `access_restriction` |
| Audit Event | `audit_event` |

Logical names remain authoritative. Stack and jurisdiction rules generate physical naming only after the logical model is accepted.

## Behavioral coverage

The [Health Care subject](../model/subjects/care/README.md) owns the detailed [capabilities](../model/subjects/care/capabilities/README.md), [use cases](../model/subjects/care/use-cases/README.md), [workflows](../model/subjects/care/workflows/README.md), [roles](../model/subjects/care/roles/README.md), and [rules](../model/subjects/care/rules/README.md). Select the relevant behavior for the application's scope; do not copy entity definitions into another reusable layer.

The main path from demand to money is this vertical slice of use cases:

| Step | Use case | Decision it makes |
|---|---|---|
| 1 | [Register Patient](../model/subjects/care/use-cases/register-patient.md) | New record or existing Patient |
| 2 | [Verify Eligibility and Benefits](../model/subjects/care/use-cases/verify-eligibility-and-benefits.md) | Coverage active, coverage order, benefits, estimate |
| 3 | [Request Prior Authorization](../model/subjects/care/use-cases/request-prior-authorization.md) | Payer approval before service |
| 4 | [Check In Patient](../model/subjects/care/use-cases/check-in-patient.md) | Ready for care; copayment collected |
| 5 | [Conduct Encounter](../model/subjects/care/use-cases/conduct-encounter.md) | Documented, coded care |
| 6 | [Submit Claim](../model/subjects/care/use-cases/submit-claim.md) | Clean claim to the right Payer in time |
| 7 | [Post Remittance](../model/subjects/care/use-cases/post-remittance.md) | Payments, adjustments, patient balance |
| 8 | [Work Claim Denial](../model/subjects/care/use-cases/work-claim-denial.md) | Correct, appeal, rebill or write off |

Two further use cases cover the identity and privacy exceptions every application meets: [Merge Patient Records](../model/subjects/care/use-cases/merge-patient-records.md) and [Invoke Emergency Access](../model/subjects/care/use-cases/invoke-emergency-access.md).

Detailed medication administration, laboratory/imaging, pharmacy, inpatient operations, and jurisdiction-specific profiles remain outside current coverage. Application UI, architecture, and executable scenarios belong to the consuming application.

## Concepts applications typically add

Not in the canonical model: specific to one kind of health-care business, or nothing an application could not define itself. An application adds them in its own Specs, specializing the canonical concept named.

- **Organization Network**: an affiliation of provider organizations sharing patients or contracts; specializes [Party Relationship](../model/subjects/party/party/party-relationship.md).
- **Department**: a clinical or administrative department; specializes [Organization Unit](../model/subjects/party/party/organization-unit.md).
- **Bed and Capacity Management**: beds, units and their occupancy for inpatient care; specializes [Resource](../model/subjects/resource/resource/resource.md) and [Availability](../model/subjects/resource/resource/availability.md).
- **Transfer**: movement of a Patient between units or organizations during care; an [Encounter](../model/subjects/care/encounter/encounter.md) location or episode change with its own reason.
- **Clinical Pathway**: a standard sequence of care for a condition from which plans are created; specializes [Care Plan](../model/subjects/care/care-plan/care-plan.md) as a template.
- **Cohort** and **Registry**: a defined population followed for a program or for research; specializes [Classification](../model/subjects/classification/classification/classification.md) of Patients with inclusion criteria.
- **Terminology Mapping**: a governed map between code systems; specializes [Classification Scheme](../model/subjects/classification/classification/classification-scheme.md).
- **Master Patient Index**: the enterprise identity of Patients across organizations; specializes [Golden Record](../model/subjects/information/external-identifier/golden-record.md).
- **Provider Directory**: the published list of Providers, roles, locations and networks; a view of [Practitioner Role](../model/subjects/care/health-care-organization/practitioner-role.md).
- **Payer Contract**: the agreement with a Payer that carries its fee schedule, timely-filing and appeal terms; specializes [Agreement](../model/subjects/agreement/agreement/agreement.md).
- **Risk Assessment**: a scored assessment of a Patient's risk; specializes [Observation](../model/subjects/care/observation/observation.md).
- **Utilization Management**: payer- or organization-side review of the necessity of care; specializes [Medical Case](../model/subjects/care/encounter/medical-case.md).
- **Quality Measure** and **Population Measure**: defined measures of care quality or population health; specialize [Measure](../model/subjects/measurement/measure/measure.md).
- **Research Consent**: consent to take part in a study; a type of [Consent](../model/subjects/information/consent/consent.md).
- **Data Sharing Agreement**: an agreement governing exchange of health information with another organization; specializes [Agreement](../model/subjects/agreement/agreement/agreement.md).
- **Payment Plan**: an agreed schedule of patient payments for a balance; specializes [Agreement](../model/subjects/agreement/agreement/agreement.md).

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | Subject |
|---|---|---|
| Patient | [Patient](../model/subjects/care/patient/patient.md) | [Health Care](../model/subjects/care/README.md) |
| Patient Identifier | [Patient Identifier](../model/subjects/information/external-identifier/external-identifier.md) | [Information Governance](../model/subjects/information/README.md) |
| Related Person | [Related Person](../model/subjects/care/patient/related-person.md) | [Health Care](../model/subjects/care/README.md) |
| Patient Contact | [Patient Contact](../model/subjects/party/contact-mechanism/party-contact.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Health Care Organization | [Health Care Organization](../model/subjects/care/health-care-organization/health-care-organization.md) | [Health Care](../model/subjects/care/README.md) |
| Provider | [Provider](../model/subjects/care/health-care-organization/provider.md) | [Health Care](../model/subjects/care/README.md) |
| Practitioner Role | [Practitioner Role](../model/subjects/care/health-care-organization/practitioner-role.md) | [Health Care](../model/subjects/care/README.md) |
| Facility | [Facility](../model/subjects/location/facility/facility.md) | [Locations and Sites](../model/subjects/location/README.md) |
| Location | [Location](../model/subjects/location/geographic-location/geographic-location.md) | [Locations and Sites](../model/subjects/location/README.md) |
| Schedule | [Schedule](../model/subjects/scheduling/appointment/schedule.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Appointment | [Appointment](../model/subjects/scheduling/appointment/appointment.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Appointment Participant | [Appointment Participant](../model/subjects/party/party/party-role.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Referral | [Referral](../model/subjects/care/care-plan/referral.md) | [Health Care](../model/subjects/care/README.md) |
| Encounter | [Encounter](../model/subjects/care/encounter/encounter.md) | [Health Care](../model/subjects/care/README.md) |
| Episode of Care | [Episode of Care](../model/subjects/care/encounter/episode-of-care.md) | [Health Care](../model/subjects/care/README.md) |
| Medical Case | [Medical Case](../model/subjects/care/encounter/medical-case.md) | [Health Care](../model/subjects/care/README.md) |
| Care Team | [Care Team](../model/subjects/care/encounter/care-team.md) | [Health Care](../model/subjects/care/README.md) |
| Care Team Member | [Care Team Member](../model/subjects/party/party/party-role.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Clinical Note | [Clinical Note](../model/subjects/document/evidence/note.md) | [Documents and Evidence](../model/subjects/document/README.md) |
| Supporting Document | [Supporting Document](../model/subjects/document/evidence/evidence.md) | [Documents and Evidence](../model/subjects/document/README.md) |
| Observation | [Observation](../model/subjects/care/observation/observation.md) | [Health Care](../model/subjects/care/README.md) |
| Condition | [Condition](../model/subjects/care/observation/condition.md) | [Health Care](../model/subjects/care/README.md) |
| Diagnosis | [Diagnosis](../model/subjects/care/observation/diagnosis.md) | [Health Care](../model/subjects/care/README.md) |
| Procedure | [Procedure](../model/subjects/care/observation/procedure.md) | [Health Care](../model/subjects/care/README.md) |
| Specimen | [Specimen](../model/subjects/care/observation/specimen.md) | [Health Care](../model/subjects/care/README.md) |
| Service Request | [Health Care Service Request](../model/subjects/request/request/health-care-service-request.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Medication Order | [Medication Order](../model/subjects/care/care-plan/medication-order.md) | [Health Care](../model/subjects/care/README.md) |
| Care Plan | [Care Plan](../model/subjects/care/care-plan/care-plan.md) | [Health Care](../model/subjects/care/README.md) |
| Care Goal | [Care Goal](../model/subjects/care/care-plan/care-goal.md) | [Health Care](../model/subjects/care/README.md) |
| Planned Activity | [Planned Activity](../model/subjects/care/care-plan/planned-activity.md) | [Health Care](../model/subjects/care/README.md) |
| Health Care Service | [Health Care Service](../model/subjects/care/health-care-service/health-care-service.md) | [Health Care](../model/subjects/care/README.md) |
| Service Delivery | [Service Delivery](../model/subjects/fulfillment/fulfillment/fulfillment.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Authorization | [Authorization](../model/subjects/case/decision/prior-authorization.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Consent | [Consent](../model/subjects/information/consent/consent.md) | [Information Governance](../model/subjects/information/README.md) |
| Access Restriction | [Access Restriction](../model/subjects/information/consent/access-restriction.md) | [Information Governance](../model/subjects/information/README.md) |
| Provenance | [Provenance](../model/subjects/information/consent/provenance.md) | [Information Governance](../model/subjects/information/README.md) |
| Audit Event | [Audit Event](../model/subjects/information/consent/audit-event.md) | [Information Governance](../model/subjects/information/README.md) |
| Disclosure | [Disclosure](../model/subjects/information/consent/audit-event.md) | [Information Governance](../model/subjects/information/README.md) |
| Coverage | [Coverage](../model/subjects/coverage/coverage/health-coverage.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Eligibility Verification | [Eligibility Verification](../model/subjects/coverage/coverage/eligibility-verification.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Guarantor | [Guarantor](../model/subjects/party/party/guarantor.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Patient Account | [Patient Account](../model/subjects/finance/invoice/billing-account.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Fee Schedule | [Fee Schedule](../model/subjects/product/offering/price-list.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Code System | [Code System](../model/subjects/classification/classification/classification-scheme.md) | [Classification](../model/subjects/classification/README.md) |
| Charge | [Charge](../model/subjects/finance/invoice/charge.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Patient Responsibility Estimate | [Patient Responsibility Estimate](../model/subjects/request/quote/quote.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Claim | [Claim](../model/subjects/coverage/coverage/health-care-claim.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Claim Line | [Claim Line](../model/subjects/coverage/coverage/claim-line.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Adjudication | [Adjudication](../model/subjects/care/claim-adjudication/claim-adjudication.md) | [Health Care](../model/subjects/care/README.md) |
| Claim Adjustment | [Claim Adjustment](../model/subjects/care/claim-adjudication/claim-adjustment.md) | [Health Care](../model/subjects/care/README.md) |
| Remittance Advice | [Remittance Advice](../model/subjects/care/claim-adjudication/remittance-advice.md) | [Health Care](../model/subjects/care/README.md) |
| Denial | [Denial](../model/subjects/care/claim-adjudication/claim-denial.md) | [Health Care](../model/subjects/care/README.md) |
| Appeal | [Appeal](../model/subjects/care/claim-adjudication/appeal.md) | [Health Care](../model/subjects/care/README.md) |
| Patient Statement | [Patient Statement](../model/subjects/finance/invoice/invoice.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment | [Payment](../model/subjects/finance/payment/payment.md) | [Billing and Payments](../model/subjects/finance/README.md) |
