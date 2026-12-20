---
type: industry-behavior
title: "Health Care: behavior"
description: "The roles, relationships, lifecycles, business events and baseline rules of health care, linking to the definitions in the model."
---

# Health Care Model Pattern: business definitions

This page is the overview of the health-care relationships, lifecycles, events and rules. The detail lives on the concept pages linked from each section; the [industry pattern](../health-care.md) supplies context, variants, selection guidance, and modeling questions. Applications select and specialize these requirements and define their own architecture.

Relationships retain their source expressions and original cardinalities; consult [the manifest](../../model/model.json) and [semantic review](../../model/integration-review.md) before interpreting unresolved compound endpoints. Lifecycle descriptions are business guidance, not implementation state machines.

## Actors and roles

| Role | Meaning |
|---|---|
| Patient | Person who is the subject and recipient of care. |
| Related Person | Parent, guardian, caregiver, family member, or representative connected to a Patient; what they may do depends on recorded legal authority. |
| Practitioner | Person qualified or assigned to participate in care. |
| Practitioner Role | Capacity in which a Practitioner acts for an Organization or Facility. |
| Care Coordinator | Party Role coordinating services across an Episode or Case. |
| Referring Provider | Provider requesting evaluation or care from another Provider; reported on claims where the Payer requires it. |
| Registration and Front-Desk Staff | Register Patients, verify eligibility, collect copayments, check Patients in (see [Scheduler](../../model/subjects/care/roles/scheduler.md)). |
| Billing Specialist | Codes, submits and follows up claims, posts remittances, works denials and appeals ([role](../../model/subjects/care/roles/billing-specialist.md)). |
| Privacy Officer | Governs access, disclosure and audit; reviews every emergency access ([role](../../model/subjects/care/roles/privacy-officer.md)). |
| Payer | Party responsible for adjudicating or funding covered services. |
| Payer Reviewer | Payer clinician or analyst deciding authorizations, records requests and appeals ([role](../../model/subjects/care/roles/payer-reviewer.md)). |
| Guarantor | Party financially responsible for charges not paid by a Payer. |

Rule: Patient is a Party Role, not a duplicate of Person. Practitioner identity, employment, credentials, and application-user identity remain separate concerns.

## Relationship model

