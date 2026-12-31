---
type: industry-pattern
title: "Crane Rental"
description: "Renting cranes with operators and crews: quotes, lift plans, dispatch, on- and off-rent, inspections, billing."
---

# Crane Rental

Everything needed to elicit the requirements of this kind of business is on this page: its capabilities, and for each one its entities, lifecycles, rules, use cases, and the questions to ask with their defaults. The linked canonical concepts give attribute-level detail when a concept needs it; nothing here requires opening them.

## When to use

The business rents mobile, tower, crawler, rough-terrain, all-terrain, carry-deck, boom-truck, and other lifting equipment. It evaluates lift requirements, selects equipment and configurations, quotes and contracts work, reserves fleet and qualified personnel, and coordinates permits, transport, setup, inspection, lift execution, standby, teardown, return, maintenance, billing, and compliance evidence.

A crane-rental engagement coordinates many independently governed resources and decisions: customer demand, job site, load, radius, capacity, configuration, ground conditions, lift plan, equipment availability, transport, operators, riggers, signal persons, permits, inspections, weather, execution, utilization, and commercial settlement.

Not this pattern:

- A business that services equipment its customers own or use: [Equipment and Field Service](equipment-service.md).
- An engineering calculation method, lift-planning standard, regulatory rule, or safety procedure. This is a logical business and operations pattern. The standards it names (OSHA 29 CFR 1926 Subpart CC, ASME B30.5, BS 7121) are the terms practitioners use; implementations must use qualified professionals and the standards, manufacturer requirements, labor rules, permits, and laws applicable to each jurisdiction and lift.

## How the business works

**Customer Need → Lift Request → Site/Load Assessment → Equipment Selection → Quote → Rental Agreement → Lift Plan/Permits → Reservation → Dispatch → Delivery/Setup → Inspection and Release → On Rent → Lift Execution → Off Rent → Teardown/Return → Usage and Charges → Invoice → Maintenance**

A Customer submits a Lift Request describing the load, site, dates, access, reach, height, radius, duty, and service expectations. The rental organization evaluates the request, surveys the site where needed, determines risk and planning requirements, and proposes a Crane Configuration, accessories, transport, personnel, schedule, and commercial terms. An accepted Quote creates a Rental Agreement, with one Rental Line per crane or support unit, and a Job Order.

The commercial heart of the business is the rental line. It goes on rent when the crane is delivered (or leaves the yard, for operated cranes charged portal to portal). It accrues time charges at its Rental Rates: hourly with a minimum call for operated cranes; daily, weekly, and 4-week for bare rental. It goes off rent when the customer calls it off and it can be collected. Mobilization, assembly, dismantling, travel, overtime, standby, and damage are charged against the same agreement. When the fleet is short, the provider cross-hires a crane from another rental company and rents it on.

The organization reserves compatible Equipment, attachments, and transport units, and assigns Operators, Riggers, Signal Persons, Lift Directors, and technicians. Before work begins, the Lift Plan, engineering reviews, ground assessments, traffic plans, permits, and credentials the lift's classification requires must be approved. Assets are dispatched, delivered, assembled or configured, inspected, and released for service. Operational events record setup, lifts, delays, weather holds, standby, breakdowns, substitutions, and completion. Teardown and return inspections determine damage, maintenance, and release back to the fleet.

## Levels

Choose one level for the application. Each capability and entity below is marked with the level it enters at; a higher level includes the lower ones. A relationship, lifecycle, rule, or event that names an entity applies from the level at which that entity enters.

