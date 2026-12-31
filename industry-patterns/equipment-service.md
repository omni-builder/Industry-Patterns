---
type: industry-pattern
title: "Equipment and Field Service"
description: "Servicing installed equipment: service requests, work orders, technicians and parts, warranties and service contracts."
---

# Equipment and Field Service

Everything needed to elicit the requirements of this kind of business is on this page: its capabilities, and for each one its entities, lifecycles, rules, use cases, and the questions to ask with their defaults. The linked canonical concepts give attribute-level detail when a concept needs it; nothing here requires opening them.

## When to use

The business installs, maintains, repairs, and inspects equipment that its customers own or use, at customer sites or in its own workshops and depots. It may also sell or lease that equipment.

Not this pattern:

- A rental-first business with lift planning: [Crane Rental](crane-rental-orchestration.md).
- A business that makes the equipment: [Manufacturing](manufacturing.md).
- Dispatch optimization, a regulatory inspection standard, warehouse management, or the invoicing process itself. This pattern covers only the parts and charges that service work consumes and produces.

## How the business works

**Installed Base → Service Need (request, plan, or return) → Coverage Check → Service Work Order → Arrival Window and Service Level Clocks → Dispatch with Skills and Parts → Service Visit → Parts, Time, Codes, Signature → Completion → Billing Review → Charges and Invoice → Service History**

A Customer owns or operates Equipment installed at a Service Site. A service need arises in three ways: a contact reports a fault, planned maintenance comes due by calendar or meter, or a unit is returned for depot repair. Each becomes a Service Work Order. When the order is opened, warranties and contracts decide whether the work is covered or billable, and the contract's service level clocks start. The dispatcher promises an arrival window, then assigns technicians who hold the required skills, are available, and can bring the parts. On the visit the technician records time, parts, checklist answers, codes, and the customer's signature. Completed work is reviewed and its billable labor, parts, and travel are charged.

## Levels

Choose one level for the application. Each capability and entity below is marked with the level it enters at; a higher level includes the lower ones. A relationship, lifecycle, rule, or event that names an entity applies from the level at which that entity enters.