| Source | Relationship | Target | Cardinality |
|---|---|---|---|
| Person | performs role of | Patient | 1:M over time |
| Patient | has | Patient Identifier | 1:M |
| Patient | relates to | Related Person | M:M |
| Health Care Organization | operates | Facility | 1:M |
| Facility | contains | Location | 1:M recursive |
| Provider | performs | Practitioner Role | 1:M |
| Practitioner Role | acts for | Health Care Organization | M:1 |
| Schedule | allocates availability for | Provider, Service, or Location | M:1 |
| Appointment | includes | Appointment Participant | 1:M |
| Appointment | may result in | Encounter | 1:0..M |
| Patient | participates in | Encounter | 1:M |
| Provider | participates in | Encounter | M:M |
| Encounter | takes place at | Location | M:0..1 |
| Encounter | is provided by | Health Care Organization | M:1 |
| Episode of Care | groups | Encounter | M:M |
| Episode of Care | concerns | Patient | M:1 |
| Episode of Care | addresses | Condition | M:M |
| Referral | results in | Episode of Care | 1:0..M |
| Medical Case | concerns | Patient | M:1 |
| Care Team | supports | Episode of Care; Medical Case; Care Plan | M:M each |
| Care Team | contains | Care Team Member | 1:M |
| Encounter | records | Observation; Diagnosis; Procedure; Clinical Note | 1:0..M each |
| Patient | has | Condition | 1:M |
| Diagnosis | may assert | Condition | M:1 |
| Service Request | requests | Health Care Service | M:1 |
| Service Request | is fulfilled by | Service Delivery | 1:0..M |
| Service Request | is basis for | Procedure | 1:0..M |
| Care Plan | targets | Care Goal | 1:0..M |
| Care Plan | contains | Planned Activity | 1:0..M |
| Care Plan | concerns | Patient | M:1 |
| Care Plan | addresses | Condition | M:M |
| Care Plan | belongs to | Episode of Care | M:0..1 |
| Care Plan | replaces | Care Plan | 0..1:0..1 |
| Service Delivery | occurs within | Encounter | M:0..1 |
| Consent | given by | Patient | M:1 |
| Consent | given by | Related Person | M:0..1 |
| Coverage | covers | Patient | M:1 |
| Coverage | is held by | Subscriber | M:1 |
| Eligibility Verification | evaluates | Coverage | M:1 |
| Eligibility Verification | supports | Patient Responsibility Estimate | 1:0..M |
| Authorization | authorizes | Service Request | M:M |
| Service Delivery | produces | Charge | 1:M |
| Claim | contains | Claim Line | 1:M |
| Claim | bills | Coverage | M:1 |
| Claim | replaces | Claim | 0..1:0..1 |
| Claim Line | bills | Charge | M:M |
| Claim Line | points to | Diagnosis | M:M |
| Claim Line | cites | Authorization | M:0..1 |
| Claim | receives | Adjudication | 1:0..M |
| Remittance Advice | reports | Adjudication | 1:1..M |
| Remittance Advice | explains | Payment | 1:0..1 |
| Adjudication | decides | Claim Line | M:M |
| Adjudication | explains with | Claim Adjustment | 1:0..M |
| Denial | arises from | Adjudication | M:1 |
| Denial | is pursued by | Appeal | 1:0..M |
| Appeal | contests | Adjudication; Authorization | M:0..1 each |
| Patient Account | belongs to | Guarantor | M:1 |
| Provenance | describes | Clinical or administrative record | M:1 |
| Audit Event | records access or action upon | Patient | M:0..1 |

One payment from a Payer settles many claims: the [Remittance Advice](../../model/subjects/care/claim-adjudication/remittance-advice.md) carries one [Claim Adjudication](../../model/subjects/care/claim-adjudication/claim-adjudication.md) per claim, and a claim can be adjudicated again on a later remittance (reversal and correction, secondary payer, appeal). Payment and claim are therefore related many-to-many through remittances, never one payment per claim.

```mermaid
erDiagram
    PERSON ||--o{ PATIENT : identified_as
    PATIENT ||--o{ PATIENT_IDENTIFIER : has
    ORGANIZATION ||--o{ FACILITY : operates
    FACILITY ||--o{ LOCATION : contains
    PROVIDER ||--o{ PRACTITIONER_ROLE : performs
    APPOINTMENT ||--o{ APPOINTMENT_PARTICIPANT : includes
    APPOINTMENT ||--o{ ENCOUNTER : results_in
    PATIENT ||--o{ ENCOUNTER : participates
    EPISODE_OF_CARE }o--o{ ENCOUNTER : groups
    PATIENT ||--o{ EPISODE_OF_CARE : concerns
    ENCOUNTER ||--o{ OBSERVATION : records
    ENCOUNTER ||--o{ DIAGNOSIS : records
    ENCOUNTER ||--o{ PROCEDURE : records
    PATIENT ||--o{ CONDITION : has
    CARE_PLAN ||--o{ CARE_GOAL : targets
    CARE_PLAN ||--o{ PLANNED_ACTIVITY : contains
    SERVICE_REQUEST ||--o{ SERVICE_DELIVERY : fulfilled_by
    SERVICE_DELIVERY ||--o{ CHARGE : produces
    PATIENT ||--o{ COVERAGE : covered_by
    COVERAGE ||--o{ ELIGIBILITY_VERIFICATION : verified_by
    CLAIM ||--o{ CLAIM_LINE : contains
    CLAIM_LINE }o--o{ CHARGE : bills
    CLAIM ||--o{ CLAIM_ADJUDICATION : receives
    REMITTANCE_ADVICE ||--|{ CLAIM_ADJUDICATION : reports
    REMITTANCE_ADVICE ||--o| PAYMENT : explains
    CLAIM_ADJUDICATION ||--o{ CLAIM_ADJUSTMENT : explains_with
    CLAIM_ADJUDICATION ||--o{ CLAIM_DENIAL : opens
    CLAIM_DENIAL ||--o{ APPEAL : pursued_by
```

