---
type: industry-behavior
title: "Crane Rental: behavior"
description: "The roles, relationships, lifecycles, business events and baseline rules of crane rental, linking to the definitions in the model."
---

# Industrial & Commercial Crane Rental Orchestration Model Pattern: business definitions

These reusable definitions belong to the canonical model. The [industry pattern](../crane-rental-orchestration.md) supplies context, variants, selection guidance, and modeling questions. Applications select and specialize these requirements and define their own architecture.

Relationships retain their source expressions and original cardinalities; consult [the manifest](../../model/model.json) and [semantic review](../../model/integration-review.md) before interpreting unresolved compound endpoints. Lifecycle descriptions are business guidance, not implementation state machines.

## Actors and roles

| Role | Meaning |
|---|---|
| Customer | Party requesting or purchasing rental or lifting services. |
| Site Owner | Party controlling the location where work occurs. |
| General Contractor | Party coordinating the broader construction or industrial project. |
| Rental Provider | Party supplying equipment, personnel, or lifting services. |
| Sales Representative | Role qualifying demand, pricing, and commercial terms. |
| Lift Planner | Qualified role translating requirements into a Lift Plan and resource configuration. |
| Engineer | Qualified Party responsible for required engineered analysis or approval. |
| Dispatcher | Role allocating assets, transport, personnel, and timing. |
| Crane Operator | Qualified Person operating the Crane under the applicable rules. |
| Lift Director | Role directing lift execution and coordination. |
| Rigger | Qualified Person selecting, inspecting, attaching, or controlling rigging. |
| Signal Person | Qualified Person communicating movement instructions to the Operator. |
| Assembly Director | Role directing assembly, disassembly, or configuration where required. |
| Driver | Qualified Person transporting equipment or components. |
| Technician | Role inspecting, servicing, repairing, or commissioning Equipment. |
| Inspector | Qualified Party performing required inspections; a competent person for shift inspections, a qualified person for annual and post-assembly inspections. |
| Fleet Manager | Role accountable for fleet condition, maintenance, and return to service. |
| Rental Coordinator | Role recording on-rent, call-off, exchanges, and off-rent for each rental line. |
| Credit Controller | Role deciding customer credit limits, holds, and overrides. |
| Billing Clerk | Role rating rental periods and issuing invoices. |
| Subcontractor | External Party supplying equipment, transport, labor, engineering, or permits. |
| Cross-Hire Supplier | Another rental company from which the provider hires in a crane to supply its own customer. |

Rule: a Person's application account does not establish operational qualification. Each Job Assignment must verify the required role, credential, competency, employer, jurisdiction, equipment category, and effective dates.


## Relationship model

| Source | Relationship | Target | Cardinality |
|---|---|---|---|
| Customer | owns | Customer Account | 1:M by provider |
| Customer | sponsors | Project | 1:M |
| Project | contains | Job Order | 1:M |
| Lift Request | concerns | Job Site | M:1 |
| Lift Request | contains | Load Requirement | 1:M |
| Lift Request | receives | Site Survey | 1:M |
| Lift Request | produces | Quote | 1:M |
| Quote | contains | Quote Line | 1:M |
| Quote (accepted) | establishes | Rental Agreement | 1:0..1 |
| Quote (accepted) | establishes | Job Order | 1:M |
| Rental Agreement | governs | Job Order | 1:M |
| Rental Agreement | contains | Rental Line | 1:M |
| Rental Agreement | requires | Certificate of Insurance | 1:0..M |
| Rental Line | is charged by | Rental Rate | 1:M |
| Rental Line | rents | Crane Asset | M:0..1 at a time |
| Rental Line | is supplied by | Rental Line (cross-hire) | 0..1:0..1 |
| Rental Line | produces | Charge Event | 1:M |
| Job Order | has | Lift Plan | 1:M versions |
| Lift Plan | is classified as | Lift Classification | M:1 |
| Lift Plan | relies on | Site Survey | M:0..1 |
| Lift Plan | references | Load Requirement | M:M |
| Lift Plan | specifies | Crane Configuration | 1:M |
| Crane Configuration | is defined for | Equipment Model | M:1 |
| Crane Configuration | is assembled on | Crane Asset | M:0..1 |
| Crane Configuration | contains | Equipment Component | M:M |
| Lift Plan | supported by | Capacity Evidence | 1:M |
| Job Order | has | Resource Requirement | 1:M |
| Resource Requirement | fulfilled by | Reservation | 1:M |
| Reservation | allocates | Resource (crane, component, support unit) | M:1 |
| Job Order | has | Crew Assignment | 1:M |
| Dispatch Plan | contains | Transport Movement | 1:M |
| Transport Movement | carries | Crane Asset | M:M |
| Transport Movement | carries | Equipment Component | M:M |
| Delivery | completes | Transport Movement | M:1 |
| Job Order | has | Setup Activity | 1:M |
| Crane Asset | receives | Inspection | 1:M |
| Setup Activity | receives | Inspection | 1:M |
| Inspection | contains | Inspection Finding | 1:M |
| Release for Service | applies to | Crane Asset | M:1 |
| Release for Service | applies to | Crane Configuration | M:1 |
| Release for Service | relies on | Inspection | M:M |
| Job Order | contains | Lift Activity | 1:M |
| Lift Activity | follows | Lift Plan Version | M:1 |
| Lift Activity | uses | Crane Asset | M:1 |
| Lift Activity | uses | Crane Configuration | M:1 |
| Lift Activity | records | Operational Observation | 1:M |
| Job Order | records | Operational Delay | 1:M |
| Job Order | records | Standby Period | 1:M |
| Job Order | records | Stop-Work Event | 1:M |
| Job Order | records | Incident | 1:M |
| Crane Asset | produces | Equipment Usage Record | 1:M |
| Job Order | concludes with | Teardown Activity | 1:M |
| Job Order | concludes with | Return | 1:M |
| Return | may produce | Damage Report | 1:M |
| Return | may produce | Maintenance Work Order | 1:M |
| Job Order | produces | Charge Event | 1:M |
| Invoice | contains | Invoice Line | 1:M |
| Invoice Line | derives from | Charge Event | M:M |
| Invoice | receives | Payment | M:M through allocation |

