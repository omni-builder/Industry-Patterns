---
type: industry-pattern
title: "Telecommunications"
description: "Products, services and network resources, service orders and provisioning, number porting, usage, billing."
---

# Telecommunications Model Pattern

Domain: [Telecommunications](../domains/function-matrix.md#telecommunications): the business functions to discover first ([all functions](../business-functions/functions.md)).

## Intent

Model telecommunications providers that define commercial products and technical services; qualify service availability; quote and contract customers; capture and decompose orders; reserve, configure, activate, and assure network resources; manage subscriptions, numbers, SIMs, and number portability; collect and mediate usage; rate and bill charges; collect overdue balances; settle partners; and disconnect or migrate services.

This pattern specializes Cross-Industry Party, Role, Product, Offering, Agreement, Order, Service, Asset, Resource, Network, Location, Identifier, Work Effort, Usage, Charge, Invoice, Payment, Event, Status, and Document concepts. Its layering follows the TM Forum Information Framework (SID): Product (what the customer buys and holds), Service (customer-facing and resource-facing), and Resource.

## Business overview

**Customer Need → Product Offering → Service Qualification → Quote/Agreement → Product Order → Decomposition into Service and Resource Orders → Resource and Number Assignment → Provisioning/Activation → Product Instance Active → Usage/Assurance → Rating/Billing → Collections → Change/Suspend/Disconnect**

A Communications Service Provider defines Product Offerings that bundle commercial terms with technical Service Specifications. A Customer requests service at one or more locations or endpoints. Qualification evaluates coverage, capacity, compatibility, construction, portability, and delivery feasibility. An accepted offer becomes a Product Order whose items add, modify, suspend, resume, or delete the customer's Product Instances; a Subscription groups the Product Instances a customer holds under one Customer Agreement.

The Product Order is decomposed into service and resource orders. Customer-facing services are designed and implemented by resource-facing services, network resources, numbers, and SIMs are reserved and assigned, physical or virtual components are installed or configured, a number may be ported in from another provider, and testing supports activation. Activation starts billing of the Product Instance. Once active, alarms, trouble reports, and usage records support assurance and billing. Usage is collected, mediated, guided to the service that held the number at the time, rated against allowances, and summarized into charges on the bill cycle with proration for mid-cycle changes. Unpaid balances move through dunning steps that restrict, suspend, and finally disconnect service. Changes, moves, suspensions, migrations, and termination are effective-dated, so the configuration and commercial terms that applied at each time remain reconstructible.

## Pattern variants

### Simple

Use for a focused subscription, connectivity, or usage-billing prototype.

Core concepts: Customer; Telecommunications Product; Product Offering; Product Instance; Subscription; Product Order; Customer-Facing Service; Network Resource; Communication Identifier; Usage Event; Charge; Invoice; Payment.

### Standard

Use as the default for an operational provider.

Adds: Product Version; Product Offering Price; Product Component; Service Specification; Resource Specification; Service Qualification; Customer Agreement; Minimum Term Commitment; Billing Account; Product Order Item; Service Order; Service Order Item; Resource-Facing Service; Service Location; Network Endpoint; Circuit; Network Connection; Service-Resource Assignment; SIM Profile; Port Request; Resource Reservation; Provisioning Task; Activation Test; Service Activation; Trouble Ticket; Alarm; Service Level Agreement; Mediation Record; Rating Rule; Allowance or Bucket; Adjustment; Billing Dispute; Dunning Treatment; Dunning Plan; Payment Arrangement.

### Enterprise

Use for multi-network, wholesale, roaming, partner, converged, or regulated operations.

Adds: Legal Entity; Brand; Market; Channel; Eligibility Rule; Network Domain; Network Topology; Virtual Network Function; Spectrum Resource; Interconnect Agreement; Partner Service; Partner Usage; Wholesale Order; Field Work Order; Network Capacity Plan; Network Change; Outage; Service Impact; Performance Measurement; Settlement; Revenue Assurance Case; Regulatory Obligation.

Logical and physical resources and numbering inventory are kinds of [Network Resource](#network-resource) and [Communication Identifier](#communication-identifier); bundles are Product Instances that contain other Product Instances; roaming events are [Partner Usage](#partner-usage).

## Actors and roles

See [canonical actors and roles](behavior/telecommunications.md#actors-and-roles).

## Product, service, and resource specifications

### Telecommunications Product

Canonical concept: [Product](../model/subjects/product/product/product.md) (as Telecommunications Product).

The catalog definition of what can be sold (a mobile plan, a fiber broadband product, a handset, a managed SD-WAN site); marketing, legal, and pricing approvals attach to its versions, not to orders.

### Product Version

Canonical concept: [Product Version](../model/subjects/product/product/product-version.md).

Each change to components, eligibility, or commercial terms is a new version with its own effective dates, so a Product Instance sold three years ago can still be explained, migrated, or terminated on the terms it was sold under.

### Product Offering

Canonical concept: [Offering](../model/subjects/product/offering/offering.md) (as Product Offering).

What sales and self-service actually present: a Product Version in a market, channel, and segment, with a contract term; a SIM-only 24-month offering and a handset-bundle offering can share one product.

### Product Offering Price

Canonical concept: [Price](../model/subjects/product/offering/price.md) (as Product Offering Price).

The one-time, recurring, and usage prices of an offering; the agreed price is copied to the Product Instance at order time and prorated by day when a product starts, stops, or changes mid-cycle.

### Eligibility Rule

Canonical concept: [Offering Condition](../model/subjects/product/offering/offering-condition.md) (as Eligibility Rule).

Decides who may buy an offering (new customers only, business segment, existing broadband customers for a converged discount, credit class) and is checked when the order is validated.

### Product Component

Canonical concept: [Product Component](../model/subjects/product/product/product-component.md).

Defines what a bundle may contain (one broadband access, zero to four mobile lines, an optional TV box) with minimum, maximum, and default quantities, and maps each component to the service specifications that deliver it.

### Channel

Canonical concept: [Channel](../model/subjects/product/offering/channel.md).

Retail store, dealer, telesales, web, or wholesale portal; offerings, commissions, and some eligibility rules differ by channel.

### Service Specification

Canonical concept: [Service Specification](../model/subjects/network/service-specification/service-specification.md).

The technical definition that decomposition uses: which customer-facing service a product component needs, and which resource-facing services and resources implement it.

### Resource Specification

Canonical concept: [Resource Specification](../model/subjects/network/service-specification/resource-specification.md).

States capacity and oversubscription limits that assignment enforces, such as ports per card or subscribers per access node.

## Customer, account, agreement, and subscription

### Customer

Canonical concept: [Customer](../model/subjects/party/party/customer.md).

The party that buys; its credit class from the credit check decides deposits, the number of lines, and the device value it may take on installments.

### Customer Account

Canonical concept: [Customer Account](../model/subjects/party/customer-account/customer-account.md).

Groups a customer's products and contacts; a business customer may have one customer account per site or cost center.

### Billing Account

Canonical concept: [Billing Account](../model/subjects/finance/invoice/billing-account.md).

Carries the bill cycle, payment method, and balance; the bill cycle day decides proration and when dunning starts, and one customer account may pay through several billing accounts.

### Customer Agreement

Canonical concept: [Agreement](../model/subjects/agreement/agreement/agreement.md) (as Customer Agreement).

The signed terms (frame agreement for business, terms of service for consumers) that set commitments, SLAs, and the price-change notice the provider must give.

### Subscription

Canonical concept: [Subscription](../model/subjects/agreement/agreement/subscription.md).

The customer's continuing arrangement under an agreement, grouping the Product Instances it holds; billing, commitments, and suspension follow the Product Instances in it.

### Subscription Party

Canonical concept: [Agreement Role](../model/subjects/agreement/agreement/agreement-role.md) (as Subscription Party).

Separates the account holder who is liable from the user of a line (a child's phone, an employee's SIM), which matters for authentication, privacy, and porting authority.

### Minimum Term Commitment

Canonical concept: [Commitment](../model/subjects/agreement/agreement/commitment.md) (as Minimum Term Commitment).

The customer's undertaking to keep a product for a term (12, 24, 36 months) in exchange for a discount or subsidized device; ending early raises the early termination charge.

### Product Instance

Canonical concept: [Product Instance](../model/subjects/product/product-instance/product-instance.md).

The product inventory: each product the customer holds with its agreed prices, characteristics, dates, and status. Order items act on it, billing charges it, and a bundle is a Product Instance containing others.

## Qualification and availability

### Service Request

Canonical concept: [Service Request](../model/subjects/request/request/service-request.md).

A customer's need before there is an order (fiber at a new address, a site connectivity enquiry), which qualification answers.

### Service Location

Canonical concept: [Site](../model/subjects/location/site/site.md) (as Service Location).

The installation address or site, matched to the address reference that coverage and capacity are known for.

### Service Qualification

Canonical concept: [Service Qualification](../model/subjects/network/service-qualification/service-qualification.md).

Answers whether, how fast, and by when a service can be delivered at a location; an order must rely on a qualification that has not expired.

### Qualification Result

Canonical concept: [Qualification Result](../model/subjects/network/service-qualification/qualification-result.md).

States the result per technology or speed, including conditional results that need construction or a construction charge the customer must accept.

### Serviceability Rule

Canonical concept: [Serviceability Rule](../model/subjects/network/service-qualification/serviceability-rule.md).

The versioned coverage and feasibility rules qualification applies, kept so a disputed "available" result can be explained.

## Quote, order, and decomposition

### Telecommunications Quote

Canonical concept: [Quote](../model/subjects/request/quote/quote.md) (as Telecommunications Quote).

Used mainly for business and wholesale sales, where one-time, recurring, and construction charges are negotiated before the order.

### Product Order

Canonical concept: [Product Order](../model/subjects/request/order/product-order.md).

The customer's order and what customer care tracks; it is validated (qualification, credit, eligibility), acknowledged with a committed date, decomposed, and can be amended or cancelled only before its point of no return.

### Product Order Item

Canonical concept: [Product Order Item](../model/subjects/request/order/product-order-item.md).

One action (add, modify, suspend, resume, delete) on one Product Instance; moves, upgrades, and disconnects are expressed as item actions, so the order says exactly what changes in the product inventory.

### Service Order

Canonical concept: [Service Order](../model/subjects/network/service-order/service-order.md).

The provider's fulfillment of a product order: its items are sequenced by dependency and go to fallout handling when automation fails.

### Service Order Item

Canonical concept: [Service Order Item](../model/subjects/network/service-order/service-order-item.md).

An add, modify, or delete of one service instance; the start of provisioning is the point of no return for the product order items it implements.

### Resource Order

Canonical concept: [Resource Order](../model/subjects/network/service-order/resource-order.md).

Field installation, equipment shipment, partner access orders, and recovery of customer-premises equipment after disconnection.

### Port Request

Canonical concept: [Port Request](../model/subjects/network/service-order/port-request.md).

Moves a customer's number from the losing to the gaining provider on a confirmed port date; a rejected port (wrong account number or PIN) keeps the voice item of the order pending until corrected.

## Service and network inventory

### Service Instance

Canonical concept: [Service Instance](../model/subjects/network/service-instance/service-instance.md).

The service inventory: what runs for whom, with an effective-dated history of characteristics and resources; its restricted and suspended states are what dunning and fraud barring set.

### Customer-Facing Service

Canonical concept: [Customer-Facing Service](../model/subjects/network/service-instance/customer-facing-service.md).

The service the customer can name and complain about (the voice line, the broadband service); trouble tickets, SLAs, and outage notifications are stated against it.

### Resource-Facing Service

Canonical concept: [Resource-Facing Service](../model/subjects/network/service-instance/resource-facing-service.md).

The network view that implements customer-facing services (access line, VLAN, bearer profile); one may be shared, such as an access line carrying both voice and broadband.

### Service Characteristic

Canonical concept: [Service Characteristic](../model/subjects/network/service-instance/service-characteristic.md).

Speed profile, static IP, feature flags; values must be allowed by the specification version and are effective-dated.

### Network Resource

Canonical concept: [Network Resource](../model/subjects/network/network-resource/network-resource.md).

Physical, logical, and virtual resources with independent lifecycle, administrative, and operational states; free capacity is derived from assignments and reservations, never stored as a "reserved" status.

### Network Component

Canonical concept: [Network Component](../model/subjects/network/network-resource/network-component.md).

Cards, ports, and modules within a resource, tracked by position for repair and capacity planning.

### Network Endpoint

Canonical concept: [Network Endpoint](../model/subjects/network/network-resource/network-endpoint.md).

Demarcation points and interfaces where services and circuits terminate.

### Circuit

Canonical concept: [Circuit](../model/subjects/network/network-resource/circuit.md).

Point-to-point connectivity for business and wholesale services, with A and Z ends and route-diversity requirements.

### Network Connection

Canonical concept: [Network Connection](../model/subjects/network/network-resource/network-connection.md).

Links of the topology used for path finding and impact analysis.

### Service-Resource Assignment

Canonical concept: [Service-Resource Assignment](../model/subjects/network/service-instance/service-resource-assignment.md).

The effective-dated link that answers which service used which port, number, or SIM at a given time; fault impact and usage guiding rely on it.

### Communication Identifier

Canonical concept: [Communication Identifier](../model/subjects/network/network-resource/communication-identifier.md).

Numbers, IP addresses, IMSIs, and other identifiers managed as inventory with reservation expiry, quarantine (aging), porting, and return to the range holder.

### SIM Profile

Canonical concept: [SIM Profile](../model/subjects/network/network-resource/sim-profile.md).

The physical SIM or eSIM profile paired with a mobile line; SIM swaps need strong authentication and set a hold on port-outs to counter SIM-swap fraud.

## Provisioning, activation, and field work

### Resource Reservation

Canonical concept: [Reservation](../model/subjects/scheduling/reservation/reservation.md) (as Resource Reservation).

Holds capacity, a port, or a number for an order while it is designed; it expires if the order does not progress.

### Provisioning Task

Canonical concept: [Work Effort](../model/subjects/work/work-effort/work-effort.md) (as Provisioning Task).

Automated or manual configuration steps within a service order item; failed tasks become fallout for an operator to repair.

### Field Work Order

Canonical concept: [Work Order](../model/subjects/work/work-effort/work-order.md) (as Field Work Order).

Installation or repair visits, scheduled against a customer appointment; a missed appointment moves the committed date.

### Service Configuration

Canonical concept: [Service Configuration](../model/subjects/network/service-activation/service-configuration.md).

Intended and actual configuration versions; a difference found in the network is reconciled, not overwritten.

### Activation Test

Canonical concept: [Activation Test](../model/subjects/network/service-activation/activation-test.md).

Line, throughput, and call tests whose blocking results gate activation and serve as evidence in early-life complaints.

### Service Activation

Canonical concept: [Service Activation](../model/subjects/network/service-activation/service-activation.md).

The release of the service for use; its date is the billing start of the Product Instance unless the agreement bills from customer acceptance.

## Assurance and performance

### Trouble Ticket

Canonical concept: [Case](../model/subjects/case/case/case.md) (as Trouble Ticket).

The customer's or operator's report of a fault against a customer-facing service; it may group many alarms and drives SLA credits.

### Alarm

Canonical concept: [Alarm](../model/subjects/network/outage/alarm.md).

Network signals correlated into root causes; alarms during approved planned work do not open tickets.

### Service Impact

Canonical concept: [Service Impact](../model/subjects/network/outage/service-impact.md).

Which customer-facing services and customers an outage or alarm affects, found from the assignments in force at the time.

### Performance Measurement

Canonical concept: [Measurement](../model/subjects/measurement/measure/measurement.md) (as Performance Measurement).

Availability, latency, and throughput values measured against SLA thresholds.

### Service Level Agreement

Canonical concept: [Service Level Agreement](../model/subjects/agreement/agreement/service-level-agreement.md).

Business and wholesale commitments (availability, time to repair) whose breach produces service credits on the next bill.

### Outage

Canonical concept: [Outage](../model/subjects/network/outage/outage.md).

Planned and unplanned loss of service; its confirmed start and restoration times define SLA outage periods and regulatory reporting.

## Usage, mediation, rating, and billing

### Usage Event

Canonical concept: [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) (as Usage Event).

Raw call detail records and data session records from the network, kept with source and sequence for audit and duplicate detection.

### Mediation Record

Canonical concept: [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) (as Mediation Record).

The validated, deduplicated, normalized, and possibly aggregated usage (partial records of a long data session combined into one) that is guided to a service and passed to rating.

### Rating Rule

Canonical concept: [Price Rule](../model/subjects/product/offering/price-rule.md) (as Rating Rule).

Turns mediated usage into amounts: the version effective at the event time, allowances first, then tiers, time bands, destinations, and rounding.

### Rated Usage

Canonical concept: [Charge](../model/subjects/finance/invoice/charge.md) (as Rated Usage).

The rated result per event, summarized into usage charges on the bill; it keeps the allowance consumed and the rule version used.

### Allowance or Bucket

Canonical concept: [Allowance or Bucket](../model/subjects/agreement/agreement/allowance-or-bucket.md).

Included minutes, data, or a prepaid monetary balance; in real-time (online) charging, units are reserved before use and debited after, and a prepaid balance cannot go below zero.

### Charge

Canonical concept: [Charge](../model/subjects/finance/invoice/charge.md).

One-time, recurring (prorated for partial periods), usage, early termination, and credit amounts on a billing account, each tracing to its product instance, usage, or adjustment.

### Invoice

Canonical concept: [Invoice](../model/subjects/finance/invoice/invoice.md).

The bill produced on the bill cycle day from the charges of the period; once issued it is corrected only by adjustments on a later bill.

### Payment

Canonical concept: [Payment](../model/subjects/finance/payment/payment.md).

Payments by direct debit, card, or at a store, allocated to the billing account balance; a payment received during dunning lifts the barring once the overdue amount is cleared.

### Adjustment

Canonical concept: [Adjustment](../model/subjects/finance/invoice/adjustment.md).

Credits and debits on a billing account (goodwill, SLA credit, billing error correction), each with reason and approval limits by role.

### Billing Dispute

Canonical concept: [Dispute](../model/subjects/case/case/dispute.md) (as Billing Dispute).

A customer challenge to a charge; the disputed amount is excluded from dunning while the dispute is open.

### Dunning Treatment

Canonical concept: [Collection Case](../model/subjects/finance/collection-case/collection-case.md) (as Dunning Treatment).

The collection path an overdue billing account is on: which step it has reached (reminder, barring, suspension, termination, referral), what is collectable once disputes and arrangements are excluded, and who approved any hold or skip. Its barring and suspension steps act on the account's Service Instances and are lifted only by it.

### Dunning Plan

Canonical concept: [Dunning Plan](../model/subjects/finance/collection-case/dunning-plan.md).

The steps, days past due, notices and tolerance for one customer segment and credit class; consumer and business accounts, and protected customers, normally follow different plans.

### Payment Arrangement

Canonical concept: [Payment Arrangement](../model/subjects/finance/collection-case/payment-arrangement.md).

Installments agreed by a Collections Agent for an overdue balance; dunning holds while they are paid on time and resumes at the step reached when one is missed.

## Partners, interconnect, and settlement

### Interconnect Agreement

Canonical concept: [Interconnect Agreement](../model/subjects/network/interconnect-agreement/interconnect-agreement.md).

Interconnect, roaming, and wholesale agreements with their rate schedules, settlement period, dispute window, and reconciliation tolerance.

### Partner Service

Canonical concept: [Partner Service](../model/subjects/network/interconnect-agreement/partner-service.md).

Wholesale inputs (another carrier's access line) or outputs (wholesale broadband sold to a reseller), linked to the customer services they support.

### Partner Usage

Canonical concept: [Partner Usage](../model/subjects/network/interconnect-agreement/partner-usage.md).

Roaming and interconnect records exchanged with partners in batches, reconciled against own records before settlement.

### Settlement

Canonical concept: [Settlement](../model/subjects/finance/payment/settlement.md).

The net amount owed between providers for a settlement period after reconciliation and disputes.

## Relationship model

See [canonical relationship model](behavior/telecommunications.md#relationship-model).

## Lifecycle models

See [canonical lifecycle models](behavior/telecommunications.md#lifecycle-models).

## Business events

See [canonical business events](behavior/telecommunications.md#business-events).

## Baseline business and integrity rules

See [canonical baseline business and integrity rules](behavior/telecommunications.md#baseline-business-and-integrity-rules).

## AI modeling questions

1. Which sectors are in scope: fixed, mobile, broadband, voice, messaging, cable, satellite, media, IoT, managed network, wholesale, or converged? **Default:** one retail sector (mobile or fixed broadband) with voice — converged and wholesale add bundles across sectors and partner orders, so take them only when the business sells them.
2. Which providers, brands, markets, legal entities, network domains, currencies, and jurisdictions apply? **Default:** one legal entity, one brand, one currency, one regulator — each extra brand or market multiplies offerings and eligibility rules, so confirm before modeling Brand and Market.
3. How are Products, Offerings, bundles, prices, Service Specifications, and Resource Specifications governed and versioned? **Default:** versioned Product and Specification with effective dates; existing Product Instances stay on their version until a migration order moves them — required for explaining old contracts.
4. Which serviceability, coverage, capacity, construction, portability, and appointment checks are required? **Default:** address validation and coverage for fixed, coverage and portability for mobile; capacity and construction only for fiber or business access where build is possible.
5. Which Customer, Account, Subscriber, User, Contact, and payer roles exist? **Default:** Customer, Customer Account, Billing Account, account holder, and line user as separate roles — a single person often plays all of them in consumer mobile, but the line user differs for family and business plans.
6. Which order actions and decomposition rules apply to add, change, move, suspend, resume, migrate, and disconnect? **Default:** item actions add, modify, suspend, resume, delete; a move is a modify of the place when the access technology allows it, else delete and add with the number kept — the TM Forum action set keeps the order aligned with the product inventory.
7. Which Services are customer-facing, resource-facing, partner-supplied, shared, or composite? **Default:** model both layers; one customer-facing service per sellable capability, resource-facing services per network domain — skipping the layer works only for a single-technology prototype.
8. Which physical, logical, virtual, identifier, spectrum, and capacity resources must be inventoried? **Default:** numbers, SIMs, customer-premises equipment, and access ports; the rest only where order fulfillment or fault impact needs them — full network inventory is its own program.
9. How are circuits, connections, endpoints, topology, protection, diversity, and service-resource assignments modeled? **Default:** effective-dated Service-Resource Assignments for every exclusive resource; circuits with A and Z ends only for business and wholesale connectivity.
10. Which provisioning tasks are automated, field-based, partner-dependent, or manually approved? **Default:** automated network activation with fallout to a manual queue, field work only for installation and repair — design for fallout from the start, since it is where order delays come from.
11. What tests and evidence are required before activation and billing? **Default:** one blocking end-to-end test per customer-facing service; billing from activation for consumers and from customer acceptance (deemed after 5 business days) for business circuits.
12. How are alarms correlated to Services, Customers, outages, trouble tickets, and planned changes? **Default:** alarms correlate to resources, resources to services through the assignments in force, and alarms in planned-work windows are suppressed.
13. Which performance measures, SLAs, thresholds, remedies, and reporting periods apply? **Default:** monthly availability and time-to-repair for business products with service credits as a percentage of the monthly recurring charge; none for consumer best-effort products.
14. What usage formats, sources, mediation stages, duplicate rules, corrections, and late-arrival rules are required? **Default:** collect, validate, deduplicate on source and sequence, normalize, aggregate partials, guide by identifier assignment at event time, rate; late events rated at the event time's rules and billed on the next bill.
15. How do allowances, sharing, tiers, time bands, roaming, partner rates, discounts, taxes, and rounding affect rating? **Default:** allowances consumed first, then the offering's rates; voice rounded per started minute, data per started megabyte; taxes calculated on the invoice, not per event.
16. Which interconnect, wholesale, roaming, number-portability, and partner-settlement processes apply? **Default:** number portability in and out (mandatory in most markets), roaming settlement through a clearing house for mobile; interconnect settlement only where the provider terminates other carriers' traffic.
17. Which fraud, revenue-assurance, privacy, lawful-access, retention, and regulatory controls are required? **Default:** SIM-swap and port-out holds, usage-to-bill reconciliation, retention of usage and assignment history for the legally required period, and lawful-request handling with restricted access.
18. Which CRM, catalog, order management, inventory, activation, network, assurance, mediation, charging, billing, and partner systems are authoritative? **Default:** one authority per concept — the catalog for offerings, product inventory for Product Instances, service and resource inventory for services and resources, billing for charges and balances — record it before integrating.
19. Are services postpaid, prepaid, or both, and is charging real-time? **Default:** postpaid with offline rating for fixed and business; prepaid mobile needs online charging that reserves units before use and stops service at zero balance.
20. How are mid-cycle changes billed? **Default:** daily proration of recurring charges by actual days in the bill cycle, recurring charges billed in advance and usage in arrears; upgrades take effect immediately, downgrades at the next bill cycle.
21. What dunning treatment applies to overdue balances? **Default:** reminder at 7 days past due, outgoing barring (restricted) at 21 days, full suspension at 35 days, disconnection and transfer to collections at 60 days; disputed amounts and balances under a small threshold are excluded — the business sets the days and thresholds by customer segment.
22. Which credit checks, deposits, credit limits, and device installment plans apply? **Default:** a credit check at order validation assigns a credit class that limits lines and device value; a deposit or lower limit for low classes; device installments as a separate agreement whose remaining balance falls due on early termination.
23. What commitment and early termination rules apply? **Default:** 24-month commitment for subsidized offerings, early termination charge equal to the remaining monthly discount or a declining fee, waived for provider fault or the customer's regulatory right to exit after a price rise.
24. What are the number reservation, quarantine, and porting rules? **Default:** reservations expire after 30 days, released numbers rest 90 days before reuse, ported-in numbers return to the range holder, port-out PIN required and port dates no earlier than the regulator's minimum interval.

## Candidate capabilities and use cases

The first vertical slice, from order to money, is written as canonical use cases in [Service Provisioning and Networks](../model/subjects/network/use-cases/README.md):

1. [Capture Product Order](../model/subjects/network/use-cases/capture-product-order.md) (MACD actions, credit and qualification checks, in-flight amendment)
2. [Decompose and Fulfil Service Order](../model/subjects/network/use-cases/decompose-and-fulfil-service-order.md)
3. [Port In Number](../model/subjects/network/use-cases/port-in-number.md)
4. [Rate Usage and Close Bill Cycle](../model/subjects/network/use-cases/rate-usage-and-close-bill-cycle.md) (with proration)
5. [Apply Dunning](../model/subjects/network/use-cases/apply-dunning.md)

Further candidates:

| Capability | Candidate actor-goal use cases |
|---|---|
| Product Catalog | Define Product Version; Publish Offering; Configure Bundle; Retire Offering |
| Customer and Agreement | Register Customer; Check Credit; Establish Agreement; Manage Billing Account |
| Qualification | Validate Location; Check Coverage; Check Capacity; Complete Service Qualification |
| Order Management | Amend Order in Flight; Cancel Order; Resolve Order Fallout; Migrate Product |
| Service Design | Design Service; Assign Characteristics; Select Network Path; Create Configuration |
| Resource Management | Reserve Number; Assign Circuit; Swap SIM; Recover Equipment |
| Assurance | Report Trouble; Correlate Alarm; Assess Impact; Restore Service; Evaluate SLA |
| Usage and Charging | Collect Usage; Mediate Record; Charge Prepaid Session; Rate Usage |
| Billing and Collections | Generate Invoice; Apply Payment; Adjust Charge; Resolve Billing Dispute; Arrange Payment Plan |
| Partner Management | Port Out Number; Reconcile Partner Usage; Settle Interconnect Charges |

## MDE modeling guidance

- Separate commercial Product and Offering from technical Service and Resource specifications.
- Separate what the customer holds (Product Instance) from what runs (Service Instance) and what it runs on (Network Resource).
- Separate Customer-facing Product Orders from Service and Resource fulfillment orders.
- Keep Service Instance, Service Configuration, Resource, Circuit, Endpoint, Connection, and Identifier distinct.
- Use versioned, effective-dated inventory relationships so past service configurations remain reconstructible.
- Put qualification, decomposition, capacity, assignment, activation, mediation, rating, and billing rules on authoritative entity operations.
- Use cases orchestrate actor goals; entity operations enforce network, commercial, and financial invariants.
- Treat external coverage, inventory, alarms, usage, and partner records as sourced evidence with provenance.
- Add technology-specific specializations only where behavior, identifiers, topology, or regulation materially differ.

## Anti-patterns

### Product Equals Service

A Product is what the Customer buys; a Service is the technical capability delivered. One Product may require several Services.

### Subscription Instantiates One Offering

A Subscription that points to one Offering cannot hold a bundle, add-ons, or a device. The Subscription groups Product Instances; each Product Instance instantiates one Offering.

### Service Equals Network Resource

A Service may use many changing Resources, and one Resource may support many Services.

### Product Order Equals Provisioning Task

Customer intent, service design, resource work, field work, and activation require separate control and traceability.

### Current Inventory Explains Historical Service

Resources and configurations change. Assurance, billing, and compliance require effective-dated service-resource history.

### Alarm Equals Trouble Ticket

An Alarm is a technical signal. A Trouble Ticket is a managed service case and may exist without an Alarm or aggregate many Alarms.

### Raw Usage Equals Billable Usage

Usage must be validated, normalized, correlated, deduplicated, enriched, and rated under effective rules before billing.

### One Status for Order and Service

Orders, order items, tasks, resources, Services, tests, appointments, and billing each have independent lifecycles.

### Telephone Number Stored on Customer

Identifiers are managed inventory assigned to Services or subscriptions over time, not permanent Customer attributes.

### Reserved as a Resource Status

A resource with future reservations is still in service for other assignments. Free capacity is derived from capacity, assignments, and reservations.

## Physical mapping examples

| Logical name | Example physical name |
|---|---|
| Product Offering | `product_offering` |
| Product Instance | `product_instance` |
| Service Specification | `service_specification` |
| Resource Specification | `resource_specification` |
| Service Qualification | `service_qualification` |
| Product Order Item | `product_order_item` |
| Service Order Item | `service_order_item` |
| Service Instance | `service_instance` |
| Network Resource | `network_resource` |
| Service Resource Assignment | `service_resource_assignment` |
| Communication Identifier | `communication_identifier` |
| Port Request | `port_request` |
| Mediation Record | `mediation_record` |
| Rated Usage | `rated_usage` |

Logical names remain authoritative. Stack, service domain, network technology, market, and regulation rules generate physical names only after the logical model is accepted.

## Future behavioral expansion

Future behavior belongs in the canonical subjects and references existing entities. Application-specific UI, architecture, and executable tests belong in the consuming application.

The order-to-cash slice is written (see [Candidate capabilities and use cases](#candidate-capabilities-and-use-cases)). Next: assurance (Report Trouble → Correlate Alarm → Restore Service → Apply SLA Credit), prepaid online charging, port-out, and partner settlement.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | Subject |
|---|---|---|
| Telecommunications Product | [Telecommunications Product](../model/subjects/product/product/product.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Product Version | [Product Version](../model/subjects/product/product/product-version.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Product Offering | [Product Offering](../model/subjects/product/offering/offering.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Product Offering Price | [Product Offering Price](../model/subjects/product/offering/price.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Eligibility Rule | [Eligibility Rule](../model/subjects/product/offering/offering-condition.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Product Component | [Product Component](../model/subjects/product/product/product-component.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Channel | [Channel](../model/subjects/product/offering/channel.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Service Specification | [Service Specification](../model/subjects/network/service-specification/service-specification.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Resource Specification | [Resource Specification](../model/subjects/network/service-specification/resource-specification.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Customer | [Customer](../model/subjects/party/party/customer.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Customer Account | [Customer Account](../model/subjects/party/customer-account/customer-account.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Billing Account | [Billing Account](../model/subjects/finance/invoice/billing-account.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Customer Agreement | [Customer Agreement](../model/subjects/agreement/agreement/agreement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Subscription | [Subscription](../model/subjects/agreement/agreement/subscription.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Subscription Party | [Subscription Party](../model/subjects/agreement/agreement/agreement-role.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Minimum Term Commitment | [Minimum Term Commitment](../model/subjects/agreement/agreement/commitment.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Product Instance | [Product Instance](../model/subjects/product/product-instance/product-instance.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Service Request | [Service Request](../model/subjects/request/request/service-request.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Service Location | [Service Location](../model/subjects/location/site/site.md) | [Locations and Sites](../model/subjects/location/README.md) |
| Service Qualification | [Service Qualification](../model/subjects/network/service-qualification/service-qualification.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Qualification Result | [Qualification Result](../model/subjects/network/service-qualification/qualification-result.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Serviceability Rule | [Serviceability Rule](../model/subjects/network/service-qualification/serviceability-rule.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Telecommunications Quote | [Telecommunications Quote](../model/subjects/request/quote/quote.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Product Order | [Product Order](../model/subjects/request/order/product-order.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Product Order Item | [Product Order Item](../model/subjects/request/order/product-order-item.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Service Order | [Service Order](../model/subjects/network/service-order/service-order.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Service Order Item | [Service Order Item](../model/subjects/network/service-order/service-order-item.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Resource Order | [Resource Order](../model/subjects/network/service-order/resource-order.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Port Request | [Port Request](../model/subjects/network/service-order/port-request.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Service Instance | [Service Instance](../model/subjects/network/service-instance/service-instance.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Customer-Facing Service | [Customer-Facing Service](../model/subjects/network/service-instance/customer-facing-service.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Resource-Facing Service | [Resource-Facing Service](../model/subjects/network/service-instance/resource-facing-service.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Service Characteristic | [Service Characteristic](../model/subjects/network/service-instance/service-characteristic.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Network Resource | [Network Resource](../model/subjects/network/network-resource/network-resource.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Network Component | [Network Component](../model/subjects/network/network-resource/network-component.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Network Endpoint | [Network Endpoint](../model/subjects/network/network-resource/network-endpoint.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Circuit | [Circuit](../model/subjects/network/network-resource/circuit.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Network Connection | [Network Connection](../model/subjects/network/network-resource/network-connection.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Service-Resource Assignment | [Service-Resource Assignment](../model/subjects/network/service-instance/service-resource-assignment.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Communication Identifier | [Communication Identifier](../model/subjects/network/network-resource/communication-identifier.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| SIM Profile | [SIM Profile](../model/subjects/network/network-resource/sim-profile.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Resource Reservation | [Resource Reservation](../model/subjects/scheduling/reservation/reservation.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Provisioning Task | [Provisioning Task](../model/subjects/work/work-effort/work-effort.md) | [Work and Projects](../model/subjects/work/README.md) |
| Field Work Order | [Field Work Order](../model/subjects/work/work-effort/work-order.md) | [Work and Projects](../model/subjects/work/README.md) |
| Service Configuration | [Service Configuration](../model/subjects/network/service-activation/service-configuration.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Activation Test | [Activation Test](../model/subjects/network/service-activation/activation-test.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Service Activation | [Service Activation](../model/subjects/network/service-activation/service-activation.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Trouble Ticket | [Trouble Ticket](../model/subjects/case/case/case.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Alarm | [Alarm](../model/subjects/network/outage/alarm.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Service Impact | [Service Impact](../model/subjects/network/outage/service-impact.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Performance Measurement | [Performance Measurement](../model/subjects/measurement/measure/measurement.md) | [Measurement and Usage](../model/subjects/measurement/README.md) |
| Service Level Agreement | [Service Level Agreement](../model/subjects/agreement/agreement/service-level-agreement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Outage | [Outage](../model/subjects/network/outage/outage.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Usage Event | [Usage Event](../model/subjects/measurement/usage-record/usage-record.md) | [Measurement and Usage](../model/subjects/measurement/README.md) |
| Mediation Record | [Mediation Record](../model/subjects/measurement/usage-record/usage-record.md) | [Measurement and Usage](../model/subjects/measurement/README.md) |
| Rating Rule | [Rating Rule](../model/subjects/product/offering/price-rule.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Rated Usage | [Rated Usage](../model/subjects/finance/invoice/charge.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Allowance or Bucket | [Allowance or Bucket](../model/subjects/agreement/agreement/allowance-or-bucket.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Charge | [Charge](../model/subjects/finance/invoice/charge.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Invoice | [Invoice](../model/subjects/finance/invoice/invoice.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment | [Payment](../model/subjects/finance/payment/payment.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Adjustment | [Adjustment](../model/subjects/finance/invoice/adjustment.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Billing Dispute | [Billing Dispute](../model/subjects/case/case/dispute.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Dunning Treatment | [Dunning Treatment](../model/subjects/finance/collection-case/collection-case.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Dunning Plan | [Dunning Plan](../model/subjects/finance/collection-case/dunning-plan.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment Arrangement | [Payment Arrangement](../model/subjects/finance/collection-case/payment-arrangement.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Interconnect Agreement | [Interconnect Agreement](../model/subjects/network/interconnect-agreement/interconnect-agreement.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Partner Service | [Partner Service](../model/subjects/network/interconnect-agreement/partner-service.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Partner Usage | [Partner Usage](../model/subjects/network/interconnect-agreement/partner-usage.md) | [Service Provisioning and Networks](../model/subjects/network/README.md) |
| Settlement | [Settlement](../model/subjects/finance/payment/settlement.md) | [Billing and Payments](../model/subjects/finance/README.md) |

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named.

- **Legal Entity**: the licensed operating company that contracts and invoices (specializes [Organization](../model/subjects/party/party/organization.md)).
- **Brand**: a retail brand with its own offerings and channels under one legal entity (an application [Classification](../model/subjects/classification/classification/classification.md) of Offerings and Channels).
- **Market**: a geographic or segment market that offerings and eligibility are defined for (a [Classification](../model/subjects/classification/classification/classification.md)).
- **Network Domain**: an administrative or technology domain of the network, such as access, core, or transport (a [Classification](../model/subjects/classification/classification/classification.md) of Network Resources).
- **Network Topology**: the connected graph of resources and connections used for path finding (derived from [Network Connection](../model/subjects/network/network-resource/network-connection.md)).
- **Virtual Network Function**: a software network function and its instances (specializes [Network Resource](../model/subjects/network/network-resource/network-resource.md)).
- **Spectrum Resource**: licensed frequency blocks and their use by sites (specializes [Network Resource](../model/subjects/network/network-resource/network-resource.md)).
- **Wholesale Order**: an order from a reseller for wholesale access or capacity (specializes [Product Order](../model/subjects/request/order/product-order.md)).
- **Network Capacity Plan**: forecast and planned capacity of network resources by area (specializes [Work Effort](../model/subjects/work/work-effort/work-effort.md) or an application plan).
- **Network Change**: a planned change to network resources with its window and approvals (specializes [Change Request](../model/subjects/request/order/change-request.md)).
- **Revenue Assurance Case**: an investigation of leakage between usage, rating, and billing (specializes [Case](../model/subjects/case/case/case.md)).
- **Regulatory Obligation**: a licence or regulatory duty with its reporting (specializes [Commitment](../model/subjects/agreement/agreement/commitment.md)).
- **Credit Check and Credit Class**: the result of a credit bureau check and the class that limits lines, device value, and deposit (specializes [Decision](../model/subjects/case/decision/decision.md)).
- **Security Deposit**: money held against the credit risk of an account and returned or applied after a period of good payment (specializes [Payment](../model/subjects/finance/payment/payment.md)).
- **Device Installment Plan**: a separate agreement to pay for a handset in monthly installments, whose remaining balance falls due on early termination (specializes [Agreement](../model/subjects/agreement/agreement/agreement.md)).
- **Number Block**: a range of numbers allocated by the numbering authority to the provider (groups [Communication Identifiers](../model/subjects/network/network-resource/communication-identifier.md)).