## Lifecycle models

Each lifecycle, with what moves the concept between states and which states are terminal, is on its concept page:

| Concept | Lifecycle in brief |
|---|---|
| [Patient](../../model/subjects/care/patient/patient.md#lifecycle) | Provisional → Active → Inactive or Deceased; Merged (reversible only by unmerge). |
| [Appointment](../../model/subjects/scheduling/appointment/appointment.md#lifecycle) | Requested → Confirmed → (Arrived) → Completed; Cancelled; No-Show; Waitlisted before confirmation. |
| [Encounter](../../model/subjects/care/encounter/encounter.md#lifecycle) | Planned → Arrived → In Progress → Completed; On Hold; Cancelled; Entered in Error. |
| [Episode of Care](../../model/subjects/care/encounter/episode-of-care.md#lifecycle) | Planned → Active ⇄ On Hold → Finished; reopened within the period the business sets. |
| [Service Request](../../model/subjects/request/request/health-care-service-request.md#lifecycle) | Draft → Active → Accepted → In Progress → Completed; On Hold; Revoked; Rejected. |
| [Care Plan](../../model/subjects/care/care-plan/care-plan.md#lifecycle) | Draft → Active → Revised (new version) → Completed; Revoked. |
| [Condition](../../model/subjects/care/observation/condition.md#lifecycle) | Two independent dimensions: clinical status and verification status. |
| [Consent](../../model/subjects/information/consent/consent.md) | Proposed → Active → Inactive; Rejected; Revoked; Entered in Error. |
| [Health Coverage](../../model/subjects/coverage/coverage/health-coverage.md#lifecycle) | Recorded → Verified → re-verification due → Inactive. |
| [Eligibility Verification](../../model/subjects/coverage/coverage/eligibility-verification.md#lifecycle) | Requested → Responded → Reviewed → Superseded; Failed. |
| [Prior Authorization](../../model/subjects/case/decision/prior-authorization.md#lifecycle) | Requested ⇄ Pended → Approved, Partially Approved or Denied → Exhausted or Expired. |
| [Health Care Claim](../../model/subjects/coverage/coverage/health-care-claim.md#lifecycle) | Submission status (Draft → Ready → Submitted → Accepted or Rejected) and Payer decision (Pended → Adjudicated → Closed; Replaced; Voided) are separate dimensions. |
| [Claim Adjudication](../../model/subjects/care/claim-adjudication/claim-adjudication.md#lifecycle) | Received → Posted; Unmatched; Held; Reversed. |
| [Remittance Advice](../../model/subjects/care/claim-adjudication/remittance-advice.md#lifecycle) | Received → Reconciled → Posted → Closed; Rejected. |
| [Claim Denial](../../model/subjects/care/claim-adjudication/claim-denial.md#lifecycle) | Open → In Work → Resolution Pending → Resolved → Closed. |
| [Appeal](../../model/subjects/care/claim-adjudication/appeal.md#lifecycle) | Draft → Filed → Under Review → Decided; Dismissed; Withdrawn; next level as a new Appeal. |

## Business events

- Patient Registered, Merged, Unmerged, or Identity Reconciled
- Appointment Requested, Booked, Rescheduled, or Cancelled
- Eligibility Verified, or Coverage Found Inactive
- Patient Responsibility Estimate Issued
- Patient Arrived; Copayment Collected
- Encounter Started or Completed
- Condition Recorded
- Observation Recorded or Corrected
- Diagnosis Asserted
- Service or Medication Ordered
- Care Plan Activated
- Consent Granted, Refused, or Revoked
- Authorization Requested, Pended, Approved, Partially Approved, or Denied; Peer-to-Peer Held
- Service Delivered; Charge Created or Reversed
- Claim Submitted, Rejected, Accepted, Pended for Records, Adjudicated, Replaced, or Voided
- Remittance Received, Reconciled, or Posted
- Denial Opened or Resolved; Appeal Filed or Decided
- Patient Statement Issued; Payment Received
- Protected Record Accessed or Disclosed; Emergency Access Invoked

## Baseline business and integrity rules

The rules are stated on the concept they govern (its *Integrity rules*) and, where they cut across concepts, on a [Health Care rule page](../../model/subjects/care/rules/README.md). The baseline every application starts from:

1. A clinical or administrative record identifies its Patient, author or source, time, status, and provenance ([clinical-assertion-requires-provenance](../../model/subjects/care/rules/clinical-assertion-requires-provenance.md)).
2. Corrections to signed or finalized clinical records preserve prior versions and record the reason ([finalized-records-preserve-history](../../model/subjects/care/rules/finalized-records-preserve-history.md)).
3. A Provider acts only within an active role, license, organization, location, and scope, and appears on claims only with the NPI and Payer enrollment required ([Provider](../../model/subjects/care/health-care-organization/provider.md#integrity-rules)).
4. Identity merges and unmerges preserve identifier history and move every linked record ([Patient](../../model/subjects/care/patient/patient.md#integrity-rules)).
5. Coverage is billed only when effective and verified for the date of service, in its recorded order of responsibility ([Health Coverage](../../model/subjects/coverage/coverage/health-coverage.md#integrity-rules), [Eligibility Verification](../../model/subjects/coverage/coverage/eligibility-verification.md#integrity-rules)).
6. Payer authorization never substitutes for Patient consent or a clinical order; delivered services consume it and must match its conditions ([Prior Authorization](../../model/subjects/case/decision/prior-authorization.md#integrity-rules)).
7. A claim line traces to a signed, delivered service; claims are scrubbed, filed within the Payer's timely-filing limit, and changed only by replacement or void ([Health Care Claim](../../model/subjects/coverage/coverage/health-care-claim.md#integrity-rules), [Claim Line](../../model/subjects/coverage/coverage/claim-line.md#integrity-rules)).
8. Adjudications and remittances balance before posting; CO adjustments are never billed to the Patient; reversals keep the original ([Claim Adjudication](../../model/subjects/care/claim-adjudication/claim-adjudication.md#integrity-rules), [Remittance Advice](../../model/subjects/care/claim-adjudication/remittance-advice.md#integrity-rules)).
9. Denials are worked to resolution before their appeal and corrected-claim deadlines; appeals follow the Payer's levels ([Claim Denial](../../model/subjects/care/claim-adjudication/claim-denial.md#integrity-rules), [Appeal](../../model/subjects/care/claim-adjudication/appeal.md#integrity-rules)).
10. Consent and access restrictions are evaluated for the purpose, data scope, actor, and time ([consent-evaluated-by-purpose-scope-and-time](../../model/subjects/care/rules/consent-evaluated-by-purpose-scope-and-time.md)); minimum necessary applies to payment and operations, not to treatment disclosures ([minimum-necessary-access](../../model/subjects/care/rules/minimum-necessary-access.md)).
11. Every access or disclosure requiring audit creates immutable evidence ([protected-access-must-be-audited](../../model/subjects/care/rules/protected-access-must-be-audited.md)); emergency access is reviewed by the Privacy Officer ([emergency-access-requires-review](../../model/subjects/care/rules/emergency-access-requires-review.md)); disclosures outside treatment, payment and operations are recorded for accounting ([disclosures-must-be-accountable](../../model/subjects/care/rules/disclosures-must-be-accountable.md)).