```mermaid
erDiagram
    CUSTOMER ||--o{ PROJECT : sponsors
    PROJECT ||--o{ JOB_ORDER : contains
    LIFT_REQUEST ||--o{ LOAD_REQUIREMENT : defines
    LIFT_REQUEST ||--o{ QUOTE : receives
    RENTAL_AGREEMENT ||--o{ JOB_ORDER : governs
    RENTAL_AGREEMENT ||--|{ RENTAL_LINE : contains
    RENTAL_LINE ||--|{ RENTAL_RATE : "is charged by"
    RENTAL_LINE }o--o| CRANE_ASSET : rents
    JOB_ORDER ||--o{ LIFT_PLAN : plans
    LIFT_PLAN ||--o{ CRANE_CONFIGURATION : specifies
    JOB_ORDER ||--o{ RESERVATION : reserves
    JOB_ORDER ||--o{ CREW_ASSIGNMENT : staffs
    JOB_ORDER ||--o{ TRANSPORT_MOVEMENT : dispatches
    JOB_ORDER ||--o{ SETUP_ACTIVITY : prepares
    RELEASE_FOR_SERVICE }o--|| CRANE_ASSET : "applies to"
    JOB_ORDER ||--o{ LIFT_ACTIVITY : executes
    CRANE_ASSET ||--o{ EQUIPMENT_USAGE_RECORD : records
    RENTAL_LINE ||--o{ CHARGE_EVENT : produces
    INVOICE ||--o{ INVOICE_LINE : contains
```

## Lifecycle models

Each concept below has its own lifecycle; none is driven by the Job Order's status. Where the concept has a canonical page, the transitions, operations, and rules are there; this section is the overview.

### Lift request

Draft → Submitted → Qualified → Assessed → Quoted → Accepted. Exception outcomes: More Information Required; Declined; Withdrawn; Expired. A request is Qualified only when it names the customer, site, period, service model, and enough load information to select a crane class, and the customer passes credit review.

### Quote

