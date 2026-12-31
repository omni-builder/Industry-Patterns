---
type: industry-pattern
title: "Cross-Industry Concepts"
description: "The concepts every industry pattern shares, and where each is defined."
---

# Cross-Industry Concepts

Applies to every kind of business: the concepts all industry patterns build on. When no industry pattern matches, start here and from the [business functions](../business-functions/README.md).

| Concept | Purpose |
|---|---|
| Party and Party Role | Represent people and organizations independently of the roles they perform. |
| Party Relationship | Represent relationships among people and organizations. |
| Product and Service | Represent what an organization offers or delivers. |
| Agreement | Represent contracts, policies, subscriptions, engagements, and service agreements. |
| Order or Request | Represent a request for a product, service, or action. |
| Status Lifecycle | Represent changes in the state of an agreement, order, claim, project, or service. |
| Contact Mechanism | Represent addresses, telephone numbers, email addresses, and communication identifiers. |
| Classification | Represent types, categories, segments, and hierarchies. |
| Subscription | Represent continuing entitlement to a product or service. |
| Invoice and Payment | Represent amounts charged and their settlement. |
| Recursive Relationship | Represent compositions and hierarchies such as product structures and nested work. |
| Analytic Fact | Record measured business facts at a stated grain for analysis. |

These are reusable modeling primitives, not fixed application schemas. Each industry pattern specializes and combines them.

## Purpose and boundary

The Cross-Industry pattern supplies stable business primitives that recur across domains. An industry pattern selects, specializes, and connects these primitives; an application pattern further constrains them.

It is not a single universal database schema. Concepts should be adopted only when the business needs the distinctions they provide.

## 1. Party and role

### Party

Canonical concept: [Party](../model/subjects/party/party/party.md).

The one record of a person or organization that every role, agreement, and transaction points to; duplicates are merged, never left to drift, because credit, consent, and history follow the Party.

### Person

Canonical concept: [Person](../model/subjects/party/party/person.md).

Needed wherever identity, age, death, or personal-data rules apply (patients, travelers, account holders, operators); it carries what is true of the person whatever role they play.

### Organization

Canonical concept: [Organization](../model/subjects/party/party/organization.md).

Customers, suppliers, insurers, and employers that contract in their own name; its legal name and registration identifiers are what agreements and invoices must show.

### Party Role

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md).

The capacity in which a Party acts (customer, supplier, employee, patient). Verification and suspension happen on the role, so a credit hold on a customer does not stop the same company being a supplier.

### Party Relationship

Canonical concept: [Party Relationship](../model/subjects/party/party/party-relationship.md).

Employment, ownership, agency, and guardianship between Parties; it is what proves that a person may sign for an organization or act for another person on a given date.

## 2. Contact and location

### Contact Mechanism

Canonical concept: [Contact Mechanism](../model/subjects/party/contact-mechanism/contact-mechanism.md).

Each address, phone number, or email is a record of its own, shared by Parties where true, and verified before legally required notices are sent to it.

### Party Contact

Canonical concept: [Party Contact](../model/subjects/party/contact-mechanism/party-contact.md).

Says which mechanism to use for which purpose (billing, shipping, emergency, legal notices); it keeps the billing address from being taken as the service site.

### Geographic Location

Canonical concept: [Geographic Location](../model/subjects/location/geographic-location/geographic-location.md).

The place in the world, with coordinates and jurisdiction, that sites and addresses refer to; jurisdiction decides tax, permits, and which regulations apply.

## 3. Classification

### Classification Scheme

Canonical concept: [Classification Scheme](../model/subjects/classification/classification/classification-scheme.md).

An owned, versioned code list (industry codes, customer segments, lift classes); publishing a new version rather than editing codes keeps past reports correct.

### Classification

Canonical concept: [Classification](../model/subjects/classification/classification/classification.md).

One category in a scheme. Use it when categories vary by organization or over time, and a first-class concept when the category has its own behavior.

### Classification Assignment

Canonical concept: [Classification Assignment](../model/subjects/classification/classification/classification-assignment.md).

Records that a subject was in a category from one date to another, so a reclassified customer or product keeps its history.

## 4. Product, service, and offering

### Product