| Level | Use for | In short |
|---|---|---|
| **Simple** | A single-branch service shop, a first version, or a prototype | Every job is billed on time and material. No contracts or service levels. The Service Request is worked directly: there is no separate work order. |
| **Standard** | The default: an operational service organization | Adds work orders, sites, meters, planned maintenance, warranties and contracts, service levels, visits, checklists, parts, quotes, charges, and equipment sales and leases. |
| **Enterprise** | Multi-branch, contract-heavy, depot-based, or regulated operations | Adds depot repair with return authorizations, calibrated test equipment, and the concepts under [Concepts applications typically add](#concepts-applications-typically-add). |

## Roles

| Role | What they do |
|---|---|
| Customer | Owns, operates, or pays for serviced equipment; owner, operator, and bill-to may be different parties. |
| Customer Contact | Requests work, provides site access, approves quotes, signs off. |
| Service Coordinator | Logs requests, checks coverage, opens work orders, agrees arrival windows. |
| Dispatcher | Assigns and dispatches technicians, watches service level warnings, reschedules held work. |
| Technician | Performs the work; records time, parts, codes, checklist answers, and the customer's acceptance. |
| Service Manager | Oversees operations, approves time and goodwill, reviews completed work for billing, manages technicians and skills, overrides. |
| Parts Coordinator | Supplies parts to jobs and vans, chases awaiting-parts holds, handles defective-part returns. |
| Contract Administrator | Sells and maintains warranties, service contracts, and their service level agreements. |
| Sales / Lease Administrator | Prepares and executes equipment sales and lease agreements. |
| Inspector | A technician certified to perform and attest regulated inspections (Standard and above). |
| System Administrator | Maintains reference data and configuration. |

Person, Technician, employee, application user, and Customer Contact are distinct roles. A Customer Contact is not an application user unless a customer portal is in scope.

## Capabilities

| Capability | Level | What the business does | Main entities |
|---|---|---|---|
| [Customers and Installed Equipment](#customers-and-installed-equipment) | Simple | Keeps who the customers are and what equipment they have, where, and how much it has been used | Customer, Equipment |
| [Service Intake](#service-intake) | Simple | Receives a service need and turns it into authorized work | Service Request, Service Work Order |
| [Technicians and Skills](#technicians-and-skills) | Simple | Keeps the technicians, what they are qualified to do, and when they are available | Technician |
| [Scheduling and Dispatch](#scheduling-and-dispatch) | Simple | Promises an arrival window and sends qualified technicians | Service Request Assignment |
| [Service Execution](#service-execution) | Simple | Performs the work and records what happened | Service Visit, Time Entry |
| [Coverage and Service Levels](#coverage-and-service-levels) | Standard | Decides who pays, and measures response and restore times | Warranty or Service Entitlement, Service Level Agreement |
| [Planned Maintenance](#planned-maintenance) | Standard | Generates preventive service and inspections when they come due | Maintenance Requirement, Service Plan |
| [Parts](#parts) | Standard | Supplies the parts a job needs and accounts for those used | Parts Requirement, Van Stock |
| [Billing](#billing) | Standard | Gets approval for billable work and charges it | Service Quote, Service Charge |
| [Equipment Sales and Lease](#equipment-sales-and-lease) | Standard | Sells or leases equipment and the contracts that go with it | Equipment Agreement |

Business functions each capability answers to, from the [function list](../business-functions/functions.md), are named under it. The main entities are a judgement of what a user starts from in that capability.

### Customers and Installed Equipment

Keeps the installed base: each serialized item, its model and category, its owner and operator, where it is installed, and its meters. The service history belongs to the item.

Business functions: Manage Party Relationships; Manage Facilities and Locations; Maintain Equipment and Assets.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Customer | Simple | The party that owns or operates the equipment, or is billed for the work; often three different parties, so a work order names its bill-to separately. | [Customer](../model/subjects/party/party/customer.md) |
| Contact | Simple | The person who reports faults, gives site access, approves quotes, and signs for completed work. | [Party Contact](../model/subjects/party/contact-mechanism/party-contact.md) |
| Equipment Category | Simple | The functional class of equipment; with the Service Type it determines required skills, and it selects maintenance requirements, checklists, and fault code lists. | [Classification](../model/subjects/classification/classification/classification.md) |
| Equipment Model | Simple | Make and model; maintenance requirements, checklists, and standard warranty terms are defined here and inherited by every unit. | [Equipment Model](../model/subjects/resource/equipment-model/equipment-model.md) |
| Equipment | Simple | The serialized installed-base item: the subject of every work order, entitlement, meter, and visit. | [Equipment](../model/subjects/resource/equipment-model/equipment.md) |
| Service Site | Standard | Where the equipment is installed: address, access hours, safety requirements, territory; dispatch and service-level calendars use its time zone. | [Site](../model/subjects/location/site/site.md) |
| Equipment Meter | Standard | The counter itself, with unit, rollover value, and replacement history, which lets a reading be validated. | [Equipment Meter](../model/subjects/resource/equipment-model/equipment-meter.md) |
| Meter Reading | Standard | An operating-hours, mileage, or cycle reading taken by a technician, the customer, or the machine; once accepted it moves meter-based due dates and usage-limited warranty. | [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) |

Relationships: a Customer owns Equipment (1:M) and operates Equipment (1:M), and has Contacts (1:M). Equipment is an instance of one Equipment Model, which is classified by one Equipment Category. Equipment is installed at one Service Site and has Equipment Meters (1:M), each recording Meter Readings (1:M).

Lifecycles:

- Equipment: Registered → In Service ↔ Out of Service → Retired. Ownership and site are effective-dated facts, not statuses.
- Equipment Meter: Active → Replaced or Retired. Lifetime use carries over a replacement.

Rules:

- Equipment has a unique serial number per model, and is retired rather than deleted.
- Equipment changes owner only by a recorded transfer from an Agreement, and is installed at one site at a time.
- A meter reading lower than the last is refused unless it is a rollover or follows a meter replacement; implausible readings are held for review.

Events: Equipment Registered, Installed, Relocated, Transferred, Taken Out of Service, Returned to Service, or Retired. Meter Reading Recorded, Held for Review, or Accepted.

Candidate use cases: Register Equipment; Transfer Equipment Ownership; View Equipment Service History.

Questions:

1. Where do meter readings come from and how are they validated? **Default:** technicians on each visit and customers between visits; a lower reading is refused unless recorded as a rollover or meter replacement, and implausible jumps are held for review — machine telemetry readings in Enterprise.

### Service Intake

Receives the customer's report of a need and turns it into authorized work. In Simple the Service Request is the job. In Standard it is accepted into one or more Service Work Orders, which is where most of this industry's rules live.

Business functions: Receive and Evaluate Requests; Manage Service Requests; Initiate Work.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Service Type | Simple | Breakdown repair, preventive service, statutory inspection, installation, depot repair; with the equipment category it determines skills, checklist, and default billing. | [Service](../model/subjects/product/product/service.md) |
| Service Request | Simple | The customer's report of a need, logged with symptom and priority. | [Service Request](../model/subjects/request/request/service-request.md) |
| Service Work Order | Standard | The authorized job: it carries the coverage decision, the promised arrival window, the hold reason, the codes, the customer's acceptance, and the billing basis. | [Service Work Order](../model/subjects/work/work-effort/service-work-order.md) |
| Return Material Authorization | Enterprise | Authorizes a customer to send a unit to the depot; its receipt creates the depot repair work order and may trigger a loaner. | [Return](../model/subjects/fulfillment/return/return.md) |
| Status History | Simple | Every status and hold change of requests and work orders, with who, when, and why. | [Status History](../model/subjects/work/status-type/status-history.md) |

Relationships: a Service Request creates Service Work Orders (1:M). A Return Material Authorization creates at most one. A Service Work Order services Equipment (M:M), is billed to one Customer, and has Status History (1:M). In Simple, the Service Request carries the work order's role: its work efforts, assignments, and time hang off the request.

Lifecycles:

- Service Request: Logged → Accepted → Resolved; Logged → Rejected; Logged or Accepted → Cancelled. In Standard, acceptance creates the work orders and the request resolves when they are completed. In Simple the request carries the work order's lifecycle itself.
- Service Work Order: New → Scheduled → Dispatched → In Progress → Completed → Closed. On Hold, with a hold reason (awaiting parts, awaiting customer approval, awaiting access, awaiting customer), returns to Scheduled when cleared. Scheduled means an arrival window is promised, not that a technician is assigned.

Rules:

- Status, hold reason, coverage, and billing status are separate facts on a work order.
- A hold always has a reason.
- Completed and closed work orders are not reopened; follow-up work is a new work order linked to the original.
- Every status and hold change on a tracked entity creates an immutable Status History record with actor, time, and reason. Every stateful entity keeps one, not only the work order.

Events: Service Request Logged, Accepted, Rejected, or Cancelled. Service Work Order Opened, Put On Hold, Resumed, Completed, Closed, or Cancelled.

Use cases: [Log Service Request](../model/subjects/work/use-cases/log-service-request.md) (with coverage check).

Questions:

1. Is work performed in workshops, at customer sites, in depots, or several of these, and does location change the required resources? **Default:** on site and in a workshop, with Service Site and Service Type deciding which — add depot repair with return authorizations only if customers ship units in.
2. Which Service Types exist, and are they configurable by the business? **Default:** configurable reference data (breakdown repair, preventive service, inspection, installation) — never hard-code them.
3. Does an accepted request become a separate Service Work Order? **Default:** yes in Standard: one request may need several orders (diagnosis then repair, two sites) and entitlement, service levels, and billing belong to the authorized work — in Simple the request is worked directly.
4. Who requests service: staff only, or customers through a portal? **Default:** staff and customer contacts by phone or e-mail; a portal changes channels, not the model.
5. Is depot repair with return authorizations and loaners in scope? **Default:** no in Standard; in Enterprise a return authorization creates the depot work order and a loaner is lent under a loaner agreement — loaners only for customers under contracts that promise them.

### Technicians and Skills

Keeps the technicians, the skills and certifications they hold, the skills each kind of work requires, and when technicians are available.

Business functions: Manage Availability.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Technician | Simple | The field or workshop technician, with home branch, territory, skills, certifications, and van stock. | [Worker](../model/subjects/workforce/worker/worker.md) |
| Skill | Simple | A competence such as hydraulics, high-voltage electrical, or refrigerant handling; some require a certification with an expiry. | [Skill](../model/subjects/workforce/worker/skill.md) |
| Technician Skill | Simple | The skill a technician holds, with level and certification dates. | [Worker Skill](../model/subjects/workforce/worker/worker-skill.md) |
| Skill Requirement | Simple | The skills a Service Type on an Equipment Category requires, derived from configuration rather than typed on each job. | [Requirement](../model/subjects/scheduling/demand/requirement.md) |
| Technician Availability | Standard | Shifts, on-call duty, absences, and training; free time is what remains after existing assignments. | [Availability](../model/subjects/resource/resource/availability.md) |
| Test Equipment | Enterprise | Calibrated gauges and analyzers issued to technicians. | [Equipment](../model/subjects/resource/equipment-model/equipment.md) |

Relationships: a Technician has Technician Skills (1:M), each referring to one Skill, and has Technician Availability (1:M). A Service Type and an Equipment Category each have Skill Requirements (1:M), each requiring Skills (1:M).

Lifecycles:

- Technician: Active ↔ Inactive. Reactivation is a business decision; deletion is not allowed.

Rules:

- Required skills are derived from the Service Type and the Equipment Category through Skill Requirements.
- An expired certification makes the technician ineligible for work needing it.
- A measurement taken with an out-of-calibration instrument does not count for a statutory inspection.

Events: Technician Activated or Deactivated. Skill Certified, Renewed, or Expired.

Candidate use cases: Add Technician; Assign or Remove Skill; Renew Certification; Deactivate Technician.

Questions:

1. How are required skills determined? **Default:** by Service Type × Equipment Category mapping, with explicit additions per job recorded as exceptions — by model only where models of one category differ in technology.
2. Which skills require certification, and what happens when a certification expires mid-assignment? **Default:** expiry blocks new assignments and dispatches from the expiry date; assignments already dispatched may finish — block immediately only for safety-critical certifications (refrigerant, high voltage, statutory inspection).
3. Is technician availability a scheduling constraint? **Default:** outside the system for Simple; shifts, absences, and on-call modeled in Standard.

### Scheduling and Dispatch

Agrees an arrival window with the customer, then assigns and dispatches technicians who together cover the required skills. The window promised to the customer and the technician's assignment are two different things.

Business functions: Assign and Coordinate Work; Schedule Resources.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Service Request Assignment | Simple | The technician's commitment to a work order visit, separate from the arrival window promised to the customer. | [Assignment](../model/subjects/work/work-effort/assignment.md) |

It uses Technician, Technician Skill, Skill Requirement, and Technician Availability from [Technicians and Skills](#technicians-and-skills), and the arrival window on the Service Work Order.

Relationships: a Service Work Order has Service Request Assignments (1:M), each assigned to one Technician.

Lifecycles:

- Service Request Assignment: Proposed → Confirmed → Active → Completed. Reassignment cancels the earlier assignment rather than overwriting it.

Rules:

- An arrival window may be promised before a technician is assigned.
- Dispatch requires assigned technicians who together cover every required Skill with valid certification, cover the site's territory, and are available for the window.

Events: Service Work Order Window Promised or Dispatched. Technician Assigned, Unassigned, Departed, or Arrived.

Use cases: [Schedule and Dispatch Technician](../model/subjects/work/use-cases/schedule-and-dispatch-technician.md).

Questions:

1. Can one job need several technicians at the same time, or in sequence? **Default:** yes, as several assignments on the same visit that together cover the skills — sequential trades as separate visits.
2. Can an arrival window be promised before a technician is assigned? **Default:** yes: the customer gets a window at booking, and the technician is assigned and dispatched later — require a named technician at booking only for single-technician businesses.

### Service Execution

Performs the work on site or in the workshop and records what happened: each trip, the time spent, the findings and codes, the checklist answers, the evidence, and the customer's acceptance.

Business functions: Deliver Services; Inspect and Verify Results.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Work Effort | Simple | The tasks within a job (diagnose, replace, test), sequenced and optionally assigned, for jobs large enough to plan in steps. | [Work Effort](../model/subjects/work/work-effort/work-effort.md) |
| Time Entry | Simple | Travel and work time per technician and visit, by rate type (normal, overtime, call-out); the basis of labor charges and of technician utilization. | [Time Entry](../model/subjects/workforce/time-entry/time-entry.md) |
| Service Visit | Standard | What happened on each trip: departure, arrival, work times, result, and the evidence captured, recorded at the time it happened even when the technician had no connection. | [Service Event](../model/subjects/work/service-event/service-event.md) |
| Service Outcome and Finding | Standard | Symptom, cause, and remedy codes, work performed, inspection results, and recommended follow-up; the codes drive warranty decisions and repeat-failure analysis. | [Outcome](../model/subjects/work/work-effort/outcome.md) |
| Inspection Checklist | Standard | The versioned checklist for a service type on a model or category. | [Quality Plan](../model/subjects/quality/quality-plan/quality-plan.md) |
| Checklist Item | Standard | One question or measurement of the checklist, with its pass limits. | [Inspection Characteristic](../model/subjects/quality/quality-plan/inspection-characteristic.md) |
| Service Evidence | Standard | Photos, readings, and the customer's signature captured on the visit; the support for billing disputes, warranty claims, and statutory records. | [Evidence](../model/subjects/document/evidence/evidence.md) |

Relationships: a Service Work Order has Service Visits (1:M), contains Work Efforts (1:M, and a Work Effort contains child Work Efforts), records Time Entries (1:M, each recorded by one Technician), and produces Service Outcomes and Findings (1:M).

Lifecycles:

- Service Visit: Planned → In Progress → Completed. Partially Completed or Not Performed, with a reason, leaves the work order open.
- Work Effort: Planned → In Progress → Completed. A parent completes only after its children.
- Time Entry: Draft → Submitted → Approved; Submitted → Draft (returned). Travel time may be recorded from dispatch; approved time is the basis of labor charges.

Rules:

- Time may be recorded by an assigned technician from dispatch: travel time from departure, work time from the start of the visit, hours greater than zero. Submitted and approved entries are not editable.
- Corrective work completes only with symptom, cause, and remedy codes.
- Preventive and inspection work completes only with every mandatory checklist item answered. A failed safety-critical item takes the equipment out of service.
- Every completion needs the customer's acceptance or a recorded reason it is missing.
- Visit times are the times work happened, whenever the record reached the office.
- A repeat failure within the callback period counts against first-time fix.

Events: Service Work Order Started. Service Visit Completed, Partially Completed, or Not Performed (no access, parts needed). Checklist Completed; Inspection Passed or Failed. Customer Acceptance Captured or Refused. Time Entry Submitted, Returned, or Approved.

Use cases: [Complete Service Visit](../model/subjects/work/use-cases/complete-service-visit.md) (parts, time, codes, signature). Candidates: Log, Submit, Return, and Approve Time Entry.

Questions:

1. What happens when a technician cannot complete the work? **Default:** the work order goes on hold with a reason (awaiting parts, awaiting customer approval, no access) and is rescheduled when the reason clears — a new linked work order only when the scope changes.
2. What must be recorded on completion? **Default:** symptom, cause, and remedy codes for corrective work; every mandatory checklist item for preventive and inspection work; time, parts, and the customer's signature or the reason it is missing — photos where the business or the manufacturer requires them.
3. How is work recorded without a connection on site? **Default:** the technician records everything at the time it happens; the record keeps the time it happened and the time it reached the office, and evidence cannot be changed after the visit is completed — no business rule depends on being connected.
4. Which inspections are regulated, and must results be attested and retained? **Default:** statutory inspections are attested by a certified technician with readings from calibrated test equipment and retained for the regulation's period — others follow the business's retention policy.
5. What counts as a first-time fix, and which measures matter? **Default:** completed in one visit with no callback for the same symptom within 30 days; measured with response and restore compliance, mean time to repair, repeat failures, overdue maintenance, and technician utilization.

### Coverage and Service Levels

Decides, when the work order is opened and again when the cause is known, whether the work is covered and who pays. Starts and measures the response and restore times the covering contract promises.

Business functions: Manage Contracts and Agreements.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Warranty or Service Entitlement | Standard | Which work types and cost elements are covered, until when, up to what usage, and who pays. | [Warranty or Service Entitlement](../model/subjects/agreement/agreement/warranty-or-service-entitlement.md) |
| Service Level Agreement | Standard | The response, on-site, and restore targets by priority of a service contract, with their calendar and the conditions that pause them. | [Service Level Agreement](../model/subjects/agreement/agreement/service-level-agreement.md) |
| Service Level Clock | Standard | The running response and restore clocks of one work order; dispatchers work from their warnings, contract reviews from their met or breached results. | [Service Level Clock](../model/subjects/work/work-effort/service-level-clock.md) |

Entitlements come from the agreements in [Equipment Sales and Lease](#equipment-sales-and-lease).

Relationships: an Equipment Agreement grants Warranty or Service Entitlements (1:M), which cover Equipment (M:M). A Service Work Order is covered by entitlements (M:M). A Service Level Agreement sets targets for entitlements (1:M). A Service Work Order is measured by Service Level Clocks (1:M), each measuring against one Service Level Agreement.

Lifecycles:

- Warranty or Service Entitlement: Pending → Active → Expired. Suspended gives no coverage; usage limits and included quantities expire it early.
- Service Level Clock: Running ↔ Paused → Met or Breached. Runs from logging, in the agreement's calendar; pauses only for listed reasons.

Rules:

- A work order determines coverage when opened, from the entitlements active on the failure date and within their usage limit.
- Precedence is manufacturer warranty, extended warranty, contract, goodwill.
- Excluded causes make covered work billable and need the customer's approval before billing.
- Service level clocks start at logging, count only the agreement's calendar, pause only for listed reasons, and recalculate on a priority change. Their result is not edited.

Events: Service Work Order Coverage Determined. Service Level Warning Raised; Service Level Met or Breached. Entitlement Activated, Consumed, Suspended, or Expired.

Candidate use cases: Sell Service Contract; Activate Warranty at Installation; Renew Contract.

Questions:

1. Is coverage determined at intake, and from what? **Default:** yes, when the work order is opened, from the equipment's active warranties and contracts on the failure date, and again when the cause code is recorded — the dispatcher may override only with a recorded reason.
2. When several entitlements cover the same work, which pays? **Default:** manufacturer warranty, then extended warranty, then service contract, then goodwill, one per cost element — follow contract wording where it differs.
3. Which service level targets apply, and what pauses their clocks? **Default:** response and restore by priority from the covering contract, counted in the contract's calendar at the site's time zone, paused only while waiting for the customer — awaiting parts pauses only if the contract says so.

### Planned Maintenance

Defines the preventive services and inspections each model needs, tracks when each is next due for each item, and generates the work order when it comes due.

Business functions: Maintain Equipment and Assets.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Maintenance Requirement | Standard | The interval (calendar, meter, or whichever first), tolerance window, task list, and parts kit of each preventive service or inspection. | [Maintenance Requirement](../model/subjects/resource/equipment-model/maintenance-requirement.md) |
| Service Plan | Standard | The equipment-specific schedule that applies Maintenance Requirements, tracks the next due point, and generates a work order when the occurrence comes inside its lead time. | [Service Plan](../model/subjects/request/request/service-plan.md) |

Relationships: a Maintenance Requirement applies to one Equipment Model. A Service Plan applies one Maintenance Requirement and generates Service Work Orders (1:M).

Lifecycles:

- Maintenance Requirement: Draft → Active → Superseded or Retired.
- Each due occurrence: Upcoming → Due (inside generation lead time) → Generated (work order created) → Completed on time, completed late, or Overdue.

Rules:

- A Maintenance Requirement defines at least one trigger, a tolerance window, and fixed or floating scheduling.
- There is one open occurrence per requirement and item.
- A generated work order traces to the plan and occurrence that produced it.
- Scheduling and billing rules do not depend on whether a work order came from a request, a plan, or a return.

Events: Maintenance Became Due, Generated, or Overdue.

Use cases: [Generate Maintenance Work from Meter Reading](../model/subjects/work/use-cases/generate-maintenance-work-from-meter-reading.md). Candidates: Define Maintenance Requirement; Create Service Plan; Review Overdue Maintenance.

Questions:

1. Is planned maintenance generated automatically, suggested, or only tracked? **Default:** generated as a work order when the projected due date falls within the generation lead time (14 days), for dispatcher scheduling — suggested only, where customers must confirm every visit.
2. Is maintenance due by calendar, meter, or whichever first; fixed or floating; with what tolerance? **Default:** whichever first, floating for wear-based service and fixed for statutory inspections, with a tolerance of plus or minus 10 percent of the interval — set statutory windows from the regulation.
3. Do Maintenance Requirements apply per category, per model, or per item? **Default:** per model, with item-level overrides under a contract — per category for small fleets of mixed makes.

### Parts

Plans the parts a job needs, issues them from van or branch stock, and accounts for what was used and what must come back.

Business functions: Manage Inventory.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Parts Requirement | Standard | The parts a job needs, planned from the task list or added on diagnosis, with their supply source and expected date; an open requirement is what an awaiting-parts hold waits for. | [Material Requirement](../model/subjects/production/manufacturing-order/material-requirement.md) |
| Parts Used | Standard | Parts consumed from van stock or a branch on the job, and parts returned (unused, or defective cores and warranty parts the manufacturer wants back). | [Inventory Transaction](../model/subjects/resource/inventory-item/inventory-transaction.md) |
| Van Stock | Standard | The parts in a technician's vehicle, replenished to a target level; whether the needed part is on the van often decides who is dispatched. | [Inventory Item](../model/subjects/resource/inventory-item/inventory-item.md) |

Relationships: a Service Work Order has Parts Requirements (1:M), each satisfied by Parts Used (1:M).

Rules:

- Parts are issued only from available stock, including van stock.
- Defective parts the manufacturer wants back stay as expected returns until received.
- An awaiting-parts hold needs an open supply with an expected date.

Events: Part Used, Returned Unused, or Defective Part Returned.

Candidate use cases: Replenish Van Stock; Return Defective Part; Receive Depot Return.

Questions:

1. Are parts carried in vans, and how are they used and returned? **Default:** van stock per technician, consumed per visit, replenished to target levels; defective parts flagged by the manufacturer must be returned — branch pick-up only for shops without field technicians.

### Billing

Obtains the customer's approval before billable work goes beyond what was approved, then charges the billable labor, parts, and travel of completed work, net of what entitlements cover.

Business functions: Bill and Invoice.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Service Quote | Standard | The estimate the customer must accept before billable repair work beyond the approved amount goes ahead. | [Quote](../model/subjects/request/quote/quote.md) |
| Service Charge | Standard | Billable labor, parts, travel, and fixed-price services of a completed work order, net of what entitlements cover. | [Charge](../model/subjects/finance/invoice/charge.md) |
| Invoice | Standard | The customer invoice, per work order or consolidated per period for contract customers. | [Invoice](../model/subjects/finance/invoice/invoice.md) |

In Simple there are no charges or invoices in the application: every job is time and material, billed from approved time.

Relationships: a Service Work Order may require Service Quotes (1:M) and produces Service Charges (1:M).

Rules:

- Billable work beyond the approved amount waits for an accepted Service Quote.
- Charges released at billing review exclude what entitlements cover.
- Covered work keeps its cost and may generate a warranty claim to the manufacturer.

Events: Quote Issued, Accepted, or Declined. Service Charges Released for Billing; Invoice Issued.

Use cases: [Obtain Approval for Billable Work](../model/subjects/work/use-cases/obtain-approval-for-billable-work.md); [Bill Service Work](../model/subjects/work/use-cases/bill-service-work.md).

Questions:

1. When must the customer approve billable work? **Default:** before any billable work beyond the order's not-to-exceed amount, and before any billable depot repair, by accepting a Service Quote — standing approval limits per customer for contract accounts.
2. Is time billable by default, who approves it, and is approved time the basis for invoicing? **Default:** billable unless covered, approved by the service manager at billing review, and only approved time is charged — contract customers on fixed price are not charged per hour.

### Equipment Sales and Lease

Sells or leases equipment, and sells the extended warranties and service contracts that go with it. These agreements are where entitlements come from.

Business functions: Manage Contracts and Agreements.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Equipment Agreement | Standard | The sale, lease, extended warranty, or service contract; one contract may cover a whole fleet, and one machine may be under a lease and a service contract at once. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |
| Agreement Role | Standard | Buyer and seller, lessee and lessor, contract holder and provider, and who is billed. | [Agreement Role](../model/subjects/agreement/agreement/agreement-role.md) |
| Agreement Term | Standard | The price, period, coverage, and service-level terms from which entitlements and service level agreements are derived. | [Agreement Term](../model/subjects/agreement/agreement/agreement-term.md) |

Relationships: an Equipment Agreement has Agreement Roles (1:M) and Agreement Terms (1:M), and covers Equipment (M:M).

Lifecycles:

- Equipment Agreement: Draft → Active → Completed; Draft or Active → Cancelled. Completed and Cancelled are final.

Rules:

- An Agreement requires its mandatory roles (buyer and seller, or lessee and lessor) and at least one term before activation. Terms change only while Draft.
- A Lease requires effective and expiration dates, and an Equipment item has at most one active Lease at a time.
- Activating a Sale transfers Equipment ownership to the buyer.
- Completed agreements are not reopened.

Events: Agreement Activated, Completed, or Cancelled. Equipment Ownership Transferred (on sale activation).

Candidate use cases: Record Sale or Lease; Activate, Complete, or Cancel Agreement.

## First slice

The first vertical slice to specify and build, from a reported fault or due maintenance to billed work:

1. Log Service Request, with coverage check ([Service Intake](#service-intake))
2. Generate Maintenance Work from Meter Reading ([Planned Maintenance](#planned-maintenance))
3. Schedule and Dispatch Technician ([Scheduling and Dispatch](#scheduling-and-dispatch))
4. Complete Service Visit ([Service Execution](#service-execution))
5. Obtain Approval for Billable Work ([Billing](#billing))
6. Bill Service Work ([Billing](#billing))

## Modeling guidance

- Bind the scheduling pattern's roles to the business's own concepts (Service Request and Service Work Order are Demand, Skill is Capability, Skill Requirement is Requirement, assignment is Assignment) rather than adding generic Demand or Resource entities. See [Recurring Service and Constraint-Based Scheduling](../modeling-patterns/service-scheduling.md).
- Keep Equipment Model (catalog) separate from Equipment (physical item), and keep the customer's request separate from the authorized work order in Standard.
- Keep on-demand requests, plan occurrences, and returns as different origins of the same kind of work order.
- Keep Status History generic across stateful entities instead of one history table per entity.
- Treat equipment sales, leases, warranties, and service contracts as Agreements with roles and terms, not as fields on Equipment.
- Attach rules to entity operations (open, determine coverage, dispatch, hold, complete, review for billing) and let use cases orchestrate them.

## Anti-patterns

- **Equipment Model Equals Equipment.** A make and model is catalog content. Service history, ownership, meter readings, and agreements belong to the serialized item.
- **Skills Typed on Each Request.** Required skills entered by hand per request drift from policy. Derive them from Service Type and Equipment Category, and allow explicit additions only as recorded exceptions.
- **Assignment Equals Visit.** Assigning a technician for a date is a plan. What happened on site (arrival, work done, no access, partial completion) is a separate record.
- **Scheduled Means Technician Assigned.** Customers are given an arrival window long before the dispatcher decides who goes. Requiring a technician before a window can be promised forces fake assignments that are later moved.
- **One Status for Everything.** "Awaiting Parts" as a status loses whether the job was ever dispatched; "Warranty" as a status loses whether it is complete. Hold reason, coverage, and billing are separate facts.
- **Coverage Decided at Invoicing.** If nobody checks warranty and contract coverage until billing, technicians do billable work without approval and covered customers receive invoices. Check it when the order is opened and again when the cause is known.
- **Maintenance as a Reminder Note.** A maintenance obligation written as a note on the equipment cannot generate demand, report overdue work, or trace fulfilled occurrences.
- **Certification as a Yes/No Flag.** Without certification dates and expiry, the system cannot prevent assigning a technician whose certification lapsed.
- **Completion Notes as the Only Outcome.** Free text cannot support inspection pass/fail reporting, repeat-failure analysis, warranty decisions, or follow-up generation.
- **Ownership as an Editable Field.** Changing Equipment's customer by edit loses the sale or lease that caused it. Ownership changes follow Agreement activation.
- **Per-Entity Status Columns Without History.** Current status alone cannot answer who rejected a request, when it was put on hold, or why the response target was missed.

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named. Most belong to Enterprise.

| Concept | Capability | What it is | Specializes |
|---|---|---|---|
| Service Territory | Scheduling and Dispatch | The area a branch and its technicians cover; dispatch considers technicians of the site's territory first. | [Geographic Location](../model/subjects/location/geographic-location/geographic-location.md) |
| Team or Crew | Technicians and Skills | Technicians dispatched together for large jobs. | [Organization Unit](../model/subjects/party/party/organization-unit.md) |
| Service Vehicle | Parts | The van that carries a technician's van stock and tools. | [Equipment](../model/subjects/resource/equipment-model/equipment.md) |
| Loaner Agreement | Service Intake | A unit lent to the customer while theirs is in depot repair, returned when the repair is delivered. | [Rental Agreement](../model/subjects/agreement/agreement/rental-agreement.md) |
| Escalation | Coverage and Service Levels | A management case opened when a service level is about to be breached or a customer complains. | [Case](../model/subjects/case/case/case.md) |
| Certification Authority | Technicians and Skills | The body that issues technician certifications or statutory inspection authority. | [Organization](../model/subjects/party/party/organization.md) |
| Subcontractor | Scheduling and Dispatch | A partner who performs visits under the provider's work order. | [Party Role](../model/subjects/party/party/party-role.md) |
| Technician Route | Scheduling and Dispatch | The day's sequence of visits and travel for one technician. | [Service Route](../model/subjects/fulfillment/service-route/service-route.md) |
| Equipment Telemetry | Customers and Installed Equipment | Readings and fault codes sent by connected equipment, which may create meter readings or condition-based work orders. | [Measurement](../model/subjects/measurement/measure/measurement.md) |
| Field Campaign | Planned Maintenance | A manufacturer-mandated retrofit or recall across a list of serial numbers, each unit's work becoming a Service Work Order. | [Work Order](../model/subjects/work/work-effort/work-order.md) |
| Service Analytics | Service Execution | First-time fix, mean time to repair, service level compliance, and utilization measures. | [Analytic Fact](../model/subjects/measurement/measure/analytic-fact.md) |

## Scenarios worth testing

Covered warranty repair whose cause code turns out to be misuse; priority change during a running restore clock; arrival window promised, then technician assigned later; awaiting-parts hold cleared by a part receipt; no qualified technician available; certification expired before the visit date; two technicians needed to cover the required skills; no access on site; customer refuses to sign; meter reading lower than the last after a meter replacement; maintenance due by operating hours inside its tolerance window; callback within 30 days; fleet contract covering several units; lease overlapping an existing active lease; sale transferring ownership.
