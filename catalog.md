# Industry Pattern Catalog

The one entry point. Find the kind of business, open its page, and take the capabilities, entities, rules and questions from that page.

An industry pattern describes one kind of business the way its requirements are written: **by capability, then by entity**. Each page is self-contained; the links into the [model](model/README.md) are for attribute-level detail.

## How to use it

1. **Find the kind of business** in the table below and open its page. If two apply, open both.
2. **Choose the level:** Simple for a focused application or a first version, Standard for normal operation, Enterprise only when the business asks for its scale.
3. **Take the capabilities** the business needs at that level, named in the business's own words.
4. **Take each capability's entities** at that level, with their lifecycles and rules. Nothing comes in because the page has it.
5. **Ask each capability's questions.** Each has a default the work can go on with.
6. **Check the model** against the anti-patterns, and add what *Concepts applications typically add* names if the business needs it.
7. **Record** the pattern and level used, what was taken, and what was left out.

## Kinds of business

| Kind of business | The business | Capabilities |
|---|---|---|
| [Equipment and Field Service](industry-patterns/equipment-service.md) | Installs, maintains, repairs, and inspects equipment its customers own or use | Customers and Installed Equipment; Service Intake; Technicians and Skills; Scheduling and Dispatch; Service Execution; Coverage and Service Levels; Planned Maintenance; Parts; Billing; Equipment Sales and Lease |
| [Crane Rental](industry-patterns/crane-rental-orchestration.md) | Rents cranes with operators and crews, and plans and performs the lifts | Customers and Job Sites; Fleet and Configurations; Quotes and Rental Agreements; Reservation, Crew, and Dispatch; Delivery, Setup, and Release; On Rent and Off Rent; Return and Maintenance; Billing and Payment; Lift Requests and Assessment; Job Planning and Compliance; Lift Execution |
| [Professional Services](industry-patterns/professional-services.md) | Sells its people's time under client engagements | Clients and Engagements; Rates and Billing Terms; Projects and Delivery; Staffing; Time and Expense; Billing and Collection; Budget and Progress Control; Change Orders; Revenue Recognition |
| [Wholesale and Distribution](industry-patterns/wholesale-distribution.md) | Buys stock from suppliers and sells it on credit to business customers | Trade Accounts and Credit; Products, Units, and Prices; Quotes and Sales Orders; Warehouses and Stock; Picking, Shipping, and Delivery; Customer Invoicing and Payment; Suppliers and Purchase Orders; Goods Receiving; Supplier Invoices and Payables; Replenishment; Returns; Stock Valuation and Accounting |
| [E-Commerce](industry-patterns/e-commerce.md) | Sells online to consumers, with carts, checkout, fulfillment, and returns | Catalog and Offers; Pricing and Promotions; Customers and Shopping; Checkout and Orders; Payments; Fulfillment and Delivery; Returns and Refunds; Inventory and Availability; Chargebacks; Customer Service; Digital Goods and Subscriptions; Settlement and Seller Payouts |
| [Manufacturing](industry-patterns/manufacturing.md) | Designs products, plans and executes production, and controls quality and cost | Product Engineering; Process Engineering; Plants and Production Resources; Manufacturing Orders; Inventory and Material Control; Production Execution; Quality and Traceability; Engineering Change; Planning; Maintenance; Costing; Field Feedback |
| [Health Care](industry-patterns/health-care.md) | Registers patients, delivers and documents care, and bills patients and payers | Patients and Identity; Providers, Facilities, and Services; Scheduling and Access; Encounters and Clinical Documentation; Charges, Patient Billing, and Payments; Care Coordination; Orders and Care Planning; Consent, Privacy, and Audit; Coverage, Eligibility, and Authorization; Claims; Remittance, Denials, and Appeals |
| [Physical Therapy Clinic](industry-patterns/physical-therapy-clinic.md) | An outpatient therapy clinic: plans of care, visits, and their billing | Patients, Providers and Clinic; Scheduling and Attendance; Evaluation and Outcome Measures; Plan of Care and Goals; Treatment Visits; Home Exercise Program; Progress and Discharge; Patient Billing and Payment; Referral, Intake and Episode; Coverage and Authorization; Claims and Remittance; Records and Governance |
| [Insurance](industry-patterns/insurance.md) | Quotes and underwrites risks, issues policies, and handles claims | Customers and Parties; Products and Rating; Quoting; Policy Issuance and Servicing; Premium; Claim Intake; Reserves, Settlement and Payment; Application and Underwriting; Billing and Commission; Claim Investigation and Coverage Decisions; Recovery; Reinsurance |
| [Financial Services](industry-patterns/financial-services.md) | A financial institution: accounts, transactions, payments, lending | Institution, Products, and Pricing; Customer Onboarding and Due Diligence; Agreements and Accounts; Instructions and Transactions; Ledger and Accounting; Fees and Interest; Payments, Clearing, and Settlement; Reconciliation; Statements, Servicing, and Disputes; Lending; Investments and Custody; Financial Crime Monitoring and Reporting |
| [Telecommunications](industry-patterns/telecommunications.md) | Sells services over a network: orders, activation, usage, billing | Product Catalog; Customers, Accounts, and Subscriptions; Ordering; Service and Network Inventory; Numbers, SIMs, and Porting; Usage and Rating; Billing and Payments; Service Qualification; Fulfillment and Activation; Service Assurance; Collections; Partners and Settlement |
| [Travel](industry-patterns/travel.md) | Sells and fulfills travel: offers, bookings, tickets, changes, disruption | Travelers and Customers; Services, Schedules and Availability; Shopping, Offers and Pricing; Itinerary and Booking; Payment; Ticketing and Travel Documents; Check-in and Use; Changes, Cancellations and Refunds; Disruption and Reaccommodation; Corporate Travel; Distribution and Settlement |

Capabilities are listed lowest level first: Simple, then Standard, then Enterprise.

## When no pattern matches

- **A sector listed in [Sectors without a pattern](business-functions/sectors.md)** (construction, education, membership associations, charities, religious and community organizations, government, property management): start from the functions it suggests.
- **Any other business:** start from the [business functions](business-functions/functions.md) to find what it does.
- In both cases take the shared concepts from [Cross-Industry Concepts](industry-patterns/cross-industry.md).

## Structures that recur in any business

[Modeling patterns](modeling-patterns/catalog.md) (case, assignment, approval, service level, work queue, recurring service, constraint-based scheduling, data migration, and others) are applied to concepts the pattern already gave. Use one when the requirements show its recognition signals.