| Level | Use for | In short |
|---|---|---|
| **Simple** | Bare rental (the customer supplies the operator) of one equipment category, or a dispatch prototype | Customer, account, and job site; crane assets; offerings and rate cards; quote, rental agreement, lines, and rates; certificate of insurance; reservation, dispatch, delivery, inspection, release for service, and return; usage, charges, invoice, and payment. |
| **Standard** | The default: operated crane rental and project-based lifting work | Adds lift requests with load, survey, and ground assessment; equipment models, configurations, components, and capacity evidence; job orders, lift classification, lift plans, permits, and qualifications; crews, transport, setup, inspection findings, lift activities, observations, delays, standby, fuel, damage, maintenance, and timesheets. |
| **Enterprise** | Multi-branch fleets, engineered lifts, tower-crane projects, long-duration rentals, cross-hire networks, multiple subcontractors, union labor, or regulated heavy-haul operations | Adds Master Service Agreement, Project, Rigging Plan, Fleet Transfer, and the other Enterprise concepts under [Concepts applications typically add](#concepts-applications-typically-add). |

In Simple there is no Job Order: reservations, returns, and charges belong to the Rental Line. From Standard, the Job Order carries them.

A crane is released for service only on an Inspection, at every level; from Standard, its Inspection Findings are recorded one by one.

## Roles

| Role | What they do |
|---|---|
| Customer | Party requesting or purchasing rental or lifting services. |
| Site Owner | Party controlling the location where work occurs. |
| General Contractor | Party coordinating the broader construction or industrial project. |
| Rental Provider | Party supplying equipment, personnel, or lifting services. |
| Sales Representative | Qualifies demand, pricing, and commercial terms. |
| Lift Planner | Qualified role translating requirements into a Lift Plan and resource configuration. |
| Engineer | Qualified Party responsible for required engineered analysis or approval. |
| Dispatcher | Allocates assets, transport, personnel, and timing. |
| Crane Operator | Qualified Person operating the Crane under the applicable rules. |
| Lift Director | Directs lift execution and coordination. |
| Rigger | Qualified Person selecting, inspecting, attaching, or controlling rigging. |
| Signal Person | Qualified Person communicating movement instructions to the Operator. |
| Assembly Director | Directs assembly, disassembly, or configuration where required. |
| Driver | Qualified Person transporting equipment or components. |
| Technician | Inspects, services, repairs, or commissions Equipment. |
| Inspector | Qualified Party performing required inspections; a competent person for shift inspections, a qualified person for annual and post-assembly inspections. |
| Fleet Manager | Accountable for fleet condition, maintenance, and return to service. |
| Rental Coordinator | Records on-rent, call-off, exchanges, and off-rent for each rental line. |
| Credit Controller | Decides customer credit limits, holds, and overrides. |
| Billing Clerk | Rates rental periods and issues invoices. |
| Subcontractor | External Party supplying equipment, transport, labor, engineering, or permits. |
| Cross-Hire Supplier | Another rental company from which the provider hires in a crane to supply its own customer. |

A Person's application account does not establish operational qualification. Each Job Assignment must verify the required role, credential, competency, employer, jurisdiction, equipment category, and effective dates.

## Capabilities

| Capability | Level | What the business does | Main entities |
|---|---|---|---|
| [Customers and Job Sites](#customers-and-job-sites) | Simple | Keeps who rents, on what credit terms, and the sites where the cranes work | Customer, Customer Account, Job Site |
| [Fleet and Configurations](#fleet-and-configurations) | Simple | Keeps the cranes, their models, components, and configurations, and derives when each is free | Crane Asset, Crane Configuration |
| [Quotes and Rental Agreements](#quotes-and-rental-agreements) | Simple | Prices the work from the rate card and contracts it | Quote, Rental Agreement |
| [Reservation, Crew, and Dispatch](#reservation-crew-and-dispatch) | Simple | Holds cranes and components for the job, assigns qualified crews, and plans the moves to site | Reservation, Crew Assignment, Dispatch Plan |
| [Delivery, Setup, and Release](#delivery-setup-and-release) | Simple | Delivers and assembles the crane, inspects it, and releases it for service | Delivery, Inspection, Release for Service |
| [On Rent and Off Rent](#on-rent-and-off-rent) | Simple | Puts each rental line on rent, records its use, and takes it off rent | Rental Line, Equipment Usage Record |
| [Return and Maintenance](#return-and-maintenance) | Simple | Dismantles and returns the crane, records damage, and repairs and services it | Return, Maintenance Work Order |
| [Billing and Payment](#billing-and-payment) | Simple | Turns rent, time, and one-time charges into invoices, and collects them | Charge Event, Invoice |
| [Lift Requests and Assessment](#lift-requests-and-assessment) | Standard | Receives the lift request, assesses load and site, classifies the lift, and selects the equipment | Lift Request, Site Survey |
| [Job Planning and Compliance](#job-planning-and-compliance) | Standard | Opens the job, plans the lift, obtains approvals and permits, and decides readiness | Job Order, Lift Plan |
| [Lift Execution](#lift-execution) | Standard | Briefs the crew, performs the lifts, and records observations, delays, stops, and incidents | Lift Activity, Incident |

Business functions each capability answers to, from the [function list](../business-functions/functions.md), are named under it. The main entities are a judgement of what a user starts from in that capability.

### Customers and Job Sites

Keeps the customers, their accounts with credit and insurance on file, the projects that group their jobs, and the job sites where work is done.

Business functions: Manage Party Relationships; Manage Facilities and Locations.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Customer | Simple | The contractor or owner who rents the crane is often not the party that controls the site (a general contractor or site owner). Credit approval of the customer decides whether a rental line may go on rent. | [Customer](../model/subjects/party/party/customer.md) |
| Customer Account | Simple | The account carries the credit limit, payment terms, tax status, and insurance certificates on file; a credit hold on it stops new lines going on rent but not those already on rent. | [Customer Account](../model/subjects/party/customer-account/customer-account.md) |
| Job Site | Simple | The site's jurisdiction decides which permits, operator certification, and inspection rules apply; its access window and controlling contractor drive dispatch timing and who must sign the lift plan. | [Site](../model/subjects/location/site/site.md) |
| Project | Enterprise | Groups the jobs for one construction or plant project so that rates agreed for the project, site rules, and cumulative charges can be applied across several Job Orders and cranes. | [Project](../model/subjects/work/project/project.md) |

Relationships: a Customer owns Customer Accounts (1:M by provider) and sponsors Projects (1:M). A Project contains Job Orders (1:M).

Candidate use cases: Register Customer.

Questions:

1. Which branches, territories, legal entities, currencies, taxes, labor agreements, and jurisdictions apply? **Default:** one legal entity, one currency, branches as organization units of it; record jurisdiction on every Job Site, because permits, operator certification, and inspection rules follow it.

### Fleet and Configurations

Keeps the fleet: each crane, the manufacturer's model behind it, the components that can be fitted, and the configurations that decide which load chart applies. Whether a crane is free on a date is derived, never set by hand.

Business functions: Maintain Equipment and Assets; Manage Inventory; Manage Availability.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Crane Asset | Simple | The individual fleet unit, identified by fleet and serial number, that is reserved, released for service, put on rent, and maintained. Its status records condition and custody only; whether it is free on a date is derived from its reservations. | [Equipment](../model/subjects/resource/equipment-model/equipment.md) |
| Asset Availability | Simple | Derived for each crane and date from its working calendar, confirmed reservations, and out-of-service periods; never set by hand as a crane status. | [Availability](../model/subjects/resource/resource/availability.md) |
| Equipment Model | Standard | The manufacturer's model holds the load charts, configurations, and transport data used to select a crane before a specific unit is chosen; quotes and lines are often booked against a model or capacity class. | [Equipment Model](../model/subjects/resource/equipment-model/equipment-model.md) |
| Equipment Component | Standard | Boom inserts, jibs, counterweight slabs, man baskets, and rigging gear tracked individually, because a missing or uncertified component blocks a configuration and is charged when not returned. | [Equipment Component](../model/subjects/resource/equipment-model/equipment-component.md) |
| Crane Configuration | Standard | Boom length, jib, counterweight, reeving, and outrigger setup decide which load chart applies; the configuration the plan specifies must be the one inspected and released on site. | [Equipment Configuration](../model/subjects/resource/equipment-model/equipment-configuration.md) |
| Equipment Compatibility | Standard | Which components, attachments, and counterweight sets may be fitted to which models; it stops a configuration being planned with parts the manufacturer does not allow. | [Equipment Compatibility](../model/subjects/resource/equipment-model/equipment-compatibility.md) |

Relationships: a Crane Configuration is defined for one Equipment Model, is assembled on at most one Crane Asset (M:0..1), and contains Equipment Components (M:M).

Lifecycles:

- Crane Asset, custody and location: In Yard → In Transit → On Site → Return Transit → In Yard; Transferred (to another branch); Retired.
- Crane Asset, condition: Serviceable → Inspection Due → Out of Service (blocking finding, maintenance, incident) → Serviceable after a new [Release for Service](../model/subjects/case/decision/release-for-service.md); Quarantined (held for investigation); Retired.
- The two dimensions are independent, and neither is "Reserved". Whether a crane is free on a date is derived from its confirmed reservations, its working calendar, and its out-of-service periods ([Reservation rule 4](../model/subjects/scheduling/reservation/reservation.md#integrity-rules)), because one crane holds many future reservations at once.

Candidate use cases: Publish Utilization and Safety Measures.

Questions:

1. Which crane and lifting-equipment categories, attachments, rigging, transport units, and accessories are in scope? **Default:** mobile cranes (all-terrain, rough-terrain, truck-mounted, crawler) with their counterweight, boom, and mat trucks; add tower cranes only with their erection, climbing, and monthly-rate model.
2. How are capacity charts, deductions, configurations, component compatibility, and manufacturer information governed? **Default:** the manufacturer's charts per Equipment Model and configuration are the only source; charts are read at the next longer radius and boom length, never interpolated upward.
3. Which fleet-utilization, safety, commercial, maintenance, customer, and project-performance measures are required? **Default:** time utilization (days on rent ÷ days available) and dollar utilization (rental revenue ÷ fleet cost) per crane class and branch, plus incidents per hours worked and invoice disputes per invoice.

### Quotes and Rental Agreements

Prices a lift or rental from the rate card, and turns the accepted quote into the contract that fixes the service model, the rates, the insurance, and who is responsible for what.

Business functions: Manage Contracts and Agreements.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Rental Offering | Simple | What the provider sells: a crane class under a service model (bare, operated, managed lift) with what is included (operator, rigging crew, permits). It is what a quote line and a rental line name. | [Offering](../model/subjects/product/offering/offering.md) |
| Rate Card | Simple | The published hourly, daily, weekly, and 4-week rates, minimums, and one-time charges per crane class and branch; quotes start from it and executed agreements copy its rates. | [Price List](../model/subjects/product/offering/price-list.md) |
| Quote | Simple | The priced proposal for a lift or rental, with its assumptions (ground, access, hours, weather) and exclusions; when the customer accepts it, its lines and rates become the Rental Agreement. | [Quote](../model/subjects/request/quote/quote.md) |
| Quote Line | Simple | One crane, attachment, crew, transport, or one-time charge on the quote; each time-rental quote line becomes a Rental Line on acceptance. | [Quote Line](../model/subjects/request/quote/quote-line.md) |
| Rental Agreement | Simple | The contract that fixes the service model, the responsibility split (lift planning, rigging, ground, permits), insurance, rates, and off-hire terms. A hire-in agreement with another rental company is a cross-hire. | [Rental Agreement](../model/subjects/agreement/agreement/rental-agreement.md) |
| Rental Rate | Simple | The agreed basis for charging a line: rate per hour, day, week, or 4 weeks, minimum call, included shift hours, overtime multipliers, travel basis, and one-time charges such as mobilization and assembly. | [Rental Rate](../model/subjects/agreement/agreement/rental-rate.md) |
| Certificate of Insurance | Simple | Required before a bare-rental line goes on rent unless the customer buys the damage waiver; its expiry is checked against the line's planned off-rent date. | [Evidence](../model/subjects/document/evidence/evidence.md) |
| Change Order | Standard | Records a customer-requested change of crane, period, scope, or rate with its price and approval; it amends the agreement and may require a new Lift Plan version. | [Change Request](../model/subjects/request/order/change-request.md) |
| Master Service Agreement | Enterprise | The framework with a large customer (rates, insurance, liability caps, payment terms) under which each rental is issued as its own Rental Agreement referencing it. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |

The Rental Line of the agreement is described under [On Rent and Off Rent](#on-rent-and-off-rent), and the Job Order under [Job Planning and Compliance](#job-planning-and-compliance).

Relationships: a Quote contains Quote Lines (1:M). An accepted Quote establishes at most one Rental Agreement (1:0..1) and Job Orders (1:M). A Rental Agreement governs Job Orders (1:M), contains Rental Lines (1:M), and requires Certificates of Insurance (1:0..M). A Rental Line is charged by Rental Rates (1:M).

Lifecycles:

- Quote: Draft → Reviewed → Issued → Accepted → Converted. Exception outcomes: Revised; Rejected; Expired; Withdrawn; Superseded. An accepted version is never changed; see [Quote](../model/subjects/request/quote/quote.md#integrity-rules).
- [Rental Agreement](../model/subjects/agreement/agreement/rental-agreement.md#lifecycle): Draft → Executed → Active → Completed → Closed.

Rules:

- A Quote must identify assumptions, exclusions, validity period, configuration basis, included services, rates, and responsibility boundaries. Accepting it fixes the rates on the [Rental Agreement](../model/subjects/agreement/agreement/rental-agreement.md#integrity-rules) (rule 2) and the responsibility split (rule 5).

Events: Quote Issued, Revised, Accepted, Rejected, or Expired. Agreement Executed, Amended, or Cancelled. Cross-Hire Agreed with a supplier.

Use cases: [Build and Accept Rental Quote](../model/subjects/agreement/use-cases/build-and-accept-rental-quote.md). Candidates: Build Quote; Apply Rate Card; Review Credit; Accept Quote; Execute Agreement; Approve Change Order; Cross-Hire Equipment.

Questions:

1. Which service models are offered: bare rental, operated rental, managed lift (contract lift), taxi crane, tower crane, long-term rental, or consultation? **Default:** bare and operated rental — they cover most crane-rental businesses; add managed lift only when the company plans and supervises lifts itself, because that moves lift-planning responsibility to it.
2. Who is responsible for site access, ground bearing, underground services, power lines, traffic control, permits, rigging, and exclusion zones? **Default:** the customer as controlling contractor, for site and ground (as OSHA 1926.1402 places it), with each responsibility named on the Rental Agreement; under a managed lift the provider takes planning and rigging.
3. Which customer contracts, rate cards, minimums, overtime, standby, fuel, transport, permit, engineering, damage, and cancellation charges apply? **Default:** operated cranes hourly with a 4-hour minimum call, portal-to-portal travel, and overtime at 1.5× after 8 hours and 2× on Sundays and holidays; bare rental daily, weekly, and 4-week with capping and a single-shift allowance (8 h/day, 40 h/week); mobilization, assembly, and dismantle as one-time charges; cancellation inside 24 hours of dispatch charged at the minimum call plus costs incurred.
4. Does the company cross-hire, and how are cross-hired cranes controlled? **Default:** yes, when its own fleet cannot cover a confirmed booking; the cross-hire is a hire-in Rental Agreement linked line to line with the customer's line, called off the same day, and the supplier's inspection evidence is required before the crane goes on rent to the customer.
5. For bare rental, what must the customer provide before the crane goes on rent? **Default:** a certificate of insurance covering physical damage to the crane and liability, naming the provider, valid through the planned off-rent date, or else a damage waiver charged at a percentage of rent; and the names of its operators with confirmation of their certification.

### Reservation, Crew, and Dispatch

Holds cranes, components, and support units for the job, assigns named and qualified people to it, and plans the truck loads and road moves that bring everything to site in assembly order.

Business functions: Schedule Resources; Assign and Coordinate Work; Manage Availability.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Reservation | Simple | Holds a crane or component for a job, tentatively against a quote and firmly against an executed agreement, for the whole period it is away from the fleet including travel and assembly. | [Reservation](../model/subjects/scheduling/reservation/reservation.md) |
| Dispatch Plan | Simple | The coordinated sequence of crane moves, support trucks, drivers, crews, escorts, routes, and timing. The day's sequence of crane moves, counterweight and boom trucks, escorts, and crews; large cranes need several coordinated loads arriving in assembly order. | Not in the model. Specializes [Schedule](../model/subjects/scheduling/appointment/schedule.md) |
| Resource Requirement | Standard | What the job needs (a crane of a capacity class, a configuration, a counterweight truck, a certified operator) for which dates; reservations and substitutions are judged against it, not against the unit first chosen. | [Requirement](../model/subjects/scheduling/demand/requirement.md) |
| Qualification | Standard | Operator certification (by crane type and capacity), rigger and signal-person qualification, and inspector competence, each checked for the work date before a crew assignment is confirmed. | [Qualification](../model/subjects/workforce/worker/qualification.md) |
| Crew Assignment | Standard | Puts a named operator, oiler, rigger, or signal person on a job for a shift; confirmation checks qualification for the crane type and capacity and labor-agreement limits on hours. | [Assignment](../model/subjects/work/work-effort/assignment.md) |
| Transport Movement | Standard | Each truck load or crane road move, with its permit and route; the movements out and back are the evidence for mobilization and demobilization charges. | [Shipment](../model/subjects/fulfillment/fulfillment/shipment.md) |
| Fleet Transfer | Enterprise | A movement of an Asset between branches that changes its home branch without a customer. Moving a crane between branches changes its home branch and the availability each branch sees, without a customer or rental line. | Not in the model. Specializes [Shipment](../model/subjects/fulfillment/fulfillment/shipment.md) |

Relationships: a Job Order has Resource Requirements (1:M), each fulfilled by Reservations (1:M). A Reservation allocates one Resource (crane, component, support unit). A Job Order has Crew Assignments (1:M). A Dispatch Plan contains Transport Movements (1:M), which carry Crane Assets (M:M) and Equipment Components (M:M).

Lifecycles:

- [Reservation](../model/subjects/scheduling/reservation/reservation.md#lifecycle): Tentative → Confirmed → In Use → Released, with Expired, Cancelled, and Substituted.

Rules:

- Reserved Assets and Components must be compatible and free of conflicting confirmed reservations for the required period, including travel, assembly, and dismantling ([Reservation rules 1, 2, and 5](../model/subjects/scheduling/reservation/reservation.md#integrity-rules)).
- Every operational Person must have verified qualifications for the assigned role, crane type and capacity, employer, jurisdiction, and work date. For bare rental the customer confirms its operators' certification ([Rental Agreement rule 4](../model/subjects/agreement/agreement/rental-agreement.md#integrity-rules)).
- Substituted Equipment or personnel must pass the same suitability, compatibility, qualification, planning, notification, and approval checks as the original reservation ([Reservation rule 6](../model/subjects/scheduling/reservation/reservation.md#integrity-rules); [Rental Line rule 7](../model/subjects/agreement/agreement/rental-agreement-line.md#integrity-rules)).

Events: Asset Reserved, Substituted, or Dispatched. Crew Assigned, Reassigned, Checked In, or Released. Qualification Verified or Expired.

Use cases: [Reserve Crane and Crew](../model/subjects/scheduling/use-cases/reserve-crane-and-crew.md). Candidates: Reserve Crane; Reserve Components; Assign Crew; Resolve Conflict; Approve Substitution; Verify Qualification; Build Dispatch Plan; Plan Route; Dispatch Asset; Transfer Fleet Asset.

Questions:

1. Which personnel roles, credentials, competencies, medical requirements, and supervision rules must be verified? **Default:** operator certification for the crane's type and capacity, rigger and signal-person qualification, and a competent person for shift inspections, each checked for the work date at crew assignment.
2. How are fleet availability, tentative reservations, conflicts, substitutions, extensions, and branch transfers handled? **Default:** tentative holds may overlap; a confirmed reservation may not overlap another confirmed one for the same crane; availability is derived from reservations and out-of-service periods; a substitute must meet the same requirement.
3. Which transport, route survey, oversize permit, escort, loading, sequencing, and delivery constraints apply? **Default:** an oversize or overweight permit and route for each road move of a crane or load above the legal limits; dispatch is refused for a movement whose permit does not cover its date.
4. Which subcontracted equipment, labor, transport, engineering, inspection, or permit services are used? **Default:** transport and escorts, engineering for engineered lifts, and third-party annual inspection or certification; each is a supplier agreement whose cost is traced to the job.

### Delivery, Setup, and Release

Delivers the crane to site, assembles and configures it, inspects it, and records the decision that it may be used. No line goes on rent and no lift starts without a current release.

Business functions: Deliver Services; Inspect and Verify Results.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Delivery | Simple | The signed delivery ticket records arrival time and condition at the site; for bare rental it is the evidence that starts the rent. | [Delivery](../model/subjects/fulfillment/fulfillment/delivery.md) |
| Release for Service | Simple | The recorded decision that this crane, in this configuration, may be used until a stated time; a rental line cannot go on rent and a lift cannot start without a current one. | [Release for Service](../model/subjects/case/decision/release-for-service.md) |
| Setup Activity | Standard | Rigging up, assembly, counterweighting, and outrigger setup, with times that are charged as assembly and with the post-assembly inspection that must follow before use. | [Work Effort](../model/subjects/work/work-effort/work-effort.md) |
| Inspection | Simple | Shift, monthly, annual, post-assembly, and return inspections each have their own cadence and inspector competence; their currency decides whether the crane can be released. | [Inspection](../model/subjects/quality/quality-plan/inspection.md) |
| Inspection Finding | Standard | Each defect is classed as blocking or not; a blocking finding withdraws the crane's release until it is repaired and re-inspected. | [Inspection Finding](../model/subjects/quality/quality-plan/inspection-finding.md) |

Relationships: a Delivery completes one Transport Movement (M:1). A Job Order has Setup Activities (1:M). A Crane Asset receives Inspections (1:M), and so does a Setup Activity (1:M). An Inspection contains Inspection Findings (1:M). A Release for Service applies to one Crane Asset and one Crane Configuration, and relies on Inspections (M:M).

Lifecycles:

- [Release for Service](../model/subjects/case/decision/release-for-service.md#lifecycle): Requested → Released → Expired, with Restricted, Refused, and Withdrawn.

Rules:

- Equipment cannot be released for service, put on rent, or used while a blocking Inspection Finding, a past-due inspection, an expired certification, or an unreleased configuration exists ([Release for Service rules 1–4](../model/subjects/case/decision/release-for-service.md#integrity-rules); [Rental Line rule 1](../model/subjects/agreement/agreement/rental-agreement-line.md#integrity-rules)).

Events: Asset Delivered. Setup Started or Completed. Inspection Completed; Finding Opened or Resolved. Equipment Released for Service, Restricted, or Withdrawn.

Use cases: [Release Equipment for Service](../model/subjects/case/use-cases/release-equipment-for-service.md). Candidates: Record Delivery; Complete Setup; Perform Inspection; Release Equipment.

Questions:

1. Which inspections are required daily, per shift, after assembly, periodically, after repair, or before release? **Default:** the OSHA 1926.1412 program: shift, monthly, annual, post-assembly, and after repair or adjustment, with wire rope on the same cadence; load test after repair of load-bearing parts or where the jurisdiction requires annual certification (see [Release for Service](../model/subjects/case/decision/release-for-service.md)).

### On Rent and Off Rent

Runs each rental line: puts it on rent, exchanges the unit or suspends rent on a breakdown, records hours and fuel, and takes it off rent when the customer calls it off. The line, not the job, carries rent.

Business functions: Manage Contracts and Agreements; Deliver Services.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Rental Line | Simple | One crane or support unit on the contract with its on-rent and off-rent times, its off-hire reference, and the unit assigned; rent is calculated and billed per line. | [Rental Agreement Line](../model/subjects/agreement/agreement/rental-agreement-line.md) |
| Equipment Usage Record | Simple | Hour-meter readings and operator time tickets that separate operating from standby hours; they are the evidence for overtime on bare rentals and for hours on operated ones, and drive service intervals. | [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) |
| Fuel or Consumable Record | Standard | Fuel, lubricant, power, or wear items supplied or used, or the fuel level at delivery and return. Fuel delivered to site or the fuel level at return, charged at the agreed fuel rate when the crane comes back below the level it left with. | Not in the model. Specializes [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) |

Relationships: a Rental Line rents at most one Crane Asset at a time (M:0..1), and may be supplied by one cross-hire Rental Line (0..1:0..1). A Crane Asset produces Equipment Usage Records (1:M).

Lifecycles:

- [Rental Line](../model/subjects/agreement/agreement/rental-agreement-line.md#lifecycle): Booked → On Rent → Called Off → Off Rent → Closed, with Suspended for breakdowns and exchange of unit within On Rent.

Rules:

- Cross-hired equipment is controlled line to line with the customer's rental line and called off with the supplier when the customer calls it off ([Rental Line rule 8](../model/subjects/agreement/agreement/rental-agreement-line.md#integrity-rules); [Rental Agreement rule 8](../model/subjects/agreement/agreement/rental-agreement.md#integrity-rules)).

Events: Line On Rent. Unit Exchanged; Rent Suspended or Resumed (breakdown). Line Called Off (off-hire reference issued). Line Off Rent. Usage or Fuel Recorded.

Use cases: [Record On-Rent and Off-Rent](../model/subjects/agreement/use-cases/record-on-rent-and-off-rent.md). Candidates: Put Line on Rent; Exchange Unit; Record Breakdown; Call Off Rental; Take Line off Rent; Record Usage.

Questions:

1. When does a line go on rent and when does it come off? **Default:** bare rental goes on rent at delivery and off rent at the customer's off-hire notice, provided the crane can be collected; operated rental is charged portal to portal per call. The provider issues an off-hire reference for every call-off.
2. How are long-duration rentals, maintenance access, meter readings, consumables, and replacement equipment managed? **Default:** a 28-day billing cycle from on-rent, hour-meter readings at least weekly, scheduled service by hours with the customer granting access, and a breakdown suspending rent until the unit is repaired or exchanged.
3. Which external systems are authoritative for customers, fleet, telematics, scheduling, qualifications, maintenance, accounting, weather, mapping, permits, and documents? **Default:** one system of record per concept, recorded as a [System of Record Assignment](../model/subjects/information/system/system-of-record-assignment.md); telematics readings are sourced assertions, checked against the hour meter before they are charged.

### Return and Maintenance

Dismantles the crane, brings it back to the yard, counts its components, compares its condition with delivery, and repairs and services it until it can be released again.

Business functions: Maintain Equipment and Assets; Inspect and Verify Results; Manage Inventory.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Return | Simple | The crane's arrival back at the yard with its components counted and its return inspection; missing components and damage found here are charged to the line. | [Return](../model/subjects/fulfillment/return/return.md) |
| Teardown Activity | Standard | Dismantling and loading out, charged as dismantle; rent usually stops at call-off, so teardown time is charged under its own rate rather than as rent. | [Work Effort](../model/subjects/work/work-effort/work-effort.md) |
| Damage Report | Standard | Damage found at return or on site, compared with the delivery condition; responsibility decides whether it is charged to the customer, claimed under the damage waiver, or absorbed. | [Incident](../model/subjects/case/case/incident.md) |
| Maintenance Work Order | Standard | Repairs and scheduled services (by hours or calendar) that take a crane out of service; it closes only with the inspection evidence needed for a new release. | [Work Order](../model/subjects/work/work-effort/work-order.md) |

Relationships: a Job Order concludes with Teardown Activities (1:M) and Returns (1:M). A Return may produce Damage Reports (1:M) and Maintenance Work Orders (1:M).

Lifecycles:

- Maintenance Work Order: Open → Assessed → Planned → In Progress → Verification → Released → Closed. Exception outcomes: Waiting for Parts; Deferred; Outsourced; Asset Retired. It closes only with the inspection evidence a new Release for Service relies on.

Rules:

- Return condition is compared with delivery condition; damage responsibility and charges require evidence, review, and contractual basis. For bare rental, damage is recovered under the customer's insurance or the damage waiver ([Rental Agreement rule 3](../model/subjects/agreement/agreement/rental-agreement.md#integrity-rules)).
- An Asset with a blocking defect or due mandatory maintenance cannot return to service until a new Release for Service is granted.

Events: Teardown Completed. Asset Returned or Released. Damage Detected. Maintenance Work Order Opened or Closed.

Candidate use cases: Complete Teardown; Return Equipment; Reconcile Components; Record Damage; Release Asset; Open Work Order; Repair Asset; Verify Maintenance; Return Asset to Service.

### Billing and Payment

Turns rent periods, signed time tickets, and one-time charges into charge events, invoices them per billing period and job, collects payment, and settles disputes by credit.

Business functions: Bill and Invoice.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Charge Event | Simple | Each rent period, overtime, travel, mobilization, assembly, standby, fuel, damage, or cancellation charge, with the rate and the evidence it came from. | [Charge](../model/subjects/finance/invoice/charge.md) |
| Invoice | Simple | Issued per billing period (weekly, 28-day cycle, or at off-rent) and per job; customers often require their purchase order and signed tickets on it. | [Invoice](../model/subjects/finance/invoice/invoice.md) |
| Invoice Line | Simple | One line per charge type and rental line for the period, so the customer can match it to the tickets; it traces to the Charge Events it bills. | [Invoice Line](../model/subjects/finance/invoice/invoice-line.md) |
| Payment | Simple | Customer payments, often against several invoices, and deposits taken from cash customers before a bare rental goes on rent. | [Payment](../model/subjects/finance/payment/payment.md) |
| Timesheet | Standard | The operator's signed time ticket for the shift, often countersigned by the customer on site; it is the evidence for hourly, overtime, and travel charges on operated rentals and for payroll. | [Timesheet](../model/subjects/workforce/time-entry/timesheet.md) |
| Commercial Dispute | Standard | Most disputes are about hours, standby, minimums, and damage; a dispute holds collection of the disputed lines only, and is settled by a credit, never by editing the invoice. | [Dispute](../model/subjects/case/case/dispute.md) |

Relationships: a Rental Line produces Charge Events (1:M), and so does a Job Order (1:M). An Invoice contains Invoice Lines (1:M), each derived from Charge Events (M:M). An Invoice receives Payments (M:M through allocation).

Rules:

- Rent, standby, labor, travel, overtime, fuel, transport, and damage charges must trace to evidence and to the Rental Rate they apply: on-rent and off-rent times ([Rental Line rules 3–6](../model/subjects/agreement/agreement/rental-agreement-line.md#integrity-rules)), minimums, capping, overtime, standby, and one-time charges ([Rental Rate rules 2–7](../model/subjects/agreement/agreement/rental-rate.md#integrity-rules)).
- Every Invoice Line must trace to approved Charge Events, rates, quantities, taxes, and Agreement or Change Order terms; a billing period is never billed twice ([Rental Line rule 9](../model/subjects/agreement/agreement/rental-agreement-line.md#integrity-rules)).

Events: Labor or Charge Event Recorded. Invoice Issued, Disputed, Adjusted, or Paid.

Use cases: [Invoice Rental Charges](../model/subjects/agreement/use-cases/invoice-rental-charges.md). Candidates: Approve Timesheet; Create Charge Events; Generate Invoice; Resolve Dispute; Allocate Payment.

Questions:

1. How are setup, operating, standby, delay, breakdown, teardown, and return times captured and approved? **Default:** the operator's time ticket per shift, signed by the customer's representative on site, with hour-meter readings at start and end; breakdown time is recorded separately and not charged.

### Lift Requests and Assessment

Receives the customer's request for a lift or rental, qualifies it, assesses the load and the site, classifies the lift, and selects the equipment and configuration that can make it.

Business functions: Receive and Evaluate Requests; Manage Service Requests.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Lift Request | Standard | The intake record for a rental or lift: who, where, when, what is to be lifted, and which service model is wanted. It is qualified (enough load and site information, customer credit) before anyone surveys the site or quotes. | [Service Request](../model/subjects/request/request/service-request.md) |
| Load Requirement | Standard | An object or material to be lifted, with weight and its source, dimensions, centre of gravity, lift points, and pick and set locations. Each load to be moved, with its weight, its weight source, dimensions, centre of gravity, and pick and set points; whether the weight is verified or only declared changes the lift's classification. | Not in the model. Specializes [Requirement](../model/subjects/scheduling/demand/requirement.md) |
| Lift Condition | Standard | An operating or environmental condition relevant to planning and execution, such as night work, live plant, public access, or power-line proximity. Conditions such as night work, live plant, public access, or proximity to power lines that change the classification and controls of a lift. | Not in the model. Specializes [Constraint](../model/subjects/scheduling/demand/constraint.md) |
| Site Survey | Standard | Done before quoting a lift at a site the provider does not know, or before any critical lift; it supplies the allowable ground bearing pressure, power-line distances, and access limits the plan is checked against. | [Site Assessment](../model/subjects/location/site/site-assessment.md) |
| Site Access Constraint | Standard | A width, height, weight, turning, time-window, or overhead limit on reaching or working in the site, affecting equipment choice, delivery, setup, movement, or removal. Width, height, weight, and turning limits on the route into the site rule out cranes and transport combinations before any capacity check, so they are captured with the request or survey. | Not in the model. Specializes [Constraint](../model/subjects/scheduling/demand/constraint.md) |
| Ground Condition | Standard | Evidence about the surface and subsurface supporting crane setup or travel: allowable bearing pressure, fill, voids, buried services, slope. The allowable bearing pressure, and any voids, backfill, or buried services under the setup area, decide the mats or engineered support the Lift Plan must specify. | Not in the model. Extends [Site Assessment](../model/subjects/location/site/site-assessment.md) |
| Lift Classification | Standard | Standard, critical, or engineered: the class decides the approvals and documents the Lift Plan needs. The default criteria (for example more than 75% of rated capacity, multi-crane, personnel lifts, power-line proximity) are on the [Lift Plan](../model/subjects/document/controlled-document/lift-plan.md#integrity-rules) page. | [Classification](../model/subjects/classification/classification/classification.md) |

Relationships: a Lift Request concerns one Job Site (M:1), contains Load Requirements (1:M), receives Site Surveys (1:M), and produces Quotes (1:M).

Lifecycles:

- Lift Request: Draft → Submitted → Qualified → Assessed → Quoted → Accepted. Exception outcomes: More Information Required; Declined; Withdrawn; Expired. A request is Qualified only when it names the customer, site, period, service model, and enough load information to select a crane class, and the customer passes credit review.

Rules:

- A Lift Request must identify the Customer, Job Site, requested period, service model, and sufficient load and movement information before equipment is committed.
- Customer-supplied load, site, access, ground, utility, and schedule information must retain source and verification status ([Site Survey rule 3](../model/subjects/location/site/site-assessment.md#integrity-rules); [Lift Plan rule 4](../model/subjects/document/controlled-document/lift-plan.md#integrity-rules)).
- Equipment selection must trace to the verified Load Requirement, required radius and height, configuration, capacity evidence, deductions, site conditions, and applicable planning rules ([Lift Plan rules 3 and 5](../model/subjects/document/controlled-document/lift-plan.md#integrity-rules)).

Events: Lift Request Submitted, Qualified, Declined, or Withdrawn. Site Survey Scheduled or Completed. Load Information Verified. Lift Classified. Equipment Configuration Proposed or Approved.

Use cases: [Submit Lift Request](../model/subjects/scheduling/use-cases/submit-lift-request.md). Candidates: Qualify Opportunity; Capture Site and Load Requirements; Conduct Site Survey; Classify Lift; Evaluate Ground and Access; Select Equipment Configuration.

Questions:

1. How are load weight, center of gravity, dimensions, lift points, pick/set locations, radius, height, and path verified? **Default:** the customer declares them on the request; the planner records the weight source, and an unverified weight is planned with a 10% contingency and makes the lift critical.
2. Which Lift Classifications exist, and what planning, engineering, review, and approval does each require? **Default:** standard and critical, using the criteria on the [Lift Plan](../model/subjects/document/controlled-document/lift-plan.md#integrity-rules) page (over 75% of rated capacity, multi-crane, personnel, power lines, over occupied areas, unverified weight); add an engineered class when lifts above 90% or engineered ground support occur.

### Job Planning and Compliance

Opens the operational order for the job, plans the lift in a controlled and versioned Lift Plan, obtains the approvals and permits the lift's classification requires, and decides whether the job is ready to dispatch and to lift.

Business functions: Initiate Work.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Job Order | Standard | The operational order for one job: it carries the resource requirements, crew, lift plan, and activities, while the Rental Agreement carries the commercial terms. | [Work Order](../model/subjects/work/work-effort/work-order.md) |
| Lift Plan | Standard | The controlled, versioned plan that shows a lift is within the crane's chart, the ground's bearing capacity, the wind limit, and power-line clearances, and names who directs it. No lift starts without a released version. | [Lift Plan](../model/subjects/document/controlled-document/lift-plan.md) |
| Lift Plan Item | Standard | One pick of a multi-lift plan, with its load, radius, and set point. The individual picks of a multi-lift plan (each load, radius, and set point) so each can be checked against the chart and recorded when done. | Not in the model. Part of [Lift Plan](../model/subjects/document/controlled-document/lift-plan.md) |
| Capacity Evidence | Standard | The load-chart extract and calculation supporting a configuration's suitability for a lift. The load-chart extract and calculation (capacity at radius, deductions, percent of capacity) that show the chosen configuration can make the lift; it is attached to the Lift Plan version. | Not in the model. Specializes [Evidence](../model/subjects/document/evidence/evidence.md) |
| Permit | Standard | Road-closure, oversize-transport, airspace, and site work permits each govern a stage (transport, setup, lift) and have dates and conditions the dispatch and lift must respect. | [Permit](../model/subjects/case/decision/permit.md) |
| Planning Requirement | Standard | A document, decision, review, resource, or approval the lift classification requires before a job stage. The checklist the lift classification generates (survey, plan approvals, permits, engineering) that must be complete before dispatch or before the lift. | Not in the model. Specializes [Requirement](../model/subjects/scheduling/demand/requirement.md) |
| Readiness Review | Standard | The go/no-go decision before dispatch or before the lift, recorded with outstanding items and who accepted any waiver. | [Decision](../model/subjects/case/decision/decision.md) |
| Rigging Plan | Enterprise | Rigging gear, arrangement, rated loads, sling angles, connection points, and inspection requirements. The slings, shackles, spreader beams, and their rated loads and angles; for critical lifts it is reviewed with the Lift Plan and its gear is inspected before use. | Not in the model. Specializes [Controlled Document](../model/subjects/document/controlled-document/controlled-document.md) |

Relationships: a Job Order has Lift Plans (1:M versions). A Lift Plan is classified as one Lift Classification (M:1), relies on at most one Site Survey (M:0..1), references Load Requirements (M:M), specifies Crane Configurations (1:M), and is supported by Capacity Evidence (1:M).

Lifecycles:

- Job Order: Proposed → Planning → Ready for Dispatch → Mobilizing → On Site → In Service → Demobilizing → Completed → Closed. Exception outcomes: On Hold; Cancelled; Suspended; Terminated. The job's status is the operational stage only; commercial state is on the rental lines and safety state on the lift plan and release.
- [Lift Plan](../model/subjects/document/controlled-document/lift-plan.md#lifecycle): Draft → In Review → Approved → Released → Completed, with Suspended when conditions leave the plan's limits and Superseded when a material change creates a new version.

Rules:

- A Job Order cannot become ready for dispatch until required commercial approval, resource reservations, planning requirements, and credit conditions are satisfied or explicitly waived by authority ([Rental Agreement rules 1 and 6](../model/subjects/agreement/agreement/rental-agreement.md#integrity-rules)).
- The released Lift Plan version must identify load, equipment, configuration, position, radius, rigging, ground support, roles, communications, limits, and the approvals its classification requires ([Lift Plan rules 1–2, 6–7](../model/subjects/document/controlled-document/lift-plan.md#integrity-rules)).
- Permit, engineering, route, traffic, utility, and site-control requirements must be satisfied before the stage they govern.
- A material change to load, radius, configuration, rigging, ground, crane unit, or crew roles creates a new Lift Plan version and re-approval ([Lift Plan rules 8–9](../model/subjects/document/controlled-document/lift-plan.md#integrity-rules)).

Events: Job Order Released. Lift Plan Submitted, Approved, Released, Revised, or Suspended. Permit Requested, Issued, Expired, or Revoked.

Use cases: [Approve Lift Plan](../model/subjects/document/use-cases/approve-lift-plan.md). Candidates: Create Lift Plan; Create Rigging Plan; Request Engineering Review; Obtain Plan Approval; Amend Lift Plan; Obtain Permit; Verify Certification; Complete Readiness Review; Audit Evidence.

Questions:

1. Which records must remain immutable and for how long? **Default:** released lift plans, inspections, release decisions, time tickets, and incident records are never edited, only superseded; keep inspection records at least as long as the jurisdiction requires (for OSHA monthly inspections 3 months, annual inspections 12 months) and commercial records as long as tax law requires.

### Lift Execution

Briefs the crew, performs each lift under the released plan, and records what happened: observations, delays, standby, stops, and incidents.

Business functions: Deliver Services.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Pre-Lift Meeting | Standard | The recorded briefing on plan version, roles, communications, hazards, controls, and stop-work authority. The recorded briefing on the day: plan version, roles, signals, exclusion zone, and stop-work authority, attended and signed by the crew; it is the last step before the plan is released. | Not in the model. Specializes [Work Effort](../model/subjects/work/work-effort/work-effort.md) |
| Lift Activity | Standard | Each lift or series of picks as performed, recording the plan version followed, crane and configuration, actual times, and outcome; it is the safety record and supports the time charged. | [Work Effort](../model/subjects/work/work-effort/work-effort.md) |
| Operational Observation | Standard | A measured or observed condition during setup or lifting: wind speed, load-moment indicator reading, ground movement. Wind readings, load-moment indicator alarms, and ground movement recorded during setup and lifts; a reading beyond a plan limit stops the work. | Not in the model. Specializes [Measurement](../model/subjects/measurement/measure/measurement.md) |
| Operational Delay | Standard | A period in which planned work could not proceed, with its cause and the party responsible. Time the crane could not work, with its cause; the cause (customer, site, weather, provider) decides whether the time is charged as standby or not at all. | Not in the model. Specializes [Business Event](../model/subjects/work/status-type/business-event.md) |
| Standby Period | Standard | Time committed equipment or crew are available on site but not working, chargeable under the Rental Rate's standby rule. Crane and crew on site and ready but held by the customer, site, or weather; charged at the standby rate when the agreement has one. | Not in the model. Specializes [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) |
| Stop-Work Event | Standard | A controlled halt for safety, condition, weather, or plan deviation, with the authorized restart. Anyone on the lift may stop it; the event records who, why, and who authorized the restart once the condition was corrected. | Not in the model. Specializes [Business Event](../model/subjects/work/status-type/business-event.md) |
| Incident | Standard | Injuries, dropped loads, contact with power lines, overloads, and near misses; an incident withdraws the crane's release and may require notifying the authority within hours. | [Incident](../model/subjects/case/case/incident.md) |

Relationships: a Job Order contains Lift Activities (1:M). A Lift Activity follows one Lift Plan Version, uses one Crane Asset and one Crane Configuration, and records Operational Observations (1:M). A Job Order records Operational Delays (1:M), Standby Periods (1:M), Stop-Work Events (1:M), and Incidents (1:M).

Lifecycles:

- Lift Activity: Planned → Briefed → Ready → In Progress → Load Placed → Completed. Exception outcomes: Delayed; Stopped; Aborted; Incident; Replanned. A lift may not move to In Progress without a released Lift Plan version and a current Release for Service for the crane and configuration it uses.

Rules:

- The actual Crane Configuration must be the one the released Lift Plan specifies and the Release for Service covers before execution.
- Stop-work authority is available to designated participants; resumption must record corrected conditions and authorized release.
- Lift Activities preserve actual start/end times, Asset, configuration, responsible roles, observations, delays, outcome, and Plan version.

Events: Pre-Lift Meeting Completed. Lift Started, Stopped, Resumed, Completed, or Aborted. Weather Hold, Delay, Standby, Breakdown, or Incident Recorded.

Candidate use cases: Conduct Pre-Lift Meeting; Start Lift; Record Observations; Stop or Resume Work; Complete Lift; Record Delay or Standby; Record Incident.

Questions:

1. Which weather, wind, visibility, ground, equipment, or site thresholds cause warning, hold, or stop-work? **Default:** the manufacturer's maximum wind speed for the configuration, as recorded on the Lift Plan, is the stop limit, with a warning at 80% of it; lightning within the site's stated distance stops all lifts.
2. How are incidents, near misses, damage, claims, commercial disputes, and regulatory notifications managed? **Default:** every incident withdraws the crane's release until re-inspected; reportable injuries are notified within the jurisdiction's deadline; damage is compared with the delivery condition before it is charged.

## Rules across capabilities

- Each concept has its own lifecycle; none is driven by the Job Order's status.
- Delivery, setup, inspection, release for service, on-rent, and Lift execution are independent milestones with separate evidence.
- Signed plans, inspections, logs, tickets, and incident evidence are immutable; corrections use attributed amendments or superseding versions ([Controlled Document rule 2](../model/subjects/document/controlled-document/controlled-document.md#integrity-rules); [Decision rule 2](../model/subjects/case/decision/decision.md#integrity-rules)).
- Operational and personal information access is governed by role, purpose, contract, jurisdiction, and minimum-necessary scope.

The rules that govern one concept are on its page: [Rental Agreement](../model/subjects/agreement/agreement/rental-agreement.md#integrity-rules), [Rental Line](../model/subjects/agreement/agreement/rental-agreement-line.md#integrity-rules), [Rental Rate](../model/subjects/agreement/agreement/rental-rate.md#integrity-rules), [Lift Plan](../model/subjects/document/controlled-document/lift-plan.md#integrity-rules), [Release for Service](../model/subjects/case/decision/release-for-service.md#integrity-rules), [Reservation](../model/subjects/scheduling/reservation/reservation.md#integrity-rules), [Site Survey](../model/subjects/location/site/site-assessment.md#integrity-rules), [Incident](../model/subjects/case/case/incident.md#integrity-rules), and [Equipment Usage Record](../model/subjects/measurement/usage-record/usage-record.md#integrity-rules).

## First slice

The first vertical slice to specify and build, from demand to money:

1. Submit Lift Request ([Lift Requests and Assessment](#lift-requests-and-assessment))
2. Build and Accept Rental Quote ([Quotes and Rental Agreements](#quotes-and-rental-agreements))
3. Reserve Crane and Crew ([Reservation, Crew, and Dispatch](#reservation-crew-and-dispatch))
4. Approve Lift Plan ([Job Planning and Compliance](#job-planning-and-compliance))
5. Release Equipment for Service ([Delivery, Setup, and Release](#delivery-setup-and-release))
6. Record On-Rent and Off-Rent ([On Rent and Off Rent](#on-rent-and-off-rent))
7. Invoice Rental Charges ([Billing and Payment](#billing-and-payment))

## Modeling guidance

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

- **Crane Model Equals Crane Asset.** A model defines reusable characteristics. An Asset has a serial number, location, condition, certification, maintenance, reservations, and history.
- **Rated Capacity Equals Lift Capacity.** Nameplate or maximum capacity does not determine suitability for a specific radius, boom, configuration, deductions, ground condition, and Lift.
- **Quote Equals Lift Plan.** The Quote is a commercial proposal. The Lift Plan is controlled operational and technical evidence.
- **Reservation Equals Availability.** A reservation allocates a Resource for a period; a crane holds many future reservations at once. Availability is derived from the reservation calendar and out-of-service periods, and readiness also depends on condition, certification, maintenance, transport, configuration, and location. A crane status of "Reserved" is the symptom of this anti-pattern.
- **Job Status Controls Everything.** Quote, Agreement, Rental Line, Reservation, Asset, Transport, Setup, Inspection, Lift, Maintenance, Invoice, and Dispute each require independent lifecycles.
- **Operator Equals Logged-In User.** System identity does not prove qualification, assignment, employer, equipment category, or authority.
- **Scheduled Time Equals Billable Time.** Planned duration, dispatch time, travel, setup, operation, standby, overtime, teardown, and minimum-charge periods are different measures.
- **Job Dates Equal Rental Dates.** The job's planned dates are not the line's on-rent and off-rent times. Rent follows delivery, call-off, breakdown suspension, and exchange of units on each line.
- **Free-Text Equipment Configuration.** Configuration must be structured enough to verify compatibility, capacity evidence, inspections, substitutions, and actual execution.
- **Overwriting the Lift Plan.** Once reviewed or released, a Plan version is durable evidence. Changes create a new version with impact assessment and approval.
- **Maintenance as a Note on the Asset.** Defects, inspections, work orders, parts, repairs, verification, certification, and release decisions require separate traceable records.

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, specializing or extending the canonical concept named. They belong to Enterprise. Concepts of this kind that enter earlier are in the capability tables above, marked *Not in the model*.

| Concept | Capability | What it is | Specializes |
|---|---|---|---|
| Legal Entity | Quotes and Rental Agreements | The contracting and invoicing company in a multi-company group. | [Organization](../model/subjects/party/party/organization.md) |
| Branch | Fleet and Configurations | The depot that owns fleet, dispatches, and books revenue. | [Organization Unit](../model/subjects/party/party/organization-unit.md) |
| Fleet Pool | Fleet and Configurations | Interchangeable cranes of one class booked by class before a unit is assigned. | [Resource](../model/subjects/resource/resource/resource.md) |
| Territory | Customers and Job Sites | The area a branch or sales representative serves. | [Geographic Location](../model/subjects/location/geographic-location/geographic-location.md) |
| Customer Credit Profile | Customers and Job Sites | Credit limit, rating, deposit requirement, and hold history. | Extends [Customer Account](../model/subjects/party/customer-account/customer-account.md) |
| Work Package | Job Planning and Compliance | A group of lifts or activities in a project schedule. | [Work Effort](../model/subjects/work/work-effort/work-effort.md) |
| Critical Lift Review | Job Planning and Compliance | The additional review and sign-off a critical or engineered lift plan requires. | [Approval](../model/subjects/case/decision/approval.md) |
| Engineering Calculation | Job Planning and Compliance | Ground support, mat, tandem-lift, or structural calculations by a qualified engineer. | [Evidence](../model/subjects/document/evidence/evidence.md) |
| Traffic Management Plan | Job Planning and Compliance | Road closure and traffic control for setup and lifts on or beside public roads. | [Controlled Document](../model/subjects/document/controlled-document/controlled-document.md) |
| Route Survey | Reservation, Crew, and Dispatch | The assessment of a transport route's clearances, weights, and turns. | [Site Assessment](../model/subjects/location/site/site-assessment.md) |
| Oversize Permit | Reservation, Crew, and Dispatch | Road authority permission for an oversize or overweight movement on stated dates and route. | [Permit](../model/subjects/case/decision/permit.md) |
| Escort Assignment | Reservation, Crew, and Dispatch | A pilot or police escort for a permitted movement. | [Assignment](../model/subjects/work/work-effort/assignment.md) |
| Counterweight Set | Fleet and Configurations | Counterweight slabs tracked as a set that travels separately from the crane. | [Equipment Component](../model/subjects/resource/equipment-model/equipment-component.md) |
| Telematics Reading | On Rent and Off Rent | Engine hours, location, and load-moment data reported by the crane. | [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) |
| Equipment Certification | Delivery, Setup, and Release | An annual third-party certificate or load-test certificate for a crane. | [Evidence](../model/subjects/document/evidence/evidence.md) |
| Competency Record | Reservation, Crew, and Dispatch | An employer's evaluation of an operator on a specific crane model, beyond the certification. | [Qualification](../model/subjects/workforce/worker/qualification.md) |
| Shift | Reservation, Crew, and Dispatch | The working hours that define straight time and overtime for a crew. | [Schedule](../model/subjects/scheduling/appointment/schedule.md) |
| Subcontract | Reservation, Crew, and Dispatch | An agreement for transport, engineering, labor, or inspection bought for a job. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |
| Purchase Order | Billing and Payment | The customer's order reference that must appear on the invoice. | [Order](../model/subjects/request/order/order.md) |
| Incident Investigation | Lift Execution | The investigation of a serious incident, its causes, and its actions. | [Case](../model/subjects/case/case/case.md) |
| Utilization Forecast | Fleet and Configurations | Forecast time and dollar utilization by crane class and branch. | [Measure](../model/subjects/measurement/measure/measure.md) |
| Depreciation Measure | Fleet and Configurations | Book value and depreciation per crane for fleet decisions. | [Measure](../model/subjects/measurement/measure/measure.md) |

## Scenarios worth testing

Incomplete load information; unverified load weight; unverified ground condition; equipment reservation conflict between two confirmed bookings; expired operator certification; unavailable component; permit delay; substitute crane of a smaller class; blocking inspection defect; post-assembly inspection missing; wind hold; stop-work and resume; breakdown with rent suspension and replacement Asset; call-off with the crane not accessible for collection; minimum-call billing on a short operated job; overtime on a bare rental from hour-meter readings; cross-hired crane called off by the customer; bare rental without a certificate of insurance; cancellation inside the cut-off; missing return component; damage dispute; mandatory maintenance due; and Lift Plan revision after site conditions change.
