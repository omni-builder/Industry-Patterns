---
type: industry-pattern
title: "Crane Rental"
description: "Renting cranes with operators and crews: quotes, lift plans, dispatch, on- and off-rent, inspections, billing."
---

# Industrial & Commercial Crane Rental Orchestration Model Pattern

Domain: [Equipment and Field Maintenance](../domains/function-matrix.md#equipment-and-field-maintenance): the business functions to discover first ([all functions](../business-functions/functions.md)).

## Classification

**Applied industry extension — outside the original industry subject list.**

This pattern specializes Cross-Industry Party, Role, Organization, Product, Asset, Equipment, Offering, Quote, Agreement, Order, Schedule, Work Effort, Location, Inspection, Measurement, Charge, Invoice, Payment, Event, Status, and Document concepts.

## Intent

Model organizations that rent mobile, tower, crawler, rough-terrain, all-terrain, carry-deck, boom-truck, and other lifting equipment; evaluate lift requirements; select appropriate equipment and configurations; quote and contract work; reserve fleet and qualified personnel; coordinate permits, transport, setup, inspection, lift execution, standby, teardown, return, maintenance, billing, and compliance evidence.

The term **orchestration** is intentional. A crane-rental engagement coordinates many independently governed resources and decisions: customer demand, job site, load, radius, capacity, configuration, ground conditions, lift plan, equipment availability, transport, operators, riggers, signal persons, permits, inspections, weather, execution, utilization, and commercial settlement.

This is a logical business and operations pattern, not an engineering calculation method, lift-planning standard, regulatory rule, or safety procedure. The standards it names (OSHA 29 CFR 1926 Subpart CC, ASME B30.5, BS 7121) are the terms practitioners use; implementations must use qualified professionals and the standards, manufacturer requirements, labor rules, permits, and laws applicable to each jurisdiction and lift.

## Business overview

**Customer Need → Lift Request → Site/Load Assessment → Equipment Selection → Quote → Rental Agreement → Lift Plan/Permits → Reservation → Dispatch → Delivery/Setup → Inspection and Release → On Rent → Lift Execution → Off Rent → Teardown/Return → Usage and Charges → Invoice → Maintenance**

A Customer submits a Lift Request describing the load, site, dates, access, reach, height, radius, duty, and service expectations. A rental organization evaluates the request, surveys the site where needed, determines risk and planning requirements, and proposes a Crane Configuration, accessories, transport, personnel, schedule, and commercial terms. An accepted Quote creates a Rental Agreement, with one Rental Line per crane or support unit, and a Job Order.

The commercial heart of the business is the rental line: it goes **on rent** when the crane is delivered (or leaves the yard, for operated cranes charged portal to portal), accrues time charges at its Rental Rates (hourly with a minimum call for operated cranes; daily, weekly, and 4-week for bare rental) and **goes off rent** when the customer calls it off and it can be collected. Mobilization, assembly, dismantling, travel, overtime, standby, and damage are charged against the same agreement. When the fleet is short, the provider **cross-hires** a crane from another rental company and rents it on.

The organization reserves compatible Equipment, attachments, and transport units, and assigns Operators, Riggers, Signal Persons, Lift Directors, and technicians. Before work begins, the Lift Plan, engineering reviews, ground assessments, traffic plans, permits, and credentials the lift's classification requires must be approved. Assets are dispatched, delivered, assembled or configured, inspected, and released for service. Operational events record setup, lifts, delays, weather holds, standby, breakdowns, substitutions, and completion. Teardown and return inspections determine damage, maintenance, and release back to the fleet.

## Pattern variants

### Simple

Use for bare rental (the customer supplies the operator) of one equipment category, or a dispatch prototype.

Core concepts: Customer; Customer Account; Job Site; Crane Asset; Rental Offering; Rate Card; Quote; Rental Agreement; Rental Line; Rental Rate; Certificate of Insurance; Reservation; Dispatch Plan; Delivery; Release for Service; Return; Equipment Usage Record; Charge Event; Invoice; Payment.

### Standard

Use as the default for operated crane rental and project-based lifting work.

Adds: Lift Request; Load Requirement; Site Survey; Ground Condition; Equipment Model; Crane Configuration; Equipment Component (attachments); Capacity Evidence; Job Order; Lift Classification; Lift Plan; Permit; Qualification; Crew Assignment; Transport Movement; Setup Activity; Inspection; Inspection Finding; Lift Activity; Operational Observation (including weather); Operational Delay; Standby Period; Fuel or Consumable Record; Damage Report; Maintenance Work Order; Timesheet.

### Enterprise

Use for multi-branch fleets, engineered lifts, tower-crane projects, long-duration rentals, cross-hire networks, multiple subcontractors, union labor, or regulated heavy-haul operations.

Adds: Legal Entity; Branch; Fleet Pool; Territory; Master Service Agreement; Customer Credit Profile; Project; Work Package; Critical Lift Review; Engineering Calculation; Rigging Plan; Traffic Management Plan; Route Survey; Oversize Permit; Escort Assignment; Counterweight Set; Telematics Reading; Equipment Certification; Competency Record; Shift; Subcontract; Purchase Order; Incident Investigation; Utilization Forecast; Fleet Transfer; Depreciation Measure.

## Actors and roles

See [canonical actors and roles](behavior/crane-rental.md#actors-and-roles).

## Customer, project, and site concepts

### Customer

Canonical concept: [Customer](../model/subjects/party/party/customer.md).

The contractor or owner who rents the crane is often not the party that controls the site (a general contractor or site owner). Credit approval of the customer decides whether a rental line may go on rent.

### Customer Account

Canonical concept: [Customer Account](../model/subjects/party/customer-account/customer-account.md).

The account carries the credit limit, payment terms, tax status, and insurance certificates on file; a credit hold on it stops new lines going on rent but not those already on rent.

### Project

Canonical concept: [Project](../model/subjects/work/project/project.md).

Groups the jobs for one construction or plant project so that rates agreed for the project, site rules, and cumulative charges can be applied across several Job Orders and cranes.

### Job Site

Canonical concept: [Site](../model/subjects/location/site/site.md) (as Job Site).

The site's jurisdiction decides which permits, operator certification, and inspection rules apply; its access window and controlling contractor drive dispatch timing and who must sign the lift plan.

### Site Access Constraint

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

Width, height, weight, and turning limits on the route into the site rule out cranes and transport combinations before any capacity check, so they are captured with the request or survey.

### Ground Condition

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The allowable bearing pressure, and any voids, backfill, or buried services under the setup area, decide the mats or engineered support the Lift Plan must specify.

## Lift demand and assessment

### Lift Request

Canonical concept: [Service Request](../model/subjects/request/request/service-request.md) (as Lift Request).

The intake record for a rental or lift: who, where, when, what is to be lifted, and which service model is wanted. It is qualified (enough load and site information, customer credit) before anyone surveys the site or quotes.

### Load Requirement

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

Each load to be moved, with its weight, its weight source, dimensions, centre of gravity, and pick and set points; whether the weight is verified or only declared changes the lift's classification.

### Lift Condition

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

Conditions such as night work, live plant, public access, or proximity to power lines that change the classification and controls of a lift.

### Site Survey

Canonical concept: [Site Assessment](../model/subjects/location/site/site-assessment.md) (as Site Survey).

Done before quoting a lift at a site the provider does not know, or before any critical lift; it supplies the allowable ground bearing pressure, power-line distances, and access limits the plan is checked against.

### Lift Classification

Canonical concept: [Classification](../model/subjects/classification/classification/classification.md) (as Lift Classification).

Standard, critical, or engineered: the class decides the approvals and documents the Lift Plan needs. The default criteria (for example more than 75% of rated capacity, multi-crane, personnel lifts, power-line proximity) are on the [Lift Plan](../model/subjects/document/controlled-document/lift-plan.md#integrity-rules) page.

## Equipment and configuration concepts

### Equipment Model

Canonical concept: [Equipment Model](../model/subjects/resource/equipment-model/equipment-model.md).

The manufacturer's model holds the load charts, configurations, and transport data used to select a crane before a specific unit is chosen; quotes and lines are often booked against a model or capacity class.

### Crane Asset

Canonical concept: [Equipment](../model/subjects/resource/equipment-model/equipment.md) (as Crane Asset).

The individual fleet unit, identified by fleet and serial number, that is reserved, released for service, put on rent, and maintained. Its status records condition and custody only; whether it is free on a date is derived from its reservations.

### Equipment Component

Canonical concept: [Equipment Component](../model/subjects/resource/equipment-model/equipment-component.md).

Boom inserts, jibs, counterweight slabs, man baskets, and rigging gear tracked individually, because a missing or uncertified component blocks a configuration and is charged when not returned.

### Crane Configuration

Canonical concept: [Equipment Configuration](../model/subjects/resource/equipment-model/equipment-configuration.md) (as Crane Configuration).

Boom length, jib, counterweight, reeving, and outrigger setup decide which load chart applies; the configuration the plan specifies must be the one inspected and released on site.

### Capacity Evidence

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The load-chart extract and calculation (capacity at radius, deductions, percent of capacity) that show the chosen configuration can make the lift; it is attached to the Lift Plan version.

### Equipment Compatibility

Canonical concept: [Equipment Compatibility](../model/subjects/resource/equipment-model/equipment-compatibility.md).

Which components, attachments, and counterweight sets may be fitted to which models; it stops a configuration being planned with parts the manufacturer does not allow.

## Commercial offering, quote, and agreement

### Rental Offering

Canonical concept: [Offering](../model/subjects/product/offering/offering.md) (as Rental Offering).

What the provider sells: a crane class under a service model (bare, operated, managed lift) with what is included (operator, rigging crew, permits). It is what a quote line and a rental line name.

### Rate Card

Canonical concept: [Price List](../model/subjects/product/offering/price-list.md) (as Rate Card).

The published hourly, daily, weekly, and 4-week rates, minimums, and one-time charges per crane class and branch; quotes start from it and executed agreements copy its rates.

### Quote

Canonical concept: [Quote](../model/subjects/request/quote/quote.md).

The priced proposal for a lift or rental, with its assumptions (ground, access, hours, weather) and exclusions; when the customer accepts it, its lines and rates become the Rental Agreement.

### Quote Line

Canonical concept: [Quote Line](../model/subjects/request/quote/quote-line.md).

One crane, attachment, crew, transport, or one-time charge on the quote; each time-rental quote line becomes a Rental Line on acceptance.

### Rental Agreement

Canonical concept: [Rental Agreement](../model/subjects/agreement/agreement/rental-agreement.md).

The contract that fixes the service model, the responsibility split (lift planning, rigging, ground, permits), insurance, rates, and off-hire terms. A hire-in agreement with another rental company is a cross-hire.

### Rental Line

Canonical concept: [Rental Agreement Line](../model/subjects/agreement/agreement/rental-agreement-line.md) (as Rental Line).

One crane or support unit on the contract with its on-rent and off-rent times, its off-hire reference, and the unit assigned; rent is calculated and billed per line.

### Rental Rate

Canonical concept: [Rental Rate](../model/subjects/agreement/agreement/rental-rate.md).

The agreed basis for charging a line: rate per hour, day, week, or 4 weeks, minimum call, included shift hours, overtime multipliers, travel basis, and one-time charges such as mobilization and assembly.

### Certificate of Insurance

Canonical concept: [Evidence](../model/subjects/document/evidence/evidence.md) (as Certificate of Insurance).

Required before a bare-rental line goes on rent unless the customer buys the damage waiver; its expiry is checked against the line's planned off-rent date.

### Master Service Agreement

Canonical concept: [Agreement](../model/subjects/agreement/agreement/agreement.md) (as Master Service Agreement).

The framework with a large customer (rates, insurance, liability caps, payment terms) under which each rental is issued as its own Rental Agreement referencing it.

### Job Order

Canonical concept: [Work Order](../model/subjects/work/work-effort/work-order.md) (as Job Order).

The operational order for one job: it carries the resource requirements, crew, lift plan, and activities, while the Rental Agreement carries the commercial terms.

### Change Order

Canonical concept: [Change Request](../model/subjects/request/order/change-request.md) (as Change Order).

Records a customer-requested change of crane, period, scope, or rate with its price and approval; it amends the agreement and may require a new Lift Plan version.

## Planning and compliance concepts

### Lift Plan

Canonical concept: [Lift Plan](../model/subjects/document/controlled-document/lift-plan.md).

The controlled, versioned plan that shows a lift is within the crane's chart, the ground's bearing capacity, the wind limit, and power-line clearances, and names who directs it. No lift starts without a released version.

### Lift Plan Item

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The individual picks of a multi-lift plan (each load, radius, and set point) so each can be checked against the chart and recorded when done.

### Rigging Plan

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The slings, shackles, spreader beams, and their rated loads and angles; for critical lifts it is reviewed with the Lift Plan and its gear is inspected before use.

### Permit

Canonical concept: [Permit](../model/subjects/case/decision/permit.md).

Road-closure, oversize-transport, airspace, and site work permits each govern a stage (transport, setup, lift) and have dates and conditions the dispatch and lift must respect.

### Qualification

Canonical concept: [Qualification](../model/subjects/workforce/worker/qualification.md).

Operator certification (by crane type and capacity), rigger and signal-person qualification, and inspector competence, each checked for the work date before a crew assignment is confirmed.

### Planning Requirement

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The checklist the lift classification generates (survey, plan approvals, permits, engineering) that must be complete before dispatch or before the lift.

### Readiness Review

Canonical concept: [Decision](../model/subjects/case/decision/decision.md) (as Readiness Review).

The go/no-go decision before dispatch or before the lift, recorded with outstanding items and who accepted any waiver.

## Reservation, dispatch, and transport

### Resource Requirement

Canonical concept: [Requirement](../model/subjects/scheduling/demand/requirement.md) (as Resource Requirement).

What the job needs (a crane of a capacity class, a configuration, a counterweight truck, a certified operator) for which dates; reservations and substitutions are judged against it, not against the unit first chosen.

### Reservation

Canonical concept: [Reservation](../model/subjects/scheduling/reservation/reservation.md).

Holds a crane or component for a job, tentatively against a quote and firmly against an executed agreement, for the whole period it is away from the fleet including travel and assembly.

### Crew Assignment

Canonical concept: [Assignment](../model/subjects/work/work-effort/assignment.md) (as Crew Assignment).

Puts a named operator, oiler, rigger, or signal person on a job for a shift; confirmation checks qualification for the crane type and capacity and labor-agreement limits on hours.

### Dispatch Plan

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The day's sequence of crane moves, counterweight and boom trucks, escorts, and crews; large cranes need several coordinated loads arriving in assembly order.

### Transport Movement

Canonical concept: [Shipment](../model/subjects/fulfillment/fulfillment/shipment.md) (as Transport Movement).

Each truck load or crane road move, with its permit and route; the movements out and back are the evidence for mobilization and demobilization charges.

### Fleet Transfer

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

Moving a crane between branches changes its home branch and the availability each branch sees, without a customer or rental line.

## Delivery, setup, and inspection

### Delivery

Canonical concept: [Delivery](../model/subjects/fulfillment/fulfillment/delivery.md).

The signed delivery ticket records arrival time and condition at the site; for bare rental it is the evidence that starts the rent.

### Setup Activity

Canonical concept: [Work Effort](../model/subjects/work/work-effort/work-effort.md) (as Setup Activity).

Rigging up, assembly, counterweighting, and outrigger setup, with times that are charged as assembly and with the post-assembly inspection that must follow before use.

### Inspection

Canonical concept: [Inspection](../model/subjects/quality/quality-plan/inspection.md).

Shift, monthly, annual, post-assembly, and return inspections each have their own cadence and inspector competence; their currency decides whether the crane can be released.

### Inspection Finding

Canonical concept: [Inspection Finding](../model/subjects/quality/quality-plan/inspection-finding.md).

Each defect is classed as blocking or not; a blocking finding withdraws the crane's release until it is repaired and re-inspected.

### Release for Service

Canonical concept: [Release for Service](../model/subjects/case/decision/release-for-service.md).

The recorded decision that this crane, in this configuration, may be used until a stated time; a rental line cannot go on rent and a lift cannot start without a current one.

## Lift execution and operational events

### Pre-Lift Meeting

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The recorded briefing on the day: plan version, roles, signals, exclusion zone, and stop-work authority, attended and signed by the crew; it is the last step before the plan is released.

### Lift Activity

Canonical concept: [Work Effort](../model/subjects/work/work-effort/work-effort.md) (as Lift Activity).

Each lift or series of picks as performed, recording the plan version followed, crane and configuration, actual times, and outcome; it is the safety record and supports the time charged.

### Operational Observation

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

Wind readings, load-moment indicator alarms, and ground movement recorded during setup and lifts; a reading beyond a plan limit stops the work.

### Operational Delay

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

Time the crane could not work, with its cause; the cause (customer, site, weather, provider) decides whether the time is charged as standby or not at all.

### Standby Period

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

Crane and crew on site and ready but held by the customer, site, or weather; charged at the standby rate when the agreement has one.

### Stop-Work Event

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

Anyone on the lift may stop it; the event records who, why, and who authorized the restart once the condition was corrected.

### Incident

Canonical concept: [Incident](../model/subjects/case/case/incident.md).

Injuries, dropped loads, contact with power lines, overloads, and near misses; an incident withdraws the crane's release and may require notifying the authority within hours.

## Utilization, return, and maintenance

### Equipment Usage Record

Canonical concept: [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) (as Equipment Usage Record).

Hour-meter readings and operator time tickets that separate operating from standby hours; they are the evidence for overtime on bare rentals and for hours on operated ones, and drive service intervals.

### Fuel or Consumable Record

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

Fuel delivered to site or the fuel level at return, charged at the agreed fuel rate when the crane comes back below the level it left with.

### Teardown Activity

Canonical concept: [Work Effort](../model/subjects/work/work-effort/work-effort.md) (as Teardown Activity).

Dismantling and loading out, charged as dismantle; rent usually stops at call-off, so teardown time is charged under its own rate rather than as rent.

### Return

Canonical concept: [Return](../model/subjects/fulfillment/return/return.md).

The crane's arrival back at the yard with its components counted and its return inspection; missing components and damage found here are charged to the line.

### Damage Report

Canonical concept: [Incident](../model/subjects/case/case/incident.md) (as Damage Report).

Damage found at return or on site, compared with the delivery condition; responsibility decides whether it is charged to the customer, claimed under the damage waiver, or absorbed.

### Maintenance Work Order

Canonical concept: [Work Order](../model/subjects/work/work-effort/work-order.md) (as Maintenance Work Order).

Repairs and scheduled services (by hours or calendar) that take a crane out of service; it closes only with the inspection evidence needed for a new release.

### Asset Availability

Canonical concept: [Availability](../model/subjects/resource/resource/availability.md) (as Asset Availability).

Derived for each crane and date from its working calendar, confirmed reservations, and out-of-service periods; never set by hand as a crane status.

## Charges, invoicing, and settlement

### Charge Event

Canonical concept: [Charge](../model/subjects/finance/invoice/charge.md) (as Charge Event).

Each rent period, overtime, travel, mobilization, assembly, standby, fuel, damage, or cancellation charge, with the rate and the evidence it came from.

### Timesheet

Canonical concept: [Timesheet](../model/subjects/workforce/time-entry/timesheet.md).

The operator's signed time ticket for the shift, often countersigned by the customer on site; it is the evidence for hourly, overtime, and travel charges on operated rentals and for payroll.

### Invoice

Canonical concept: [Invoice](../model/subjects/finance/invoice/invoice.md).

Issued per billing period (weekly, 28-day cycle, or at off-rent) and per job; customers often require their purchase order and signed tickets on it.

### Invoice Line

Canonical concept: [Invoice Line](../model/subjects/finance/invoice/invoice-line.md).

One line per charge type and rental line for the period, so the customer can match it to the tickets; it traces to the Charge Events it bills.

### Payment

Canonical concept: [Payment](../model/subjects/finance/payment/payment.md).

Customer payments, often against several invoices, and deposits taken from cash customers before a bare rental goes on rent.

### Commercial Dispute

Canonical concept: [Dispute](../model/subjects/case/case/dispute.md) (as Commercial Dispute).

Most disputes are about hours, standby, minimums, and damage; a dispute holds collection of the disputed lines only, and is settled by a credit, never by editing the invoice.

## Relationship model

See [canonical relationship model](behavior/crane-rental.md#relationship-model).

## Lifecycle models

See [canonical lifecycle models](behavior/crane-rental.md#lifecycle-models).

## Business events

See [canonical business events](behavior/crane-rental.md#business-events).

## Baseline business and integrity rules

See [canonical baseline business and integrity rules](behavior/crane-rental.md#baseline-business-and-integrity-rules). The rules that govern one concept are on its page: [Rental Agreement](../model/subjects/agreement/agreement/rental-agreement.md#integrity-rules), [Rental Line](../model/subjects/agreement/agreement/rental-agreement-line.md#integrity-rules), [Rental Rate](../model/subjects/agreement/agreement/rental-rate.md#integrity-rules), [Lift Plan](../model/subjects/document/controlled-document/lift-plan.md#integrity-rules), [Release for Service](../model/subjects/case/decision/release-for-service.md#integrity-rules), [Reservation](../model/subjects/scheduling/reservation/reservation.md#integrity-rules), [Site Survey](../model/subjects/location/site/site-assessment.md#integrity-rules), [Incident](../model/subjects/case/case/incident.md#integrity-rules), and [Equipment Usage Record](../model/subjects/measurement/usage-record/usage-record.md#integrity-rules).

## AI modeling questions

1. Which service models are offered: bare rental, operated rental, managed lift (contract lift), taxi crane, tower crane, long-term rental, or consultation? **Default:** bare and operated rental — they cover most crane-rental businesses; add managed lift only when the company plans and supervises lifts itself, because that moves lift-planning responsibility to it.
2. Which crane and lifting-equipment categories, attachments, rigging, transport units, and accessories are in scope? **Default:** mobile cranes (all-terrain, rough-terrain, truck-mounted, crawler) with their counterweight, boom, and mat trucks; add tower cranes only with their erection, climbing, and monthly-rate model.
3. Which branches, territories, legal entities, currencies, taxes, labor agreements, and jurisdictions apply? **Default:** one legal entity, one currency, branches as organization units of it; record jurisdiction on every Job Site, because permits, operator certification, and inspection rules follow it.
4. How are load weight, center of gravity, dimensions, lift points, pick/set locations, radius, height, and path verified? **Default:** the customer declares them on the request; the planner records the weight source, and an unverified weight is planned with a 10% contingency and makes the lift critical.
5. Which Lift Classifications exist, and what planning, engineering, review, and approval does each require? **Default:** standard and critical, using the criteria on the [Lift Plan](../model/subjects/document/controlled-document/lift-plan.md#integrity-rules) page (over 75% of rated capacity, multi-crane, personnel, power lines, over occupied areas, unverified weight); add an engineered class when lifts above 90% or engineered ground support occur.
6. Who is responsible for site access, ground bearing, underground services, power lines, traffic control, permits, rigging, and exclusion zones? **Default:** the customer as controlling contractor, for site and ground (as OSHA 1926.1402 places it), with each responsibility named on the Rental Agreement; under a managed lift the provider takes planning and rigging.
7. How are capacity charts, deductions, configurations, component compatibility, and manufacturer information governed? **Default:** the manufacturer's charts per Equipment Model and configuration are the only source; charts are read at the next longer radius and boom length, never interpolated upward.
8. Which personnel roles, credentials, competencies, medical requirements, and supervision rules must be verified? **Default:** operator certification for the crane's type and capacity, rigger and signal-person qualification, and a competent person for shift inspections, each checked for the work date at crew assignment.
9. How are fleet availability, tentative reservations, conflicts, substitutions, extensions, and branch transfers handled? **Default:** tentative holds may overlap; a confirmed reservation may not overlap another confirmed one for the same crane; availability is derived from reservations and out-of-service periods; a substitute must meet the same requirement.
10. Which transport, route survey, oversize permit, escort, loading, sequencing, and delivery constraints apply? **Default:** an oversize or overweight permit and route for each road move of a crane or load above the legal limits; dispatch is refused for a movement whose permit does not cover its date.
11. Which inspections are required daily, per shift, after assembly, periodically, after repair, or before release? **Default:** the OSHA 1926.1412 program: shift, monthly, annual, post-assembly, and after repair or adjustment, with wire rope on the same cadence; load test after repair of load-bearing parts or where the jurisdiction requires annual certification (see [Release for Service](../model/subjects/case/decision/release-for-service.md)).
12. Which weather, wind, visibility, ground, equipment, or site thresholds cause warning, hold, or stop-work? **Default:** the manufacturer's maximum wind speed for the configuration, as recorded on the Lift Plan, is the stop limit, with a warning at 80% of it; lightning within the site's stated distance stops all lifts.
13. How are setup, operating, standby, delay, breakdown, teardown, and return times captured and approved? **Default:** the operator's time ticket per shift, signed by the customer's representative on site, with hour-meter readings at start and end; breakdown time is recorded separately and not charged.
14. Which customer contracts, rate cards, minimums, overtime, standby, fuel, transport, permit, engineering, damage, and cancellation charges apply? **Default:** operated cranes hourly with a 4-hour minimum call, portal-to-portal travel, and overtime at 1.5× after 8 hours and 2× on Sundays and holidays; bare rental daily, weekly, and 4-week with capping and a single-shift allowance (8 h/day, 40 h/week); mobilization, assembly, and dismantle as one-time charges; cancellation inside 24 hours of dispatch charged at the minimum call plus costs incurred.
15. When does a line go on rent and when does it come off? **Default:** bare rental goes on rent at delivery and off rent at the customer's off-hire notice, provided the crane can be collected; operated rental is charged portal to portal per call. The provider issues an off-hire reference for every call-off.
16. How are long-duration rentals, maintenance access, meter readings, consumables, and replacement equipment managed? **Default:** a 28-day billing cycle from on-rent, hour-meter readings at least weekly, scheduled service by hours with the customer granting access, and a breakdown suspending rent until the unit is repaired or exchanged.
17. Does the company cross-hire, and how are cross-hired cranes controlled? **Default:** yes, when its own fleet cannot cover a confirmed booking; the cross-hire is a hire-in Rental Agreement linked line to line with the customer's line, called off the same day, and the supplier's inspection evidence is required before the crane goes on rent to the customer.
18. Which subcontracted equipment, labor, transport, engineering, inspection, or permit services are used? **Default:** transport and escorts, engineering for engineered lifts, and third-party annual inspection or certification; each is a supplier agreement whose cost is traced to the job.
19. For bare rental, what must the customer provide before the crane goes on rent? **Default:** a certificate of insurance covering physical damage to the crane and liability, naming the provider, valid through the planned off-rent date, or else a damage waiver charged at a percentage of rent; and the names of its operators with confirmation of their certification.
20. How are incidents, near misses, damage, claims, commercial disputes, and regulatory notifications managed? **Default:** every incident withdraws the crane's release until re-inspected; reportable injuries are notified within the jurisdiction's deadline; damage is compared with the delivery condition before it is charged.
21. Which fleet-utilization, safety, commercial, maintenance, customer, and project-performance measures are required? **Default:** time utilization (days on rent ÷ days available) and dollar utilization (rental revenue ÷ fleet cost) per crane class and branch, plus incidents per hours worked and invoice disputes per invoice.
22. Which external systems are authoritative for customers, fleet, telematics, scheduling, qualifications, maintenance, accounting, weather, mapping, permits, and documents? **Default:** one system of record per concept, recorded as a [System of Record Assignment](../model/subjects/information/system/system-of-record-assignment.md); telematics readings are sourced assertions, checked against the hour meter before they are charged.
23. Which records must remain immutable and for how long? **Default:** released lift plans, inspections, release decisions, time tickets, and incident records are never edited, only superseded; keep inspection records at least as long as the jurisdiction requires (for OSHA monthly inspections 3 months, annual inspections 12 months) and commercial records as long as tax law requires.

## Candidate capabilities and use cases

The first vertical slice, from demand to money, is specified as use cases:

1. [Submit Lift Request](../model/subjects/scheduling/use-cases/submit-lift-request.md)
2. [Build and Accept Rental Quote](../model/subjects/agreement/use-cases/build-and-accept-rental-quote.md)
3. [Reserve Crane and Crew](../model/subjects/scheduling/use-cases/reserve-crane-and-crew.md)
4. [Approve Lift Plan](../model/subjects/document/use-cases/approve-lift-plan.md)
5. [Release Equipment for Service](../model/subjects/case/use-cases/release-equipment-for-service.md)
6. [Record On-Rent and Off-Rent](../model/subjects/agreement/use-cases/record-on-rent-and-off-rent.md)
7. [Invoice Rental Charges](../model/subjects/agreement/use-cases/invoice-rental-charges.md)

Further candidate use cases by capability:

| Capability | Candidate actor-goal use cases |
|---|---|
| Customer and Demand | Register Customer; Submit Lift Request; Qualify Opportunity; Capture Site and Load Requirements |
| Assessment | Conduct Site Survey; Classify Lift; Evaluate Ground and Access; Select Equipment Configuration |
| Commercial | Build Quote; Apply Rate Card; Review Credit; Accept Quote; Execute Agreement; Approve Change Order; Cross-Hire Equipment |
| Lift Planning | Create Lift Plan; Create Rigging Plan; Request Engineering Review; Obtain Plan Approval |
| Compliance | Obtain Permit; Verify Qualification; Verify Certification; Complete Readiness Review |
| Resource Planning | Reserve Crane; Reserve Components; Assign Crew; Resolve Conflict; Approve Substitution |
| Dispatch and Transport | Build Dispatch Plan; Plan Route; Dispatch Asset; Record Delivery; Transfer Fleet Asset |
| Site Operations | Complete Setup; Perform Inspection; Release Equipment; Conduct Pre-Lift Meeting |
| Lift Execution | Start Lift; Record Observations; Stop or Resume Work; Complete Lift; Record Delay or Standby |
| Rental Administration | Put Line on Rent; Exchange Unit; Record Breakdown; Call Off Rental; Take Line off Rent |
| Fleet Return | Complete Teardown; Return Equipment; Reconcile Components; Record Damage; Release Asset |
| Maintenance | Open Work Order; Repair Asset; Verify Maintenance; Return Asset to Service |
| Billing | Record Usage; Approve Timesheet; Create Charge Events; Generate Invoice; Resolve Dispute; Allocate Payment |
| Governance | Amend Lift Plan; Record Incident; Audit Evidence; Publish Utilization and Safety Measures |

## MDE modeling guidance

- Model Crane Asset as an individual Asset and Equipment Model as the reusable technical definition.
- Keep Equipment Model, Crane Asset, Crane Configuration, Component, Capacity Evidence, and Lift Plan distinct.
- Keep Lift Request, Quote, Rental Agreement, Rental Line, Job Order, Reservation, Dispatch, and Lift Activity distinct.
- Put rent on the Rental Line, not on the Job Order: a job can have several cranes going on and off rent on different days.
- Treat qualifications, inspections, permits, certifications, engineering approvals, and readiness decisions as first-class effective-dated evidence.
- Separate planned resources from reservations and actual assignments or usage.
- Model bare rental, operated rental, and managed lift as service-model variations with explicit responsibility boundaries.
- Attach rules to authoritative operations such as reserve asset, approve plan, release equipment, put on rent, call off, start lift, substitute resource, create charge, and return asset.
- Let use cases orchestrate actor goals and branching; do not bury capacity, qualification, readiness, or billing rules in workflow prose.
- Treat customer-supplied data, telematics, weather, maps, and external documents as sourced assertions with provenance and verification status.
- Use specialized patterns for tower crane, heavy haul, rigging-only, personnel lifting, or engineered lifts only where behavior and governance materially differ.

## Anti-patterns

### Crane Model Equals Crane Asset

A model defines reusable characteristics. An Asset has a serial number, location, condition, certification, maintenance, reservations, and history.

### Rated Capacity Equals Lift Capacity

Nameplate or maximum capacity does not determine suitability for a specific radius, boom, configuration, deductions, ground condition, and Lift.

### Quote Equals Lift Plan

The Quote is a commercial proposal. The Lift Plan is controlled operational and technical evidence.

### Reservation Equals Availability

A reservation allocates a Resource for a period; a crane holds many future reservations at once. Availability is derived from the reservation calendar and out-of-service periods, and readiness also depends on condition, certification, maintenance, transport, configuration, and location. A crane status of "Reserved" is the symptom of this anti-pattern.

### Job Status Controls Everything

Quote, Agreement, Rental Line, Reservation, Asset, Transport, Setup, Inspection, Lift, Maintenance, Invoice, and Dispute each require independent lifecycles.

### Operator Equals Logged-In User

System identity does not prove qualification, assignment, employer, equipment category, or authority.

### Scheduled Time Equals Billable Time

Planned duration, dispatch time, travel, setup, operation, standby, overtime, teardown, and minimum-charge periods are different measures.

### Job Dates Equal Rental Dates

The job's planned dates are not the line's on-rent and off-rent times. Rent follows delivery, call-off, breakdown suspension, and exchange of units on each line.

### Free-Text Equipment Configuration

Configuration must be structured enough to verify compatibility, capacity evidence, inspections, substitutions, and actual execution.

### Overwriting the Lift Plan

Once reviewed or released, a Plan version is durable evidence. Changes create a new version with impact assessment and approval.

### Maintenance as a Note on the Asset

Defects, inspections, work orders, parts, repairs, verification, certification, and release decisions require separate traceable records.

## Verification scenarios

Incomplete load information; unverified load weight; unverified ground condition; equipment reservation conflict between two confirmed bookings; expired operator certification; unavailable component; permit delay; substitute crane of a smaller class; blocking inspection defect; post-assembly inspection missing; wind hold; stop-work and resume; breakdown with rent suspension and replacement Asset; call-off with the crane not accessible for collection; minimum-call billing on a short operated job; overtime on a bare rental from hour-meter readings; cross-hired crane called off by the customer; bare rental without a certificate of insurance; cancellation inside the cut-off; missing return component; damage dispute; mandatory maintenance due; and Lift Plan revision after site conditions change.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | Subject |
|---|---|---|
| Customer | [Customer](../model/subjects/party/party/customer.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Customer Account | [Customer Account](../model/subjects/party/customer-account/customer-account.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Project | [Project](../model/subjects/work/project/project.md) | [Work and Projects](../model/subjects/work/README.md) |
| Job Site | [Job Site](../model/subjects/location/site/site.md) | [Locations and Sites](../model/subjects/location/README.md) |
| Site Access Constraint | [Site Access Constraint](#concepts-applications-typically-add) | Application |
| Ground Condition | [Ground Condition](#concepts-applications-typically-add) | Application |
| Lift Request | [Lift Request](../model/subjects/request/request/service-request.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Load Requirement | [Load Requirement](#concepts-applications-typically-add) | Application |
| Lift Condition | [Lift Condition](#concepts-applications-typically-add) | Application |
| Site Survey | [Site Survey](../model/subjects/location/site/site-assessment.md) | [Locations and Sites](../model/subjects/location/README.md) |
| Lift Classification | [Lift Classification](../model/subjects/classification/classification/classification.md) | [Classification](../model/subjects/classification/README.md) |
| Equipment Model | [Equipment Model](../model/subjects/resource/equipment-model/equipment-model.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Crane Asset | [Crane Asset](../model/subjects/resource/equipment-model/equipment.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Equipment Component | [Equipment Component](../model/subjects/resource/equipment-model/equipment-component.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Crane Configuration | [Crane Configuration](../model/subjects/resource/equipment-model/equipment-configuration.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Capacity Evidence | [Capacity Evidence](#concepts-applications-typically-add) | Application |
| Equipment Compatibility | [Equipment Compatibility](../model/subjects/resource/equipment-model/equipment-compatibility.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Rental Offering | [Rental Offering](../model/subjects/product/offering/offering.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Rate Card | [Rate Card](../model/subjects/product/offering/price-list.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Quote | [Quote](../model/subjects/request/quote/quote.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Quote Line | [Quote Line](../model/subjects/request/quote/quote-line.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Rental Agreement | [Rental Agreement](../model/subjects/agreement/agreement/rental-agreement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Rental Line | [Rental Line](../model/subjects/agreement/agreement/rental-agreement-line.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Rental Rate | [Rental Rate](../model/subjects/agreement/agreement/rental-rate.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Certificate of Insurance | [Certificate of Insurance](../model/subjects/document/evidence/evidence.md) | [Documents and Evidence](../model/subjects/document/README.md) |
| Master Service Agreement | [Master Service Agreement](../model/subjects/agreement/agreement/agreement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Job Order | [Job Order](../model/subjects/work/work-effort/work-order.md) | [Work and Projects](../model/subjects/work/README.md) |
| Change Order | [Change Order](../model/subjects/request/order/change-request.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Lift Plan | [Lift Plan](../model/subjects/document/controlled-document/lift-plan.md) | [Documents and Evidence](../model/subjects/document/README.md) |
| Lift Plan Item | [Lift Plan Item](#concepts-applications-typically-add) | Application |
| Rigging Plan | [Rigging Plan](#concepts-applications-typically-add) | Application |
| Permit | [Permit](../model/subjects/case/decision/permit.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Qualification | [Qualification](../model/subjects/workforce/worker/qualification.md) | [Workforce](../model/subjects/workforce/README.md) |
| Planning Requirement | [Planning Requirement](#concepts-applications-typically-add) | Application |
| Readiness Review | [Readiness Review](../model/subjects/case/decision/decision.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Resource Requirement | [Resource Requirement](../model/subjects/scheduling/demand/requirement.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Reservation | [Reservation](../model/subjects/scheduling/reservation/reservation.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Crew Assignment | [Crew Assignment](../model/subjects/work/work-effort/assignment.md) | [Work and Projects](../model/subjects/work/README.md) |
| Dispatch Plan | [Dispatch Plan](#concepts-applications-typically-add) | Application |
| Transport Movement | [Transport Movement](../model/subjects/fulfillment/fulfillment/shipment.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Fleet Transfer | [Fleet Transfer](#concepts-applications-typically-add) | Application |
| Delivery | [Delivery](../model/subjects/fulfillment/fulfillment/delivery.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Setup Activity | [Setup Activity](../model/subjects/work/work-effort/work-effort.md) | [Work and Projects](../model/subjects/work/README.md) |
| Inspection | [Inspection](../model/subjects/quality/quality-plan/inspection.md) | [Quality and Inspection](../model/subjects/quality/README.md) |
| Inspection Finding | [Inspection Finding](../model/subjects/quality/quality-plan/inspection-finding.md) | [Quality and Inspection](../model/subjects/quality/README.md) |
| Release for Service | [Release for Service](../model/subjects/case/decision/release-for-service.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Pre-Lift Meeting | [Pre-Lift Meeting](#concepts-applications-typically-add) | Application |
| Lift Activity | [Lift Activity](../model/subjects/work/work-effort/work-effort.md) | [Work and Projects](../model/subjects/work/README.md) |
| Operational Observation | [Operational Observation](#concepts-applications-typically-add) | Application |
| Operational Delay | [Operational Delay](#concepts-applications-typically-add) | Application |
| Standby Period | [Standby Period](#concepts-applications-typically-add) | Application |
| Stop-Work Event | [Stop-Work Event](#concepts-applications-typically-add) | Application |
| Incident | [Incident](../model/subjects/case/case/incident.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Equipment Usage Record | [Equipment Usage Record](../model/subjects/measurement/usage-record/usage-record.md) | [Measurement and Usage](../model/subjects/measurement/README.md) |
| Fuel or Consumable Record | [Fuel or Consumable Record](#concepts-applications-typically-add) | Application |
| Teardown Activity | [Teardown Activity](../model/subjects/work/work-effort/work-effort.md) | [Work and Projects](../model/subjects/work/README.md) |
| Return | [Return](../model/subjects/fulfillment/return/return.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Damage Report | [Damage Report](../model/subjects/case/case/incident.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Maintenance Work Order | [Maintenance Work Order](../model/subjects/work/work-effort/work-order.md) | [Work and Projects](../model/subjects/work/README.md) |
| Asset Availability | [Asset Availability](../model/subjects/resource/resource/availability.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Charge Event | [Charge Event](../model/subjects/finance/invoice/charge.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Timesheet | [Timesheet](../model/subjects/workforce/time-entry/timesheet.md) | [Workforce](../model/subjects/workforce/README.md) |
| Invoice | [Invoice](../model/subjects/finance/invoice/invoice.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Invoice Line | [Invoice Line](../model/subjects/finance/invoice/invoice-line.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment | [Payment](../model/subjects/finance/payment/payment.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Commercial Dispute | [Commercial Dispute](../model/subjects/case/case/dispute.md) | [Cases and Decisions](../model/subjects/case/README.md) |

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, specializing or extending the canonical concept named.

- **Site Access Constraint** (specializes [Constraint](../model/subjects/scheduling/demand/constraint.md)): A width, height, weight, turning, time-window, or overhead limit on reaching or working in the site, affecting equipment choice, delivery, setup, movement, or removal.
- **Ground Condition** (extends [Site Assessment](../model/subjects/location/site/site-assessment.md)): Evidence about the surface and subsurface supporting crane setup or travel: allowable bearing pressure, fill, voids, buried services, slope.
- **Load Requirement** (specializes [Requirement](../model/subjects/scheduling/demand/requirement.md)): An object or material to be lifted, with weight and its source, dimensions, centre of gravity, lift points, and pick and set locations.
- **Lift Condition** (specializes [Constraint](../model/subjects/scheduling/demand/constraint.md)): An operating or environmental condition relevant to planning and execution, such as night work, live plant, public access, or power-line proximity.
- **Capacity Evidence** (specializes [Evidence](../model/subjects/document/evidence/evidence.md)): The load-chart extract and calculation supporting a configuration's suitability for a lift.
- **Lift Plan Item** (part of [Lift Plan](../model/subjects/document/controlled-document/lift-plan.md)): One pick of a multi-lift plan, with its load, radius, and set point.
- **Rigging Plan** (specializes [Controlled Document](../model/subjects/document/controlled-document/controlled-document.md)): Rigging gear, arrangement, rated loads, sling angles, connection points, and inspection requirements.
- **Planning Requirement** (specializes [Requirement](../model/subjects/scheduling/demand/requirement.md)): A document, decision, review, resource, or approval the lift classification requires before a job stage.
- **Dispatch Plan** (specializes [Schedule](../model/subjects/scheduling/appointment/schedule.md)): The coordinated sequence of crane moves, support trucks, drivers, crews, escorts, routes, and timing.
- **Fleet Transfer** (specializes [Shipment](../model/subjects/fulfillment/fulfillment/shipment.md)): A movement of an Asset between branches that changes its home branch without a customer.
- **Pre-Lift Meeting** (specializes [Work Effort](../model/subjects/work/work-effort/work-effort.md)): The recorded briefing on plan version, roles, communications, hazards, controls, and stop-work authority.
- **Operational Observation** (specializes [Measurement](../model/subjects/measurement/measure/measurement.md)): A measured or observed condition during setup or lifting: wind speed, load-moment indicator reading, ground movement.
- **Operational Delay** (specializes [Business Event](../model/subjects/work/status-type/business-event.md)): A period in which planned work could not proceed, with its cause and the party responsible.
- **Standby Period** (specializes [Usage Record](../model/subjects/measurement/usage-record/usage-record.md)): Time committed equipment or crew are available on site but not working, chargeable under the Rental Rate's standby rule.
- **Stop-Work Event** (specializes [Business Event](../model/subjects/work/status-type/business-event.md)): A controlled halt for safety, condition, weather, or plan deviation, with the authorized restart.
- **Fuel or Consumable Record** (specializes [Usage Record](../model/subjects/measurement/usage-record/usage-record.md)): Fuel, lubricant, power, or wear items supplied or used, or the fuel level at delivery and return.
- **Legal Entity** (specializes [Organization](../model/subjects/party/party/organization.md)): The contracting and invoicing company in a multi-company group.
- **Branch** (specializes [Organization Unit](../model/subjects/party/party/organization-unit.md)): The depot that owns fleet, dispatches, and books revenue.
- **Fleet Pool** (specializes [Resource](../model/subjects/resource/resource/resource.md)): Interchangeable cranes of one class booked by class before a unit is assigned.
- **Territory** (specializes [Geographic Location](../model/subjects/location/geographic-location/geographic-location.md)): The area a branch or sales representative serves.
- **Customer Credit Profile** (extends [Customer Account](../model/subjects/party/customer-account/customer-account.md)): Credit limit, rating, deposit requirement, and hold history.
- **Work Package** (specializes [Work Effort](../model/subjects/work/work-effort/work-effort.md)): A group of lifts or activities in a project schedule.
- **Critical Lift Review** (specializes [Approval](../model/subjects/case/decision/approval.md)): The additional review and sign-off a critical or engineered lift plan requires.
- **Engineering Calculation** (specializes [Evidence](../model/subjects/document/evidence/evidence.md)): Ground support, mat, tandem-lift, or structural calculations by a qualified engineer.
- **Traffic Management Plan** (specializes [Controlled Document](../model/subjects/document/controlled-document/controlled-document.md)): Road closure and traffic control for setup and lifts on or beside public roads.
- **Route Survey** (specializes [Site Assessment](../model/subjects/location/site/site-assessment.md)): The assessment of a transport route's clearances, weights, and turns.
- **Oversize Permit** (specializes [Permit](../model/subjects/case/decision/permit.md)): Road authority permission for an oversize or overweight movement on stated dates and route.
- **Escort Assignment** (specializes [Assignment](../model/subjects/work/work-effort/assignment.md)): A pilot or police escort for a permitted movement.
- **Counterweight Set** (specializes [Equipment Component](../model/subjects/resource/equipment-model/equipment-component.md)): Counterweight slabs tracked as a set that travels separately from the crane.
- **Telematics Reading** (specializes [Usage Record](../model/subjects/measurement/usage-record/usage-record.md)): Engine hours, location, and load-moment data reported by the crane.
- **Equipment Certification** (specializes [Evidence](../model/subjects/document/evidence/evidence.md)): An annual third-party certificate or load-test certificate for a crane.
- **Competency Record** (specializes [Qualification](../model/subjects/workforce/worker/qualification.md)): An employer's evaluation of an operator on a specific crane model, beyond the certification.
- **Shift** (specializes [Schedule](../model/subjects/scheduling/appointment/schedule.md)): The working hours that define straight time and overtime for a crew.
- **Subcontract** (specializes [Agreement](../model/subjects/agreement/agreement/agreement.md)): An agreement for transport, engineering, labor, or inspection bought for a job.
- **Purchase Order** (specializes [Order](../model/subjects/request/order/order.md)): The customer's order reference that must appear on the invoice.
- **Incident Investigation** (specializes [Case](../model/subjects/case/case/case.md)): The investigation of a serious incident, its causes, and its actions.
- **Utilization Forecast** (specializes [Measure](../model/subjects/measurement/measure/measure.md)): Forecast time and dollar utilization by crane class and branch.
- **Depreciation Measure** (specializes [Measure](../model/subjects/measurement/measure/measure.md)): Book value and depreciation per crane for fleet decisions.