Canonical concept: [Product](../model/subjects/product/product/product.md).

What is made, stocked, or delivered, defined once and independently of the channel or price it is sold at.

### Product Component

Canonical concept: [Product Component](../model/subjects/product/product/product-component.md).

The structure of bundles, kits, and assemblies; it decides what is fulfilled, priced, and returned together.

### Service

Canonical concept: [Service](../model/subjects/product/product/service.md).

Work or capability delivered rather than stocked; it needs scheduling, resources, and evidence of delivery that goods do not.

### Offering

Canonical concept: [Offering](../model/subjects/product/offering/offering.md).

How a product or service is made available in a market or channel and for which period; orders and quotes name the offering, not the bare product.

### Price

Canonical concept: [Price](../model/subjects/product/offering/price.md).

The amount and basis at which an offering is sold; agreements copy the price in force at acceptance, so later price changes do not reach back.

## 5. Agreement, commitment, and entitlement

### Agreement

Canonical concept: [Agreement](../model/subjects/agreement/agreement/agreement.md).

The terms the parties have accepted. Orders, entitlements, and charges are valid only within its effective period and scope, and amendments add dated term versions rather than overwriting.

### Agreement Role

Canonical concept: [Agreement Role](../model/subjects/agreement/agreement/agreement-role.md).

Which Party is buyer, provider, insured, guarantor, or beneficiary of an agreement, and from when; required roles must be filled before execution.

### Agreement Term

Canonical concept: [Agreement Term](../model/subjects/agreement/agreement/agreement-term.md).

Each price, limit, notice period, or service level as a dated value with a unit, so an event is judged against the term in force on its date.

### Commitment

Canonical concept: [Commitment](../model/subjects/agreement/agreement/commitment.md).

A promise under an agreement to deliver, buy, or perform by a time or quantity (a minimum spend, a delivery date); fulfillment is measured against it.

### Entitlement

Canonical concept: [Entitlement](../model/subjects/agreement/agreement/entitlement.md).

The right an agreement gives to receive something (coverage, service hours, access); it is checked before service and consumed by use.

### Subscription

Canonical concept: [Subscription](../model/subjects/agreement/agreement/subscription.md).

A continuing agreement that renews and bills by period; its own lifecycle (trial, active, suspended, cancelled) drives recurring charges.

## 6. Request, order, and fulfillment

### Request

Canonical concept: [Request](../model/subjects/request/request/request.md).

A need expressed before anything is committed; it is evaluated, priced, or authorized before it becomes an order.

### Order

Canonical concept: [Order](../model/subjects/request/order/order.md).

A committed instruction to supply under stated terms; once accepted, changes go through change requests.

### Order Line

Canonical concept: [Order Line](../model/subjects/request/order/order-line.md).

What is ordered, how many, and at what price; fulfillment, charges, and returns are tracked per line.

### Fulfillment

Canonical concept: [Fulfillment](../model/subjects/fulfillment/fulfillment/fulfillment.md).

The delivery that satisfies order lines or commitments, with the evidence (proof of delivery, completion record) that triggers billing.

## 7. Work, event, and outcome

### Business Event

Canonical concept: [Business Event](../model/subjects/work/status-type/business-event.md).

Something that happened at a time, recorded as it happened; events trigger work and rules and are corrected only by later events.

### Work Effort

Canonical concept: [Work Effort](../model/subjects/work/work-effort/work-effort.md).

Planned or performed work, nested from project to task; its actual times are the basis for time charges and productivity.

### Assignment

Canonical concept: [Assignment](../model/subjects/work/work-effort/assignment.md).

Puts a Party Role or resource on work for a period; qualification and availability are checked here.

### Outcome

Canonical concept: [Outcome](../model/subjects/work/work-effort/outcome.md).

The result the work achieved, kept apart from the work's status so that "completed" and "successful" are not confused.

## 8. Status and lifecycle

### Status Type

Canonical concept: [Status Type](../model/subjects/work/status-type/status-type.md).

The named states a concept may be in; each concept tracked independently has its own status types, rather than one status for the whole job.

### Status Transition

Canonical concept: [Status Transition](../model/subjects/work/status-type/status-transition.md).

