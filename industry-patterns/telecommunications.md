---
type: industry-pattern
title: "Telecommunications"
description: "Products, services and network resources, service orders and provisioning, number porting, usage, billing."
---

# Telecommunications

Everything needed to elicit the requirements of this kind of business is on this page: its capabilities, and for each one its entities, lifecycles, rules, use cases, and the questions to ask with their defaults. The linked canonical concepts give attribute-level detail when a concept needs it; nothing here requires opening them.

## When to use

The business is a telecommunications provider. It defines commercial products and technical services; qualifies service availability; quotes and contracts customers; captures and decomposes orders; reserves, configures, activates, and assures network resources; manages subscriptions, numbers, SIMs, and number portability; collects and mediates usage; rates and bills charges; collects overdue balances; settles partners; and disconnects or migrates services.

## How the business works

**Customer Need → Product Offering → Service Qualification → Quote/Agreement → Product Order → Decomposition into Service and Resource Orders → Resource and Number Assignment → Provisioning/Activation → Product Instance Active → Usage/Assurance → Rating/Billing → Collections → Change/Suspend/Disconnect**

A Communications Service Provider defines Product Offerings that bundle commercial terms with technical Service Specifications. A Customer requests service at one or more locations or endpoints. Qualification evaluates coverage, capacity, compatibility, construction, portability, and delivery feasibility. An accepted offer becomes a Product Order whose items add, modify, suspend, resume, or delete the customer's Product Instances. A Subscription groups the Product Instances a customer holds under one Customer Agreement.

The Product Order is decomposed into service and resource orders. Customer-facing services are designed and implemented by resource-facing services. Network resources, numbers, and SIMs are reserved and assigned, physical or virtual components are installed or configured, a number may be ported in from another provider, and testing supports activation. Activation starts billing of the Product Instance. Once active, alarms, trouble reports, and usage records support assurance and billing. Usage is collected, mediated, guided to the service that held the number at the time, rated against allowances, and summarized into charges on the bill cycle, with proration for mid-cycle changes. Unpaid balances move through dunning steps that restrict, suspend, and finally disconnect service. Changes, moves, suspensions, migrations, and termination are effective-dated, so the configuration and commercial terms that applied at each time remain reconstructible.

The layering follows the TM Forum Information Framework (SID): Product (what the customer buys and holds), Service (customer-facing and resource-facing), and Resource.

## Levels

Choose one level for the application. Each capability and entity below is marked with the level it enters at; a higher level includes the lower ones. A relationship, lifecycle, rule, or event that names an entity applies from the level at which that entity enters.

