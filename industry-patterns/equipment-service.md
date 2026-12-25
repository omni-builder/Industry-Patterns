---
type: industry-pattern
title: "Equipment and Field Service"
description: "Servicing installed equipment: service requests, work orders, technicians and parts, warranties and service contracts."
---

# Equipment Service and Field Service Model Pattern

Domain: [Equipment and Field Maintenance](../domains/function-matrix.md#equipment-and-field-maintenance): the business functions to discover first ([all functions](../business-functions/functions.md)).

## Classification

**Applied industry extension — outside the original industry subject list.**

This pattern models organizations that install, maintain, repair, and inspect equipment owned or used by their customers, at customer sites or in their own workshops and depots, and that may also sell or lease that equipment. It composes the cross-industry [Party, Agreement, Request, Work Effort, and Status concepts](cross-industry.md) with the [Recurring Service and Constraint-Based Scheduling](../modeling-patterns/service-scheduling.md) modeling pattern.

It was derived from, and reconciled against, the `serviceProvider` MDE sample application (a heavy-equipment supplier that sells, leases, and services equipment). That application realizes most of the **Simple** variant and part of **Standard**.

Related patterns: [Industrial & Commercial Crane Rental Orchestration](crane-rental-orchestration.md) (rental-first, lift-planning-heavy) and [Manufacturing](manufacturing.md) (Serialized Unit, Warranty, Warranty or Field Issue).

## Intent

Model a service organization that keeps an installed base of customer equipment with its warranties and service contracts, receives service requests and generates planned maintenance and inspections, decides at intake whether the work is covered or billable, commits response and restore times, schedules and dispatches qualified technicians with the parts they need, performs and records the work on site, captures labor, parts, codes, and the customer's acceptance, and bills what is billable, keeping an auditable service history per equipment item.

This is a logical business operations pattern. It is not a dispatch-optimization algorithm or a regulatory inspection standard. It covers the parts and charges that service work consumes and produces; warehouse management and the invoicing process itself belong to the [Billing and Payments](../model/subjects/finance/README.md) and [Resources and Assets](../model/subjects/resource/README.md) subjects.

## Business overview

**Installed Base → Service Need (request, plan, or return) → Coverage Check → Service Work Order → Arrival Window and Service Level Clocks → Dispatch with Skills and Parts → Service Visit → Parts, Time, Codes, Signature → Completion → Billing Review → Charges and Invoice → Service History**

A Customer owns or operates Equipment items installed at a Service Site, each an instance of an Equipment Model within an Equipment Category, with meters that count its use. Service needs arise in three ways: a contact reports a fault (a Service Request), a Maintenance Requirement applied by a Service Plan comes due by calendar or meter reading, or a unit is returned for depot repair under a return authorization. Each becomes a Service Work Order.

When the order is opened, the equipment's Warranty or Service Entitlements decide whether the work is covered, partially covered, or billable, and the Service Level Agreement of the covering contract starts its response and restore clocks. The dispatcher agrees an arrival window with the customer, then assigns technicians who hold the required skills, cover the site's territory, are available, and can bring the parts. On the Service Visit the technician records travel and work time, parts used from van stock, checklist answers, symptom, cause, and remedy codes, and the customer's signature. Work that cannot finish goes on hold with a reason (awaiting parts, awaiting the customer's approval of a quote, no access); work that can is completed, reviewed, and its billable labor, parts, and travel become Service Charges.

The same organization may sell or lease Equipment under Agreements with structured Agreement Roles and Agreement Terms. A Sale transfers ownership; a Lease grants use for an effective period. These agreements, and the warranties and service contracts sold with them, are where entitlements come from.

## Pattern variants

### Simple

Use for a single-branch service shop or a prototype, where every job is billed on time and material and no contracts or service levels apply. The Service Request is worked directly.

Core concepts: Customer; Contact; Equipment Category; Equipment Model; Equipment; Service Type; Service Request; Technician; Skill; Technician Skill; Skill Requirement; Service Request Assignment; Work Effort; Time Entry; Status History.

### Standard

Use as the default for an operational service organization with warranties, service contracts, and a parts stock.