The allowed moves between states and the operation that makes each; a move not listed is refused.

### Status History

Canonical concept: [Status History](../model/subjects/work/status-type/status-history.md).

When each state was entered, by whom, and why; service levels, ageing, and audits are measured from it.

## 9. Charge, invoice, and payment

### Charge

Canonical concept: [Charge](../model/subjects/finance/invoice/charge.md).

An amount owed because of an order line, usage, fulfillment, or event; every charge keeps its source so the invoice can be explained.

### Invoice

Canonical concept: [Invoice](../model/subjects/finance/invoice/invoice.md).

The demand for payment for a period or delivery; once issued it is corrected by credit notes, not edited.

### Invoice Line

Canonical concept: [Invoice Line](../model/subjects/finance/invoice/invoice-line.md).

One billed amount with its quantity, rate, and tax, traced to the charges it bills.

### Payment

Canonical concept: [Payment](../model/subjects/finance/payment/payment.md).

Money received or paid, which may cover several invoices or only part of one.

### Payment Allocation

Canonical concept: [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md).

Applies a payment to invoices or charges; any unallocated amount stays visible as credit on account.

## 10. Measurement and analytics

### Measure

Canonical concept: [Measure](../model/subjects/measurement/measure/measure.md).

The definition of what is measured, with its unit and calculation, so that the same figure means the same thing in every report.

### Measurement

Canonical concept: [Measurement](../model/subjects/measurement/measure/measurement.md).

One observed or calculated value of a measure for a subject and time, with its source and quality status.

### Analytic Fact

Canonical concept: [Analytic Fact](../model/subjects/measurement/measure/analytic-fact.md).

A business fact recorded at a declared grain (per order line per day, per crane per week) with lineage to the operational records it came from.

## Core relationship model

See the [canonical cross-domain relationship view](../model/relationships.md).

## Specialization rules

- Prefer a stable general concept plus typed roles over duplicated domain-specific party tables.
- Specialize a concept when the subtype introduces distinct behavior, rules, attributes, or relationships.
- Do not force Product and Service into one meaning when delivery, inventory, usage, or entitlement rules differ.
- Keep Agreement separate from Order: an Agreement establishes terms; an Order requests fulfillment under those terms.
- Keep Request separate from Order when evaluation or authorization occurs before commitment.
- Keep Work Effort separate from Use Case: Work Effort records business work; a Use Case specifies system-supported behavior toward an outcome.
- Keep Business Event immutable; corrections create superseding evidence rather than rewriting history where audit matters.
- Model effective dates on relationships whose truth changes over time.
- Give each concept the business tracks independently its own lifecycle; do not let one status on a parent drive them all.
- Keep business identity stable across system migrations; other systems' identifiers are recorded as [External Identifiers](../model/subjects/information/external-identifier/external-identifier.md), not used as the business identity.

## Baseline integrity rules

The rules live on the concept pages:

1. [Party](../model/subjects/party/party/party.md#integrity-rules): identity independent of roles; duplicates refused or merged with history.
2. [Party Role](../model/subjects/party/party/party-role.md#integrity-rules): one Party per role; verification before a role becomes active.
3. [Party Relationship](../model/subjects/party/party/party-relationship.md#integrity-rules): allowed role pairs; in force on the date of the act that relies on it.
4. [Contact Mechanism](../model/subjects/party/contact-mechanism/contact-mechanism.md#integrity-rules) and [Party Contact](../model/subjects/party/contact-mechanism/party-contact.md#integrity-rules): verified before required notices; one primary per purpose.
5. [Classification](../model/subjects/classification/classification/classification.md#integrity-rules) and [Classification Assignment](../model/subjects/classification/classification/classification-assignment.md#integrity-rules): unique codes, no cycles, history kept on reclassification.
6. [Agreement](../model/subjects/agreement/agreement/agreement.md#integrity-rules): execution needs every required role; executed terms are never overwritten.
7. [Agreement Role](../model/subjects/agreement/agreement/agreement-role.md#integrity-rules): signing authority on the date of acceptance.
8. [Agreement Term](../model/subjects/agreement/agreement/agreement-term.md#integrity-rules): no overlapping versions; events judged against the term in force on their date.
9. [Order Line](../model/subjects/request/order/order-line.md#integrity-rules)
10. [Fulfillment](../model/subjects/fulfillment/fulfillment/fulfillment.md#integrity-rules)
11. [Status Transition](../model/subjects/work/status-type/status-transition.md#integrity-rules)
12. [Invoice Line](../model/subjects/finance/invoice/invoice-line.md#integrity-rules)
13. [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md#integrity-rules)
14. [Measurement](../model/subjects/measurement/measure/measurement.md#integrity-rules)
15. [Analytic Fact](../model/subjects/measurement/measure/analytic-fact.md#integrity-rules)
16. [Case](../model/subjects/case/case/case.md#integrity-rules) and [Decision](../model/subjects/case/decision/decision.md#integrity-rules): resolution before closure; decisions superseded, never edited.

## Questions the AI should ask

1. Which Party types and roles exist, and may one Party perform several roles? **Default:** persons and organizations, each able to hold several roles at once (a customer that is also a supplier) — separate Party from role unless the business truly has one kind of counterparty.
2. Which relationships require history or effective dating? **Default:** party roles, party relationships, contact purposes, agreement roles and terms, and classification assignments — anything an audit, a renewal, or a report for a past period depends on.
3. Are Products, Services, Offerings, and Prices meaningfully distinct here? **Default:** yes when the same product is sold through more than one channel or at more than one price, or when services need scheduling; collapse Offering into Product only for a single-channel business with one price list.
4. What Agreements establish the terms, rights, and obligations? **Default:** one Agreement per customer contract, with framework (master) agreements where large customers negotiate once and buy many times.
5. Does a Request require evaluation before it becomes an Order? **Default:** yes when price, feasibility, credit, or authorization is decided per request (quotes, lift requests, prior authorizations); no for catalog orders at list price.
6. What constitutes fulfillment, and what evidence proves it? **Default:** a signed or confirmed delivery or completion record per order line; billing waits for it.
7. Which events trigger work, rules, notifications, or lifecycle transitions? **Default:** the operations named in each concept page's Operations list; record each as a Business Event with its time and actor.
8. Which statuses need governed transitions and history? **Default:** every concept with its own Lifecycle section on its page; keep the status history of each, not only the current status.
9. What creates a Charge, and must every Invoice Line trace to its source? **Default:** yes — every invoice line traces to its charges and every charge to its order line, usage record, fulfillment, or event.
10. Can Payments cover multiple Invoices or be partial? **Default:** both; allocate payments to invoices or charges and keep any unallocated amount as credit on account.
11. What measures and analytic grains are required? **Default:** define each measure once with its unit and calculation, and record facts at the lowest grain the decisions need (per line per day), aggregating from there.
12. Which concepts should the selected industry pattern specialize? **Default:** only those where the industry adds rules, a lifecycle, or required relationships; otherwise use the common concept under the industry's term as an alias.
13. Which records must never be edited once used, and how are they corrected? **Default:** issued invoices, executed agreements, decisions, and business events; corrections are new records that reference what they correct.

## MDE application

For a new industry pattern:

1. Select only the relevant cross-industry primitives.
2. Rename display terminology without losing canonical meaning.
3. Add industry-specific specializations, roles, events, states, and rules.
4. Define entity operations on the resulting domain concepts.
5. Define capabilities and actor-goal Use Cases that invoke those operations.
6. Add scenarios, verification, and analytics as separate but traceable knowledge.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Industry lifecycles, events, baseline rules, and variant choices continue to constrain the selected concepts.

| Source term | Canonical concept | Subject |
|---|---|---|
| Party | [Party](../model/subjects/party/party/party.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Person | [Person](../model/subjects/party/party/person.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Organization | [Organization](../model/subjects/party/party/organization.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Party Role | [Party Role](../model/subjects/party/party/party-role.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Party Relationship | [Party Relationship](../model/subjects/party/party/party-relationship.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Contact Mechanism | [Contact Mechanism](../model/subjects/party/contact-mechanism/contact-mechanism.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Party Contact | [Party Contact](../model/subjects/party/contact-mechanism/party-contact.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Geographic Location | [Geographic Location](../model/subjects/location/geographic-location/geographic-location.md) | [Locations and Sites](../model/subjects/location/README.md) |
| Classification Scheme | [Classification Scheme](../model/subjects/classification/classification/classification-scheme.md) | [Classification](../model/subjects/classification/README.md) |
| Classification | [Classification](../model/subjects/classification/classification/classification.md) | [Classification](../model/subjects/classification/README.md) |
| Classification Assignment | [Classification Assignment](../model/subjects/classification/classification/classification-assignment.md) | [Classification](../model/subjects/classification/README.md) |
| Product | [Product](../model/subjects/product/product/product.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Product Component | [Product Component](../model/subjects/product/product/product-component.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Service | [Service](../model/subjects/product/product/service.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Offering | [Offering](../model/subjects/product/offering/offering.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Price | [Price](../model/subjects/product/offering/price.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Agreement | [Agreement](../model/subjects/agreement/agreement/agreement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Agreement Role | [Agreement Role](../model/subjects/agreement/agreement/agreement-role.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Agreement Term | [Agreement Term](../model/subjects/agreement/agreement/agreement-term.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Commitment | [Commitment](../model/subjects/agreement/agreement/commitment.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Entitlement | [Entitlement](../model/subjects/agreement/agreement/entitlement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Subscription | [Subscription](../model/subjects/agreement/agreement/subscription.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Request | [Request](../model/subjects/request/request/request.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Order | [Order](../model/subjects/request/order/order.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Order Line | [Order Line](../model/subjects/request/order/order-line.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Fulfillment | [Fulfillment](../model/subjects/fulfillment/fulfillment/fulfillment.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Business Event | [Business Event](../model/subjects/work/status-type/business-event.md) | [Work and Projects](../model/subjects/work/README.md) |
| Work Effort | [Work Effort](../model/subjects/work/work-effort/work-effort.md) | [Work and Projects](../model/subjects/work/README.md) |
| Assignment | [Assignment](../model/subjects/work/work-effort/assignment.md) | [Work and Projects](../model/subjects/work/README.md) |
| Outcome | [Outcome](../model/subjects/work/work-effort/outcome.md) | [Work and Projects](../model/subjects/work/README.md) |
| Status Type | [Status Type](../model/subjects/work/status-type/status-type.md) | [Work and Projects](../model/subjects/work/README.md) |
| Status Transition | [Status Transition](../model/subjects/work/status-type/status-transition.md) | [Work and Projects](../model/subjects/work/README.md) |
| Status History | [Status History](../model/subjects/work/status-type/status-history.md) | [Work and Projects](../model/subjects/work/README.md) |
| Charge | [Charge](../model/subjects/finance/invoice/charge.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Invoice | [Invoice](../model/subjects/finance/invoice/invoice.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Invoice Line | [Invoice Line](../model/subjects/finance/invoice/invoice-line.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment | [Payment](../model/subjects/finance/payment/payment.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment Allocation | [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Measure | [Measure](../model/subjects/measurement/measure/measure.md) | [Measurement and Usage](../model/subjects/measurement/README.md) |
| Measurement | [Measurement](../model/subjects/measurement/measure/measurement.md) | [Measurement and Usage](../model/subjects/measurement/README.md) |
| Analytic Fact | [Analytic Fact](../model/subjects/measurement/measure/analytic-fact.md) | [Measurement and Usage](../model/subjects/measurement/README.md) |

## Concepts applications typically add

Not in the canonical model: an application adds them in its own Specs when it needs the distinction, specializing the canonical concept named.

- **Postal Address**, **Email Address**, **Telephone Number** (specialize [Contact Mechanism](../model/subjects/party/contact-mechanism/contact-mechanism.md)): when each kind needs its own attributes and validation (postal format, number portability, bounce handling).
- **Customer Segment** (specializes [Classification](../model/subjects/classification/classification/classification.md)): the business's own segmentation, usually one scheme with mutually exclusive categories.
- **Price Break** (specializes [Agreement Term](../model/subjects/agreement/agreement/agreement-term.md)): tiered or volume pricing agreed with one customer.
- **Recurring Charge Schedule** (specializes [Charge](../model/subjects/finance/invoice/charge.md)): the periods and amounts a subscription or rental bills.
