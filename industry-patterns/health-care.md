---
type: industry-pattern
title: "Health Care"
description: "Patients, providers and encounters, care plans, clinical evidence, coverage, prior authorization and claims."
---

# Health Care

Everything needed to elicit the requirements of this kind of business is on this page: its capabilities, and for each one its entities, lifecycles, rules, use cases, and the questions to ask with their defaults. The linked canonical concepts give attribute-level detail when a concept needs it; nothing here requires opening them.

## When to use

The organization registers patients, coordinates providers and facilities, schedules and delivers care, records encounters and clinical evidence, manages care plans and cases, obtains consent and authorization, and bills for care through claims, remittances, denials and patient statements.

Not this pattern:

- A therapy clinic whose plans of care need certification by a physician or practitioner: [Physical Therapy Clinic](physical-therapy-clinic.md).
- A clinical terminology, interoperability, privacy, or regulatory standard. This is a logical business pattern. Where a rule depends on United States programs and law (Medicare, HIPAA, X12 transactions), the pattern says so; implementations map concepts to the standards and jurisdictional requirements that apply to them.
- Detailed medication administration, laboratory and imaging, pharmacy, inpatient operations, and jurisdiction-specific profiles. They remain outside current coverage.
- Application UI, architecture, and executable scenarios. They belong to the consuming application.

## How the business works

**Patient Need → Access/Appointment → Eligibility and Authorization → Encounter → Assessment → Order/Plan → Service Delivery → Outcome → Charge → Claim → Remittance → Denial or Patient Balance → Payment**

A Patient receives care from one or more Providers at a Facility or through a virtual Channel. Before care, the clinic verifies the Patient's Health Coverage and benefits for the service, obtains a referral or prior authorization where the Payer requires one, and estimates what the Patient will owe. An Appointment may schedule an Encounter. During the Encounter, Providers record observations, conditions, diagnoses, procedures, orders, and a plan of care. Consent, privacy, provenance, and access controls govern sensitive information. Delivered services generate Charges, which are assembled into Claims for each Payer in coverage order. The Payer's Remittance Advice reports a Claim Adjudication for each claim. The billing office posts payments and adjustments, works Denials and Appeals, bills the next Payer, and sends the guarantor a Patient Statement for what remains.

## Levels

Choose one level for the application. Each capability and entity below is marked with the level it enters at; a higher level includes the lower ones. A relationship, lifecycle, rule, or event that names an entity applies from the level at which that entity enters.

