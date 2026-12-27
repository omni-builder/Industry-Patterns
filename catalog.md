# Industry Pattern Catalog

Start from what the business does: pick its [domains](domains/README.md), and select the [business functions](business-functions/functions.md) they suggest. A domain links to its industry patterns, listed below.

## Canonical model

This catalog is a discovery view of the [coherent industry model](model/README.md). Select patterns here, then follow their canonical bindings to [Subjects and their entities](model/subjects/index.md). Shared definitions are reused; industry specializations preserve distinct meaning. See the [integration review](model/integration-review.md) for unresolved relationship expressions.

## Cross-Industry Modeling Patterns

Industry patterns may compose reusable modeling patterns that cut across domains. The governing structure is documented in [Industry Model Architecture](docs/industry-model-architecture.md), including Subject → Entity organization, Capabilities, Modules, Interfaces, ownership, and internal-versus-external realization.

External standards can be studied through the [Reference Model Importer and Analyzer](docs/reference-model-importer.md), which normalizes source models such as SID and BIAN for comparison without making their source artifacts part of the MDE canonical model.

Of particular importance for service-oriented applications is [Recurring Service and Constraint-Based Scheduling](modeling-patterns/service-scheduling.md): repeated or on-demand demand is matched to constrained people, teams, rooms, locations, vehicles, equipment, and other resources using configurable time, capability, location, capacity, and policy rules. See the [Modeling Pattern Catalog](modeling-patterns/catalog.md) for the full set (Case, Assignment, Approval, SLA, Work Queue, and others).

## Manufacturing

**Business overview:** Manufacturers define products and components, control product structures and engineering changes, plan material and work, execute production, deploy finished products, and analyze quality, cost, capacity, inventory, and usage.

Concepts: Product, Part, Component, Product Specification, Bill of Materials, Engineering Change, Inventory Configuration, Manufacturing Order, Work Effort, Process Plan, Production Run, Product Deployment, Product Usage, and manufacturing analytics.

Reusable patterns: Product/Part, Bill of Materials, Engineering Change, Inventory Configuration, Manufacturing Order, Work Effort/Process Plan, Production Run, Product Deployment, and Manufacturing Star Schema.

See the full [Manufacturing model pattern](industry-patterns/manufacturing.md).

## Telecommunications

**Business overview:** Telecommunications providers design products and services over network resources, determine availability, accept and fulfill service orders, deploy connections, measure usage, manage subscriptions, and bill customers for recurring and consumption-based services.

Concepts: Telecommunications Product, Telecommunications Service, Network Component, Circuit, Network Connection, Service Order, Service Availability, Service Deployment, Service Usage, Subscription, Usage Billing, Invoice, Communication Identifier, and Contact Mechanism.

Reusable patterns: Product/Service, Network Component, Circuit/Connection, Service Order, Deployment/Usage, Subscription, Usage Billing, and Contact Mechanism.

See the full [Telecommunications model pattern](industry-patterns/telecommunications.md).

## Health Care

**Business overview:** Health-care organizations register patients, coordinate providers and facilities, schedule and deliver care, record clinical evidence, manage episodes and care plans, protect sensitive information, and convert authorized services into claims and payments.

Concepts: Patient, Health Care Provider, Facility, Encounter, Medical Case, Health Care Service, Service Delivery, Case Role, Health Care Claim, patient-related information, status lifecycle, and privacy/access control.

Reusable patterns: Patient/Provider Role, Encounter, Case Management, Health Care Claim, Service Delivery, Facility, Status Lifecycle, and Privacy/Access Control.

See the full [Health Care model pattern](industry-patterns/health-care.md).

## Insurance

**Business overview:** Insurers and intermediaries define products, quote and underwrite risks, issue and maintain policies and coverages, collect premium, investigate losses, evaluate claims, establish reserves, settle obligations, and pursue recoveries or reinsurance.

Concepts: Insurer, Insurance Product, Policy, Coverage, Policyholder, Policy Party, Insured Party, Insured Item, Claim, Claim Party, Claim Assessment, Settlement, and Payment.

The principal distinctions are product versus policy, policy versus coverage, insured subject versus policy party, and claim versus settlement/payment.

See the full [Insurance model pattern](industry-patterns/insurance.md).

## Financial Services

**Business overview:** Financial institutions onboard and verify customers, offer governed financial products, establish agreements and accounts, authorize instructions, record transactions and balanced postings, clear and settle payments, manage lending or investments, reconcile activity, and meet risk and regulatory obligations.

