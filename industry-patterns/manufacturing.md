---
type: industry-pattern
title: "Manufacturing"
description: "Products and bills of material, engineering change, production orders and runs, quality, inventory."
---

# Manufacturing

Everything needed to elicit the requirements of this kind of business is on this page: its capabilities, and for each one its entities, lifecycles, rules, use cases, and the questions to ask with their defaults. The linked canonical concepts give attribute-level detail when a concept needs it; nothing here requires opening them.

## When to use

The business defines and engineers products, manages bills of material and process plans, plans material and capacity, authorizes and executes production, records consumption and output, assures quality, maintains production resources, traces lot- and serial-controlled items, costs what it makes, and feeds field performance back into engineering.

Not this pattern:

- A business that maintains the shipped units as an installed base: [Equipment and Field Service](equipment-service.md). A Serialized Unit becomes the installed-base item that service organizations maintain.
- Machine control (ISA-95 levels 0–2). It supplies counts and measurements and is not modeled.

## How the business works

**Demand → Master Schedule → Material Plan → Planned Order → Manufacturing Order → Material Issue → Operation Completion → Inspection → Finished Inventory → Order Close and Variance → Shipment and Field Feedback**

A Manufacturer defines Parts and their Revisions, Specifications, Bills of Material, Routings, and Quality Plans, and changes them only through approved engineering changes with stated effectivity. Customer orders and forecasts are balanced in a Master Production Schedule. Material requirements planning nets them against stock and open orders level by level through the BOM, using each part's plant Planning Parameters, and proposes Planned Orders pegged to the demand they serve.

A released Manufacturing Order fixes the BOM and routing it will use, reserves material, and authorizes work. Material is issued manually or backflushed when operations report quantity. Each Operation Execution records good, scrapped, and reworked quantity, labor, machine time, and process measurements. Output is received into stock, in quality-inspection status where the Quality Plan requires it. Inspection releases it or raises a Nonconformance, whose disposition decides what happens to the material and whether a Corrective Action is needed. Lot and serial genealogy links every output to its inputs. When the order closes, its actual cost is compared with the Standard Cost of its output and the difference is settled as Production Variances.

**ISA-95 boundary.** The pattern spans ISA-95 level 4 (business planning and logistics: engineering release, planning, orders, inventory, costing) and level 3 (manufacturing operations: dispatching, execution records, genealogy, quality data, maintenance). Decide for each application which level owns which record: typically level 4 owns the order, the BOM and routing, and inventory balances; level 3 owns operation execution, process data, and genealogy, and reports confirmations, consumption, and output back.

## Levels

Choose one level for the application. Each capability and entity below is marked with the level it enters at; a higher level includes the lower ones. A relationship, lifecycle, rule, or event that names an entity applies from the level at which that entity enters.

