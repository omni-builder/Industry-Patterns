---
type: industry-behavior
title: "Equipment and Field Service: behavior"
description: "The roles, relationships, lifecycles, business events and baseline rules of equipment and field service, linking to the definitions in the model."
---

# Equipment Service and Field Service Model Pattern: business definitions

This page is the industry overview of roles, relationships, lifecycles, events, and rules for the [Equipment Service pattern](../equipment-service.md). Lifecycles, operations, and integrity rules are defined on the canonical entity pages linked below; this page says how they fit together. Applications select and specialize them and define their own architecture.

Relationships retain their source expressions and original cardinalities; consult [the manifest](../../model/model.json) and [semantic review](../../model/integration-review.md) before interpreting any that remain unresolved. Lifecycle descriptions are business guidance, not implementation state machines.

## Actors and roles

| Role | Meaning |
|---|---|
| Customer | Organization or person that owns, operates, or pays for serviced equipment; owner, operator, and bill-to may be different parties. |
| Customer Contact | Person at the customer who requests work, provides site access, approves quotes, or signs off. |
| Service Coordinator | Logs requests, checks coverage, opens work orders, and agrees arrival windows with customers. |
| Dispatcher | Assigns and dispatches technicians, watches service level warnings, and reschedules held work. |
| Technician | Performs service work, records travel and work time, parts, codes, checklist answers, and the customer's acceptance. |
| Service Manager | Oversees operations, approves time and goodwill, reviews completed work for billing, manages technicians and skills, overrides. |
| Parts Coordinator | Supplies parts to jobs and vans, chases awaiting-parts holds, and handles defective-part returns. |
| Contract Administrator | Sells and maintains warranties, service contracts, and their service level agreements. |
| Sales / Lease Administrator | Prepares and executes equipment sales and lease agreements. |
| Inspector | Technician certified to perform and attest regulated inspections (Standard+). |
| System Administrator | Maintains reference data and configuration. |

Rule: Person, Technician, employee, application user, and Customer Contact are distinct roles. A Customer Contact is not an application user unless a customer portal is in scope.

## Relationship model

| Source | Relationship | Target | Cardinality |
|---|---|---|---|
| Customer | owns | Equipment | 1:M |
| Customer | operates | Equipment | 1:M |
| Equipment | is installed at | Service Site | M:1 |
| Equipment | is an instance of | Equipment Model | M:1 |
| Equipment | has | Equipment Meter | 1:M |
| Equipment Meter | records | Meter Reading | 1:M |
| Equipment | is identified by | Serialized Unit | 1:0..1 |
| Maintenance Requirement | applies to | Equipment Model | M:1 |
| Service Plan | applies | Maintenance Requirement | M:1 |
| Service Request | creates | Service Work Order | 1:M |
| Service Plan | generates | Service Work Order | 1:M |
| Return Material Authorization | creates | Service Work Order | 1:0..1 |
| Service Work Order | services | Equipment | M:M |
| Service Work Order | is covered by | Warranty or Service Entitlement | M:M |
| Equipment Agreement | grants | Warranty or Service Entitlement | 1:M |
| Warranty or Service Entitlement | covers | Equipment | M:M |
| Equipment Agreement | covers | Equipment | M:M |
| Service Level Agreement | sets targets for | Warranty or Service Entitlement | 1:M |
| Service Work Order | is measured by | Service Level Clock | 1:M |
| Service Level Clock | measures against | Service Level Agreement | M:1 |
| Service Work Order | has | Service Request Assignment | 1:M |
| Service Work Order | has | Service Visit | 1:M |
| Service Work Order | has | Parts Requirement | 1:M |
| Parts Requirement | is satisfied by | Parts Used | 1:M |
| Service Work Order | records | Time Entry | 1:M |
| Service Work Order | produces | Service Outcome and Finding | 1:M |
| Service Work Order | may require | Service Quote | 1:M |
| Service Work Order | produces | Service Charge | 1:M |
| Service Work Order | is billed to | Customer | M:1 |
| Customer | has | Contact | 1:M |
| Equipment Model | is classified by | Equipment Category | M:1 |
| Service Type | has | Skill Requirement | 1:M |
| Equipment Category | has | Skill Requirement | 1:M |
| Skill Requirement | requires | Skill | 1:M |
| Service Request Assignment | is assigned to | Technician | M:1 |
| Technician | has | Technician Skill | 1:M |
| Technician Skill | refers to | Skill | M:1 |
| Technician | has | Technician Availability | 1:M |
| Service Work Order | contains | Work Effort | 1:M |
| Work Effort | contains | Work Effort | 1:M (parent to child) |
| Time Entry | is recorded by | Technician | M:1 |
| Equipment Agreement | has | Agreement Role | 1:M |
| Equipment Agreement | has | Agreement Term | 1:M |
| Service Work Order | has | Status History | 1:M |