Concepts: Financial Institution, Customer, Account, Financial Product, Financial Agreement, Account Role, Ownership, Transaction, Deposit, Withdrawal, Payment, Financial Instrument, Account Status, and Transaction Status.

Reusable patterns: Party/Customer Role, Product/Offering, Customer Due Diligence, Financial Agreement, Account/Authority, Instruction/Authorization, Transaction/Ledger Entry, Payment/Clearing/Settlement, Reconciliation, and Dispute.

See the full [Financial Services model pattern](industry-patterns/financial-services.md).

## Professional Services

**Business overview:** Professional-services firms develop client relationships, agree engagements, staff projects with qualified professionals, plan and perform work, record time and expenses, produce deliverables, obtain approvals, and invoice and collect for services rendered.

Concepts: Client, Client Contact, Client Account, Engagement (with its Statement of Work), Change Order, Rate Card and Billing Rate, Billing Milestone, Project or Matter, Project Budget, Task, Deliverable, Professional, Skill, Staffing Request, Project Assignment, Time Entry, Timesheet, Expense, Approval, Billing Event, Write-down or Write-up, Invoice, Payment, Receivable, and revenue recognized from Performance Obligations.

The principal distinctions are time and materials versus fixed fee, retainer and milestone billing; soft versus hard staffing; billable value versus billed value (realization); and billings versus recognized revenue.

See [Professional Services](industry-patterns/professional-services.md).

## Travel

**Business overview:** Travel suppliers and distributors publish transport, lodging, activity, and package offerings; assemble itineraries; reserve capacity; create bookings; collect payment; issue tickets or vouchers; fulfill travel services; and manage changes, disruption, cancellation, and refund.

Concepts: Traveler, Customer and Travel Arranger, Supplier, Agency, Travel Product and Service, Schedule, Availability and Inventory Allotment, Travel Offer and Offer Item, Fare and Fare Component, Fare Rule, Ancillary Service, Itinerary, Segment, Reservation, Booking (the PNR or order, with its record locator and ticketing time limit), Traveler Assignment, Payment, Ticket, Ticket Coupon, Electronic Miscellaneous Document, Voucher, Booking Change, Cancellation, Refund, Disruption, Reaccommodation, and Traveler Compensation.

See the full [Travel model pattern](industry-patterns/travel.md).

## E-Commerce

**Business overview:** E-commerce businesses publish products and offers through catalogs, help customers discover and select items, convert carts into orders, authorize payment, coordinate inventory and fulfillment, ship goods, manage returns and refunds, and retain customer interaction history.

Concepts: Customer, Product, Product Offering, Catalog, Shopping Cart, Sales Order, Order Item, Price, Promotion, Payment, Shipment, Fulfilment, Return, Refund, and Customer Interaction.

This subject reuses Party, Product, Order, Payment, Shipment, and Status Lifecycle patterns.

See the full [E-Commerce model pattern](industry-patterns/e-commerce.md).

## Real-World Extensions and Legacy Conversion

Now a modeling pattern, [Data Migration](modeling-patterns/data-migration.md): a migration project's concepts, not a business's. Identity, ownership, and data quality are in the [Information Governance](model/subjects/information/README.md) subject.

**Business overview:** Organizations modernize existing systems by mapping legacy structures and terminology to canonical concepts, preserving identifiers and lineage, resolving incomplete or denormalized data, operating transitional integrations, and migrating capabilities incrementally without losing business meaning.

Concerns: mapping legacy tables to canonical concepts, preserving external identifiers, supporting organization-specific terminology, handling incomplete or denormalized data, using classifications rather than proliferating entity types, progressive migration, and lineage between legacy data and MDE knowledge.

See the full [Data Migration modeling pattern](modeling-patterns/data-migration.md).

## Applied Industry Extensions

The following patterns extend the catalog beyond the original book-derived industry subjects.

### Physical Therapy Clinic

**Business overview:** Physical therapy clinics receive referrals or direct-access patients, complete intake and coverage checks, evaluate functional limitations, establish measurable plans of care, schedule and deliver treatment, prescribe home exercises, track outcomes and authorization usage, bill services, and discharge or transition patients safely.