| Level | Use for | In short |
|---|---|---|
| **Simple** | A small producer or production-tracking prototype | One plant, make-to-stock or make-to-order, manual issue. Products, parts, bills of material, routings, work centers, manufacturing orders, material issue, output, inspection, and stock by lot. |
| **Standard** | The default: operational manufacturing | Adds versions and revisions, specifications, engineering change, plants, machines and tools, planning with planned orders and pegging, reservations and inventory transactions, order operations, runs and execution records, quality plans and nonconformance, genealogy and serialized units, maintenance, standard cost and variances. |
| **Enterprise** | Multiple plants, global supply networks, regulated production, configured products, outsourced operations, or lifecycle integration | Adds the master production schedule, capacity planning, production scheduling, recipes and process measurements, corrective action, warranty and field feedback, and the concepts under [Concepts applications typically add](#concepts-applications-typically-add). |

In Simple, stock changes only by Material Issue and Production Output, and an Inspection releases or rejects the stock itself. From Standard, every change is an Inventory Transaction, and rejected stock goes to a Nonconformance.

## Roles

| Role | What they do |
|---|---|
| Manufacturer | Organization responsible for producing or assembling products. |
| Product Owner | Governs product purpose, market, and lifecycle. |
| Design Engineer | Defines product design and specifications; approves form-fit-function changes. |
| Manufacturing Engineer | Defines producibility, routings, tooling, and work instructions. |
| Change Analyst | Prepares engineering change requests and orders, impact analysis, and dispositions. |
| Change Board | Design, manufacturing, and quality representatives who approve engineering changes by change class. |
| Master Scheduler | Approves the Master Production Schedule and changes inside its frozen zone. |
| Planner | Firms and converts planned orders, works exception messages, and releases orders. |
| Production Supervisor | Authorizes and coordinates shop-floor execution; approves over-completion and shortage releases. |
| Operator | Performs or records production work. |
| Quality Inspector | Qualified role evaluating conformance and deciding inspections. |
| Material Review Board | Quality and engineering (and the customer where required) deciding nonconformance dispositions and concessions. |
| Cost Accountant | Approves standard costs and reviews production variances. |
| Maintenance Technician | Services production assets and tools. |
| Supplier | Party providing material, components, or outsourced operations. |
| Customer | Party purchasing or receiving manufactured output. |

Person identity, employee relationship, application user, qualification, and assigned production role remain separate and effective-dated.

## Capabilities

| Capability | Level | What the business does | Main entities |
|---|---|---|---|
| [Product Engineering](#product-engineering) | Simple | Defines the products, the parts, and what each is made of | Product, Part, Bill of Material |
| [Process Engineering](#process-engineering) | Simple | Defines how each product is made: the operations, their resources, and their instructions | Routing, Operation Definition |
| [Plants and Production Resources](#plants-and-production-resources) | Simple | Keeps the plants, the work centers that give capacity, and the machines and tools in them | Work Center, Machine Asset |
| [Manufacturing Orders](#manufacturing-orders) | Simple | Authorizes production, fixes what will be built and how, and closes the order | Manufacturing Order |
| [Inventory and Material Control](#inventory-and-material-control) | Simple | Keeps stock by lot, serial, and status, reserves it, and issues it to orders | Inventory Item, Material Lot, Material Issue |
| [Production Execution](#production-execution) | Simple | Performs the operations and records what happened and what was produced | Operation Execution, Production Output |
| [Quality and Traceability](#quality-and-traceability) | Simple | Inspects receipts, operations, and output, handles what does not conform, and traces outputs to inputs | Inspection, Nonconformance, Product Genealogy |
| [Engineering Change](#engineering-change) | Standard | Decides and implements changes to released definitions, with effectivity and dispositions | Engineering Change, Engineering Change Order |
| [Planning](#planning) | Standard | Balances demand with supply and capacity, and proposes the orders to make or buy | Planned Order, Master Production Schedule |
| [Maintenance](#maintenance) | Standard | Maintains machines and calibrates tools and gauges | Maintenance Work Order, Maintenance Requirement |
| [Costing](#costing) | Standard | Sets the standard cost of what is made and explains what each order cost against it | Standard Cost, Production Variance |
| [Field Feedback](#field-feedback) | Enterprise | Follows shipped units into the field and feeds warranty, failures, and usage back to engineering | Warranty or Field Issue, Warranty |

Business functions each capability answers to, from the [function list](../business-functions/functions.md), are named under it. The main entities are a judgement of what a user starts from in that capability.

### Product Engineering

Defines what is made and sold: the product and its versions, the parts and their revisions, the specifications, and the bill of material of each.

Business functions: Research Markets and Needs; Design and Develop Offerings; Manage Offering Lifecycle.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Product | Simple | The saleable or deliverable item as sales and customers know it; it groups the Product Versions and the end-item Parts that make it. | [Product](../model/subjects/product/product/product.md) |
| Part | Simple | Everything that is bought, made, stocked, or consumed carries a part number; make-or-buy, lot and serial control, and shelf life decide how it is planned, issued, and traced. | [Part](../model/subjects/production/bill-of-material/part.md) |
| Bill of Material | Simple | Planning explodes it for dependent demand, release copies it into the order, and costing rolls it up; keep the engineering and manufacturing usages apart and reconcile them before release. | [Bill of Material](../model/subjects/production/bill-of-material/bill-of-material.md) |
| BOM Component | Simple | Each line's quantity, scrap factor, issue method (manual or backflush), consuming operation, phantom flag, and alternate group decide how material is planned and issued. | [Product Component](../model/subjects/product/product/product-component.md) |
| Product Version | Standard | A released configuration of the Product that can be ordered and built; orders, shipments, and warranty records name the version so that field units can be traced to their design. | [Product Version](../model/subjects/product/product/product-version.md) |
| Part Revision | Standard | An interchangeable change to a part gets a new revision; a non-interchangeable one gets a new part number. Orders, issues, and genealogy record the revision actually used. | [Product Version](../model/subjects/product/product/product-version.md) |
| Product Specification | Standard | The drawing tolerances, material properties, and acceptance criteria from which Quality Plans derive their characteristics and limits. | [Product Specification](../model/subjects/production/bill-of-material/product-specification.md) |

Relationships: a Product has Product Versions (1:M). A Product Version has Product Specifications (1:M) and is governed by Bills of Material (1:M). A Bill of Material contains BOM Components (1:M), each referencing one Part Revision.

Lifecycles:

- Bill of Material: Draft → Released → Superseded. Changed only through an Engineering Change Order.
- Part: Prototype → Released → Phase-Out → Obsolete. Phase-Out stops new planned supply.

Rules:

- Bill of Material versions may not overlap and may not contain their own parent.
- The engineering and manufacturing BOMs are reconciled before release.

Events: Part Revision, BOM, or Specification Released or Superseded.

Candidate use cases: Release Part Revision; Release BOM; Reconcile Engineering and Manufacturing BOM.

Questions:

1. Is the engineering BOM kept separately from the manufacturing BOM? **Default:** yes in Standard and Enterprise, reconciled before release — a single BOM is acceptable in Simple when engineering and production are the same people.

### Process Engineering

Defines how a product is made: the sequence of operations, the work center of each, the extra resources an operation needs, the instructions the operator follows, and the process conditions to hold.

Business functions: Manage Manufacturing Instructions.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Routing | Simple | Gives the sequence of operations and work centers, from which order lead time, capacity load, and standard labor and machine cost are derived. | [Routing](../model/subjects/production/routing/routing.md) |
| Operation Definition | Simple | Its standard times, control key (reporting point, inspection point, subcontracted), and planned scrap govern scheduling, reporting, and backflushing at that step. | [Operation Definition](../model/subjects/production/routing/operation-definition.md) |
| Resource Requirement | Standard | The tools, fixtures, qualifications, or secondary resources an operation needs in addition to its work center; an operation is not Ready until they are available. | [Requirement](../model/subjects/scheduling/demand/requirement.md) |
| Work Instruction | Standard | The controlled instruction the operator follows; the execution records the version in force, which matters in audits and complaint investigations. | [Work Instruction](../model/subjects/work/work-effort/work-instruction.md) |
| Recipe or Process Parameter | Enterprise | Targets and limits for process conditions; a critical parameter out of limits puts output on hold, which is how process manufacturing enforces its recipe. | [Recipe or Process Parameter](../model/subjects/production/routing/recipe-or-process-parameter.md) |

It uses Work Center from [Plants and Production Resources](#plants-and-production-resources).

Relationships: a Product Version is governed by Routings (1:M). A Routing contains Operation Definitions (1:M). An Operation Definition has Resource Requirements (1:M) and is performed at one Work Center.

Lifecycles:

- Routing: Draft → Released → Superseded. Changed only through an Engineering Change Order.

Events: Routing Released or Superseded.

Candidate use cases: Release Routing; Publish Work Instruction.

### Plants and Production Resources

Keeps the plants, the work centers that operations are scheduled on and costed by, and the individual machines and tools.

Business functions: Schedule Resources.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Work Center | Simple | The unit of capacity that operations are scheduled on and costed by; its calendar, parallel units, utilization, efficiency, and rates are what make lead times and capacity load believable. | [Work Center](../model/subjects/production/work-center/work-center.md) |
| Manufacturing Facility | Standard | The plant: planning parameters, routings, work centers, stock, and costs are all kept per plant. | [Facility](../model/subjects/location/facility/facility.md) |
| Machine Asset | Standard | The individual machine within a work center, maintained and recorded on each execution; a machine out of service cannot be scheduled. | [Equipment](../model/subjects/resource/equipment-model/equipment.md) |
| Tool | Standard | Dies, molds, fixtures, and gauges with life limits and calibration due dates; a gauge past calibration invalidates the inspection results taken with it. | [Equipment](../model/subjects/resource/equipment-model/equipment.md) |

Relationships: a Manufacturing Facility contains Work Centers (1:M). A Work Center contains Machine Assets (1:M).

Rules:

- Equipment out of service, past its maintenance, or past calibration cannot be scheduled.

Questions:

1. Which plants, lines, work centers, warehouses, subcontractors, currencies, and calendars apply? **Default:** one plant calendar per plant and planning parameters per part and plant — never share planning data across plants.

### Manufacturing Orders

Authorizes production. The order fixes the BOM and routing at release, carries its own copy of the operations and material lines, collects cost, and is closed with its variances settled.

Business functions: Execute Production.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Manufacturing Order | Simple | The authorization to produce: it fixes the BOM and routing at release, collects cost until close, and is the unit of variance analysis. | [Manufacturing Order](../model/subjects/production/manufacturing-order/manufacturing-order.md) |
| Material Requirement | Simple | The order's copy of a BOM line: what to issue, how much, from where, and whether manually or by backflush. | [Material Requirement](../model/subjects/production/manufacturing-order/material-requirement.md) |
| Work Order Operation | Standard | The order's copy of a routing step, where quantities are confirmed and where the next operation's available quantity comes from. | [Work Order Operation](../model/subjects/production/manufacturing-order/work-order-operation.md) |

Relationships: a Manufacturing Order contains Work Order Operations (1:M) and Material Requirements (1:M).

Lifecycles:

- Manufacturing Order: Firm Planned → Released → In Process → Completed → Closed. Hold is a separate condition with a reason, not a status; cancellation only before any issue or report.
- Work Order Operation: Created → Ready → In Setup → Running → Confirmed. Blocking is a reason on the operation, not a status.
- Material Requirement: Open → Partially Issued → Fully Issued → Closed. Reserved quantity is derived from reservations.

Rules:

- A Manufacturing Order is released only with effective BOM and routing and a passed availability check, and copies them at release.
- A Manufacturing Order cannot be cancelled once work is recorded, and closes only with its work in process settled.
- Work Order Operations cannot confirm more than the previous operation, and inspection points wait for the inspection decision.

Events: Manufacturing Order Released, Held, Hold Removed, Completed, Closed, or Cancelled.

Use cases: [Release Manufacturing Order](../model/subjects/production/use-cases/release-manufacturing-order.md); [Close Manufacturing Order](../model/subjects/production/use-cases/close-manufacturing-order.md) (variance settlement).

Questions:

1. Is production discrete, process, batch, repetitive, project, or mixed? **Default:** discrete with order-based Manufacturing Orders — use repetitive (rate-based, period costing) for high-volume lines, and batch with Production Runs and batch records for process industries.

### Inventory and Material Control

Keeps stock of each part by plant, location, lot or serial, and status. Reserves available stock for released orders and issues it to them. Every movement is a posted transaction.

Business functions: Manage Inventory; Manage Purchasing.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Inventory Item | Simple | Stock of a part revision by plant, location, lot or serial, and inventory status; only available stock may be reserved or issued. | [Inventory Item](../model/subjects/resource/inventory-item/inventory-item.md) |
| Material Lot | Simple | The unit of incoming inspection, quality hold, expiry, and traceability for lot-controlled parts; its quality status, not a reservation, says whether it may be used. | [Material Lot](../model/subjects/resource/inventory-item/material-lot.md) |
| Material Issue | Simple | The consumption of material by an order, posted manually with lot or serial, or by backflush from reported quantity; it is the actual material cost and the input side of genealogy. | [Inventory Transaction](../model/subjects/resource/inventory-item/inventory-transaction.md) |
| Inventory Transaction | Standard | Every receipt, issue, transfer, status change, and adjustment, posted and never edited; balances, valuation, and traceability are derived from them. | [Inventory Transaction](../model/subjects/resource/inventory-item/inventory-transaction.md) |
| Material Reservation | Standard | Holds available stock for a released order's requirement so that it is not issued elsewhere; reserved quantity is derived from reservations, never stored as a lot or stock status. | [Reservation](../model/subjects/scheduling/reservation/reservation.md) |
| Serialized Unit | Standard | One unit of a serial-controlled part, from build through shipment and installation; it carries the as-built revision and its genealogy, and becomes the installed-base item that service organizations maintain. | [Serialized Unit](../model/subjects/resource/inventory-item/serialized-unit.md) |

It uses Material Requirement from [Manufacturing Orders](#manufacturing-orders).

Relationships: a Material Requirement receives Material Reservations (1:M) and is satisfied by Material Issues (1:M). Production Output becomes an Inventory Item (M:1).

Lifecycles:

- Material Lot: Quality Inspection → Released → Consumed. On Hold, Rejected, and Expired are quality statuses; there is no Reserved status.
- Inventory Item: Quality Inspection → Available. On Hold and Rejected; only available stock is reserved or issued.

Rules:

- Material Requirements state the backflush formula, the lot-determination condition for backflushing traced parts, substitution only from approved alternates or deviations, and issue only from available stock.
- Inventory Items and Inventory Transactions keep balances derived and transactions immutable.
- Material Lots enforce shelf life at receipt, expiry at issue, and lot-wide holds.

Events: Material Reserved, Issued, Backflushed, Returned, Transferred, or Scrapped.

Use cases: [Issue Material](../model/subjects/production/use-cases/issue-material.md) (manual or backflush). Candidates: Receive Purchased Material with Incoming Inspection; Transfer Stock; Count Inventory; Trace Lot.

Questions:

1. How is material issued: manual issue, backflush at operation, or backflush at order completion? **Default:** backflush at the consuming operation for low-value non-traced items, manual issue with lot for lot- or serial-controlled and high-value items — backflush at completion only for short single-operation orders.
2. Which inventory dimensions are tracked: lot, serial, status, owner, location, shelf life, potency? **Default:** location and inventory status always; lot or serial per part as set on the Part — consignment ownership only if suppliers or customers own stock on site.
3. How is quality release modeled: inventory status, lot status, or both? **Default:** lot quality status for lot-controlled parts and inventory status for the rest — reserved is always derived from reservations, never a status.

### Production Execution

Performs the operations of released orders and records what actually happened: who, on which machine, how long, how much good, scrapped, and reworked, and what was received into stock.

Business functions: Execute Production.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Production Output | Simple | The receipt of main product, co-products, and by-products from the order into stock, in the inventory status the Quality Plan dictates. | [Production Output](../model/subjects/production/production-run/production-output.md) |
| Production Run | Standard | A shift, batch, or campaign under one setup; in process industries it is the basis of the batch record that quality reviews before release. | [Production Run](../model/subjects/production/production-run/production-run.md) |
| Operation Execution | Standard | What actually happened at an operation: operator, machine, times, and good, scrap, and rework quantities, corrected only by reversal. | [Operation Execution](../model/subjects/production/production-run/operation-execution.md) |
| Labor Entry | Standard | Direct labor hours per execution, the actual labor cost compared with the routing standard in labor efficiency variance. | [Time Entry](../model/subjects/workforce/time-entry/time-entry.md) |
| Machine Entry | Standard | Run, setup, idle, and down time per machine; the basis of machine cost and of availability and performance measures. | [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) |
| Scrap and Rework | Standard | Reported scrap with its reason and rework performed under instructions; both feed yield measures and the scrap variance. | [Scrap and Rework](../model/subjects/production/production-run/scrap-and-rework.md) |
| Process Measurement | Enterprise | Values of process parameters recorded during execution; out-of-limit critical values put output on hold. | [Measurement](../model/subjects/measurement/measure/measurement.md) |

It uses Manufacturing Order and Work Order Operation from [Manufacturing Orders](#manufacturing-orders), and Material Issue from [Inventory and Material Control](#inventory-and-material-control).

Relationships: a Manufacturing Order has Production Runs (1:M). A Work Order Operation receives Operation Executions (1:M). An Operation Execution consumes Material Issues (1:M), produces Production Output (1:M), and records Labor Entries, Machine Entries, and Process Measurements (1:M each).

Lifecycles:

- Production Output: Received → In Inspection → Accepted or Rejected.

Rules:

- Operation Executions are corrected only by reversal and require qualified operators and serviceable machines.

Events: Operation Started, Confirmed, or Blocked. Production Run Reviewed. Process Measurement Out of Limits. Output Received, Accepted, or Rejected.

Use cases: [Report Operation Completion](../model/subjects/production/use-cases/report-operation-completion.md) (good quantity, scrap, output receipt).

Questions:

1. Where is the ISA-95 level 3/4 boundary for this business? **Default:** level 4 owns orders, BOM and routing versions, inventory balances, and cost; level 3 owns dispatching, execution records, process data, and genealogy, and confirms quantities back — decide it explicitly, because it decides which record is authoritative.
2. What production data is manual, machine-generated, derived, imported, or electronically signed? **Default:** quantities and times reported by operators, counts and process values from machines where connected, all with source and time — electronic signatures only where regulation requires them (for example 21 CFR Part 11).
3. Which measures are required? **Default:** on-time delivery, schedule adherence, first-pass yield, scrap rate, inventory turns, and order variance — overall equipment effectiveness where machine data is captured.

### Quality and Traceability

Inspects receipts, operations, and finished output against a plan, holds and dispositions what does not conform, removes the causes of repeated problems, and keeps the genealogy that links every output to its inputs.

Business functions: Inspect and Verify Results.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Inspection | Simple | The inspection lot for a receipt, an operation, or finished output, whose decision releases the stock or sends it to a Nonconformance. | [Inspection](../model/subjects/quality/quality-plan/inspection.md) |
| Quality Plan | Standard | Says which receipts, operations, and outputs are inspected, how many units, and against what; receiving inspection by supplier and part is usually where it starts. | [Quality Plan](../model/subjects/quality/quality-plan/quality-plan.md) |
| Inspection Characteristic | Standard | Each dimension or test with its limits, method, gauge, and criticality; a failed critical characteristic rejects the lot. | [Inspection Characteristic](../model/subjects/quality/quality-plan/inspection-characteristic.md) |
| Inspection Result | Standard | The measured value per characteristic and sample, kept with the limits in force; the data behind capability studies and supplier ratings. | [Inspection Result](../model/subjects/quality/quality-plan/inspection-result.md) |
| Nonconformance | Standard | Holds the affected lots and serials and records the material review board's disposition; use-as-is and repair are concessions that need design and sometimes customer approval. | [Nonconformance](../model/subjects/quality/quality-plan/nonconformance.md) |
| Product Genealogy | Standard | Input-to-output links of lots and serials at each operation; the record that makes a recall or a supplier-lot investigation answerable in hours rather than weeks. | [Product Genealogy](../model/subjects/production/production-run/product-genealogy.md) |
| Corrective Action | Enterprise | The CAPA that removes the cause of repeated or serious nonconformances and is closed only after effectiveness is verified. | [Corrective Action](../model/subjects/quality/quality-plan/corrective-action.md) |

It uses Material Lot and Serialized Unit from [Inventory and Material Control](#inventory-and-material-control), and Production Output from [Production Execution](#production-execution).

Relationships: Production Output receives Inspections (1:M). A Quality Plan defines Inspection Characteristics (1:M). An Inspection contains Inspection Results (1:M), each measuring one Inspection Characteristic, and evaluates one Material Lot. A Nonconformance concerns Material Lots, Serialized Units, Production Output, Operation Executions, and Machine Assets (M:M each), and may require Corrective Actions (M:M). A Corrective Action may initiate Engineering Changes (1:M). Product Genealogy links an input and an output, each one Material Lot or Serialized Unit.

Lifecycles:

- Inspection: Planned → In Progress → Results Recorded → Accepted, Rejected, or Accepted with Concession. A decision is never changed; re-inspection is a new inspection.
- Nonconformance: Open → Contained → Dispositioned → Disposition Completed → Closed. Its disposition and the Corrective Action have their own lifecycles.
- Corrective Action: Open → Root Cause Identified → Actions Implemented → Effectiveness Verification → Closed. Recurrence sends it back to root cause.

Rules:

- Inspections are decided only when every mandatory characteristic has a result.
- Inspection Characteristics of critical class tolerate no failure.
- A Nonconformance holds its stock until dispositioned, and concessions need the material review board.
- Repeated or critical cases require a Corrective Action, closed only after verified effectiveness.
- Lot- and serial-controlled Production Output cannot be received without its Product Genealogy links, which are never edited.
- A Serialized Unit keeps its as-built revision and never reuses a scrapped serial number.

Events: Quality Plan Released or Superseded. Inspection Decided; Lot Released, Held, Rejected, or Expired. Nonconformance Opened, Dispositioned, or Closed. Corrective Action Opened, Verified, or Closed.

Use cases: [Record Nonconformance and Disposition](../model/subjects/quality/use-cases/record-nonconformance-and-disposition.md). Candidates: Release Quality Plan; Perform Inspection; Open and Verify Corrective Action.

Questions:

1. Which receipts get incoming inspection? **Default:** by supplier and part through the Quality Plan, with skip-lot for suppliers with a clean record — first articles and new suppliers always inspected.
2. Which in-process and final inspections, sampling plans, and limits apply? **Default:** sampling per ISO 2859-1 at general inspection level II for attributes, 100 percent for critical characteristics — use variables sampling or statistical process control where the process is capable and monitored.
3. How are nonconformances dispositioned, and who approves concessions? **Default:** a material review of quality and engineering decides; use-as-is and repair also need the customer when the design is the customer's — scrap and rework within routing tolerance need no board.
4. When is a Corrective Action required? **Default:** for critical nonconformances, customer complaints, and the third occurrence of the same defect on the same part within 90 days — closed only after effectiveness is verified.
5. What traceability depth is required? **Default:** lot-level genealogy from supplier lot to finished lot, and serial-level as-built records for serialized products — full forward and backward trace is mandatory in regulated industries (medical devices, aerospace, automotive safety parts).

### Engineering Change

Decides whether a released definition should change, and implements the approved change with its effectivity and the disposition of stock, work in process, and open orders.

Business functions: Manage Offering Lifecycle.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Engineering Change | Standard | The engineering change request: why a change is needed and what it would affect, decided by the change board before any definition changes. | [Engineering Change](../model/subjects/production/bill-of-material/engineering-change.md) |
| Engineering Change Order | Standard | Carries the affected items, effectivity, and the disposition of stock, work in process, and open orders; it is the only way a released BOM, routing, or specification changes. | [Engineering Change Order](../model/subjects/production/bill-of-material/engineering-change-order.md) |

It changes the definitions of [Product Engineering](#product-engineering) and [Process Engineering](#process-engineering).

Relationships: an Engineering Change is implemented by Engineering Change Orders (M:M). An Engineering Change Order changes Parts, Bills of Material, Routings, and Product Specifications (M:M each).

Lifecycles:

- Engineering Change: Submitted → Under Review → Approved → Incorporated → Closed. Rejected and Withdrawn are terminal.
- Engineering Change Order: Draft → In Approval → Released → Implemented → Closed. Release creates new revisions; implementation completes the dispositions.

Rules:

- Released definitions change only through a released Engineering Change Order, which states effectivity and the disposition of stock, work in process, and open orders.
- Non-interchangeable changes need a new part number.

Events: Engineering Change Submitted, Approved, or Rejected. Engineering Change Order Released or Implemented.

Use cases: [Implement Engineering Change](../model/subjects/production/use-cases/implement-engineering-change.md).

Questions:

1. Are engineering change requests and engineering change orders separate? **Default:** yes: requests are decided by the change board, and one order implements one or more approved requests — merge them only for a small shop where the requester is the implementer.
2. Which effectivity applies to changes: date, serial number, lot, or use-up? **Default:** date effectivity, with use-up for changes whose old stock is still usable — serial effectivity for serialized, regulated, or contract-traceable products.
3. What happens to stock and work in process at change effectivity? **Default:** the Engineering Change Order states a disposition for each affected item — use up for interchangeable changes; rework or scrap when the old revision must not ship.

### Planning

Balances customer orders and forecasts with stock, open orders, and capacity. Proposes the orders to make or buy, pegged to the demand they serve, and sequences released work on the work centers.

Business functions: Plan Demand; Plan Production; Schedule Resources; Manage Purchasing.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Manufacturing Requirement | Standard | Customer order lines, forecasts, safety stock, and dependent requirements of parent orders: the gross requirements that planning nets. | [Demand](../model/subjects/scheduling/demand/demand.md) |
| Planning Parameters | Standard | Per part and plant: make or buy, make-to-stock or make-to-order, lot sizing, lead times, safety stock, and time fences. Most planning surprises trace back to wrong values here. | [Planning Parameters](../model/subjects/production/planned-order/planning-parameters.md) |
| Planned Order | Standard | The planning run's proposal; the planner firms and converts it into a Manufacturing Order or purchase requisition and works its exception messages. | [Planned Order](../model/subjects/production/planned-order/planned-order.md) |
| Supply Pegging | Standard | Links supply to the demand it covers, many to many, so that a late order shows which customer orders it puts at risk; make-to-order supply is hard-pegged. | [Supply Pegging](../model/subjects/production/planned-order/supply-pegging.md) |
| Master Production Schedule | Enterprise | The approved build plan of end items, protected by time fences, from which sales promises against available-to-promise. | [Master Production Schedule](../model/subjects/production/planned-order/master-production-schedule.md) |
| Capacity Plan | Enterprise | Shows overloaded work centers by period so that the planner can move, split, or subcontract work before orders run late. | [Capacity Plan](../model/subjects/production/work-center/capacity-plan.md) |
| Production Schedule | Enterprise | The dispatch sequence of operations on each work center for the coming shifts, derived from released orders and capacity. | [Schedule](../model/subjects/scheduling/appointment/schedule.md) |

It uses Part and Bill of Material from [Product Engineering](#product-engineering), Work Center from [Plants and Production Resources](#plants-and-production-resources), and Manufacturing Order from [Manufacturing Orders](#manufacturing-orders).

Relationships: Planning Parameters govern the planning of one Part. Manufacturing Requirements produce Manufacturing Orders (M:M). Supply Pegging pegs the demand of one Manufacturing Requirement to the supply of one Planned Order or Manufacturing Order. A Planned Order is converted to at most one Manufacturing Order. A Capacity Plan loads one Work Center.

Lifecycles:

- Planned Order: Proposed → Firmed → Converted. Proposed orders are regenerated every planning run.

Rules:

- Planned Orders follow the part's lot-sizing and lead-time Planning Parameters and are not moved inside the planning time fence.
- Supply Pegging never over-pegs a demand or a supply, and make-to-order supply is hard-pegged.
- The Master Production Schedule limits promises to available-to-promise and protects its frozen zone.

Events: Master Production Schedule Approved; Customer Order Promised. Planning Run Completed; Planned Order Firmed or Converted.

Use cases: [Firm and Convert Planned Order](../model/subjects/production/use-cases/firm-and-convert-planned-order.md). Candidates: Approve Master Production Schedule; Run Material Requirements Planning; Promise Customer Order.

Questions:

1. Which planning strategy does each product family follow: make-to-stock, make-to-order, assemble-to-order, or engineer-to-order? **Default:** make-to-stock for standard catalog items and assemble-to-order for configured ones — make-to-order when items are customer-specific; engineer-to-order only when the BOM is designed per order, which brings project and engineering-change concepts into the order.

### Maintenance

Performs breakdown and preventive work on machines and tools, and calibrates tools and gauges when due.

Business functions: Maintain Equipment and Assets.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Maintenance Work Order | Standard | Breakdown and preventive work on machines and tools; while it is open the machine is out of service and capacity drops. | [Work Order](../model/subjects/work/work-effort/work-order.md) |
| Maintenance Requirement | Standard | Preventive maintenance intervals for machines and calibration intervals for tools and gauges, by calendar or by counted cycles. | [Maintenance Requirement](../model/subjects/resource/equipment-model/maintenance-requirement.md) |

It uses Machine Asset and Tool from [Plants and Production Resources](#plants-and-production-resources).

Rules:

- Maintenance Requirements define the intervals and tolerance windows.

Events: Machine Out of Service or Returned to Service. Maintenance Work Order Opened.

Candidate use cases: Open Maintenance Work Order; Calibrate Tool; Return Machine to Service.

Questions:

1. How are machine maintenance, tool life, and calibration integrated with scheduling? **Default:** an open breakdown Maintenance Work Order takes the machine out of service and removes its capacity; tools and gauges past due cannot be used — preventive work is scheduled into planned downtime.

### Costing

Sets the planned unit cost of each part per plant, and when an order closes compares its actual cost with that standard and settles the difference by cause.

Business functions: Manage Costs and Expenses.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Standard Cost | Standard | The planned unit cost per part and plant, rolled up from BOM and routing, that values stock and work in process and is changed only at period start. | [Standard Cost](../model/subjects/production/standard-cost/standard-cost.md) |
| Production Variance | Standard | What the closed order cost against standard, split into usage, efficiency, scrap, and other causes, so that production and engineering can act on it. | [Production Variance](../model/subjects/production/standard-cost/production-variance.md) |

Variances are settled when the order is closed in [Manufacturing Orders](#manufacturing-orders).

Relationships: a Standard Cost values one Part. A Manufacturing Order settles Production Variances (1:M).

Lifecycles:

- Standard Cost: Draft → Approved → Current → Historical. Becomes current only at the start of a costing period.

Rules:

- Standard Cost changes only at period start with revaluation.
- Production Variances clear the order's work in process and need an explanation above the threshold.

Events: Standard Cost Released; Production Variance Settled.

Candidate use cases: Roll Up and Release Standard Cost.

Questions:

1. Which cost method values inventory: standard, actual, or moving average? **Default:** standard cost per part and plant, updated annually, with variances settled at order close — actual or average cost for job shops where each order is unique.
2. Which variance categories are reported? **Default:** material usage, material substitution, labor and machine efficiency, rate, scrap, and lot size — method variance where routings change often.

### Field Feedback

Follows shipped, usually serialized, units into the field: their installation, warranty, usage, and failures. Repeated field issues feed back into quality and engineering.

Business functions: Deliver Products.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Product Deployment | Enterprise | Placement, installation, commissioning, or transfer of a finished Product to a customer, site, asset, or operational context; for serialized products it sets the Serialized Unit's installed status and warranty start. The installation or commissioning of a finished, usually serialized, product at the customer's site; the commissioning date starts the warranty and moves the unit's genealogy record from shipped to installed, so field returns can be traced back to their production lots. | Not in the model. Specializes [Fulfillment](../model/subjects/fulfillment/fulfillment/fulfillment.md) |
| Product Usage | Enterprise | Operating hours or cycles reported from shipped units, used for reliability analysis and usage-limited warranty. | [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) |
| Warranty | Enterprise | The manufacturer's warranty on a serialized unit, from shipment or installation, against which dealers and service providers claim. | [Warranty or Service Entitlement](../model/subjects/agreement/agreement/warranty-or-service-entitlement.md) |
| Warranty or Field Issue | Enterprise | A field failure or warranty claim on a serialized unit; repeated field issues open a Nonconformance or Corrective Action on the design or process. | [Case](../model/subjects/case/case/case.md) |

It uses Serialized Unit from [Inventory and Material Control](#inventory-and-material-control).

Relationships: a Serialized Unit records Product Usage (1:M) and has Warranty or Field Issues (1:M).

Events: Serialized Unit Shipped, Installed, Returned, or Reported Failed.

Candidate use cases: Register Shipped Serialized Unit; Investigate Field Issue.

Questions:

1. Which deployment, warranty, field failure, and usage feedback is retained? **Default:** serial-level warranty and field failures linked to genealogy — usage data only when the product reports it.

## Rules across capabilities

- Operators and inspectors act only under an active role and qualification on the date of the work.
- Completed production records are immutable and corrected by attributed reversing records.

## First slice

The first vertical slice to specify and build, from planned supply to settled order cost:

1. Firm and Convert Planned Order ([Planning](#planning))
2. Release Manufacturing Order ([Manufacturing Orders](#manufacturing-orders))
3. Issue Material, manual or backflush ([Inventory and Material Control](#inventory-and-material-control))
4. Report Operation Completion ([Production Execution](#production-execution))
5. Record Nonconformance and Disposition ([Quality and Traceability](#quality-and-traceability))
6. Close Manufacturing Order ([Manufacturing Orders](#manufacturing-orders))
7. Implement Engineering Change ([Engineering Change](#engineering-change))

## Modeling guidance

- Keep Product, Product Version, Part, Part Revision, Inventory Item, Material Lot, and Serialized Unit distinct.
- Keep planned BOM and Routing definitions separate from actual Material Issues and Operation Executions; the order's copy is what was planned for this order.
- Model effectivity and versions explicitly; never reconstruct historical production from today's master data.
- Keep planning results (Planned Orders, Supply Pegging, Capacity Plans) apart from commitments (Manufacturing Orders, Reservations): planning results are regenerated, commitments are changed only by people.
- Keep quality status, hold, and reservation apart: status and hold decide whether stock may be used; reservations decide who it is set aside for.
- Put release, issue, confirmation, inspection, disposition, and traceability rules on the entity operations; use cases orchestrate them.
- Treat machine readings and supplier documents as sourced evidence with provenance and validation state.

## Anti-patterns

- **Product Equals Inventory Item.** A Product defines what may be produced or sold. Inventory represents specific quantities, lots, serials, locations, statuses, and ownership.
- **Current BOM Explains Historical Production.** Production genealogy must retain the exact BOM, revisions, substitutions, and issues used at execution time.
- **Manufacturing Order Equals Production Run.** An Order authorizes output; Runs and Operation Executions record how, where, when, and with which resources work occurred.
- **Planned Order Equals Manufacturing Order.** A planned order is the planning run's proposal and is regenerated every run; a Manufacturing Order is a commitment. Storing both as one record with a status lets planning overwrite commitments.
- **Reserved as a Lot Status.** A lot is either usable or not (released, on hold, rejected, expired). How much of it is set aside is the sum of its reservations; a "Reserved" status cannot say for whom, how much, or until when.
- **One Pegging Link per Order.** Demand and supply are many to many: one customer order may be covered by stock and two orders, and one order may cover several customer orders.
- **Quality as One Pass/Fail Field.** Quality requires plans, characteristics, measurements, sampling, decisions, nonconformance, disposition, and evidence.
- **Rework as Editing Output.** Rework is additional authorized production activity and must preserve instructions, inputs, labor, measurements, results, cost, and genealogy.
- **Machine Equals Work Center.** A Work Center represents capacity and scheduling context; a Machine Asset is an individual maintained resource.

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named. They belong to Enterprise.

| Concept | Capability | What it is | Specializes |
|---|---|---|---|
| Product Family | Planning | A group of products planned together in the Master Production Schedule and forecast as one. | [Product](../model/subjects/product/product/product.md) |
| Product Configuration and Option Rule | Product Engineering | The options a customer chooses for a configure-to-order product and the rules that select the BOM lines for them. | [Product Variant](../model/subjects/product/product/product-variant.md) and [Offering Condition](../model/subjects/product/offering/offering-condition.md) |
| Approved Manufacturer Part | Product Engineering | The manufacturers and manufacturer part numbers approved to supply a part. | [Part](../model/subjects/production/bill-of-material/part.md) |
| Supplier Qualification | Quality and Traceability | The approval of a supplier for a part or process, with its audit and first-article evidence. | [Qualification](../model/subjects/workforce/worker/qualification.md) |
| Contract Manufacturing Order | Manufacturing Orders | An order produced by a subcontractor with components the business supplies. | [Manufacturing Order](../model/subjects/production/manufacturing-order/manufacturing-order.md) |
| Batch Record | Production Execution | The reviewed and signed record of a batch in regulated process manufacturing. | [Production Run](../model/subjects/production/production-run/production-run.md) |
| Deviation | Quality and Traceability | A planned, time- or quantity-limited approval to depart from a specification or process before production, distinct from a concession on a Nonconformance after the fact. | [Authorization](../model/subjects/case/decision/authorization.md) |
| Statistical Process Control Chart | Quality and Traceability | Control limits and run rules for a process characteristic. | [Measure](../model/subjects/measurement/measure/measure.md) |
| Field Campaign | Field Feedback | A recall or retrofit of the serial numbers an Engineering Change Order names. | [Work Order](../model/subjects/work/work-effort/work-order.md) |