| Level | Use for | In short |
|---|---|---|
| **Simple** | A focused subscription, connectivity, or usage-billing prototype | Customer, product and offering, product instance and subscription, product order, customer-facing service, network resource, communication identifier, usage event, charge, invoice, and payment. |
| **Standard** | The default: an operational provider | Adds versioned catalog with prices, components, and specifications; qualification; agreements, commitments, and billing accounts; order items, service orders, and provisioning to activation; resource-facing services, endpoints, circuits, connections, and assignments; SIMs and porting; trouble tickets, alarms, and service levels; mediation, rating, and allowances; adjustments, disputes, and dunning. |
| **Enterprise** | Multi-network, wholesale, roaming, partner, converged, or regulated operations | Adds channels and eligibility rules, field work orders, outages with service impact and performance measurement, interconnect agreements with partner services, partner usage, and settlement, and most of the concepts under [Concepts applications typically add](#concepts-applications-typically-add). |

Logical and physical resources and numbering inventory are kinds of Network Resource ([Service and Network Inventory](#service-and-network-inventory)) and Communication Identifier ([Numbers, SIMs, and Porting](#numbers-sims-and-porting)). Bundles are Product Instances that contain other Product Instances. Roaming events are Partner Usage ([Partners and Settlement](#partners-and-settlement)).

In Simple, a Product Offering presents its Product directly, and Usage Events are priced straight into Charges. From Standard, an offering presents a Product Version, and usage passes through Mediation Records and Rated Usage first.

## Roles

| Role | What they do |
|---|---|
| Communications Service Provider | Offers and operates telecommunications services. |
| Customer | Purchases products; holds the credit class. |
| Account Holder | Liable for a Customer or Billing Account and authorized to order, port, and swap SIMs. |
| Service User | Person, organization, device, or system using a Service (the user of a line). |
| Service Provider | Technically responsible for all or part of a Service. |
| Network Operator | Operates network infrastructure or a network domain. |
| Losing (Donor) Provider | Provider from which a number is ported out. |
| Gaining (Recipient) Provider | Provider to which a number is ported in. |
| Wholesale or Roaming Partner | Provider supplying or purchasing wholesale, interconnect, or roaming services. |
| Dealer or Agent | Intermediary selling or servicing offerings. |
| Order Manager | Resolves order fallout, holds, and in-flight amendments. |
| Field Technician | Installs, tests, repairs, or recovers resources. |
| Network Engineer | Designs and changes services or network resources. |
| Service Assurance Agent | Receives, diagnoses, and resolves service problems. |
| Collections Agent | Manages overdue balances, payment arrangements, and dunning exceptions. |
| Fraud Analyst | Reviews SIM swaps, port-outs, and usage anomalies. |

Customer, Account Holder, Service User, Contact, and authenticated User are distinct Party Roles and may be performed by different Parties.

## Capabilities

| Capability | Level | What the business does | Main entities |
|---|---|---|---|
| [Product Catalog](#product-catalog) | Simple | Defines what can be sold, at what price, to whom, and which technical services deliver it | Telecommunications Product, Product Offering |
| [Customers, Accounts, and Subscriptions](#customers-accounts-and-subscriptions) | Simple | Keeps who the customers are, what they agreed to, and which products they hold | Customer, Subscription, Product Instance |
| [Ordering](#ordering) | Simple | Quotes, captures, validates, and tracks the customer's order | Product Order |
| [Service and Network Inventory](#service-and-network-inventory) | Simple | Keeps what service runs for whom, and on which network resources, over time | Customer-Facing Service, Network Resource |
| [Numbers, SIMs, and Porting](#numbers-sims-and-porting) | Simple | Manages numbers and other identifiers as inventory, pairs SIMs with lines, and ports numbers between providers | Communication Identifier, Port Request |
| [Usage and Rating](#usage-and-rating) | Simple | Collects and mediates usage, and rates it against allowances and prices | Usage Event, Rating Rule |
| [Billing and Payments](#billing-and-payments) | Simple | Bills the charges of the period, takes payments, and corrects by adjustment | Charge, Invoice, Payment |
| [Service Qualification](#service-qualification) | Standard | Answers whether, how fast, and by when a service can be delivered at a location | Service Qualification |
| [Fulfillment and Activation](#fulfillment-and-activation) | Standard | Decomposes the order, reserves and configures resources, tests, and activates the service | Service Order, Service Activation |
| [Service Assurance](#service-assurance) | Standard | Handles faults, alarms, and outages, and measures service levels | Trouble Ticket, Alarm |
| [Collections](#collections) | Standard | Moves overdue accounts through dunning steps and agrees payment arrangements | Dunning Treatment |
| [Partners and Settlement](#partners-and-settlement) | Enterprise | Buys and sells wholesale, interconnect, and roaming services and settles them with other providers | Interconnect Agreement, Settlement |

Business functions each capability answers to, from the [function list](../business-functions/functions.md), are named under it. The main entities are a judgement of what a user starts from in that capability.

### Product Catalog

Defines the commercial products and offerings with their prices, components, and eligibility, and the technical service and resource specifications that deliver them. Commercial and technical definitions are kept separate and versioned.

Business functions: Manage Product and Service Catalogs; Manage Pricing and Terms.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Telecommunications Product | Simple | The catalog definition of what can be sold (a mobile plan, a fiber broadband product, a handset, a managed SD-WAN site); marketing, legal, and pricing approvals attach to its versions, not to orders. | [Product](../model/subjects/product/product/product.md) |
| Product Offering | Simple | What sales and self-service actually present: a Product Version in a market, channel, and segment, with a contract term; a SIM-only 24-month offering and a handset-bundle offering can share one product. | [Offering](../model/subjects/product/offering/offering.md) |
| Product Version | Standard | Each change to components, eligibility, or commercial terms is a new version with its own effective dates, so a Product Instance sold three years ago can still be explained, migrated, or terminated on the terms it was sold under. | [Product Version](../model/subjects/product/product/product-version.md) |
| Product Offering Price | Standard | The one-time, recurring, and usage prices of an offering; the agreed price is copied to the Product Instance at order time and prorated by day when a product starts, stops, or changes mid-cycle. | [Price](../model/subjects/product/offering/price.md) |
| Product Component | Standard | Defines what a bundle may contain (one broadband access, zero to four mobile lines, an optional TV box) with minimum, maximum, and default quantities, and maps each component to the service specifications that deliver it. | [Product Component](../model/subjects/product/product/product-component.md) |
| Service Specification | Standard | The technical definition that decomposition uses: which customer-facing service a product component needs, and which resource-facing services and resources implement it. | [Service Specification](../model/subjects/network/service-specification/service-specification.md) |
| Resource Specification | Standard | States capacity and oversubscription limits that assignment enforces, such as ports per card or subscribers per access node. | [Resource Specification](../model/subjects/network/service-specification/resource-specification.md) |
| Eligibility Rule | Enterprise | Decides who may buy an offering (new customers only, business segment, existing broadband customers for a converged discount, credit class) and is checked when the order is validated. | [Offering Condition](../model/subjects/product/offering/offering-condition.md) |
| Channel | Enterprise | Retail store, dealer, telesales, web, or wholesale portal; offerings, commissions, and some eligibility rules differ by channel. | [Channel](../model/subjects/product/offering/channel.md) |

Relationships: a Telecommunications Product has Product Versions (1:M), each containing Product Components (1:M). A Product Offering offers one Product Version and has Product Offering Prices (1:M). A Product Component maps to Service Specifications (M:M), and a Service Specification requires Resource Specifications (M:M).

Rules:

- Offerings are sold only while Active for the market, channel, segment, and date.
- A change to an offering creates a new version.

Events: Offering Published, Changed, or Withdrawn.

Candidate use cases: Define Product Version; Publish Offering; Configure Bundle; Retire Offering.

Questions:

1. Which sectors are in scope: fixed, mobile, broadband, voice, messaging, cable, satellite, media, IoT, managed network, wholesale, or converged? **Default:** one retail sector (mobile or fixed broadband) with voice — converged and wholesale add bundles across sectors and partner orders, so take them only when the business sells them.
2. Which providers, brands, markets, legal entities, network domains, currencies, and jurisdictions apply? **Default:** one legal entity, one brand, one currency, one regulator — each extra brand or market multiplies offerings and eligibility rules, so confirm before modeling Brand and Market.
3. How are Products, Offerings, bundles, prices, Service Specifications, and Resource Specifications governed and versioned? **Default:** versioned Product and Specification with effective dates; existing Product Instances stay on their version until a migration order moves them — required for explaining old contracts.

### Customers, Accounts, and Subscriptions

Keeps the customer with its accounts, the agreement it signed, its commitments, and the product inventory: every product the customer holds, with the prices and terms agreed.

Business functions: Manage Subscriptions; Manage Contracts and Agreements.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Customer | Simple | The party that buys; its credit class from the credit check decides deposits, the number of lines, and the device value it may take on installments. | [Customer](../model/subjects/party/party/customer.md) |
| Subscription | Simple | The customer's continuing arrangement under an agreement, grouping the Product Instances it holds; billing, commitments, and suspension follow the Product Instances in it. | [Subscription](../model/subjects/agreement/agreement/subscription.md) |
| Product Instance | Simple | The product inventory: each product the customer holds with its agreed prices, characteristics, dates, and status. Order items act on it, billing charges it, and a bundle is a Product Instance containing others. | [Product Instance](../model/subjects/product/product-instance/product-instance.md) |
| Customer Account | Standard | Groups a customer's products and contacts; a business customer may have one customer account per site or cost center. | [Customer Account](../model/subjects/party/customer-account/customer-account.md) |
| Billing Account | Standard | Carries the bill cycle, payment method, and balance; the bill cycle day decides proration and when dunning starts, and one customer account may pay through several billing accounts. | [Billing Account](../model/subjects/finance/invoice/billing-account.md) |
| Customer Agreement | Standard | The signed terms (frame agreement for business, terms of service for consumers) that set commitments, SLAs, and the price-change notice the provider must give. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |
| Subscription Party | Standard | Separates the account holder who is liable from the user of a line (a child's phone, an employee's SIM), which matters for authentication, privacy, and porting authority. | [Agreement Role](../model/subjects/agreement/agreement/agreement-role.md) |
| Minimum Term Commitment | Standard | The customer's undertaking to keep a product for a term (12, 24, 36 months) in exchange for a discount or subsidized device; ending early raises the early termination charge. | [Commitment](../model/subjects/agreement/agreement/commitment.md) |

Relationships: a Customer owns Customer Accounts (1:M), and a Customer Account has Billing Accounts (1:M). A Customer Agreement governs Subscriptions (1:M). A Subscription includes Product Instances (1:M). A Product Instance instantiates one Product Offering and may contain other Product Instances (1:M).

Lifecycles:

- Product Instance: Pending Active → Active ↔ Suspended → Pending Terminate → Terminated. Aborted when the order is cancelled before activation.

Rules:

- Product Instances are created, changed, and ended only by order items.
- A Product Instance keeps its agreed prices.
- Early termination raises the commitment's charge.

Events: Product Instance Activated, Changed, Suspended, or Terminated (billing start, change, and stop). Credit Check Completed.

Candidate use cases: Register Customer; Check Credit; Establish Agreement; Manage Billing Account.

Questions:

1. Which Customer, Account, Subscriber, User, Contact, and payer roles exist? **Default:** Customer, Customer Account, Billing Account, account holder, and line user as separate roles — a single person often plays all of them in consumer mobile, but the line user differs for family and business plans.
2. Which credit checks, deposits, credit limits, and device installment plans apply? **Default:** a credit check at order validation assigns a credit class that limits lines and device value; a deposit or lower limit for low classes; device installments as a separate agreement whose remaining balance falls due on early termination.
3. What commitment and early termination rules apply? **Default:** 24-month commitment for subsidized offerings, early termination charge equal to the remaining monthly discount or a declining fee, waived for provider fault or the customer's regulatory right to exit after a price rise.

### Ordering

Quotes where prices are negotiated, then captures the customer's order, validates it, commits a date, and tracks it. Every change to what the customer holds is an order item action on a Product Instance.

Business functions: Prepare and Accept Orders.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Product Order | Simple | The customer's order and what customer care tracks; it is validated (qualification, credit, eligibility), acknowledged with a committed date, decomposed, and can be amended or cancelled only before its point of no return. | [Product Order](../model/subjects/request/order/product-order.md) |
| Product Order Item | Standard | One action (add, modify, suspend, resume, delete) on one Product Instance; moves, upgrades, and disconnects are expressed as item actions, so the order says exactly what changes in the product inventory. | [Product Order Item](../model/subjects/request/order/product-order-item.md) |
| Telecommunications Quote | Standard | Used mainly for business and wholesale sales, where one-time, recurring, and construction charges are negotiated before the order. | [Quote](../model/subjects/request/quote/quote.md) |

It acts on the Product Instance from [Customers, Accounts, and Subscriptions](#customers-accounts-and-subscriptions) and relies on the qualification from [Service Qualification](#service-qualification).

Relationships: a Product Order contains Product Order Items (1:M). A Product Order Item creates or changes one Product Instance.

Lifecycles:

- Product Order: Draft → Submitted → Acknowledged → In Progress → Completed, with Pending, Held, Partial, Failed, Rejected, and Assessing Cancellation → Cancelled (TM Forum TMF622 states).
- Product Order Item: per item, with its own point of no return.

Rules:

- A Product Order is validated (account, billing account, qualification, credit class) before submission.
- Item actions must match the product inventory.
- Amendment and cancellation are possible only before the point of no return.

Events: Quote Issued or Accepted. Product Order Submitted, Acknowledged, Amended, Held, Cancelled, or Completed. Point of No Return Reached.

Use cases: [Capture Product Order](../model/subjects/network/use-cases/capture-product-order.md) (MACD actions, credit and qualification checks, in-flight amendment). Candidates: Amend Order in Flight; Cancel Order; Migrate Product.

Questions:

1. Which order actions and decomposition rules apply to add, change, move, suspend, resume, migrate, and disconnect? **Default:** item actions add, modify, suspend, resume, delete; a move is a modify of the place when the access technology allows it, else delete and add with the number kept — the TM Forum action set keeps the order aligned with the product inventory.

### Service and Network Inventory

Keeps the service inventory (what runs for whom) and the network inventory (what it runs on), linked by effective-dated assignments so that past configurations can be reconstructed.

Business functions: Manage Asset Lifecycle; Monitor Resource Utilization.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Customer-Facing Service | Simple | The service the customer can name and complain about (the voice line, the broadband service); trouble tickets, SLAs, and outage notifications are stated against it. | [Customer-Facing Service](../model/subjects/network/service-instance/customer-facing-service.md) |
| Network Resource | Simple | Physical, logical, and virtual resources with independent lifecycle, administrative, and operational states; free capacity is derived from assignments and reservations, never stored as a "reserved" status. | [Network Resource](../model/subjects/network/network-resource/network-resource.md) |
| Service Instance | Simple | The service inventory: what runs for whom, with an effective-dated history of characteristics and resources; its restricted and suspended states are what dunning and fraud barring set. | [Service Instance](../model/subjects/network/service-instance/service-instance.md) |
| Resource-Facing Service | Standard | The network view that implements customer-facing services (access line, VLAN, bearer profile); one may be shared, such as an access line carrying both voice and broadband. | [Resource-Facing Service](../model/subjects/network/service-instance/resource-facing-service.md) |
| Service Characteristic | Standard | Speed profile, static IP, feature flags; values must be allowed by the specification version and are effective-dated. | [Service Characteristic](../model/subjects/network/service-instance/service-characteristic.md) |
| Network Component | Standard | Cards, ports, and modules within a resource, tracked by position for repair and capacity planning. | [Network Component](../model/subjects/network/network-resource/network-component.md) |
| Network Endpoint | Standard | Demarcation points and interfaces where services and circuits terminate. | [Network Endpoint](../model/subjects/network/network-resource/network-endpoint.md) |
| Circuit | Standard | Point-to-point connectivity for business and wholesale services, with A and Z ends and route-diversity requirements. | [Circuit](../model/subjects/network/network-resource/circuit.md) |
| Network Connection | Standard | Links of the topology used for path finding and impact analysis. | [Network Connection](../model/subjects/network/network-resource/network-connection.md) |
| Service-Resource Assignment | Standard | The effective-dated link that answers which service used which port, number, or SIM at a given time; fault impact and usage guiding rely on it. | [Service-Resource Assignment](../model/subjects/network/service-instance/service-resource-assignment.md) |

Relationships: a Product Instance is realized by Customer-Facing Services (M:M), and a Customer-Facing Service is implemented by Resource-Facing Services (M:M). A Service Instance instantiates one Service Specification, has Service Characteristics (1:M), and uses Network Resources (M:M, through assignment). A Circuit terminates at one Network Endpoint at its A end and one at its Z end.

Lifecycles:

- Service Instance: Designed → Reserved → Inactive → Active ↔ Restricted ↔ Suspended → Terminated.
- Network Resource: independent lifecycle, administrative, and operational states. Availability is derived from assignments and reservations, never a "Reserved" status.

Rules:

- Customer-facing services realize Product Instances and carry trouble and SLAs.
- Resource-facing services are never priced.
- Assignments never exceed capacity, and an exclusive resource has one active assignment at a time.
- Assignment history is never deleted.

Events: Resource Reserved, Assigned, Configured, Recovered, or Retired. Service Restricted, Suspended, Resumed, Migrated, or Terminated.

Candidate use cases: Assign Circuit; Recover Equipment.

Questions:

1. Which Services are customer-facing, resource-facing, partner-supplied, shared, or composite? **Default:** model both layers; one customer-facing service per sellable capability, resource-facing services per network domain — skipping the layer works only for a single-technology prototype.
2. Which physical, logical, virtual, identifier, spectrum, and capacity resources must be inventoried? **Default:** numbers, SIMs, customer-premises equipment, and access ports; the rest only where order fulfillment or fault impact needs them — full network inventory is its own program.
3. How are circuits, connections, endpoints, topology, protection, diversity, and service-resource assignments modeled? **Default:** effective-dated Service-Resource Assignments for every exclusive resource; circuits with A and Z ends only for business and wholesale connectivity.

### Numbers, SIMs, and Porting

Manages numbers and other identifiers as inventory that is reserved, assigned, quarantined, and reused. Pairs SIMs with mobile lines, and moves numbers between providers on a confirmed port date.

Business functions: Manage Asset Lifecycle.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Communication Identifier | Simple | Numbers, IP addresses, IMSIs, and other identifiers managed as inventory with reservation expiry, quarantine (aging), porting, and return to the range holder. | [Communication Identifier](../model/subjects/network/network-resource/communication-identifier.md) |
| SIM Profile | Standard | The physical SIM or eSIM profile paired with a mobile line; SIM swaps need strong authentication and set a hold on port-outs to counter SIM-swap fraud. | [SIM Profile](../model/subjects/network/network-resource/sim-profile.md) |
| Port Request | Standard | Moves a customer's number from the losing to the gaining provider on a confirmed port date; a rejected port (wrong account number or PIN) keeps the voice item of the order pending until corrected. | [Port Request](../model/subjects/network/service-order/port-request.md) |

Identifiers are assigned to services through the Service-Resource Assignment from [Service and Network Inventory](#service-and-network-inventory).

Relationships: a Communication Identifier is assigned through Service-Resource Assignments (1:M). A SIM Profile holds Communication Identifiers (1:M). A Product Order Item raises at most one Port Request, and a Port Request transfers Communication Identifiers (M:M).

Lifecycles:

- Communication Identifier: Available → Reserved → Assigned → Quarantined → Available, with Ported In, Ported Out, and Retired.
- SIM Profile: physical SIM stock lifecycle and GSMA SGP.22 eSIM profile states.
- Port Request: Submitted → Confirmed → Activated → Completed, or Rejected with a reason code.

Rules:

- Identifiers are unique in their namespace.
- Reservations expire, released numbers rest in quarantine, and ported-in numbers return to the range holder.
- Ports need the subscriber's authorization, respect the minimum porting interval, and cannot be refused for debt.
- SIM swaps need strong authentication and hold port-outs.

Events: Number Reserved, Assigned, Quarantined, Released, Ported In, or Ported Out. Port Request Submitted, Confirmed, Rejected, or Completed. SIM Allocated, Activated, Swapped, or Deactivated.

Use cases: [Port In Number](../model/subjects/network/use-cases/port-in-number.md). Candidates: Reserve Number; Swap SIM; Port Out Number.

Questions:

1. What are the number reservation, quarantine, and porting rules? **Default:** reservations expire after 30 days, released numbers rest 90 days before reuse, ported-in numbers return to the range holder, port-out PIN required and port dates no earlier than the regulator's minimum interval.

### Usage and Rating

Collects raw usage from the network, mediates it into clean records, guides each record to the service that held the identifier at the time, and rates it against allowances and prices.

Business functions: Establish Charges.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Usage Event | Simple | Raw call detail records and data session records from the network, kept with source and sequence for audit and duplicate detection. | [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) |
| Mediation Record | Standard | The validated, deduplicated, normalized, and possibly aggregated usage (partial records of a long data session combined into one) that is guided to a service and passed to rating. | [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) |
| Rating Rule | Standard | Turns mediated usage into amounts: the version effective at the event time, allowances first, then tiers, time bands, destinations, and rounding. | [Price Rule](../model/subjects/product/offering/price-rule.md) |
| Rated Usage | Standard | The rated result per event, summarized into usage charges on the bill; it keeps the allowance consumed and the rule version used. | [Charge](../model/subjects/finance/invoice/charge.md) |
| Allowance or Bucket | Standard | Included minutes, data, or a prepaid monetary balance; in real-time (online) charging, units are reserved before use and debited after, and a prepaid balance cannot go below zero. | [Allowance or Bucket](../model/subjects/agreement/agreement/allowance-or-bucket.md) |

Relationships: a Service Instance produces Usage Events (1:M). Usage Events are mediated into Mediation Records (M:M). A Mediation Record is rated as Rated Usage (1:M), and Rated Usage is summarized into one Charge.

Lifecycles:

- Usage Record: Usage Event → Mediation Record → Rated Usage.
- Rating Rule: Draft → Active → Superseded. The old version still rates events that occurred before the new one took over.

Rules:

- Usage is deduplicated before rating, rated with the rule version in force at event time, consumes allowances first, and keeps its lineage.
- Usage is guided by the identifier assignment at event time.

Events: Usage Event Received, Rejected, Recycled, or Rated. Allowance Consumed, Exhausted, or Reset. Prepaid Balance Topped Up.

Use cases: [Rate Usage and Close Bill Cycle](../model/subjects/network/use-cases/rate-usage-and-close-bill-cycle.md) (with proration). Candidates: Collect Usage; Mediate Record; Charge Prepaid Session; Rate Usage.

Questions:

1. What usage formats, sources, mediation stages, duplicate rules, corrections, and late-arrival rules are required? **Default:** collect, validate, deduplicate on source and sequence, normalize, aggregate partials, guide by identifier assignment at event time, rate; late events rated at the event time's rules and billed on the next bill.
2. How do allowances, sharing, tiers, time bands, roaming, partner rates, discounts, taxes, and rounding affect rating? **Default:** allowances consumed first, then the offering's rates; voice rounded per started minute, data per started megabyte; taxes calculated on the invoice, not per event.
3. Are services postpaid, prepaid, or both, and is charging real-time? **Default:** postpaid with offline rating for fixed and business; prepaid mobile needs online charging that reserves units before use and stops service at zero balance.

### Billing and Payments

Produces the bill on the bill cycle day from the charges of the period, allocates payments to the balance, and corrects errors and grants credits by adjustment.

Business functions: Bill and Invoice; Collect and Disburse Payments.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Charge | Simple | One-time, recurring (prorated for partial periods), usage, early termination, and credit amounts on a billing account, each tracing to its product instance, usage, or adjustment. | [Charge](../model/subjects/finance/invoice/charge.md) |
| Invoice | Simple | The bill produced on the bill cycle day from the charges of the period; once issued it is corrected only by adjustments on a later bill. | [Invoice](../model/subjects/finance/invoice/invoice.md) |
| Payment | Simple | Payments by direct debit, card, or at a store, allocated to the billing account balance; a payment received during dunning lifts the barring once the overdue amount is cleared. | [Payment](../model/subjects/finance/payment/payment.md) |
| Adjustment | Standard | Credits and debits on a billing account (goodwill, SLA credit, billing error correction), each with reason and approval limits by role. | [Adjustment](../model/subjects/finance/invoice/adjustment.md) |
| Billing Dispute | Standard | A customer challenge to a charge; the disputed amount is excluded from dunning while the dispute is open. | [Dispute](../model/subjects/case/case/dispute.md) |

It bills the Billing Account from [Customers, Accounts, and Subscriptions](#customers-accounts-and-subscriptions). Usage charges come from the Rated Usage of [Usage and Rating](#usage-and-rating), whose use case Rate Usage and Close Bill Cycle closes the bill.

Relationships: a Billing Account receives Charges (1:M), Invoices (1:M), and Payments (1:M).

Rules:

- Recurring charges are prorated by day.
- Adjustments carry reason and approval and never edit an issued invoice.

Events: Bill Cycle Closed; Invoice Issued. Payment Received. Charge Created, Adjusted, or Reversed. Billing Dispute Opened or Resolved.

Candidate use cases: Generate Invoice; Apply Payment; Adjust Charge; Resolve Billing Dispute.

Questions:

1. How are mid-cycle changes billed? **Default:** daily proration of recurring charges by actual days in the bill cycle, recurring charges billed in advance and usage in arrears; upgrades take effect immediately, downgrades at the next bill cycle.

### Service Qualification

Answers a customer's need before there is an order: whether, how fast, and by when a service can be delivered at a location. An order relies on a qualification that has not expired.

Business functions: Manage Service Requests; Manage Facilities and Locations.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Service Request | Standard | A customer's need before there is an order (fiber at a new address, a site connectivity enquiry), which qualification answers. | [Service Request](../model/subjects/request/request/service-request.md) |
| Service Location | Standard | The installation address or site, matched to the address reference that coverage and capacity are known for. | [Site](../model/subjects/location/site/site.md) |
| Service Qualification | Standard | Answers whether, how fast, and by when a service can be delivered at a location; an order must rely on a qualification that has not expired. | [Service Qualification](../model/subjects/network/service-qualification/service-qualification.md) |
| Qualification Result | Standard | States the result per technology or speed, including conditional results that need construction or a construction charge the customer must accept. | [Qualification Result](../model/subjects/network/service-qualification/qualification-result.md) |
| Serviceability Rule | Standard | The versioned coverage and feasibility rules qualification applies, kept so a disputed "available" result can be explained. | [Serviceability Rule](../model/subjects/network/service-qualification/serviceability-rule.md) |

Relationships: a Service Request receives Service Qualifications (1:M). A Service Qualification produces Qualification Results (1:M).

Lifecycles:

- Service Qualification: Requested → In Progress → Done → Expired; In Progress → Failed when a source of evidence could not be reached, and the qualification is repeated, not assumed.

Rules:

- Qualification results expire and keep their evidence and rule version.
- Commercial, coverage, feasibility, capacity, and date decisions are separate.

Events: Service Qualification Requested, Completed, or Expired.

Candidate use cases: Validate Location; Check Coverage; Check Capacity; Complete Service Qualification.

Questions:

1. Which serviceability, coverage, capacity, construction, portability, and appointment checks are required? **Default:** address validation and coverage for fixed, coverage and portability for mobile; capacity and construction only for fiber or business access where build is possible.

### Fulfillment and Activation

Turns the customer's order into the provider's own orders: decomposes it into service and resource orders, reserves and assigns resources, runs the provisioning tasks and field work, tests, and activates the service. Activation starts billing.

Business functions: Deliver Services.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Service Order | Standard | The provider's fulfillment of a product order: its items are sequenced by dependency and go to fallout handling when automation fails. | [Service Order](../model/subjects/network/service-order/service-order.md) |
| Service Order Item | Standard | An add, modify, or delete of one service instance; the start of provisioning is the point of no return for the product order items it implements. | [Service Order Item](../model/subjects/network/service-order/service-order-item.md) |
| Resource Order | Standard | Field installation, equipment shipment, partner access orders, and recovery of customer-premises equipment after disconnection. | [Resource Order](../model/subjects/network/service-order/resource-order.md) |
| Resource Reservation | Standard | Holds capacity, a port, or a number for an order while it is designed; it expires if the order does not progress. | [Reservation](../model/subjects/scheduling/reservation/reservation.md) |
| Provisioning Task | Standard | Automated or manual configuration steps within a service order item; failed tasks become fallout for an operator to repair. | [Work Effort](../model/subjects/work/work-effort/work-effort.md) |
| Service Configuration | Standard | Intended and actual configuration versions; a difference found in the network is reconciled, not overwritten. | [Service Configuration](../model/subjects/network/service-activation/service-configuration.md) |
| Activation Test | Standard | Line, throughput, and call tests whose blocking results gate activation and serve as evidence in early-life complaints. | [Activation Test](../model/subjects/network/service-activation/activation-test.md) |
| Service Activation | Standard | The release of the service for use; its date is the billing start of the Product Instance unless the agreement bills from customer acceptance. | [Service Activation](../model/subjects/network/service-activation/service-activation.md) |
| Field Work Order | Enterprise | Installation or repair visits, scheduled against a customer appointment; a missed appointment moves the committed date. | [Work Order](../model/subjects/work/work-effort/work-order.md) |

It fulfils the Product Order Items from [Ordering](#ordering) and creates or changes the Service Instances of [Service and Network Inventory](#service-and-network-inventory).

Relationships: Product Order Items decompose into Service Order Items (M:M). A Service Order contains Service Order Items (1:M) and Provisioning Tasks (1:M), and releases Resource Orders (1:M). A Service Order Item creates or changes one Service Instance. A Resource Reservation reserves one Network Resource. A Service Activation activates one Service Instance and is evidenced by Activation Tests (1:M).

Lifecycles:

- Service Order and Service Order Item: Pending → Designed → Resources Assigned → Provisioning → Testing → Completed, with Fallout and rework.
- Service Activation: Requested → Authorized → Activated; Requested or Authorized → Failed; Activated → Rolled Back within the same order, which withdraws the billing start.
- Resource Order: Issued → Scheduled → In Progress → Completed; Scheduled or In Progress → Held when access, materials, a permit, or a partner is missing; Issued or Scheduled → Cancelled.

Rules:

- Decomposition keeps traceability from product order items to service and resource order items, and dependencies gate their start.
- Activation requires approved configuration, completed blocking tasks, valid assignments, and passed tests. It sets the billing start.
- Configurations are versioned. Differences with the network are reconciled, not overwritten.

Events: Service Order Decomposed; Order Item in Fallout. Field Appointment Scheduled, Missed, or Completed. Service Tested or Activated.

Use cases: [Decompose and Fulfil Service Order](../model/subjects/network/use-cases/decompose-and-fulfil-service-order.md). Candidates: Resolve Order Fallout; Design Service; Assign Characteristics; Select Network Path; Create Configuration.

Questions:

1. Which provisioning tasks are automated, field-based, partner-dependent, or manually approved? **Default:** automated network activation with fallout to a manual queue, field work only for installation and repair — design for fallout from the start, since it is where order delays come from.
2. What tests and evidence are required before activation and billing? **Default:** one blocking end-to-end test per customer-facing service; billing from activation for consumers and from customer acceptance (deemed after 5 business days) for business circuits.

### Service Assurance

Receives fault reports and network alarms, finds which services and customers are affected, restores service, and measures the service levels promised to business and wholesale customers.

Business functions: Manage Incidents; Provide Customer and Member Support.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Trouble Ticket | Standard | The customer's or operator's report of a fault against a customer-facing service; it may group many alarms and drives SLA credits. | [Case](../model/subjects/case/case/case.md) |
| Alarm | Standard | Network signals correlated into root causes; alarms during approved planned work do not open tickets. | [Alarm](../model/subjects/network/outage/alarm.md) |
| Service Level Agreement | Standard | Business and wholesale commitments (availability, time to repair) whose breach produces service credits on the next bill. | [Service Level Agreement](../model/subjects/agreement/agreement/service-level-agreement.md) |
| Outage | Enterprise | Planned and unplanned loss of service; its confirmed start and restoration times define SLA outage periods and regulatory reporting. | [Outage](../model/subjects/network/outage/outage.md) |
| Service Impact | Enterprise | Which customer-facing services and customers an outage or alarm affects, found from the assignments in force at the time. | [Service Impact](../model/subjects/network/outage/service-impact.md) |
| Performance Measurement | Enterprise | Availability, latency, and throughput values measured against SLA thresholds. | [Measurement](../model/subjects/measurement/measure/measurement.md) |

Relationships: a Trouble Ticket concerns one Service Instance. An Alarm concerns one Network Resource and may indicate Service Impacts (1:M). An Outage causes Service Impacts (1:M).

Lifecycles:

- Trouble Ticket: Open → In Progress ↔ Pending → Resolved → Closed; Resolved → In Progress when the resolution is rejected. A recurrence after closure is a new ticket linked to the closed one.
- Alarm: Raised → Acknowledged → Cleared. A recurrence is a new alarm. Marking an alarm as root cause or symptom is independent of its status.
- Outage: Suspected → Confirmed → Restored → Closed. A planned outage starts Scheduled and moves to Confirmed at the window start. Restoration ends the service level outage period.

Rules:

- Alarm, trouble ticket, outage, service impact, and SLA keep independent status and evidence.
- SLA outage periods run to restoration.

Events: Alarm Raised, Acknowledged, Correlated, or Cleared. Trouble Reported, Resolved, or Reopened. Outage Started or Restored.

Candidate use cases: Report Trouble; Correlate Alarm; Assess Impact; Restore Service; Evaluate SLA.

Questions:

1. How are alarms correlated to Services, Customers, outages, trouble tickets, and planned changes? **Default:** alarms correlate to resources, resources to services through the assignments in force, and alarms in planned-work windows are suppressed.
2. Which performance measures, SLAs, thresholds, remedies, and reporting periods apply? **Default:** monthly availability and time-to-repair for business products with service credits as a percentage of the monthly recurring charge; none for consumer best-effort products.

### Collections

Pursues overdue billing accounts through the steps of a dunning plan, which restrict, suspend, and finally disconnect service, and agrees installments for overdue balances.

Business functions: Collect and Disburse Payments.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Dunning Treatment | Standard | The collection path an overdue billing account is on: which step it has reached (reminder, barring, suspension, termination, referral), what is collectable once disputes and arrangements are excluded, and who approved any hold or skip. Its barring and suspension steps act on the account's Service Instances and are lifted only by it. | [Collection Case](../model/subjects/finance/collection-case/collection-case.md) |
| Dunning Plan | Standard | The steps, days past due, notices and tolerance for one customer segment and credit class; consumer and business accounts, and protected customers, normally follow different plans. | [Dunning Plan](../model/subjects/finance/collection-case/dunning-plan.md) |
| Payment Arrangement | Standard | Installments agreed by a Collections Agent for an overdue balance; dunning holds while they are paid on time and resumes at the step reached when one is missed. | [Payment Arrangement](../model/subjects/finance/collection-case/payment-arrangement.md) |

It pursues the Billing Account from [Customers, Accounts, and Subscriptions](#customers-accounts-and-subscriptions) and sets the restricted and suspended states of the Service Instance in [Service and Network Inventory](#service-and-network-inventory).

Relationships: a Dunning Treatment pursues one Billing Account, follows one Dunning Plan, and may agree Payment Arrangements (1:0..M).

Lifecycles:

- Dunning Treatment: Open → In Treatment ↔ On Hold → Resolved, or Referred → Closed.
- Payment Arrangement: Proposed → Active → Completed or Broken.

Rules:

- Barring for non-payment is lifted only by the collections decision, keeps identifiers and resources, and keeps emergency calls where required.
- Disputed amounts are excluded from dunning.

Events: Dunning Step Applied; Payment Arrangement Agreed.

Use cases: [Apply Dunning](../model/subjects/network/use-cases/apply-dunning.md). Candidates: Arrange Payment Plan.

Questions:

1. What dunning treatment applies to overdue balances? **Default:** reminder at 7 days past due, outgoing barring (restricted) at 21 days, full suspension at 35 days, disconnection and transfer to collections at 60 days; disputed amounts and balances under a small threshold are excluded — the business sets the days and thresholds by customer segment.

### Partners and Settlement

Buys and sells wholesale, interconnect, and roaming services under agreements with other providers, exchanges and reconciles usage with them, and settles the net amount for each period.

Business functions: Manage Contracts and Agreements; Collect and Disburse Payments.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Interconnect Agreement | Enterprise | Interconnect, roaming, and wholesale agreements with their rate schedules, settlement period, dispute window, and reconciliation tolerance. | [Interconnect Agreement](../model/subjects/network/interconnect-agreement/interconnect-agreement.md) |
| Partner Service | Enterprise | Wholesale inputs (another carrier's access line) or outputs (wholesale broadband sold to a reseller), linked to the customer services they support. | [Partner Service](../model/subjects/network/interconnect-agreement/partner-service.md) |
| Partner Usage | Enterprise | Roaming and interconnect records exchanged with partners in batches, reconciled against own records before settlement. | [Partner Usage](../model/subjects/network/interconnect-agreement/partner-usage.md) |
| Settlement | Enterprise | The net amount owed between providers for a settlement period after reconciliation and disputes. | [Settlement](../model/subjects/finance/payment/settlement.md) |

Relationships: an Interconnect Agreement governs Partner Services (1:M) and Settlements (1:M). Partner Usage is settled by one Settlement.

Lifecycles:

- Partner Usage: Received → Validated → Reconciled → Disputed → Settled.

Rules:

- Partner batches are processed once.
- Late roaming records may be rejected.
- Differences beyond tolerance become disputes before settlement.

Events: Partner Usage Reconciled or Disputed; Settlement Completed.

Candidate use cases: Reconcile Partner Usage; Settle Interconnect Charges.

Questions:

1. Which interconnect, wholesale, roaming, number-portability, and partner-settlement processes apply? **Default:** number portability in and out (mandatory in most markets), roaming settlement through a clearing house for mobile; interconnect settlement only where the provider terminates other carriers' traffic.

## Rules across capabilities

Rules:

- Finalized orders, configurations, usage lineage, invoices, and assurance evidence are corrected by amendment or supersession, not overwrite.
- Access to customer communications, location, usage, identifiers, and network data follows purpose, role, jurisdiction, and minimum-necessary rules.
- Usage and assignment history are retained for the legally required period.

Questions:

1. Which fraud, revenue-assurance, privacy, lawful-access, retention, and regulatory controls are required? **Default:** SIM-swap and port-out holds, usage-to-bill reconciliation, retention of usage and assignment history for the legally required period, and lawful-request handling with restricted access.
2. Which CRM, catalog, order management, inventory, activation, network, assurance, mediation, charging, billing, and partner systems are authoritative? **Default:** one authority per concept — the catalog for offerings, product inventory for Product Instances, service and resource inventory for services and resources, billing for charges and balances — record it before integrating.

## First slice

The first vertical slice to specify and build, from order to money:

1. Capture Product Order, with MACD actions, credit and qualification checks, and in-flight amendment ([Ordering](#ordering))
2. Decompose and Fulfil Service Order ([Fulfillment and Activation](#fulfillment-and-activation))
3. Port In Number ([Numbers, SIMs, and Porting](#numbers-sims-and-porting))
4. Rate Usage and Close Bill Cycle, with proration ([Usage and Rating](#usage-and-rating), [Billing and Payments](#billing-and-payments))
5. Apply Dunning ([Collections](#collections))

Next after the slice: assurance (Report Trouble → Correlate Alarm → Restore Service → Apply SLA Credit), prepaid online charging, port-out, and partner settlement.

## Modeling guidance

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

- **Product Equals Service.** A Product is what the Customer buys; a Service is the technical capability delivered. One Product may require several Services.
- **Subscription Instantiates One Offering.** A Subscription that points to one Offering cannot hold a bundle, add-ons, or a device. The Subscription groups Product Instances; each Product Instance instantiates one Offering.
- **Service Equals Network Resource.** A Service may use many changing Resources, and one Resource may support many Services.
- **Product Order Equals Provisioning Task.** Customer intent, service design, resource work, field work, and activation require separate control and traceability.
- **Current Inventory Explains Historical Service.** Resources and configurations change. Assurance, billing, and compliance require effective-dated service-resource history.
- **Alarm Equals Trouble Ticket.** An Alarm is a technical signal. A Trouble Ticket is a managed service case and may exist without an Alarm or aggregate many Alarms.
- **Raw Usage Equals Billable Usage.** Usage must be validated, normalized, correlated, deduplicated, enriched, and rated under effective rules before billing.
- **One Status for Order and Service.** Orders, order items, tasks, resources, Services, tests, appointments, and billing each have independent lifecycles.
- **Telephone Number Stored on Customer.** Identifiers are managed inventory assigned to Services or subscriptions over time, not permanent Customer attributes.
- **Reserved as a Resource Status.** A resource with future reservations is still in service for other assignments. Free capacity is derived from capacity, assignments, and reservations.

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named. The first twelve belong to Enterprise.

| Concept | Capability | What it is | Specializes |
|---|---|---|---|
| Legal Entity | Customers, Accounts, and Subscriptions | The licensed operating company that contracts and invoices. | [Organization](../model/subjects/party/party/organization.md) |
| Brand | Product Catalog | A retail brand with its own offerings and channels under one legal entity. | An application [Classification](../model/subjects/classification/classification/classification.md) of Offerings and Channels |
| Market | Product Catalog | A geographic or segment market that offerings and eligibility are defined for. | A [Classification](../model/subjects/classification/classification/classification.md) |
| Network Domain | Service and Network Inventory | An administrative or technology domain of the network, such as access, core, or transport. | A [Classification](../model/subjects/classification/classification/classification.md) of Network Resources |
| Network Topology | Service and Network Inventory | The connected graph of resources and connections used for path finding. | Derived from [Network Connection](../model/subjects/network/network-resource/network-connection.md) |
| Virtual Network Function | Service and Network Inventory | A software network function and its instances. | [Network Resource](../model/subjects/network/network-resource/network-resource.md) |
| Spectrum Resource | Service and Network Inventory | Licensed frequency blocks and their use by sites. | [Network Resource](../model/subjects/network/network-resource/network-resource.md) |
| Wholesale Order | Ordering | An order from a reseller for wholesale access or capacity. | [Product Order](../model/subjects/request/order/product-order.md) |
| Network Capacity Plan | Service and Network Inventory | Forecast and planned capacity of network resources by area. | [Work Effort](../model/subjects/work/work-effort/work-effort.md) or an application plan |
| Network Change | Service Assurance | A planned change to network resources with its window and approvals. | [Change Request](../model/subjects/request/order/change-request.md) |
| Revenue Assurance Case | Usage and Rating | An investigation of leakage between usage, rating, and billing. | [Case](../model/subjects/case/case/case.md) |
| Regulatory Obligation | Across capabilities | A licence or regulatory duty with its reporting. | [Commitment](../model/subjects/agreement/agreement/commitment.md) |
| Credit Check and Credit Class | Customers, Accounts, and Subscriptions | The result of a credit bureau check and the class that limits lines, device value, and deposit. | [Decision](../model/subjects/case/decision/decision.md) |
| Security Deposit | Customers, Accounts, and Subscriptions | Money held against the credit risk of an account and returned or applied after a period of good payment. | [Payment](../model/subjects/finance/payment/payment.md) |
| Device Installment Plan | Customers, Accounts, and Subscriptions | A separate agreement to pay for a handset in monthly installments, whose remaining balance falls due on early termination. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |
| Number Block | Numbers, SIMs, and Porting | A range of numbers allocated by the numbering authority to the provider. | Groups [Communication Identifiers](../model/subjects/network/network-resource/communication-identifier.md) |