Adds: Service Work Order; Service Site; Equipment Meter; Meter Reading; Maintenance Requirement; Service Plan; Warranty or Service Entitlement; Service Level Agreement; Service Level Clock; Technician Availability; Service Visit; Service Outcome and Finding; Inspection Checklist; Checklist Item; Service Evidence; Parts Requirement; Parts Used; Van Stock; Service Quote; Service Charge; Invoice; Equipment Agreement with Agreement Role and Agreement Term.

### Enterprise

Use for multi-branch, contract-heavy, depot-based, or regulated service operations.

Adds: Return Material Authorization (depot repair); Test Equipment; and, from [concepts applications typically add](#concepts-applications-typically-add), Service Territory, Team or Crew, Service Vehicle, Loaner Agreement, Escalation, Certification Authority, Subcontractor, Technician Route, Equipment Telemetry, Field Campaign, Service Analytics.

## Actors and roles

See [canonical actors and roles](behavior/equipment-service.md#actors-and-roles).

## Customer and equipment concepts

### Customer

Canonical concept: [Customer](../model/subjects/party/party/customer.md).

The party that owns or operates the equipment, or is billed for the work; in contract-heavy service these are often three different parties, so the work order names its bill-to separately.

### Contact

Canonical concept: [Party Contact](../model/subjects/party/contact-mechanism/party-contact.md) (as Contact).

The person who reports faults, gives site access, approves quotes, and signs for completed work.

### Equipment Category

Canonical concept: [Classification](../model/subjects/classification/classification/classification.md) (as Equipment Category).

The functional class of equipment; with the Service Type it determines the required skills, and it selects the maintenance requirements, checklists, and fault code lists.

### Equipment Model

Canonical concept: [Equipment Model](../model/subjects/resource/equipment-model/equipment-model.md).

Make and model; maintenance requirements, checklists, and standard warranty terms are usually defined at this level and inherited by every unit.

### Equipment

Canonical concept: [Equipment](../model/subjects/resource/equipment-model/equipment.md).

The serialized installed-base item: the subject of every work order, entitlement, meter, and visit, and the owner of the service history.

### Meter Reading (Standard)

Canonical concept: [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) (as Meter Reading).

An operating-hours, mileage, or cycle reading taken by a technician, the customer, or the machine; once accepted it moves meter-based maintenance due dates and usage-limited warranty.

### Equipment Meter (Standard)

Canonical concept: [Equipment Meter](../model/subjects/resource/equipment-model/equipment-meter.md).

The counter itself, with its unit, rollover value, and replacement history, which is what lets a reading be validated (a lower reading is a rollover, a replacement, or an error).

### Service Site (Standard)

Canonical concept: [Site](../model/subjects/location/site/site.md) (as Service Site).

Where the equipment is installed: address, access hours, safety requirements, and territory; dispatch and service-level calendars use the site's time zone.

## Service demand concepts

### Service Type

Canonical concept: [Service](../model/subjects/product/product/service.md) (as Service Type).

Breakdown repair, preventive service, statutory inspection, installation, depot repair; with the equipment category it determines skills, checklist, and default billing.

### Service Request

Canonical concept: [Service Request](../model/subjects/request/request/service-request.md).

The customer's report of a need, logged with symptom and priority; in Standard it is accepted into one or more Service Work Orders, in Simple it is worked directly.

### Maintenance Requirement (Standard)

Canonical concept: [Maintenance Requirement](../model/subjects/resource/equipment-model/maintenance-requirement.md).

The interval (calendar, meter, or whichever first), tolerance window, task list, and parts kit of each preventive service or inspection.

### Service Plan (Standard)

Canonical concept: [Service Plan](../model/subjects/request/request/service-plan.md).

The equipment-specific schedule that applies Maintenance Requirements, tracks the next due point, and generates a work order when the occurrence comes inside its lead time.

### Service Work Order (Standard)

Canonical concept: [Service Work Order](../model/subjects/work/work-effort/service-work-order.md).

The authorized job: it carries the coverage decision, the promised arrival window, the hold reason, the codes, the customer's acceptance, and the billing basis, and is where most of the industry's rules live.

## Coverage and service level concepts

### Warranty or Service Entitlement (Standard)

Canonical concept: [Warranty or Service Entitlement](../model/subjects/agreement/agreement/warranty-or-service-entitlement.md).

Checked when the work order is opened and again when the cause is known: which work types and cost elements are covered, until when, up to what usage, and who pays.

### Service Level Agreement (Standard)

Canonical concept: [Service Level Agreement](../model/subjects/agreement/agreement/service-level-agreement.md).

The response, on-site, and restore targets by priority of a service contract, with their calendar and the conditions that pause them.

### Service Level Clock (Standard)

Canonical concept: [Service Level Clock](../model/subjects/work/work-effort/service-level-clock.md).

The running response and restore clocks of one work order; dispatchers work from their warnings, and contract reviews from their met or breached results.

## Resource and qualification concepts

### Technician

Canonical concept: [Worker](../model/subjects/workforce/worker/worker.md) (as Technician).

The field or workshop technician, with home branch, territory, skills, certifications, and van stock.

### Skill

Canonical concept: [Skill](../model/subjects/workforce/worker/skill.md).

A competence such as hydraulics, high-voltage electrical, or refrigerant handling; some require a certification with an expiry.

### Technician Skill

Canonical concept: [Worker Skill](../model/subjects/workforce/worker/worker-skill.md) (as Technician Skill).

The skill a technician holds, with level and certification dates; an expired certification makes the technician ineligible for work needing it.

### Skill Requirement

Canonical concept: [Requirement](../model/subjects/scheduling/demand/requirement.md) (as Skill Requirement).

The skills a Service Type on an Equipment Category requires, derived from configuration rather than typed on each job.

### Technician Availability (Standard)

Canonical concept: [Availability](../model/subjects/resource/resource/availability.md) (as Technician Availability).

Shifts, on-call duty, absences, and training; free time is what remains after existing assignments.

### Test Equipment (Enterprise)

Canonical concept: [Equipment](../model/subjects/resource/equipment-model/equipment.md) (as Test Equipment).

Calibrated gauges and analyzers issued to technicians; a measurement taken with an out-of-calibration instrument does not count for a statutory inspection.

## Execution concepts

### Service Request Assignment

Canonical concept: [Assignment](../model/subjects/work/work-effort/assignment.md) (as Service Request Assignment).

The technician's commitment to a work order visit, separate from the arrival window promised to the customer.

### Work Effort

Canonical concept: [Work Effort](../model/subjects/work/work-effort/work-effort.md).

The tasks within a job (diagnose, replace, test), sequenced and optionally assigned, for jobs large enough to plan in steps.

### Service Visit (Standard)

Canonical concept: [Service Event](../model/subjects/work/service-event/service-event.md) (as Service Visit).

What happened on each trip: departure, arrival, work times, result, and the evidence captured, recorded at the time it happened even when the technician had no connection.

### Time Entry

Canonical concept: [Time Entry](../model/subjects/workforce/time-entry/time-entry.md).

Travel and work time per technician and visit, by rate type (normal, overtime, call-out), the basis of labor charges and of technician utilization.

### Service Outcome and Finding (Standard)

Canonical concept: [Outcome](../model/subjects/work/work-effort/outcome.md) (as Service Outcome and Finding).

Symptom, cause, and remedy codes, work performed, inspection results, and recommended follow-up; the codes drive warranty decisions and repeat-failure analysis.

### Inspection Checklist (Standard)

Canonical concept: [Quality Plan](../model/subjects/quality/quality-plan/quality-plan.md) (as Inspection Checklist).

The versioned checklist for a service type on a model or category; preventive and statutory work cannot complete until its mandatory items are answered.

### Checklist Item (Standard)

Canonical concept: [Inspection Characteristic](../model/subjects/quality/quality-plan/inspection-characteristic.md) (as Checklist Item).

One question or measurement of the checklist, with its pass limits; a failed safety-critical item takes the equipment out of service.

### Service Evidence (Standard)

Canonical concept: [Evidence](../model/subjects/document/evidence/evidence.md) (as Service Evidence).

Photos, readings, and the customer's signature captured on the visit; the support for billing disputes, warranty claims, and statutory records.

### Status History

Canonical concept: [Status History](../model/subjects/work/status-type/status-history.md).

Every status and hold change of requests and work orders with who, when, and why; service level reviews and disputes are answered from it.

## Parts concepts

### Parts Requirement (Standard)

Canonical concept: [Material Requirement](../model/subjects/production/manufacturing-order/material-requirement.md) (as Parts Requirement).

The parts a job needs, planned from the task list or added on diagnosis, with their supply source and expected date; an open requirement is what an awaiting-parts hold waits for.

### Parts Used (Standard)

Canonical concept: [Inventory Transaction](../model/subjects/resource/inventory-item/inventory-transaction.md) (as Parts Used).

Parts consumed from van stock or a branch on the job, and parts returned (unused, or defective cores and warranty parts the manufacturer wants back).

### Van Stock (Standard)

Canonical concept: [Inventory Item](../model/subjects/resource/inventory-item/inventory-item.md) (as Van Stock).

The parts in a technician's vehicle, replenished to a target level; whether the needed part is on the van often decides who is dispatched.

### Return Material Authorization (Enterprise)

Canonical concept: [Return](../model/subjects/fulfillment/return/return.md) (as Return Material Authorization).

Authorizes a customer to send a unit to the depot; its receipt creates the depot repair work order and may trigger a loaner.

## Agreement concepts

### Equipment Agreement

Canonical concept: [Agreement](../model/subjects/agreement/agreement/agreement.md) (as Equipment Agreement).

The sale, lease, extended warranty, or service contract; one contract may cover a whole fleet, and one machine may be under a lease and a service contract at once.

### Agreement Role

Canonical concept: [Agreement Role](../model/subjects/agreement/agreement/agreement-role.md).

Buyer and seller, lessee and lessor, contract holder and provider, and who is billed.

### Agreement Term

Canonical concept: [Agreement Term](../model/subjects/agreement/agreement/agreement-term.md).

The price, period, coverage, and service-level terms from which entitlements and service level agreements are derived.

## Billing concepts

### Service Quote (Standard)

Canonical concept: [Quote](../model/subjects/request/quote/quote.md) (as Service Quote).

The estimate the customer must accept before billable repair work beyond the approved amount goes ahead.

### Service Charge (Standard)

Canonical concept: [Charge](../model/subjects/finance/invoice/charge.md) (as Service Charge).

Billable labor, parts, travel, and fixed-price services of a completed work order, net of what entitlements cover.

### Invoice (Standard)

Canonical concept: [Invoice](../model/subjects/finance/invoice/invoice.md).

The customer invoice, per work order or consolidated per period for contract customers.

## Relationship model

See [canonical relationship model](behavior/equipment-service.md#relationship-model).

## Lifecycle models

See [canonical lifecycle models](behavior/equipment-service.md#lifecycle-models).

## Business events

See [canonical business events](behavior/equipment-service.md#business-events).

## Baseline business and integrity rules

See [canonical baseline business and integrity rules](behavior/equipment-service.md#baseline-business-and-integrity-rules).

## AI modeling questions

1. Is work performed in workshops, at customer sites, in depots, or several of these, and does location change the required resources? **Default:** on site and in a workshop, with Service Site and Service Type deciding which — add depot repair with return authorizations only if customers ship units in.
2. Which Service Types exist, and are they configurable by the business? **Default:** configurable reference data (breakdown repair, preventive service, inspection, installation) — never hard-code them.
3. How are required skills determined? **Default:** by Service Type × Equipment Category mapping, with explicit additions per job recorded as exceptions — by model only where models of one category differ in technology.
4. Which skills require certification, and what happens when a certification expires mid-assignment? **Default:** expiry blocks new assignments and dispatches from the expiry date; assignments already dispatched may finish — block immediately only for safety-critical certifications (refrigerant, high voltage, statutory inspection).
5. Is technician availability a scheduling constraint? **Default:** outside the system for Simple; shifts, absences, and on-call modeled in Standard.
6. Can one job need several technicians at the same time, or in sequence? **Default:** yes, as several assignments on the same visit that together cover the skills — sequential trades as separate visits.
7. Does an accepted request become a separate Service Work Order? **Default:** yes in Standard: one request may need several orders (diagnosis then repair, two sites) and entitlement, service levels, and billing belong to the authorized work — in Simple the request is worked directly.
8. Is coverage determined at intake, and from what? **Default:** yes, when the work order is opened, from the equipment's active warranties and contracts on the failure date, and again when the cause code is recorded — the dispatcher may override only with a recorded reason.
9. When several entitlements cover the same work, which pays? **Default:** manufacturer warranty, then extended warranty, then service contract, then goodwill, one per cost element — follow contract wording where it differs.
10. Which service level targets apply, and what pauses their clocks? **Default:** response and restore by priority from the covering contract, counted in the contract's calendar at the site's time zone, paused only while waiting for the customer — awaiting parts pauses only if the contract says so.
11. Can an arrival window be promised before a technician is assigned? **Default:** yes: the customer gets a window at booking, and the technician is assigned and dispatched later — require a named technician at booking only for single-technician businesses.
12. Is planned maintenance generated automatically, suggested, or only tracked? **Default:** generated as a work order when the projected due date falls within the generation lead time (14 days), for dispatcher scheduling — suggested only, where customers must confirm every visit.
13. Is maintenance due by calendar, meter, or whichever first; fixed or floating; with what tolerance? **Default:** whichever first, floating for wear-based service and fixed for statutory inspections, with a tolerance of plus or minus 10 percent of the interval — set statutory windows from the regulation.
14. Where do meter readings come from and how are they validated? **Default:** technicians on each visit and customers between visits; a lower reading is refused unless recorded as a rollover or meter replacement, and implausible jumps are held for review — machine telemetry readings in Enterprise.
15. Do Maintenance Requirements apply per category, per model, or per item? **Default:** per model, with item-level overrides under a contract — per category for small fleets of mixed makes.
16. What happens when a technician cannot complete the work? **Default:** the work order goes on hold with a reason (awaiting parts, awaiting customer approval, no access) and is rescheduled when the reason clears — a new linked work order only when the scope changes.
17. When must the customer approve billable work? **Default:** before any billable work beyond the order's not-to-exceed amount, and before any billable depot repair, by accepting a Service Quote — standing approval limits per customer for contract accounts.
18. Are parts carried in vans, and how are they used and returned? **Default:** van stock per technician, consumed per visit, replenished to target levels; defective parts flagged by the manufacturer must be returned — branch pick-up only for shops without field technicians.
19. What must be recorded on completion? **Default:** symptom, cause, and remedy codes for corrective work; every mandatory checklist item for preventive and inspection work; time, parts, and the customer's signature or the reason it is missing — photos where the business or the manufacturer requires them.
20. How is work recorded without a connection on site? **Default:** the technician records everything at the time it happens; the record keeps the time it happened and the time it reached the office, and evidence cannot be changed after the visit is completed — no business rule depends on being connected.
21. Which inspections are regulated, and must results be attested and retained? **Default:** statutory inspections are attested by a certified technician with readings from calibrated test equipment and retained for the regulation's period — others follow the business's retention policy.
22. Is time billable by default, who approves it, and is approved time the basis for invoicing? **Default:** billable unless covered, approved by the service manager at billing review, and only approved time is charged — contract customers on fixed price are not charged per hour.
23. Is depot repair with return authorizations and loaners in scope? **Default:** no in Standard; in Enterprise a return authorization creates the depot work order and a loaner is lent under a loaner agreement — loaners only for customers under contracts that promise them.
24. Who requests service: staff only, or customers through a portal? **Default:** staff and customer contacts by phone or e-mail; a portal changes channels, not the model.
25. What counts as a first-time fix, and which measures matter? **Default:** completed in one visit with no callback for the same symptom within 30 days; measured with response and restore compliance, mean time to repair, repeat failures, overdue maintenance, and technician utilization.

## Candidate capabilities and use cases

First vertical slice, from a reported fault or due maintenance to billed work:

1. [Log Service Request](../model/subjects/work/use-cases/log-service-request.md) (with coverage check)
2. [Generate Maintenance Work from Meter Reading](../model/subjects/work/use-cases/generate-maintenance-work-from-meter-reading.md)
3. [Schedule and Dispatch Technician](../model/subjects/work/use-cases/schedule-and-dispatch-technician.md)
4. [Complete Service Visit](../model/subjects/work/use-cases/complete-service-visit.md) (parts, time, codes, signature)
5. [Obtain Approval for Billable Work](../model/subjects/work/use-cases/obtain-approval-for-billable-work.md)
6. [Bill Service Work](../model/subjects/work/use-cases/bill-service-work.md)

Further candidates, not yet written:

| Capability | Candidate actor-goal use cases |
|---|---|
| Customer and Equipment | Register Equipment; Transfer Equipment Ownership; View Equipment Service History |
| Contracts and Entitlements | Sell Service Contract; Activate Warranty at Installation; Renew Contract |
| Planned Maintenance | Define Maintenance Requirement; Create Service Plan; Review Overdue Maintenance |
| Parts | Replenish Van Stock; Return Defective Part; Receive Depot Return |
| Technician Management | Add Technician; Assign or Remove Skill; Renew Certification; Deactivate Technician |
| Labor | Log, Submit, Return, and Approve Time Entry |
| Equipment Sales and Lease | Record Sale or Lease; Activate, Complete, or Cancel Agreement |

## MDE modeling guidance

- Bind the scheduling pattern's roles to the business's own concepts (Service Request and Service Work Order are Demand, Skill is Capability, Skill Requirement is Requirement, assignment is Assignment) rather than adding generic Demand or Resource entities.
- Keep Equipment Model (catalog) separate from Equipment (physical item), and keep the customer's request separate from the authorized work order in Standard.
- Keep on-demand requests, plan occurrences, and returns as different origins of the same kind of work order; scheduling and billing rules must not depend on the origin.
- Keep required skills derived from configuration, not typed per job, so policy changes apply consistently.
- Keep status, hold reason, coverage, and billing status as separate facts: a work order can be on hold awaiting parts, covered by warranty, and not yet billed at the same time.
- Keep the arrival window promised to the customer separate from the technician's assignment.
- Keep Status History generic across stateful entities instead of one history table per entity.
- Treat equipment sales, leases, warranties, and service contracts as Agreements with roles and terms, not as fields on Equipment.
- Attach rules to entity operations (open, determine coverage, dispatch, hold, complete, review for billing) and let use cases orchestrate them.

## Anti-patterns

### Equipment Model Equals Equipment

A make and model is catalog content. Service history, ownership, meter readings, and agreements belong to the serialized item.

### Skills Typed on Each Request

Required skills entered by hand per request drift from policy. Derive them from Service Type and Equipment Category, and allow explicit additions only as recorded exceptions.

### Assignment Equals Visit

Assigning a technician for a date is a plan. What happened on site (arrival, work done, no access, partial completion) is a separate record.

### Scheduled Means Technician Assigned

Customers are given an arrival window long before the dispatcher decides who goes. Requiring a technician before a window can be promised forces fake assignments that are later moved.

### One Status for Everything

"Awaiting Parts" as a status loses whether the job was ever dispatched; "Warranty" as a status loses whether it is complete. Hold reason, coverage, and billing are separate facts.

### Coverage Decided at Invoicing

If nobody checks warranty and contract coverage until billing, technicians do billable work without approval and covered customers receive invoices. Check it when the order is opened and again when the cause is known.

### Maintenance as a Reminder Note

A maintenance obligation written as a note on the equipment cannot generate demand, report overdue work, or trace fulfilled occurrences.

### Certification as a Yes/No Flag

Without certification dates and expiry, the system cannot prevent assigning a technician whose certification lapsed.

### Completion Notes as the Only Outcome

Free text cannot support inspection pass/fail reporting, repeat-failure analysis, warranty decisions, or follow-up generation.

### Ownership as an Editable Field

Changing Equipment's customer by edit loses the sale or lease that caused it. Ownership changes follow Agreement activation.

### Per-Entity Status Columns Without History

Current status alone cannot answer who rejected a request, when it was put on hold, or why the response target was missed.

## Physical mapping examples

| Logical name | Example physical name |
|---|---|
| Equipment | `equipment` |
| Equipment Meter | `equipment_meter` |
| Service Request | `service_request` |
| Service Work Order | `service_work_order` |
| Service Level Clock | `service_level_clock` |
| Service Request Assignment | `service_assignment` |
| Skill Requirement | `skill_requirement` |
| Technician Skill | `technician_skill` |
| Maintenance Requirement | `maintenance_requirement` |
| Service Plan | `service_plan` |
| Service Visit | `service_visit` |
| Parts Used | `parts_used` |
| Time Entry | `time_entry` |
| Equipment Agreement | `equipment_agreement` |
| Status History | `status_history` |

Logical names remain authoritative. Physical names are generated only after the logical model is accepted.

Recommended verification scenarios include: covered warranty repair whose cause code turns out to be misuse, priority change during a running restore clock, arrival window promised then technician assigned later, awaiting-parts hold cleared by a part receipt, no qualified technician available, certification expired before the visit date, two technicians needed to cover the required skills, no access on site, customer refuses to sign, meter reading lower than the last reading after a meter replacement, maintenance due by operating hours inside its tolerance window, callback within 30 days, fleet contract covering several units, lease overlapping an existing active lease, and sale transferring ownership.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | Subject |
|---|---|---|
| Customer | [Customer](../model/subjects/party/party/customer.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Contact | [Contact](../model/subjects/party/contact-mechanism/party-contact.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Equipment Category | [Equipment Category](../model/subjects/classification/classification/classification.md) | [Classification](../model/subjects/classification/README.md) |
| Equipment Model | [Equipment Model](../model/subjects/resource/equipment-model/equipment-model.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Equipment | [Equipment](../model/subjects/resource/equipment-model/equipment.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Meter Reading (Standard) | [Meter Reading](../model/subjects/measurement/usage-record/usage-record.md) | [Measurement and Usage](../model/subjects/measurement/README.md) |
| Equipment Meter (Standard) | [Equipment Meter](../model/subjects/resource/equipment-model/equipment-meter.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Service Site (Standard) | [Service Site](../model/subjects/location/site/site.md) | [Locations and Sites](../model/subjects/location/README.md) |
| Service Type | [Service Type](../model/subjects/product/product/service.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Service Request | [Service Request](../model/subjects/request/request/service-request.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Maintenance Requirement (Standard) | [Maintenance Requirement](../model/subjects/resource/equipment-model/maintenance-requirement.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Service Plan (Standard) | [Service Plan](../model/subjects/request/request/service-plan.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Service Work Order (Standard) | [Service Work Order](../model/subjects/work/work-effort/service-work-order.md) | [Work and Projects](../model/subjects/work/README.md) |
| Warranty or Service Entitlement (Standard) | [Warranty or Service Entitlement](../model/subjects/agreement/agreement/warranty-or-service-entitlement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Service Level Agreement (Standard) | [Service Level Agreement](../model/subjects/agreement/agreement/service-level-agreement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Service Level Clock (Standard) | [Service Level Clock](../model/subjects/work/work-effort/service-level-clock.md) | [Work and Projects](../model/subjects/work/README.md) |
| Technician | [Technician](../model/subjects/workforce/worker/worker.md) | [Workforce](../model/subjects/workforce/README.md) |
| Skill | [Skill](../model/subjects/workforce/worker/skill.md) | [Workforce](../model/subjects/workforce/README.md) |
| Technician Skill | [Technician Skill](../model/subjects/workforce/worker/worker-skill.md) | [Workforce](../model/subjects/workforce/README.md) |
| Skill Requirement | [Skill Requirement](../model/subjects/scheduling/demand/requirement.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Technician Availability (Standard) | [Technician Availability](../model/subjects/resource/resource/availability.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Test Equipment (Enterprise) | [Test Equipment](../model/subjects/resource/equipment-model/equipment.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Service Request Assignment | [Service Request Assignment](../model/subjects/work/work-effort/assignment.md) | [Work and Projects](../model/subjects/work/README.md) |
| Work Effort | [Work Effort](../model/subjects/work/work-effort/work-effort.md) | [Work and Projects](../model/subjects/work/README.md) |
| Service Visit (Standard) | [Service Visit](../model/subjects/work/service-event/service-event.md) | [Work and Projects](../model/subjects/work/README.md) |
| Time Entry | [Time Entry](../model/subjects/workforce/time-entry/time-entry.md) | [Workforce](../model/subjects/workforce/README.md) |
| Service Outcome and Finding (Standard) | [Service Outcome and Finding](../model/subjects/work/work-effort/outcome.md) | [Work and Projects](../model/subjects/work/README.md) |
| Inspection Checklist (Standard) | [Inspection Checklist](../model/subjects/quality/quality-plan/quality-plan.md) | [Quality and Inspection](../model/subjects/quality/README.md) |
| Checklist Item (Standard) | [Checklist Item](../model/subjects/quality/quality-plan/inspection-characteristic.md) | [Quality and Inspection](../model/subjects/quality/README.md) |
| Service Evidence (Standard) | [Service Evidence](../model/subjects/document/evidence/evidence.md) | [Documents and Evidence](../model/subjects/document/README.md) |
| Status History | [Status History](../model/subjects/work/status-type/status-history.md) | [Work and Projects](../model/subjects/work/README.md) |
| Parts Requirement (Standard) | [Parts Requirement](../model/subjects/production/manufacturing-order/material-requirement.md) | [Production](../model/subjects/production/README.md) |
| Parts Used (Standard) | [Parts Used](../model/subjects/resource/inventory-item/inventory-transaction.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Van Stock (Standard) | [Van Stock](../model/subjects/resource/inventory-item/inventory-item.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Return Material Authorization (Enterprise) | [Return Material Authorization](../model/subjects/fulfillment/return/return.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Equipment Agreement | [Equipment Agreement](../model/subjects/agreement/agreement/agreement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Agreement Role | [Agreement Role](../model/subjects/agreement/agreement/agreement-role.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Agreement Term | [Agreement Term](../model/subjects/agreement/agreement/agreement-term.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Service Quote (Standard) | [Service Quote](../model/subjects/request/quote/quote.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Service Charge (Standard) | [Service Charge](../model/subjects/finance/invoice/charge.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Invoice (Standard) | [Invoice](../model/subjects/finance/invoice/invoice.md) | [Billing and Payments](../model/subjects/finance/README.md) |

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named.

- **Service Territory** (specializes [Geographic Location](../model/subjects/location/geographic-location/geographic-location.md)): The area a branch and its technicians cover; dispatch considers technicians of the site's territory first.
- **Team or Crew** (specializes [Organization Unit](../model/subjects/party/party/organization-unit.md)): Technicians dispatched together for large jobs.
- **Service Vehicle** (specializes [Equipment](../model/subjects/resource/equipment-model/equipment.md)): The van that carries a technician's van stock and tools.
- **Loaner Agreement** (specializes [Rental Agreement](../model/subjects/agreement/agreement/rental-agreement.md)): A unit lent to the customer while theirs is in depot repair, returned when the repair is delivered.
- **Escalation** (specializes [Case](../model/subjects/case/case/case.md)): A management case opened when a service level is about to be breached or a customer complains.
- **Certification Authority** (specializes [Organization](../model/subjects/party/party/organization.md)): The body that issues technician certifications or statutory inspection authority.
- **Subcontractor** (specializes [Party Role](../model/subjects/party/party/party-role.md)): A partner who performs visits under the provider's work order.
- **Technician Route** (specializes [Service Route](../model/subjects/fulfillment/service-route/service-route.md)): The day's sequence of visits and travel for one technician.
- **Equipment Telemetry** (specializes [Measurement](../model/subjects/measurement/measure/measurement.md)): Readings and fault codes sent by connected equipment, which may create meter readings or condition-based work orders.
- **Field Campaign** (specializes [Work Order](../model/subjects/work/work-effort/work-order.md)): A manufacturer-mandated retrofit or recall across a list of serial numbers, each unit's work becoming a Service Work Order.
- **Service Analytics** (specializes [Analytic Fact](../model/subjects/measurement/measure/analytic-fact.md)): First-time fix, mean time to repair, service level compliance, and utilization measures.