Concepts: Patient Intake, Referral, Therapy Episode, Initial Evaluation, Clinical Finding, Outcome Measure, Plan of Care, Therapy Goal, Therapy Visit, Intervention Delivery, Home Exercise Program, Progress Evaluation, Authorization, Charge, Claim, Payment, and Discharge.

Reusable patterns: Patient/Provider Role, Referral and Intake, Evaluation, Plan of Care and Goal, Recurring Service, Constraint-Based Scheduling, Appointment/Visit, Intervention Delivery, Exercise Prescription, Outcome Measurement, Authorization Utilization, Billing, and Discharge.

See the full [Physical Therapy Clinic model pattern](industry-patterns/physical-therapy-clinic.md).

### Industrial & Commercial Crane Rental Orchestration

**Business overview:** Crane-rental providers assess lift and site requirements, select equipment and configurations, quote and contract work, approve lift plans, reserve qualified fleet and personnel, coordinate permits and transport, manage setup and inspections, execute and monitor lifts, return and maintain equipment, and bill from verified utilization and service events.

Concepts: Lift Request, Job Site, Load Requirement, Site Survey, Crane Asset, Crane Configuration, Capacity Evidence, Quote, Rental Agreement, Job Order, Lift Plan, Reservation, Crew Assignment, Dispatch, Transport, Setup, Inspection, Lift Activity, Equipment Usage, Maintenance, Charge Event, Invoice, and Payment.

Reusable patterns: Asset/Fleet, On-Demand Service Request, Recurring Maintenance/Inspection, Constraint-Based Scheduling, Lift Demand Assessment, Equipment Selection and Configuration, Quote/Agreement, Lift Planning, Qualification and Readiness, Reservation and Dispatch, Transport, Setup and Inspection, Lift Execution, Utilization and Maintenance, and Usage-Based Billing.

See the full [Industrial & Commercial Crane Rental Orchestration model pattern](industry-patterns/crane-rental-orchestration.md).

### Wholesale and Distribution

**Business overview:** Distributors buy goods in bulk from suppliers, hold them in warehouses, and resell them on credit to business customers: they keep trade accounts with price lists, payment terms, and credit limits, accept orders within credit, reserve and ship stock, invoice deliveries, replenish from projected availability, place and approve purchase orders, receive and inspect goods, match supplier invoices to orders and receipts, value inventory, and keep stock and ledgers in agreement.

Concepts: Distributor, Customer, Trade Account, Credit Limit, Supplier, Product, Unit of Measure, Unit Conversion, Price List, Pricing Rule, Quote, Sales Order, Inventory Reservation, Fulfillment Order, Shipment, Delivery, Customer Return, Purchase Requisition, Request for Quotation, Supplier Quote, Purchase Order, Goods Receipt, Supplier Return, Warehouse, Stock Item, Stock Movement, Inventory Cost Layer, Landed Cost, Replenishment Policy, Sales Invoice, Supplier Invoice, Invoice Match, Payment Terms, Payment Instalment, Payment, Receivable, Payable, and Journal Entry.

Reusable patterns: Party/Account, Credit Control, Price List and Rule, Order (selling and buying), Reservation, Fulfillment, Goods Receipt, Three-Way Match, Inventory Valuation, Replenishment, Approval by Authority, and Perpetual Inventory Accounting.

See the full [Wholesale and Distribution model pattern](industry-patterns/wholesale-distribution.md).

### Equipment Service and Field Service

**Business overview:** Equipment service organizations register customer equipment, receive on-demand service requests and generate planned maintenance and inspections, derive the skills the work requires, schedule and assign qualified technicians, perform the work in workshops or at customer sites, record labor and outcomes, keep an auditable service history, and may also sell or lease the equipment they service.

Concepts: Customer, Contact, Equipment Category, Equipment Model, Equipment, Meter Reading, Service Type, Service Request, Maintenance Requirement, Service Plan, Technician, Skill, Technician Skill (certification), Skill Requirement, Technician Availability, Service Request Assignment, Work Effort, Service Visit, Time Entry, Service Outcome, Status History, Equipment Agreement (sale, lease), Agreement Role, and Agreement Term.

Reusable patterns: Party/Contact, Asset Catalog vs. Instance, On-Demand Service Request, Recurring Maintenance/Inspection, Constraint-Based Scheduling (skills and certification), Assignment, Work Effort, Time Entry, Status Lifecycle and History, and Agreement.

See the full [Equipment Service and Field Service model pattern](industry-patterns/equipment-service.md).