In Simple, the Service Request carries the work order's role: its Work Efforts, assignments and time hang off the request. Every stateful entity, not only the Service Work Order, keeps its Status History.

Equipment and agreements are many to many: one fleet contract covers many machines, and one machine may be under a lease and a service contract at the same time.

## Lifecycle models

| Concept | Main path | Notes |
|---|---|---|
| Service Request | Logged → Accepted → Resolved; Logged → Rejected; Logged or Accepted → Cancelled | In Standard, acceptance creates one or more Service Work Orders, and the request resolves when they are completed. In Simple the request carries the work order's lifecycle itself. |
| [Service Work Order](../../model/subjects/work/work-effort/service-work-order.md#lifecycle) | New → Scheduled → Dispatched → In Progress → Completed → Closed | On Hold with a hold reason (awaiting parts, awaiting customer approval, awaiting access, awaiting customer) returns to Scheduled when cleared. Scheduled means an arrival window is promised, not that a technician is assigned. Coverage, billing status, and hold reason are separate dimensions. |
| [Service Level Clock](../../model/subjects/work/work-effort/service-level-clock.md#lifecycle) | Running ↔ Paused → Met or Breached | Runs from logging, in the agreement's calendar; pauses only for listed reasons. |
| [Warranty or Service Entitlement](../../model/subjects/agreement/agreement/warranty-or-service-entitlement.md#lifecycle) | Pending → Active → Expired | Suspended gives no coverage; usage limits and included quantities expire it early. |
| [Service Visit](../../model/subjects/work/service-event/service-event.md#lifecycle) | Planned → In Progress → Completed | Partially Completed or Not Performed with a reason leaves the work order open. |
| [Service Request Assignment](../../model/subjects/work/work-effort/assignment.md#lifecycle) | Proposed → Confirmed → Active → Completed | Reassignment cancels the earlier assignment rather than overwriting it. |
| [Work Effort](../../model/subjects/work/work-effort/work-effort.md#lifecycle) | Planned → In Progress → Completed | A parent completes only after its children. |
| [Equipment](../../model/subjects/resource/equipment-model/equipment.md#lifecycle) | Registered → In Service ↔ Out of Service → Retired | Ownership and site are effective-dated facts, not statuses. |
| [Equipment Meter](../../model/subjects/resource/equipment-model/equipment-meter.md#lifecycle) | Active → Replaced or Retired | Lifetime use carries over a replacement. |
| [Maintenance Requirement](../../model/subjects/resource/equipment-model/maintenance-requirement.md#lifecycle) | Draft → Active → Superseded or Retired | Each due occurrence: Upcoming → Due (inside generation lead time) → Generated (work order created) → Completed on time, completed late, or Overdue. |
| Time Entry | Draft → Submitted → Approved; Submitted → Draft (returned) | Travel time may be recorded from dispatch; approved time is the basis of labor charges. |
| Technician | Active ↔ Inactive | Reactivation is a business decision; deletion is not allowed. |
| [Equipment Agreement](../../model/subjects/agreement/agreement/agreement.md#lifecycle) | Draft → Active → Completed; Draft or Active → Cancelled | Completed and Cancelled are final. |

## Business events

- Equipment Registered, Installed, Relocated, Transferred, Taken Out of Service, Returned to Service, or Retired
- Meter Reading Recorded, Held for Review, or Accepted
- Maintenance Became Due, Generated, or Overdue
- Service Request Logged, Accepted, Rejected, or Cancelled
- Service Work Order Opened, Coverage Determined, Window Promised, Dispatched, Started, Put On Hold, Resumed, Completed, Closed, or Cancelled
- Service Level Warning Raised; Service Level Met or Breached
- Quote Issued, Accepted, or Declined
- Technician Assigned, Unassigned, Departed, or Arrived
- Service Visit Completed, Partially Completed, or Not Performed (no access, parts needed)
- Part Used, Returned Unused, or Defective Part Returned
- Checklist Completed; Inspection Passed or Failed
- Customer Acceptance Captured or Refused
- Time Entry Submitted, Returned, or Approved
- Service Charges Released for Billing; Invoice Issued
- Entitlement Activated, Consumed, Suspended, or Expired
- Technician Activated or Deactivated; Skill Certified, Renewed, or Expired
- Agreement Activated, Completed, or Cancelled; Equipment Ownership Transferred (on sale activation)

## Baseline business and integrity rules

The rules are stated, testably, on the concept they govern. The main ones, by concern:

- **Installed base.** [Equipment](../../model/subjects/resource/equipment-model/equipment.md#integrity-rules) has a unique serial number per model, is retired rather than deleted, changes owner only by a recorded transfer from an Agreement, and is installed at one site at a time. [Equipment Meter](../../model/subjects/resource/equipment-model/equipment-meter.md#integrity-rules) readings that go down are refused unless they are a rollover or follow a meter replacement; implausible readings are held for review.
- **Coverage at intake.** A [Service Work Order](../../model/subjects/work/work-effort/service-work-order.md#integrity-rules) determines coverage when opened, from the [Warranty or Service Entitlements](../../model/subjects/agreement/agreement/warranty-or-service-entitlement.md#integrity-rules) active on the failure date and within their usage limit; precedence is manufacturer warranty, extended warranty, contract, goodwill; excluded causes make covered work billable and need the customer's approval before billing.
- **Service levels.** [Service Level Clocks](../../model/subjects/work/work-effort/service-level-clock.md#integrity-rules) start at logging, count only the agreement's calendar, pause only for listed reasons, recalculate on a priority change, and their result is not edited.
- **Scheduling and dispatch.** An arrival window may be promised before a technician is assigned; dispatch requires assigned technicians who together cover every required Skill with valid certification, cover the site's territory, and are available for the window ([Assignment](../../model/subjects/work/work-effort/assignment.md#integrity-rules), [Service Work Order](../../model/subjects/work/work-effort/service-work-order.md#integrity-rules)). The required Skills are derived from the Service Type and the Equipment Category through Skill Requirements.
- **On hold and approvals.** A hold always has a reason; awaiting parts needs an open supply with an expected date; billable work beyond the approved amount waits for an accepted [Service Quote](../../model/subjects/request/quote/quote.md).
- **Parts.** Parts are issued only from available stock, including van stock ([Inventory Transaction](../../model/subjects/resource/inventory-item/inventory-transaction.md#integrity-rules)); defective parts the manufacturer wants back stay as expected returns until received.
- **Time.** Time may be recorded by an assigned technician from dispatch: travel time from departure, work time from the start of the visit, hours greater than zero; submitted and approved entries are not editable.
- **Completion.** Corrective work completes only with symptom, cause, and remedy codes; preventive and inspection work only with every mandatory checklist item answered; every completion needs the customer's acceptance or a recorded reason it is missing. Visit times are the times work happened, whenever the record reached the office ([Service Event](../../model/subjects/work/service-event/service-event.md#integrity-rules)).
- **Billing.** Charges released at billing review exclude what entitlements cover; covered work keeps its cost and may generate a warranty claim to the manufacturer.
- **Follow-up.** Completed and closed work orders and agreements are not reopened; follow-up work is a new work order linked to the original, and a repeat failure within the callback period counts against first-time fix.
- **Planned maintenance.** [Maintenance Requirements](../../model/subjects/resource/equipment-model/maintenance-requirement.md#integrity-rules) define at least one trigger, a tolerance window, and fixed or floating scheduling; one open occurrence per requirement and item; a generated work order traces to the plan and occurrence that produced it.
- **Agreements.** An Agreement requires its mandatory roles (buyer and seller, or lessee and lessor) and at least one term before activation; terms change only while Draft. A Lease requires effective and expiration dates, and an Equipment item has at most one active Lease at a time. Activating a Sale transfers Equipment ownership to the buyer.
- **History.** Every status and hold change on a tracked entity creates an immutable Status History record with actor, time, and reason.