Draft → Reviewed → Issued → Accepted → Converted. Exception outcomes: Revised; Rejected; Expired; Withdrawn; Superseded. An accepted version is never changed; see [Quote](../../model/subjects/request/quote/quote.md#integrity-rules).

### Rental agreement and rental line

See [Rental Agreement](../../model/subjects/agreement/agreement/rental-agreement.md#lifecycle) (Draft → Executed → Active → Completed → Closed) and [Rental Line](../../model/subjects/agreement/agreement/rental-agreement-line.md#lifecycle) (Booked → On Rent → Called Off → Off Rent → Closed, with Suspended for breakdowns and exchange of unit within On Rent). The line, not the job, carries rent.

### Job order

Proposed → Planning → Ready for Dispatch → Mobilizing → On Site → In Service → Demobilizing → Completed → Closed. Exception outcomes: On Hold; Cancelled; Suspended; Terminated. The job's status is the operational stage only; commercial state is on the rental lines and safety state on the lift plan and release.

### Lift plan

See [Lift Plan](../../model/subjects/document/controlled-document/lift-plan.md#lifecycle): Draft → In Review → Approved → Released → Completed, with Suspended when conditions leave the plan's limits and Superseded when a material change creates a new version.

### Reservation

See [Reservation](../../model/subjects/scheduling/reservation/reservation.md#lifecycle): Tentative → Confirmed → In Use → Released, with Expired, Cancelled, and Substituted.

### Crane asset

A crane's status has two independent dimensions, and neither is "Reserved": whether a crane is free on a date is derived from its confirmed reservations, its working calendar, and its out-of-service periods ([Reservation rule 4](../../model/subjects/scheduling/reservation/reservation.md#integrity-rules)), because one crane holds many future reservations at once.

- **Custody and location**: In Yard → In Transit → On Site → Return Transit → In Yard; Transferred (to another branch); Retired.
- **Condition**: Serviceable → Inspection Due → Out of Service (blocking finding, maintenance, incident) → Serviceable after a new [Release for Service](../../model/subjects/case/decision/release-for-service.md); Quarantined (held for investigation); Retired.

### Release for service

See [Release for Service](../../model/subjects/case/decision/release-for-service.md#lifecycle): Requested → Released → Expired, with Restricted, Refused, and Withdrawn.

### Lift activity

Planned → Briefed → Ready → In Progress → Load Placed → Completed. Exception outcomes: Delayed; Stopped; Aborted; Incident; Replanned. A lift may not move to In Progress without a released Lift Plan version and a current Release for Service for the crane and configuration it uses.

### Maintenance work order

Open → Assessed → Planned → In Progress → Verification → Released → Closed. Exception outcomes: Waiting for Parts; Deferred; Outsourced; Asset Retired. It closes only with the inspection evidence a new Release for Service relies on.

## Business events

- Lift Request Submitted, Qualified, Declined, or Withdrawn
- Site Survey Scheduled or Completed
- Load Information Verified
- Lift Classified
- Equipment Configuration Proposed or Approved
- Quote Issued, Revised, Accepted, Rejected, or Expired
- Agreement Executed, Amended, or Cancelled
- Cross-Hire Agreed with a supplier
- Job Order Released
- Lift Plan Submitted, Approved, Released, Revised, or Suspended
- Permit Requested, Issued, Expired, or Revoked
- Qualification Verified or Expired
- Asset Reserved, Substituted, Dispatched, Delivered, Returned, or Released
- Crew Assigned, Reassigned, Checked In, or Released
- Setup Started or Completed
- Inspection Completed; Finding Opened or Resolved
- Equipment Released for Service, Restricted, or Withdrawn
- Line On Rent
- Unit Exchanged; Rent Suspended or Resumed (breakdown)
- Line Called Off (off-hire reference issued)
- Line Off Rent
- Pre-Lift Meeting Completed
- Lift Started, Stopped, Resumed, Completed, or Aborted
- Weather Hold, Delay, Standby, Breakdown, or Incident Recorded
- Teardown Completed
- Damage Detected
- Maintenance Work Order Opened or Closed
- Usage, Fuel, Labor, or Charge Event Recorded
- Invoice Issued, Disputed, Adjusted, or Paid

## Baseline business and integrity rules

Rules that govern one concept live on its page; this list is the overview and links to them.

1. A Lift Request must identify the Customer, Job Site, requested period, service model, and sufficient load and movement information before equipment is committed.
2. Customer-supplied load, site, access, ground, utility, and schedule information must retain source and verification status ([Site Survey rule 3](../../model/subjects/location/site/site-assessment.md#integrity-rules); [Lift Plan rule 4](../../model/subjects/document/controlled-document/lift-plan.md#integrity-rules)).
3. Equipment selection must trace to the verified Load Requirement, required radius and height, configuration, capacity evidence, deductions, site conditions, and applicable planning rules ([Lift Plan rules 3 and 5](../../model/subjects/document/controlled-document/lift-plan.md#integrity-rules)).
4. A Quote must identify assumptions, exclusions, validity period, configuration basis, included services, rates, and responsibility boundaries; accepting it fixes the rates on the [Rental Agreement](../../model/subjects/agreement/agreement/rental-agreement.md#integrity-rules) (rule 2) and the responsibility split (rule 5).
5. A Job Order cannot become ready for dispatch until required commercial approval, resource reservations, planning requirements, and credit conditions are satisfied or explicitly waived by authority ([Rental Agreement rules 1 and 6](../../model/subjects/agreement/agreement/rental-agreement.md#integrity-rules)).
6. Reserved Assets and Components must be compatible and free of conflicting confirmed reservations for the required period, including travel, assembly, and dismantling ([Reservation rules 1, 2, and 5](../../model/subjects/scheduling/reservation/reservation.md#integrity-rules)).
7. Every operational Person must have verified qualifications for the assigned role, crane type and capacity, employer, jurisdiction, and work date; for bare rental the customer confirms its operators' certification ([Rental Agreement rule 4](../../model/subjects/agreement/agreement/rental-agreement.md#integrity-rules)).
8. The released Lift Plan version must identify load, equipment, configuration, position, radius, rigging, ground support, roles, communications, limits, and the approvals its classification requires ([Lift Plan rules 1–2, 6–7](../../model/subjects/document/controlled-document/lift-plan.md#integrity-rules)).
9. Permit, engineering, route, traffic, utility, and site-control requirements must be satisfied before the stage they govern.
10. Delivery, setup, inspection, release for service, on-rent, and Lift execution are independent milestones with separate evidence.
11. Equipment cannot be released for service, put on rent, or used while a blocking Inspection Finding, a past-due inspection, an expired certification, or an unreleased configuration exists ([Release for Service rules 1–4](../../model/subjects/case/decision/release-for-service.md#integrity-rules); [Rental Line rule 1](../../model/subjects/agreement/agreement/rental-agreement-line.md#integrity-rules)).
12. The actual Crane Configuration must be the one the released Lift Plan specifies and the Release for Service covers before execution.
13. A material change to load, radius, configuration, rigging, ground, crane unit, or crew roles creates a new Lift Plan version and re-approval ([Lift Plan rules 8–9](../../model/subjects/document/controlled-document/lift-plan.md#integrity-rules)).
14. Stop-work authority is available to designated participants; resumption must record corrected conditions and authorized release.
15. Lift Activities preserve actual start/end times, Asset, configuration, responsible roles, observations, delays, outcome, and Plan version.
16. Rent, standby, labor, travel, overtime, fuel, transport, and damage charges must trace to evidence and to the Rental Rate they apply: on-rent and off-rent times ([Rental Line rules 3–6](../../model/subjects/agreement/agreement/rental-agreement-line.md#integrity-rules)), minimums, capping, overtime, standby, and one-time charges ([Rental Rate rules 2–7](../../model/subjects/agreement/agreement/rental-rate.md#integrity-rules)).
17. Substituted Equipment or personnel must pass the same suitability, compatibility, qualification, planning, notification, and approval checks as the original reservation ([Reservation rule 6](../../model/subjects/scheduling/reservation/reservation.md#integrity-rules); [Rental Line rule 7](../../model/subjects/agreement/agreement/rental-agreement-line.md#integrity-rules)).
18. Cross-hired equipment is controlled line to line with the customer's rental line and called off with the supplier when the customer calls it off ([Rental Line rule 8](../../model/subjects/agreement/agreement/rental-agreement-line.md#integrity-rules); [Rental Agreement rule 8](../../model/subjects/agreement/agreement/rental-agreement.md#integrity-rules)).
19. Return condition is compared with delivery condition; damage responsibility and charges require evidence, review, and contractual basis. For bare rental, damage is recovered under the customer's insurance or the damage waiver ([Rental Agreement rule 3](../../model/subjects/agreement/agreement/rental-agreement.md#integrity-rules)).
20. An Asset with a blocking defect or due mandatory maintenance cannot return to service until a new Release for Service is granted.
21. Every Invoice Line must trace to approved Charge Events, rates, quantities, taxes, and Agreement or Change Order terms; a billing period is never billed twice ([Rental Line rule 9](../../model/subjects/agreement/agreement/rental-agreement-line.md#integrity-rules)).
22. Signed plans, inspections, logs, tickets, and incident evidence are immutable; corrections use attributed amendments or superseding versions ([Controlled Document rule 2](../../model/subjects/document/controlled-document/controlled-document.md#integrity-rules); [Decision rule 2](../../model/subjects/case/decision/decision.md#integrity-rules)).
23. Operational and personal information access is governed by role, purpose, contract, jurisdiction, and minimum-necessary scope.
