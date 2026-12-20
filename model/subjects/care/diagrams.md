---
type: model-view
title: "Health Care Business Diagrams"
description: "Health Care Business Diagrams"
tags: [health-care, canonical-model, business-view]
---

# Health Care Business Diagrams

Business views of the canonical [Health Care requirements](../../../industry-patterns/health-care.md). Implementation and deployment architecture belong to each consuming application. Diagrams summarize the detailed entity, use-case, workflow, and rule definitions; they do not add implementation choices.

## Capability relationships

```mermaid
flowchart TD
    PA["Patient Administration"] --> AS["Access and Scheduling"]
    AS --> CD["Care Delivery"]
    CD --> CC["Care Coordination"]
    PA --> RC["Revenue Cycle"]
    CD --> RC
    PC["Privacy, Consent and Audit"] -. constrains .-> PA
    PC -. constrains .-> AS
    PC -. constrains .-> CD
    PC -. constrains .-> CC
    PC -. constrains .-> RC
```

## Use-case view

```mermaid
flowchart TD
    Patient["Patient / Related Person"] --> Schedule["Schedule Appointment"]
    Scheduler --> Register["Register Patient"]
    Scheduler --> CheckIn["Check In Patient"]
    Provider --> Encounter["Conduct Encounter"]
    Provider --> Order["Order Service"]
    Provider --> Delivery["Complete Service Delivery"]
    Coordinator["Care Coordinator"] --> Plan["Create Care Plan"]
    Coordinator --> Case["Coordinate Medical Case"]
    Scheduler --> Verify["Verify Eligibility And Benefits"]
    Scheduler --> Merge["Merge Patient Records"]
    Coordinator --> Authorize["Request Prior Authorization"]
    Provider --> Eval["Conduct Initial Evaluation"]
    Provider --> Visit["Record Therapy Visit"]
    Provider --> Progress["Report Therapy Progress"]
    Provider --> Discharge["Discharge Therapy Episode"]
    Coordinator --> Certify["Certify Plan Of Care"]
    Provider --> Emergency["Invoke Emergency Access"]
    Billing["Billing Specialist"] --> Claim["Submit Claim"]
    Billing --> Remit["Post Remittance"]
    Billing --> Denial["Work Claim Denial"]
    Privacy["Privacy Officer"] --> Audit["Review Access Audit"]
    Patient --> Consent["Capture Consent"]
```

## Logical data model

```mermaid
erDiagram
    PATIENT ||--o{ APPOINTMENT : books
    APPOINTMENT ||--o{ ENCOUNTER : results_in
    PATIENT ||--o{ EPISODE_OF_CARE : has
    EPISODE_OF_CARE ||--o{ ENCOUNTER : groups
    PATIENT ||--o{ CONDITION : has
    ENCOUNTER ||--o{ OBSERVATION : records
    ENCOUNTER ||--o{ SERVICE_REQUEST : creates
    SERVICE_REQUEST ||--o{ SERVICE_DELIVERY : fulfilled_by
    PATIENT ||--o{ CARE_PLAN : has
    SERVICE_DELIVERY ||--o{ CLAIM_LINE : billed_as
    CLAIM ||--o{ CLAIM_LINE : contains
    PATIENT ||--o{ CONSENT : gives
    PATIENT ||--o{ COVERAGE : has
    COVERAGE ||--o{ PRIOR_AUTHORIZATION : governs
    COVERAGE ||--o{ ELIGIBILITY_VERIFICATION : verified_by
    EPISODE_OF_CARE ||--o{ THERAPY_PLAN_OF_CARE : planned_by
    THERAPY_PLAN_OF_CARE ||--o{ THERAPY_VISIT : authorizes
    THERAPY_VISIT ||--o{ CHARGE : produces
    CLAIM ||--o{ CLAIM_ADJUDICATION : adjudicated_by
    CLAIM_ADJUDICATION ||--o{ CLAIM_ADJUSTMENT : contains
    REMITTANCE_ADVICE ||--o{ CLAIM_ADJUDICATION : reports
    CLAIM_ADJUDICATION ||--o{ CLAIM_DENIAL : opens
    CLAIM_DENIAL ||--o{ APPEAL : contested_by
```

## Key state machines

```mermaid
stateDiagram-v2
    [*] --> Scrubbed
    Scrubbed --> Submitted
    Submitted --> Rejected
    Rejected --> Scrubbed
    Submitted --> Accepted
    Accepted --> Pended: records requested
    Pended --> Accepted
    Accepted --> Adjudicated
    Adjudicated --> SecondaryBilled
    SecondaryBilled --> Adjudicated
    Adjudicated --> DenialWorked: denied or underpaid line
    DenialWorked --> Replaced: corrected claim
    Replaced --> Submitted
    DenialWorked --> Appealed
    Appealed --> Adjudicated: decision posted
    DenialWorked --> Closed: written off or transferred
    Adjudicated --> Closed: balance zero
```

```mermaid
stateDiagram-v2
    [*] --> Planned
    Planned --> Active: initial evaluation
    Active --> Active: visit, progress report, recertification
    Active --> OnHold
    OnHold --> Active
    Active --> Finished: discharge
    Planned --> Cancelled
    Finished --> Active: reopen
```