| Level | Use for | In short |
|---|---|---|
| **Simple** | A focused clinic or prototype | Patients, providers, facilities, appointments, encounters with clinical notes, the health care services offered, patient statements, and payments. |
| **Standard** | The default: operational health-care applications | Adds patient identifiers and related persons, organizations, practitioner roles, locations and schedules, referrals, episodes, cases and care teams, clinical evidence, orders and care plans, consent, disclosure and audit, coverage, eligibility and authorization, charges, claims, remittances, denials, and appeals. |
| **Enterprise** | Integrated delivery networks, hospitals, insurers, public health, research, multi-jurisdiction operations, or longitudinal records | Adds the concepts under [Concepts applications typically add](#concepts-applications-typically-add). |

In Simple, a Patient Statement bills the Patient directly for the services of their Encounters. From Standard, it is built from Charges on a Patient Account and goes to the Guarantor.

## Roles

| Role | What they do |
|---|---|
| Patient | Person who is the subject and recipient of care. |
| Related Person | Parent, guardian, caregiver, family member, or representative connected to a Patient; what they may do depends on recorded legal authority. |
| Practitioner | Person qualified or assigned to participate in care. |
| Practitioner Role | Capacity in which a Practitioner acts for an Organization or Facility. |
| Care Coordinator | Party Role coordinating services across an Episode or Case. |
| Referring Provider | Provider requesting evaluation or care from another Provider; reported on claims where the Payer requires it. |
| Registration and Front-Desk Staff | Register Patients, verify eligibility, collect copayments, check Patients in (see [Scheduler](../model/subjects/care/roles/scheduler.md)). |
| Billing Specialist | Codes, submits and follows up claims, posts remittances, works denials and appeals ([role](../model/subjects/care/roles/billing-specialist.md)). |
| Privacy Officer | Governs access, disclosure and audit; reviews every emergency access ([role](../model/subjects/care/roles/privacy-officer.md)). |
| Payer | Party responsible for adjudicating or funding covered services. |
| Payer Reviewer | Payer clinician or analyst deciding authorizations, records requests and appeals ([role](../model/subjects/care/roles/payer-reviewer.md)). |
| Guarantor | Party financially responsible for charges not paid by a Payer. |

Patient is a Party Role, not a duplicate of Person. Practitioner identity, employment, credentials, and application-user identity remain separate concerns.

## Capabilities

| Capability | Level | What the business does | Main entities |
|---|---|---|---|
| [Patients and Identity](#patients-and-identity) | Simple | Registers patients and keeps one record per person, with their identifiers, related persons, and contacts | Patient |
| [Providers, Facilities, and Services](#providers-facilities-and-services) | Simple | Keeps who delivers care, in which capacity, where, and which services and code sets the organization uses | Provider, Facility, Health Care Service |
| [Scheduling and Access](#scheduling-and-access) | Simple | Offers and books appointments, handles referrals, and checks patients in | Appointment, Referral |
| [Encounters and Clinical Documentation](#encounters-and-clinical-documentation) | Simple | Conducts the care interaction and records what was found and done | Encounter, Clinical Note |
| [Charges, Patient Billing, and Payments](#charges-patient-billing-and-payments) | Simple | Prices delivered services, keeps the guarantor's account, bills the patient balance, and takes payments | Patient Statement, Payment, Charge |
| [Care Coordination](#care-coordination) | Standard | Groups care into episodes and cases and names the team responsible | Episode of Care, Medical Case, Care Team |
| [Orders and Care Planning](#orders-and-care-planning) | Standard | Orders services and medications and keeps the accountable plan of care | Service Request, Care Plan |
| [Consent, Privacy, and Audit](#consent-privacy-and-audit) | Standard | Records what the patient agreed to, what is restricted, where each fact came from, and who accessed or disclosed it | Consent, Audit Event |
| [Coverage, Eligibility, and Authorization](#coverage-eligibility-and-authorization) | Standard | Verifies who pays and in which order, obtains the payer's approval, and estimates what the patient will owe | Coverage, Eligibility Verification, Authorization |
| [Claims](#claims) | Standard | Assembles charges into claims and submits them to each payer in time | Claim |
| [Remittance, Denials, and Appeals](#remittance-denials-and-appeals) | Standard | Posts what payers decided and paid, and works what they denied | Remittance Advice, Denial, Appeal |

Business functions each capability answers to, from the [function list](../business-functions/functions.md), are named under it. The main entities are a judgement of what a user starts from in that capability.

### Patients and Identity

Registers the Patient and keeps one record per person. Everything clinical and financial hangs on that record, so the decisions that matter here are identity ones.

Business functions: Manage Party Relationships.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Patient | Simple | Everything clinical and financial hangs on the Patient record, so the decisions that matter are identity ones: when registration may create a new record, when a likely duplicate must be reviewed, and how a merge or unmerge is carried out without losing history. | [Patient](../model/subjects/care/patient/patient.md) |
| Patient Identifier | Standard | A Patient has a medical record number in each organization and also carries the identifiers others issue (member identifiers, a national or state identifier); each is kept with its issuer so that records received from outside can be matched and a merge keeps the retired numbers as alternates. | [External Identifier](../model/subjects/information/external-identifier/external-identifier.md) |
| Related Person | Standard | The question each Related Person answers is what they may do: give consent, receive information, sign for the Patient, or pay. That depends on recorded legal authority (parent of a minor, guardian, health-care agent), not on being listed as a contact. | [Related Person](../model/subjects/care/patient/related-person.md) |
| Patient Contact | Standard | Contacts carry the Patient's permission for each channel (for example whether voicemail or text messages may mention appointments or balances), which reminder and statement processes must respect. | [Party Contact](../model/subjects/party/contact-mechanism/party-contact.md) |

Relationships: a Person performs the role of Patient (1:M over time). A Patient has Patient Identifiers (1:M) and relates to Related Persons (M:M).

Lifecycles:

- Patient: Provisional → Active → Inactive or Deceased; Merged (reversible only by unmerge).

Rules:

- Identity merges and unmerges preserve identifier history and move every linked record.

Events: Patient Registered, Merged, Unmerged, or Identity Reconciled.

Use cases: [Register Patient](../model/subjects/care/use-cases/register-patient.md); [Merge Patient Records](../model/subjects/care/use-cases/merge-patient-records.md).

Questions:

1. Which Party roles exist for Patients, guardians, Providers, guarantors, and Payers? **Default:** Patient, Related Person with recorded legal authority, Provider in its claim capacities (billing, rendering, referring), Guarantor, Payer — one Person may hold several roles.
2. How is Patient identity established, matched, merged, corrected, and audited? **Default:** search before registration on name, date of birth, sex, phone and identifiers; likely duplicates reviewed by a registration lead; merges and unmerges by the health-information-management team with full history ([Merge Patient Records](../model/subjects/care/use-cases/merge-patient-records.md)).

### Providers, Facilities, and Services

Keeps the organization, its Providers and the roles they practise in, the facilities and locations where care happens, the services offered, and the code sets used to describe them.

Business functions: Manage Skills and Qualifications; Manage Business Information.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Provider | Simple | One Provider can be the rendering, referring, ordering or supervising provider on different claims; payers check each against licensure and enrollment, so these capacities are recorded per service, not as a single "doctor" field. | [Provider](../model/subjects/care/health-care-organization/provider.md) |
| Facility | Simple | The facility where care happens decides the place of service on the claim (office, outpatient hospital, home, telehealth) and with it the fee the Payer pays. | [Facility](../model/subjects/location/facility/facility.md) |
| Health Care Service | Simple | The organization's service catalog links each service to its billing codes, standard duration and the specialties that may deliver it. | [Health Care Service](../model/subjects/care/health-care-service/health-care-service.md) |
| Health Care Organization | Standard | The organization is usually the billing provider on claims: its NPI and tax identifier, and its enrollment with each Payer, decide whether and where it is paid. | [Health Care Organization](../model/subjects/care/health-care-organization/health-care-organization.md) |
| Practitioner Role | Standard | The role says where and for whom a Provider may practise (organization, locations, services, privileges, required supervision); scope checks on orders, signatures and claims are made against the role in force on the date. | [Practitioner Role](../model/subjects/care/health-care-organization/practitioner-role.md) |
| Location | Standard | Rooms, departments and service addresses within a facility are what schedules book and encounters record; the service facility address reported on claims comes from here. | [Geographic Location](../model/subjects/location/geographic-location/geographic-location.md) |
| Code System | Standard | Diagnoses, procedures and services are coded in versioned code sets (ICD-10-CM, CPT, HCPCS, place-of-service and adjustment reason codes); each code is valid for a period, and a service is coded with the version in effect on its date. | [Classification Scheme](../model/subjects/classification/classification/classification-scheme.md) |

Relationships: a Health Care Organization operates Facilities (1:M). A Facility contains Locations (1:M, recursive). A Provider performs Practitioner Roles (1:M), each acting for one Health Care Organization.

Rules:

- A Provider acts only within an active role, license, organization, location, and scope, and appears on claims only with the NPI and Payer enrollment required.

Questions:

1. Is the scope clinic, hospital, laboratory, pharmacy, home care, insurer, public health, research, or a combination? **Default:** a provider organization (clinic or group practice) with outpatient encounters and professional claims — hospital, inpatient and payer-side scopes add concepts this pattern does not carry.
2. Which terminology systems and interoperability profiles are required? **Default:** ICD-10-CM for diagnoses, CPT and HCPCS for services, SNOMED CT and LOINC where clinical exchange needs them; US Core FHIR profiles and the X12 transaction set for payers.

### Scheduling and Access

Offers appointments from provider and room schedules, books them, handles referrals, and checks the Patient in. Booking is where most revenue-cycle problems are prevented.

Business functions: Manage Appointments and Reservations; Manage Availability; Receive and Evaluate Requests.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Appointment | Simple | Booking is where most revenue-cycle problems are prevented: the appointment is the trigger for eligibility verification, referral and authorization checks, and the patient estimate, and its arrival status is when the copayment is collected. | [Appointment](../model/subjects/scheduling/appointment/appointment.md) |
| Schedule | Standard | Provider and room templates (new-patient slots, follow-up slots, blocked time) decide which appointments the front desk can offer and how far ahead. | [Schedule](../model/subjects/scheduling/appointment/schedule.md) |
| Appointment Participant | Standard | Participants beyond the Patient and Provider (an interpreter, a caregiver, a room or device) must each be available for the booking to stand. | [Party Role](../model/subjects/party/party/party-role.md) |
| Referral | Standard | A referral serves two purposes that must be kept apart: the clinical request from one Provider to another, and, for gatekeeper plans, a condition of payment with its own number, visit limit and expiration date. | [Referral](../model/subjects/care/care-plan/referral.md) |

Relationships: a Schedule allocates availability for one Provider, Service, or Location. An Appointment includes Appointment Participants (1:M) and may result in Encounters (1:0..M). A Referral results in Episodes of Care (1:0..M).

Lifecycles:

- Appointment: Requested → Confirmed → (Arrived) → Completed; Cancelled; No-Show; Waitlisted before confirmation.

Events: Appointment Requested, Booked, Rescheduled, or Cancelled. Patient Arrived.

Use cases: [Check In Patient](../model/subjects/care/use-cases/check-in-patient.md).

### Encounters and Clinical Documentation

Conducts the care interaction and records it: the Encounter, the signed note, the observations, conditions, diagnoses and procedures, and the services actually delivered. The Encounter is the unit of documentation and of billing for professional services.

Business functions: Deliver Services; Manage Documents and Records; Define Quality and Outcome Measures.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Encounter | Simple | The Encounter is the unit of documentation and of billing for professional services: its rendering Provider, place of service, diagnoses with their rank, and procedures become the claim's content. | [Encounter](../model/subjects/care/encounter/encounter.md) |
| Clinical Note | Simple | The signed note is the legal record of the encounter and the evidence a Payer reviews in a records request or an appeal; it is corrected only by signed amendment. | [Note](../model/subjects/document/evidence/note.md) |
| Supporting Document | Standard | Scanned referrals, outside records, insurance cards, signed consent forms and payer correspondence are kept as evidence with their source, and attached to the authorization, claim or appeal they support. | [Evidence](../model/subjects/document/evidence/evidence.md) |
| Observation | Standard | Vital signs, results, scores and exam findings are recorded as observations with their method and performer, so that trends, outcome measures and quality reporting compare like with like. | [Observation](../model/subjects/care/observation/observation.md) |
| Condition | Standard | The problem list is maintained across encounters; its clinical status (active, resolved) and verification status (confirmed, refuted) are tracked separately. | [Condition](../model/subjects/care/observation/condition.md) |
| Diagnosis | Standard | Diagnoses are what claims point to: each has a role and a rank in its encounter, and each claim line points to the one to four diagnoses that justify it. | [Diagnosis](../model/subjects/care/observation/diagnosis.md) |
| Procedure | Standard | A procedure records what was actually done and by whom; its code and documented time are the source of the service code and units billed. | [Procedure](../model/subjects/care/observation/procedure.md) |
| Specimen | Standard | Specimens matter where the organization collects samples for a laboratory: the rule that matters is positive identification at collection and receipt. | [Specimen](../model/subjects/care/observation/specimen.md) |
| Service Delivery | Standard | A delivery is the documented performance of an ordered or planned service within an encounter; charges are created only from completed, signed deliveries. | [Fulfillment](../model/subjects/fulfillment/fulfillment/fulfillment.md) |

Relationships: a Patient participates in Encounters (1:M), and Providers participate in Encounters (M:M). An Encounter takes place at a Location (M:0..1) and is provided by one Health Care Organization. An Encounter records Observations, Diagnoses, Procedures, and Clinical Notes (1:0..M each). A Patient has Conditions (1:M), and a Diagnosis may assert one Condition. A Service Delivery occurs within an Encounter (M:0..1).

Lifecycles:

- Encounter: Planned → Arrived → In Progress → Completed; On Hold; Cancelled; Entered in Error.
- Condition: two independent dimensions, clinical status and verification status.

Rules:

- Corrections to signed or finalized clinical records preserve prior versions and record the reason ([finalized-records-preserve-history](../model/subjects/care/rules/finalized-records-preserve-history.md)).

Events: Encounter Started or Completed. Condition Recorded. Observation Recorded or Corrected. Diagnosis Asserted. Service Delivered.

Use cases: [Conduct Encounter](../model/subjects/care/use-cases/conduct-encounter.md).

Questions:

1. Which care settings and Encounter types are supported? **Default:** office, telehealth and home visits — inpatient and emergency settings add admission, bed and discharge concepts.
2. Which clinical observations, conditions, diagnoses, procedures, medications, and documents are in scope? **Default:** problem list, encounter diagnoses, vital signs, procedures and notes — medication administration, laboratory and imaging workflows are outside this pattern.

### Charges, Patient Billing, and Payments

Creates a Charge for each delivered service, keeps the guarantor's account, bills the guarantor for the patient balance, and receives and allocates payments.

Business functions: Bill and Invoice.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Patient Statement | Simple | Statements bill the guarantor for patient balance only after every Payer that may pay has adjudicated; they follow the organization's statement cycle and its financial-assistance and collection policy. | [Invoice](../model/subjects/finance/invoice/invoice.md) |
| Payment | Simple | Insurance payments arrive by remittance and are allocated to claim lines; patient payments (copayments at the desk, statement payments, payment plans) are allocated to the guarantor's oldest or designated balances. | [Payment](../model/subjects/finance/payment/payment.md) |
| Charge | Standard | A charge is created from a signed, completed service at the organization's standard fee; it is the same amount whichever Payer is billed, and corrected by reversal, never by editing a charge already billed. | [Charge](../model/subjects/finance/invoice/charge.md) |
| Fee Schedule | Standard | Two kinds are needed: the organization's own charge master (one standard charge per code, billed to every payer) and each Payer's contracted fee schedule (the allowed amount per code and modifier), which is what estimates use and what underpayments are detected against. | [Price List](../model/subjects/product/offering/price-list.md) |
| Guarantor | Standard | The guarantor receives statements for what insurance does not pay; for a minor it is usually a parent, and for a work injury the employer's carrier is billed instead. | [Guarantor](../model/subjects/party/party/guarantor.md) |
| Patient Account | Standard | The account collects a guarantor's charges, insurance payments, adjustments and patient payments; its balance is split into insurance balance and patient balance, and aged on each. | [Billing Account](../model/subjects/finance/invoice/billing-account.md) |

Relationships: a Service Delivery produces Charges (1:M). A Patient Account belongs to one Guarantor.

Events: Charge Created or Reversed. Copayment Collected. Patient Statement Issued; Payment Received.

Questions:

1. Does billing use direct invoices, insurance Claims, public funding, capitation, bundled payment, or several methods? **Default:** fee-for-service insurance claims to commercial plans, Medicare and Medicaid, with patient statements for the remainder and self-pay at a published cash price.
2. What is the patient-responsibility collection policy at check-in? **Default:** collect the copayment, and any prior balance, at arrival; collect a deposit toward the estimated deductible or coinsurance for high-cost services; never refuse emergency care for payment.
3. When is a balance written off, sent to collections, or eligible for financial assistance? **Default:** small balances under a threshold the business sets are written off after the third statement; financial assistance is screened before collection referral; Medicare bad debt requires the same collection effort as for other patients.
4. Which quality, safety, operational, financial, and population outcomes must be measured? **Default:** days in accounts receivable, clean-claim rate, denial rate by category, net collection rate, appointment no-show rate; clinical quality measures only where a program requires them.

### Care Coordination

Groups a Patient's care into episodes, manages work about the Patient that is not itself care as cases, and names the team responsible.

Business functions: Manage Cases and Exceptions.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Episode of Care | Standard | Episodes group encounters for one concern under one responsible organization, for example a course of therapy or a pregnancy; an encounter may belong to more than one episode. | [Episode of Care](../model/subjects/care/encounter/episode-of-care.md) |
| Medical Case | Standard | Use a Medical Case for managed work about the Patient that is not itself care: care management, utilization review, a work-injury case with an employer and adjuster. | [Medical Case](../model/subjects/care/encounter/medical-case.md) |
| Care Team | Standard | Team membership is often what grants a clinician routine access to a Patient's record; it is dated so that access ends when the membership does. | [Care Team](../model/subjects/care/encounter/care-team.md) |
| Care Team Member | Standard | Each member's role (attending, care manager, therapist, family caregiver) decides what they are responsible for and are told. | [Party Role](../model/subjects/party/party/party-role.md) |

Relationships: an Episode of Care groups Encounters (M:M), concerns one Patient, and addresses Conditions (M:M). A Medical Case concerns one Patient. A Care Team supports Episodes of Care, Medical Cases, and Care Plans (M:M each) and contains Care Team Members (1:M).

Lifecycles:

- Episode of Care: Planned → Active ⇄ On Hold → Finished; reopened within the period the business sets.

Questions:

1. Are Episodes, Cases, and Care Plans distinct in this organization? **Default:** yes — an Episode groups care for one concern, a Medical Case is managed non-clinical work, a Care Plan is the accountable plan; collapse them only if the business never needs two of them at once.

### Orders and Care Planning

Orders services and medications, and keeps the plan of care with its goals and activities. Orders and appointments are created from the plan, and delivered services are traced back to it.

Business functions: Receive and Evaluate Requests.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Service Request | Standard | The signed order is both the clinical instruction and, for many services, the document the Payer requires before it pays; it is what a prior authorization is requested for. | [Health Care Service Request](../model/subjects/request/request/health-care-service-request.md), a specialization of [Service Request](../model/subjects/request/request/service-request.md) |
| Medication Order | Standard | Applications that prescribe need the order and its signature; dispensing and administration are outside this pattern. | [Medication Order](../model/subjects/care/care-plan/medication-order.md) |
| Care Plan | Standard | A care plan answers who is accountable for which goals and activities and when the plan is reviewed; therapy plans of care add certification by a physician or practitioner (see [Physical Therapy Clinic](physical-therapy-clinic.md)). | [Care Plan](../model/subjects/care/care-plan/care-plan.md) |
| Care Goal | Standard | Goals carry a baseline and a target so that progress, and any claim that care is still needed, can be judged against measurements. | [Care Goal](../model/subjects/care/care-plan/care-goal.md) |
| Planned Activity | Standard | Planned activities are what orders and appointments are created from, and what delivered services are traced back to. | [Planned Activity](../model/subjects/care/care-plan/planned-activity.md) |

Relationships: a Service Request requests one Health Care Service, is fulfilled by Service Deliveries (1:0..M), and is the basis for Procedures (1:0..M). A Care Plan targets Care Goals (1:0..M), contains Planned Activities (1:0..M), concerns one Patient, addresses Conditions (M:M), belongs to an Episode of Care (M:0..1), and replaces a Care Plan (0..1:0..1).

Lifecycles:

- Service Request: Draft → Active → Accepted → In Progress → Completed; On Hold; Revoked; Rejected.
- Care Plan: Draft → Active → Revised (new version) → Completed; Revoked.

Events: Service or Medication Ordered. Care Plan Activated.

Questions:

1. Which services require clinical orders, consent, organizational approval, or payer authorization? **Default:** imaging, procedures and therapy require a signed order; procedures need written informed consent; payer authorization per the Payer's list (see question 1 under [Coverage, Eligibility, and Authorization](#coverage-eligibility-and-authorization)).

### Consent, Privacy, and Audit

Records the consents the Patient gave, the restrictions on their information, where each recorded fact came from, and every access to and disclosure of protected health information.

Business functions: Govern Information Access; Manage Documents and Records.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Consent | Standard | Several distinct documents are kept, each with its own scope and period: consent to treat, acknowledgment of the notice of privacy practices, financial responsibility and assignment of benefits, HIPAA authorization for disclosures outside treatment, payment and operations, consent under 42 CFR Part 2 for substance-use-disorder records, and the Advance Beneficiary Notice for Medicare services expected not to be covered. | [Consent](../model/subjects/information/consent/consent.md) |
| Access Restriction | Standard | Restrictions record what the Patient or the law has limited: a Patient who paid in full may restrict disclosure of that service to the health plan, and sensitive categories (substance-use-disorder, some behavioral-health and reproductive-health records) may need segmentation. | [Access Restriction](../model/subjects/information/consent/access-restriction.md) |
| Provenance | Standard | Provenance distinguishes a fact recorded here from one received from outside, which stays an assertion of its source until a local clinician verifies it. | [Provenance](../model/subjects/information/consent/provenance.md) |
| Audit Event | Standard | Every access to and action on protected health information is recorded; the audit trail is what a privacy investigation, an emergency-access review and an accounting of disclosures are drawn from. | [Audit Event](../model/subjects/information/consent/audit-event.md) |
| Disclosure | Standard | A disclosure of protected health information outside the organization is recorded with recipient, purpose and description so the Patient's right to an accounting of disclosures can be met. | [Audit Event](../model/subjects/information/consent/audit-event.md) |

Relationships: a Consent is given by one Patient, and may be given by a Related Person (M:0..1). A Provenance describes one clinical or administrative record. An Audit Event records access or action upon a Patient (M:0..1).

Lifecycles:

- Consent: Proposed → Active → Inactive; Rejected; Revoked; Entered in Error.

Rules:

- A clinical or administrative record identifies its Patient, author or source, time, status, and provenance ([clinical-assertion-requires-provenance](../model/subjects/care/rules/clinical-assertion-requires-provenance.md)).
- Consent and access restrictions are evaluated for the purpose, data scope, actor, and time ([consent-evaluated-by-purpose-scope-and-time](../model/subjects/care/rules/consent-evaluated-by-purpose-scope-and-time.md)).
- Minimum necessary applies to payment and operations, not to treatment disclosures ([minimum-necessary-access](../model/subjects/care/rules/minimum-necessary-access.md)).
- Every access or disclosure requiring audit creates immutable evidence ([protected-access-must-be-audited](../model/subjects/care/rules/protected-access-must-be-audited.md)).
- Emergency access is reviewed by the Privacy Officer ([emergency-access-requires-review](../model/subjects/care/rules/emergency-access-requires-review.md)).
- Disclosures outside treatment, payment and operations are recorded for accounting ([disclosures-must-be-accountable](../model/subjects/care/rules/disclosures-must-be-accountable.md)).

Events: Consent Granted, Refused, or Revoked. Protected Record Accessed or Disclosed; Emergency Access Invoked.

Use cases: [Invoke Emergency Access](../model/subjects/care/use-cases/invoke-emergency-access.md).

Questions:

1. Which jurisdictions, privacy obligations, professional regulations, and data residency rules apply? **Default:** United States federal rules (HIPAA privacy and security, 42 CFR Part 2 where substance-use-disorder records are held) plus the state of each practice location — confirm state rules on minors' consent and record retention.
2. What information may each actor access, for which purpose, and under which consent or policy? **Default:** role-based access for every workforce member; per-request minimum-necessary review for payment and operations disclosures; no minimum-necessary limit on disclosures for treatment or to the Patient; emergency access by explicit break-the-glass with Privacy Officer review ([Invoke Emergency Access](../model/subjects/care/use-cases/invoke-emergency-access.md)).
3. What must be retained as immutable legal or clinical evidence? **Default:** signed notes and their amendments, consents and authorizations, submitted claims as sent, remittances as received, and audit events — retained for the longest of the state's medical-record period and six years for HIPAA documentation.
4. Which external systems are authoritative for identity, scheduling, clinical data, pharmacy, laboratory, imaging, claims, or payment? **Default:** the organization's own record is authoritative for its Patients, encounters and charges; the Payer is authoritative for coverage, authorization and adjudication, recorded as received.

### Coverage, Eligibility, and Authorization

Before care, verifies the Patient's coverage and benefits for the service, settles the order in which coverages are billed, obtains the Payer's authorization where one is required, and estimates what the Patient will owe.

Business functions: Manage Applications and Eligibility.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Coverage | Standard | Coverage drives who is billed, in which order, and what the Patient pays at the desk; the order of coverages (primary, secondary) is a decision with a recorded basis, not the order the cards were scanned. | [Health Coverage](../model/subjects/coverage/coverage/health-coverage.md) |
| Eligibility Verification | Standard | The Payer's response, recorded as received with its benefits per service type, is the evidence for the estimate, the copayment collected and the decision to treat; it is repeated when it is too old to rely on. | [Eligibility Verification](../model/subjects/coverage/coverage/eligibility-verification.md) |
| Authorization | Standard | The Payer's approval before service, counted in visits, units or days for a period; it is consumed as services are delivered, cited on the claim, and its absence is the commonest preventable denial. | [Prior Authorization](../model/subjects/case/decision/prior-authorization.md) |
| Patient Responsibility Estimate | Standard | The estimate applies the Payer's contracted amount to the Patient's remaining deductible, coinsurance and copayment from the latest verification; for uninsured and self-pay Patients it is the good faith estimate federal law requires. | [Quote](../model/subjects/request/quote/quote.md) |

Relationships: a Coverage covers one Patient and is held by one Subscriber. An Eligibility Verification evaluates one Coverage and supports Patient Responsibility Estimates (1:0..M). An Authorization authorizes Service Requests (M:M).

Lifecycles:

- Coverage: Recorded → Verified → re-verification due → Inactive.
- Eligibility Verification: Requested → Responded → Reviewed → Superseded; Failed.
- Authorization: Requested ⇄ Pended → Approved, Partially Approved or Denied → Exhausted or Expired.

Rules:

- Coverage is billed only when effective and verified for the date of service, in its recorded order of responsibility.
- Payer authorization never substitutes for Patient consent or a clinical order; delivered services consume it and must match its conditions.

Events: Eligibility Verified, or Coverage Found Inactive. Patient Responsibility Estimate Issued. Authorization Requested, Pended, Approved, Partially Approved, or Denied; Peer-to-Peer Held.

Use cases: [Verify Eligibility and Benefits](../model/subjects/care/use-cases/verify-eligibility-and-benefits.md); [Request Prior Authorization](../model/subjects/care/use-cases/request-prior-authorization.md).

Questions:

1. Which Payers require prior authorization or a referral, for which services, counted in which unit? **Default:** keep a per-Payer, per-plan table of services needing authorization (unit: visits, units or days, and the date range) and of plans needing a primary-care referral; check it at booking — Payers change these lists every year.
2. Where does the order of coverages come from? **Default:** the Patient's answers to a coordination-of-benefits questionnaire at registration (and the Medicare Secondary Payer questionnaire for Medicare beneficiaries), confirmed by the eligibility response; injury-related services go to workers' compensation or auto coverage first.

### Claims

Assembles the charges of delivered services into claims, one submission to one Payer, in coverage order and within each Payer's timely-filing limit.

Business functions: Bill and Invoice.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Claim | Standard | A claim is one submission to one Payer; a replacement, a void and a secondary payer's claim are separate claims linked to the original, and each is bound by that Payer's timely-filing limit. | [Health Care Claim](../model/subjects/coverage/coverage/health-care-claim.md) |
| Claim Line | Standard | The line is what the Payer adjudicates: code, modifiers, units, charge and diagnosis pointers; most denials are decided line by line. | [Claim Line](../model/subjects/coverage/coverage/claim-line.md) |

Relationships: a Claim contains Claim Lines (1:M), bills one Coverage, and replaces a Claim (0..1:0..1). A Claim Line bills Charges (M:M), points to Diagnoses (M:M), and cites an Authorization (M:0..1).

Lifecycles:

- Claim: submission status (Draft → Ready → Submitted → Accepted or Rejected) and Payer decision (Pended → Adjudicated → Closed; Replaced; Voided) are separate dimensions.

Rules:

- A claim line traces to a signed, delivered service.
- Claims are scrubbed, filed within the Payer's timely-filing limit, and changed only by replacement or void.

Events: Claim Submitted, Rejected, Accepted, Pended for Records, Adjudicated, Replaced, or Voided.

Use cases: [Submit Claim](../model/subjects/care/use-cases/submit-claim.md).

Questions:

1. What timely-filing and appeal deadlines apply per Payer? **Default:** Medicare 12 months from the date of service for claims and 120 days from the initial determination for redetermination; commercial deadlines from each payer contract, defaulting to 90 days for claims and 180 days for appeals when unknown.

### Remittance, Denials, and Appeals

Receives the Payer's remittance, reconciles it to the bank deposit, posts each adjudication with its payments and adjustments, and works denials to resolution by a corrected claim, an appeal, billing another party, or a write-off.

Business functions: Manage Cases and Exceptions.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Remittance Advice | Standard | One remittance pays many claims; it is reconciled to the bank deposit before posting, and its provider-level adjustments (recoupments, interest) are posted to the claims they concern. | [Remittance Advice](../model/subjects/care/claim-adjudication/remittance-advice.md) |
| Adjudication | Standard | Each adjudication is posted as received, claim and line, so the account shows what the Payer allowed, paid and adjusted and what moved to the Patient; a reversal and the corrected decision are new adjudications, not edits. | [Claim Adjudication](../model/subjects/care/claim-adjudication/claim-adjudication.md) |
| Claim Adjustment | Standard | The group code on each adjustment decides what happens to the money: CO is written off, PR moves to the Patient (or the next Payer), and denial reason codes open work. | [Claim Adjustment](../model/subjects/care/claim-adjudication/claim-adjustment.md) |
| Denial | Standard | Denials are worked in queues by category and deadline; each is resolved by a corrected claim, an appeal, billing another party, or a write-off, and closed with its root cause so that prevention can be measured. | [Claim Denial](../model/subjects/care/claim-adjudication/claim-denial.md) |
| Appeal | Standard | Appeals follow the Payer's levels and deadlines (for Medicare, redetermination within 120 days of the initial decision); they apply to claim decisions and to prior-authorization denials. | [Appeal](../model/subjects/care/claim-adjudication/appeal.md) |

Relationships: a Claim receives Adjudications (1:0..M). A Remittance Advice reports Adjudications (1:1..M) and explains a Payment (1:0..1). An Adjudication decides Claim Lines (M:M) and explains with Claim Adjustments (1:0..M). A Denial arises from one Adjudication and is pursued by Appeals (1:0..M). An Appeal contests an Adjudication or an Authorization (M:0..1 each).

One payment from a Payer settles many claims: the Remittance Advice carries one Adjudication per claim, and a claim can be adjudicated again on a later remittance (reversal and correction, secondary payer, appeal). Payment and claim are therefore related many-to-many through remittances, never one payment per claim.

Lifecycles:

- Adjudication: Received → Posted; Unmatched; Held; Reversed.
- Remittance Advice: Received → Reconciled → Posted → Closed; Rejected.
- Denial: Open → In Work → Resolution Pending → Resolved → Closed.
- Appeal: Draft → Filed → Under Review → Decided; Dismissed; Withdrawn; next level as a new Appeal.

Rules:

- Adjudications and remittances balance before posting.
- CO adjustments are never billed to the Patient.
- Reversals keep the original.
- Denials are worked to resolution before their appeal and corrected-claim deadlines.
- Appeals follow the Payer's levels.

Events: Remittance Received, Reconciled, or Posted. Denial Opened or Resolved; Appeal Filed or Decided.

Use cases: [Post Remittance](../model/subjects/care/use-cases/post-remittance.md); [Work Claim Denial](../model/subjects/care/use-cases/work-claim-denial.md).

## First slice

The main path from demand to money is this vertical slice of use cases:

| Step | Use case | Decision it makes | Capability |
|---|---|---|---|
| 1 | Register Patient | New record or existing Patient | [Patients and Identity](#patients-and-identity) |
| 2 | Verify Eligibility and Benefits | Coverage active, coverage order, benefits, estimate | [Coverage, Eligibility, and Authorization](#coverage-eligibility-and-authorization) |
| 3 | Request Prior Authorization | Payer approval before service | [Coverage, Eligibility, and Authorization](#coverage-eligibility-and-authorization) |
| 4 | Check In Patient | Ready for care; copayment collected | [Scheduling and Access](#scheduling-and-access) |
| 5 | Conduct Encounter | Documented, coded care | [Encounters and Clinical Documentation](#encounters-and-clinical-documentation) |
| 6 | Submit Claim | Clean claim to the right Payer in time | [Claims](#claims) |
| 7 | Post Remittance | Payments, adjustments, patient balance | [Remittance, Denials, and Appeals](#remittance-denials-and-appeals) |
| 8 | Work Claim Denial | Correct, appeal, rebill or write off | [Remittance, Denials, and Appeals](#remittance-denials-and-appeals) |

Two further use cases cover the identity and privacy exceptions every application meets: Merge Patient Records ([Patients and Identity](#patients-and-identity)) and Invoke Emergency Access ([Consent, Privacy, and Audit](#consent-privacy-and-audit)).

The [Health Care subject](../model/subjects/care/README.md) owns the detailed [capabilities](../model/subjects/care/capabilities/README.md), [use cases](../model/subjects/care/use-cases/README.md), [workflows](../model/subjects/care/workflows/README.md), [roles](../model/subjects/care/roles/README.md), and [rules](../model/subjects/care/rules/README.md). Select the relevant behavior for the application's scope; do not copy entity definitions into another reusable layer.

## Modeling guidance

- Begin with Party and Party Role; do not duplicate Person as Patient, Provider, User, and Guarantor.
- Keep Appointment, Encounter, Episode, Case, and Care Plan distinct because they answer different questions.
- Separate clinical fact, Provider assertion, longitudinal condition, and billing classification.
- Keep the claim as submitted, the Payer's adjudication as received, and the provider's own postings as three records; never rewrite one from another.
- Put clinical and administrative rules on the operations they govern; use cases orchestrate actions and outcomes.
- Treat provenance, consent, authorization, access control, and audit as first-class knowledge.
- Keep operational concepts canonical and integration representations mapped and versioned.
- Apply data minimization: include sensitive attributes only when the application's purpose requires them.

Interoperability and terminology:

- Keep the logical MDE model independent of transport formats.
- Map concepts to applicable interoperability resources only at an integration boundary: FHIR for clinical and patient-access exchange, X12 270/271, 278, 837, 276/277 and 835 for eligibility, authorization, claims, claim status and remittance in the United States.
- Store terminology system, code, display, version, and mapping provenance when coded clinical meaning matters.
- Do not silently translate between terminology systems without retaining the source concept and mapping evidence.
- Treat externally received records as assertions with source and provenance, not automatically as locally verified truth.
- Use jurisdiction-specific profiles for required identifiers, consent, privacy, claims, and reporting.

## Anti-patterns

- **Patient Equals Person Equals User.** Patient is a business role. Some Patients have no application account, and guardians, Providers, or proxy users may act in the system.
- **Appointment Equals Encounter.** An Appointment is a plan; an Encounter is actual care interaction. Either may exist without the other.
- **One Giant Medical Record.** Combining observations, diagnoses, notes, orders, procedures, and documents destroys their distinct provenance, lifecycle, authorship, and meaning.
- **Authorization Equals Consent.** Payer authorization, clinical authorization, organizational approval, and Patient consent answer different questions.
- **Claim as the Clinical Truth.** A Claim is a financial request and may simplify or classify clinical activity for payment. It is not the authoritative clinical record.
- **Mutable Final Notes.** Overwriting finalized clinical evidence removes history required for safety, trust, and audit.
- **One Payment per Claim.** A remittance pays many claims and one claim can be paid, reversed and paid again across remittances. Modeling payment as a field on the claim loses reversals, recoupments and the reconciliation to the bank deposit.
- **Claim Status as a Single Chain.** Submission status (accepted, rejected) and the Payer's decision (paid, denied) are separate; a single status chain cannot represent a claim accepted, then denied on two lines, then partly paid on appeal.
- **Minimum Necessary on Every Read.** Applying a per-request minimum-necessary check to treatment disclosures blocks care; HIPAA exempts treatment disclosures and disclosures to the Patient. Restrict workforce access by role, and apply the per-request test to payment and operations.

## Concepts applications typically add

Not in the canonical model: specific to one kind of health-care business, or nothing an application could not define itself. An application adds them in its own Specs, specializing the canonical concept named. Most belong to Enterprise.

| Concept | Capability | What it is | Specializes |
|---|---|---|---|
| Organization Network | Providers, Facilities, and Services | An affiliation of provider organizations sharing patients or contracts. | [Party Relationship](../model/subjects/party/party/party-relationship.md) |
| Department | Providers, Facilities, and Services | A clinical or administrative department. | [Organization Unit](../model/subjects/party/party/organization-unit.md) |
| Bed and Capacity Management | Providers, Facilities, and Services | Beds, units and their occupancy for inpatient care. | [Resource](../model/subjects/resource/resource/resource.md) and [Availability](../model/subjects/resource/resource/availability.md) |
| Transfer | Encounters and Clinical Documentation | Movement of a Patient between units or organizations during care. | An [Encounter](../model/subjects/care/encounter/encounter.md) location or episode change with its own reason |
| Clinical Pathway | Orders and Care Planning | A standard sequence of care for a condition from which plans are created. | [Care Plan](../model/subjects/care/care-plan/care-plan.md) as a template |
| Cohort and Registry | Care Coordination | A defined population followed for a program or for research. | [Classification](../model/subjects/classification/classification/classification.md) of Patients with inclusion criteria |
| Terminology Mapping | Providers, Facilities, and Services | A governed map between code systems. | [Classification Scheme](../model/subjects/classification/classification/classification-scheme.md) |
| Master Patient Index | Patients and Identity | The enterprise identity of Patients across organizations. | [Golden Record](../model/subjects/information/external-identifier/golden-record.md) |
| Provider Directory | Providers, Facilities, and Services | The published list of Providers, roles, locations and networks. | A view of [Practitioner Role](../model/subjects/care/health-care-organization/practitioner-role.md) |
| Payer Contract | Claims | The agreement with a Payer that carries its fee schedule, timely-filing and appeal terms. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |
| Risk Assessment | Encounters and Clinical Documentation | A scored assessment of a Patient's risk. | [Observation](../model/subjects/care/observation/observation.md) |
| Utilization Management | Care Coordination | Payer- or organization-side review of the necessity of care. | [Medical Case](../model/subjects/care/encounter/medical-case.md) |
| Quality Measure and Population Measure | Encounters and Clinical Documentation | Defined measures of care quality or population health. | [Measure](../model/subjects/measurement/measure/measure.md) |
| Research Consent | Consent, Privacy, and Audit | Consent to take part in a study. | A type of [Consent](../model/subjects/information/consent/consent.md) |
| Data Sharing Agreement | Consent, Privacy, and Audit | An agreement governing exchange of health information with another organization. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |
| Payment Plan | Charges, Patient Billing, and Payments | An agreed schedule of patient payments for a balance. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |
