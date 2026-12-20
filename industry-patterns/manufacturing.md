# Manufacturing Model Pattern

## Intent

Model organizations that define and engineer products, manage bills of material and process plans, plan material and capacity, authorize and execute production, record consumption and output, assure quality, maintain production resources, trace lot- and serial-controlled items, cost what they make, and feed field performance back into engineering.

This pattern specializes Cross-Industry Party, Role, Product, Asset, Facility, Location, Agreement, Order, Work Effort, Schedule, Inventory, Measurement, Inspection, Cost, Event, Status, and Document concepts.

## Business overview

**Demand → Master Schedule → Material Plan → Planned Order → Manufacturing Order → Material Issue → Operation Completion → Inspection → Finished Inventory → Order Close and Variance → Shipment and Field Feedback**

A Manufacturer defines Parts and their Revisions, Specifications, Bills of Material, Routings, and Quality Plans, and changes them only through approved engineering changes with stated effectivity. Customer orders and forecasts are balanced in a Master Production Schedule; material requirements planning nets them against stock and open orders level by level through the BOM, using each part's plant Planning Parameters, and proposes Planned Orders pegged to the demand they serve.

A released Manufacturing Order fixes the BOM and routing it will use, reserves material, and authorizes work. Material is issued manually or backflushed when operations report quantity; each Operation Execution records good, scrapped, and reworked quantity, labor, machine time, and process measurements. Output is received into stock, in quality-inspection status where the Quality Plan requires it; inspection releases it or raises a Nonconformance, whose disposition decides what happens to the material and whether a Corrective Action is needed. Lot and serial genealogy links every output to its inputs. When the order closes, its actual cost is compared with the Standard Cost of its output and the difference is settled as Production Variances.

**ISA-95 boundary.** The pattern spans ISA-95 level 4 (business planning and logistics: engineering release, planning, orders, inventory, costing) and level 3 (manufacturing operations: dispatching, execution records, genealogy, quality data, maintenance). Decide for each application which level owns which record: typically level 4 owns the order, the BOM and routing, and inventory balances; level 3 owns operation execution, process data, and genealogy, and reports confirmations, consumption, and output back. Machine control (levels 0–2) supplies counts and measurements and is not modeled.

## Pattern variants

### Simple

Use for a small producer or production-tracking prototype: one plant, make-to-stock or make-to-order, manual issue.

Core concepts: Product; Part; Bill of Material; BOM Component; Routing; Operation Definition; Work Center; Manufacturing Order; Material Requirement; Material Issue; Production Output; Inspection; Inventory Item; Material Lot.

### Standard

Use as the default for operational manufacturing.

Adds: Product Version; Part Revision; Product Specification; Engineering Change; Engineering Change Order; Resource Requirement; Work Instruction; Manufacturing Facility; Machine Asset; Tool; Planning Parameters; Planned Order; Supply Pegging; Manufacturing Requirement; Material Reservation; Inventory Transaction; Work Order Operation; Production Run; Operation Execution; Labor Entry; Machine Entry; Quality Plan; Inspection Characteristic; Inspection Result; Nonconformance; Scrap and Rework; Product Genealogy; Serialized Unit; Maintenance Work Order; Maintenance Requirement; Standard Cost; Production Variance.

### Enterprise

Use for multiple plants, global supply networks, regulated production, configured products, outsourced operations, or lifecycle integration.

Adds: Master Production Schedule; Capacity Plan; Production Schedule; Recipe or Process Parameter; Process Measurement; Corrective Action; Warranty; Product Usage; Warranty or Field Issue; and, from [concepts applications typically add](#concepts-applications-typically-add), Product Family, Product Configuration and Option Rule, Approved Manufacturer Part, Supplier Qualification, Contract Manufacturing Order, Batch Record, Deviation, Statistical Process Control Chart, Product Deployment, Field Campaign.

## Roles

See [canonical roles](behavior/manufacturing.md#roles).

## Product engineering concepts

### Product

Canonical concept: [Product](../model/subjects/product/product/product.md).

The saleable or deliverable item as sales and customers know it; it groups the Product Versions and the end-item Parts that make it.

### Product Version

Canonical concept: [Product Version](../model/subjects/product/product/product-version.md).

A released configuration of the Product that can be ordered and built; orders, shipments, and warranty records name the version so that field units can be traced to their design.

### Part

Canonical concept: [Part](../model/subjects/production/bill-of-material/part.md).

Everything that is bought, made, stocked, or consumed carries a part number; make-or-buy, lot and serial control, and shelf life decide how it is planned, issued, and traced.

### Part Revision

Canonical concept: [Product Version](../model/subjects/product/product/product-version.md) (as Part Revision).

An interchangeable change to a part gets a new revision; a non-interchangeable one gets a new part number. Orders, issues, and genealogy record the revision actually used.

### Product Specification

Canonical concept: [Product Specification](../model/subjects/production/bill-of-material/product-specification.md).

The drawing tolerances, material properties, and acceptance criteria from which Quality Plans derive their characteristics and limits.

### Bill of Material

Canonical concept: [Bill of Material](../model/subjects/production/bill-of-material/bill-of-material.md).

Planning explodes it for dependent demand, release copies it into the order, and costing rolls it up; keep the engineering and manufacturing usages apart and reconcile them before release.

### BOM Component

Canonical concept: [Product Component](../model/subjects/product/product/product-component.md) (as BOM Component).

Each line's quantity, scrap factor, issue method (manual or backflush), consuming operation, phantom flag, and alternate group decide how material is planned and issued.

### Engineering Change

Canonical concept: [Engineering Change](../model/subjects/production/bill-of-material/engineering-change.md).

The engineering change request: why a change is needed and what it would affect, decided by the change board before any definition changes.

### Engineering Change Order

Canonical concept: [Engineering Change Order](../model/subjects/production/bill-of-material/engineering-change-order.md).

Carries the affected items, effectivity, and the disposition of stock, work in process, and open orders; it is the only way a released BOM, routing, or specification changes.

## Process engineering concepts

### Routing

Canonical concept: [Routing](../model/subjects/production/routing/routing.md).

Gives the sequence of operations and work centers, from which order lead time, capacity load, and standard labor and machine cost are derived.

### Operation Definition

Canonical concept: [Operation Definition](../model/subjects/production/routing/operation-definition.md).

Its standard times, control key (reporting point, inspection point, subcontracted), and planned scrap govern scheduling, reporting, and backflushing at that step.

### Resource Requirement

Canonical concept: [Requirement](../model/subjects/scheduling/demand/requirement.md) (as Resource Requirement).

The tools, fixtures, qualifications, or secondary resources an operation needs in addition to its work center; an operation is not Ready until they are available.

### Work Instruction

Canonical concept: [Work Instruction](../model/subjects/work/work-effort/work-instruction.md).

The controlled instruction the operator follows; the execution records the version in force, which matters in audits and complaint investigations.

### Recipe or Process Parameter

Canonical concept: [Recipe or Process Parameter](../model/subjects/production/routing/recipe-or-process-parameter.md).

Targets and limits for process conditions; a critical parameter out of limits puts output on hold, which is how process manufacturing enforces its recipe.

## Facility, capacity, and resources

### Manufacturing Facility

Canonical concept: [Facility](../model/subjects/location/facility/facility.md) (as Manufacturing Facility).

The plant: planning parameters, routings, work centers, stock, and costs are all kept per plant.

### Work Center

Canonical concept: [Work Center](../model/subjects/production/work-center/work-center.md).

The unit of capacity that operations are scheduled on and costed by; its calendar, parallel units, utilization, efficiency, and rates are what make lead times and capacity load believable.

### Machine Asset

Canonical concept: [Equipment](../model/subjects/resource/equipment-model/equipment.md) (as Machine Asset).

The individual machine within a work center, maintained and recorded on each execution; a machine out of service cannot be scheduled.

### Tool

Canonical concept: [Equipment](../model/subjects/resource/equipment-model/equipment.md) (as Tool).

Dies, molds, fixtures, and gauges with life limits and calibration due dates; a gauge past calibration invalidates the inspection results taken with it.

### Capacity Plan

Canonical concept: [Capacity Plan](../model/subjects/production/work-center/capacity-plan.md).

Shows overloaded work centers by period so that the planner can move, split, or subcontract work before orders run late.

## Demand, planning, and manufacturing orders

### Manufacturing Requirement

Canonical concept: [Demand](../model/subjects/scheduling/demand/demand.md) (as Manufacturing Requirement).

Customer order lines, forecasts, safety stock, and dependent requirements of parent orders: the gross requirements that planning nets.

### Master Production Schedule

Canonical concept: [Master Production Schedule](../model/subjects/production/planned-order/master-production-schedule.md).

The approved build plan of end items, protected by time fences, from which sales promises against available-to-promise.

### Planning Parameters

Canonical concept: [Planning Parameters](../model/subjects/production/planned-order/planning-parameters.md).

Per part and plant: make or buy, make-to-stock or make-to-order, lot sizing, lead times, safety stock, and time fences. Most planning surprises trace back to wrong values here.

### Planned Order

Canonical concept: [Planned Order](../model/subjects/production/planned-order/planned-order.md).

The planning run's proposal; the planner firms and converts it into a Manufacturing Order or purchase requisition and works its exception messages.

### Supply Pegging

Canonical concept: [Supply Pegging](../model/subjects/production/planned-order/supply-pegging.md).

Links supply to the demand it covers, many to many, so that a late order shows which customer orders it puts at risk; make-to-order supply is hard-pegged.

### Production Schedule

Canonical concept: [Schedule](../model/subjects/scheduling/appointment/schedule.md) (as Production Schedule).

The dispatch sequence of operations on each work center for the coming shifts, derived from released orders and capacity.

### Manufacturing Order

Canonical concept: [Manufacturing Order](../model/subjects/production/manufacturing-order/manufacturing-order.md).

The authorization to produce: it fixes the BOM and routing at release, collects cost until close, and is the unit of variance analysis.

### Work Order Operation

Canonical concept: [Work Order Operation](../model/subjects/production/manufacturing-order/work-order-operation.md).

The order's copy of a routing step, where quantities are confirmed and where the next operation's available quantity comes from.

### Material Requirement

Canonical concept: [Material Requirement](../model/subjects/production/manufacturing-order/material-requirement.md).

The order's copy of a BOM line: what to issue, how much, from where, and whether manually or by backflush.

## Inventory and material control

### Inventory Item

Canonical concept: [Inventory Item](../model/subjects/resource/inventory-item/inventory-item.md).

Stock of a part revision by plant, location, lot or serial, and inventory status; only available stock may be reserved or issued.

### Material Lot

Canonical concept: [Material Lot](../model/subjects/resource/inventory-item/material-lot.md).

The unit of incoming inspection, quality hold, expiry, and traceability for lot-controlled parts; its quality status, not a reservation, says whether it may be used.

### Serialized Unit

Canonical concept: [Serialized Unit](../model/subjects/resource/inventory-item/serialized-unit.md).

One unit of a serial-controlled part, from build through shipment and installation; it carries the as-built revision and its genealogy, and becomes the installed-base item that service organizations maintain.

### Inventory Transaction

Canonical concept: [Inventory Transaction](../model/subjects/resource/inventory-item/inventory-transaction.md).

Every receipt, issue, transfer, status change, and adjustment, posted and never edited; balances, valuation, and traceability are derived from them.

### Material Reservation

Canonical concept: [Reservation](../model/subjects/scheduling/reservation/reservation.md) (as Material Reservation).

Holds available stock for a released order's requirement so that it is not issued elsewhere; reserved quantity is derived from reservations, never stored as a lot or stock status.

### Material Issue

Canonical concept: [Inventory Transaction](../model/subjects/resource/inventory-item/inventory-transaction.md) (as Material Issue).

The consumption of material by an order, posted manually with lot or serial, or by backflush from reported quantity; it is the actual material cost and the input side of genealogy.

## Production execution

### Production Run

Canonical concept: [Production Run](../model/subjects/production/production-run/production-run.md).

A shift, batch, or campaign under one setup; in process industries it is the basis of the batch record that quality reviews before release.

### Operation Execution

Canonical concept: [Operation Execution](../model/subjects/production/production-run/operation-execution.md).

What actually happened at an operation: operator, machine, times, and good, scrap, and rework quantities, corrected only by reversal.

### Labor Entry

Canonical concept: [Time Entry](../model/subjects/workforce/time-entry/time-entry.md) (as Labor Entry).

Direct labor hours per execution, the actual labor cost compared with the routing standard in labor efficiency variance.

### Machine Entry

Canonical concept: [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) (as Machine Entry).

Run, setup, idle, and down time per machine; the basis of machine cost and of availability and performance measures.

### Process Measurement

Canonical concept: [Measurement](../model/subjects/measurement/measure/measurement.md) (as Process Measurement).

Values of process parameters recorded during execution; out-of-limit critical values put output on hold.

### Production Output

Canonical concept: [Production Output](../model/subjects/production/production-run/production-output.md).

The receipt of main product, co-products, and by-products from the order into stock, in the inventory status the Quality Plan dictates.

### Scrap and Rework

Canonical concept: [Scrap and Rework](../model/subjects/production/production-run/scrap-and-rework.md).

Reported scrap with its reason and rework performed under instructions; both feed yield measures and the scrap variance.

## Quality and traceability

### Quality Plan

Canonical concept: [Quality Plan](../model/subjects/quality/quality-plan/quality-plan.md).

Says which receipts, operations, and outputs are inspected, how many units, and against what; receiving inspection by supplier and part is usually where it starts.

### Inspection Characteristic

Canonical concept: [Inspection Characteristic](../model/subjects/quality/quality-plan/inspection-characteristic.md).

Each dimension or test with its limits, method, gauge, and criticality; a failed critical characteristic rejects the lot.

### Inspection

Canonical concept: [Inspection](../model/subjects/quality/quality-plan/inspection.md).

The inspection lot for a receipt, an operation, or finished output, whose decision releases the stock or sends it to a Nonconformance.

### Inspection Result

Canonical concept: [Inspection Result](../model/subjects/quality/quality-plan/inspection-result.md).

The measured value per characteristic and sample, kept with the limits in force; the data behind capability studies and supplier ratings.

### Nonconformance

Canonical concept: [Nonconformance](../model/subjects/quality/quality-plan/nonconformance.md).

Holds the affected lots and serials and records the material review board's disposition; use-as-is and repair are concessions that need design and sometimes customer approval.

### Corrective Action

Canonical concept: [Corrective Action](../model/subjects/quality/quality-plan/corrective-action.md).

The CAPA that removes the cause of repeated or serious nonconformances and is closed only after effectiveness is verified.

### Product Genealogy

Canonical concept: [Product Genealogy](../model/subjects/production/production-run/product-genealogy.md).

Input-to-output links of lots and serials at each operation; the record that makes a recall or a supplier-lot investigation answerable in hours rather than weeks.

## Maintenance, deployment, and usage

### Maintenance Work Order

Canonical concept: [Work Order](../model/subjects/work/work-effort/work-order.md) (as Maintenance Work Order).

Breakdown and preventive work on machines and tools; while it is open the machine is out of service and capacity drops.

### Maintenance Requirement

Canonical concept: [Maintenance Requirement](../model/subjects/resource/equipment-model/maintenance-requirement.md).

Preventive maintenance intervals for machines and calibration intervals for tools and gauges, by calendar or by counted cycles.

### Product Deployment

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The installation or commissioning of a finished, usually serialized, product at the customer's site; the commissioning date starts the warranty and moves the unit's genealogy record from shipped to installed, so field returns can be traced back to their production lots.

### Product Usage

Canonical concept: [Usage Record](../model/subjects/measurement/usage-record/usage-record.md) (as Product Usage).

Operating hours or cycles reported from shipped units, used for reliability analysis and usage-limited warranty.

### Warranty

Canonical concept: [Warranty or Service Entitlement](../model/subjects/agreement/agreement/warranty-or-service-entitlement.md) (as Warranty).

The manufacturer's warranty on a serialized unit, from shipment or installation, against which dealers and service providers claim.

### Warranty or Field Issue

Canonical concept: [Case](../model/subjects/case/case/case.md) (as Warranty or Field Issue).

A field failure or warranty claim on a serialized unit; repeated field issues open a Nonconformance or Corrective Action on the design or process.

## Product costing

### Standard Cost

Canonical concept: [Standard Cost](../model/subjects/production/standard-cost/standard-cost.md).

The planned unit cost per part and plant, rolled up from BOM and routing, that values stock and work in process and is changed only at period start.

### Production Variance

Canonical concept: [Production Variance](../model/subjects/production/standard-cost/production-variance.md).

What the closed order cost against standard, split into usage, efficiency, scrap, and other causes, so that production and engineering can act on it.

## Relationship model

See [canonical relationship model](behavior/manufacturing.md#relationship-model).

## Lifecycle models

See [canonical lifecycle models](behavior/manufacturing.md#lifecycle-models).

## Business events

See [canonical business events](behavior/manufacturing.md#business-events).

## Baseline business and integrity rules

See [canonical baseline business and integrity rules](behavior/manufacturing.md#baseline-business-and-integrity-rules).

## AI modeling questions

1. Is production discrete, process, batch, repetitive, project, or mixed? **Default:** discrete with order-based Manufacturing Orders — use repetitive (rate-based, period costing) for high-volume lines, and batch with Production Runs and batch records for process industries.
2. Which planning strategy does each product family follow: make-to-stock, make-to-order, assemble-to-order, or engineer-to-order? **Default:** make-to-stock for standard catalog items and assemble-to-order for configured ones — make-to-order when items are customer-specific; engineer-to-order only when the BOM is designed per order, which brings project and engineering-change concepts into the order.
3. Which plants, lines, work centers, warehouses, subcontractors, currencies, and calendars apply? **Default:** one plant calendar per plant and planning parameters per part and plant — never share planning data across plants.
4. Is the engineering BOM kept separately from the manufacturing BOM? **Default:** yes in Standard and Enterprise, reconciled before release — a single BOM is acceptable in Simple when engineering and production are the same people.
5. Are engineering change requests and engineering change orders separate? **Default:** yes: requests are decided by the change board, and one order implements one or more approved requests — merge them only for a small shop where the requester is the implementer.
6. Which effectivity applies to changes: date, serial number, lot, or use-up? **Default:** date effectivity, with use-up for changes whose old stock is still usable — serial effectivity for serialized, regulated, or contract-traceable products.
7. What happens to stock and work in process at change effectivity? **Default:** the Engineering Change Order states a disposition for each affected item — use up for interchangeable changes; rework or scrap when the old revision must not ship.
8. How is material issued: manual issue, backflush at operation, or backflush at order completion? **Default:** backflush at the consuming operation for low-value non-traced items, manual issue with lot for lot- or serial-controlled and high-value items — backflush at completion only for short single-operation orders.
9. Which inventory dimensions are tracked: lot, serial, status, owner, location, shelf life, potency? **Default:** location and inventory status always; lot or serial per part as set on the Part — consignment ownership only if suppliers or customers own stock on site.
10. How is quality release modeled: inventory status, lot status, or both? **Default:** lot quality status for lot-controlled parts and inventory status for the rest — reserved is always derived from reservations, never a status.
11. Which receipts get incoming inspection? **Default:** by supplier and part through the Quality Plan, with skip-lot for suppliers with a clean record — first articles and new suppliers always inspected.
12. Which in-process and final inspections, sampling plans, and limits apply? **Default:** sampling per ISO 2859-1 at general inspection level II for attributes, 100 percent for critical characteristics — use variables sampling or statistical process control where the process is capable and monitored.
13. How are nonconformances dispositioned, and who approves concessions? **Default:** a material review of quality and engineering decides; use-as-is and repair also need the customer when the design is the customer's — scrap and rework within routing tolerance need no board.
14. When is a Corrective Action required? **Default:** for critical nonconformances, customer complaints, and the third occurrence of the same defect on the same part within 90 days — closed only after effectiveness is verified.
15. What traceability depth is required? **Default:** lot-level genealogy from supplier lot to finished lot, and serial-level as-built records for serialized products — full forward and backward trace is mandatory in regulated industries (medical devices, aerospace, automotive safety parts).
16. Which cost method values inventory: standard, actual, or moving average? **Default:** standard cost per part and plant, updated annually, with variances settled at order close — actual or average cost for job shops where each order is unique.
17. Which variance categories are reported? **Default:** material usage, material substitution, labor and machine efficiency, rate, scrap, and lot size — method variance where routings change often.
18. How are machine maintenance, tool life, and calibration integrated with scheduling? **Default:** an open breakdown Maintenance Work Order takes the machine out of service and removes its capacity; tools and gauges past due cannot be used — preventive work is scheduled into planned downtime.
19. Where is the ISA-95 level 3/4 boundary for this business? **Default:** level 4 owns orders, BOM and routing versions, inventory balances, and cost; level 3 owns dispatching, execution records, process data, and genealogy, and confirms quantities back — decide it explicitly, because it decides which record is authoritative.
20. What production data is manual, machine-generated, derived, imported, or electronically signed? **Default:** quantities and times reported by operators, counts and process values from machines where connected, all with source and time — electronic signatures only where regulation requires them (for example 21 CFR Part 11).
21. Which deployment, warranty, field failure, and usage feedback is retained? **Default:** serial-level warranty and field failures linked to genealogy — usage data only when the product reports it.
22. Which measures are required? **Default:** on-time delivery, schedule adherence, first-pass yield, scrap rate, inventory turns, and order variance — overall equipment effectiveness where machine data is captured.

## Candidate capabilities and use cases

First vertical slice, from planned supply to settled order cost:

1. [Firm and Convert Planned Order](../model/subjects/production/use-cases/firm-and-convert-planned-order.md)
2. [Release Manufacturing Order](../model/subjects/production/use-cases/release-manufacturing-order.md)
3. [Issue Material](../model/subjects/production/use-cases/issue-material.md) (manual or backflush)
4. [Report Operation Completion](../model/subjects/production/use-cases/report-operation-completion.md) (good quantity, scrap, output receipt)
5. [Record Nonconformance and Disposition](../model/subjects/quality/use-cases/record-nonconformance-and-disposition.md)
6. [Close Manufacturing Order](../model/subjects/production/use-cases/close-manufacturing-order.md) (variance settlement)
7. [Implement Engineering Change](../model/subjects/production/use-cases/implement-engineering-change.md)

Further candidates, not yet written:

| Capability | Candidate actor-goal use cases |
|---|---|
| Product Engineering | Release Part Revision; Release BOM; Reconcile Engineering and Manufacturing BOM |
| Process Engineering | Release Routing; Publish Work Instruction; Release Quality Plan |
| Planning | Approve Master Production Schedule; Run Material Requirements Planning; Promise Customer Order |
| Material Control | Receive Purchased Material with Incoming Inspection; Transfer Stock; Count Inventory; Trace Lot |
| Quality | Perform Inspection; Open and Verify Corrective Action |
| Maintenance | Open Maintenance Work Order; Calibrate Tool; Return Machine to Service |
| Costing | Roll Up and Release Standard Cost |
| Field Feedback | Register Shipped Serialized Unit; Investigate Field Issue |

## MDE modeling guidance

- Keep Product, Product Version, Part, Part Revision, Inventory Item, Material Lot, and Serialized Unit distinct.
- Keep planned BOM and Routing definitions separate from actual Material Issues and Operation Executions; the order's copy is what was planned for this order.
- Model effectivity and versions explicitly; never reconstruct historical production from today's master data.
- Keep planning results (Planned Orders, Supply Pegging, Capacity Plans) apart from commitments (Manufacturing Orders, Reservations): planning results are regenerated, commitments are changed only by people.
- Keep quality status, hold, and reservation apart: status and hold decide whether stock may be used; reservations decide who it is set aside for.
- Put release, issue, confirmation, inspection, disposition, and traceability rules on the entity operations; use cases orchestrate them.
- Treat machine readings and supplier documents as sourced evidence with provenance and validation state.

## Anti-patterns

### Product Equals Inventory Item

A Product defines what may be produced or sold. Inventory represents specific quantities, lots, serials, locations, statuses, and ownership.

### Current BOM Explains Historical Production

Production genealogy must retain the exact BOM, revisions, substitutions, and issues used at execution time.

### Manufacturing Order Equals Production Run

An Order authorizes output; Runs and Operation Executions record how, where, when, and with which resources work occurred.

### Planned Order Equals Manufacturing Order

A planned order is the planning run's proposal and is regenerated every run; a Manufacturing Order is a commitment. Storing both as one record with a status lets planning overwrite commitments.

### Reserved as a Lot Status

A lot is either usable or not (released, on hold, rejected, expired). How much of it is set aside is the sum of its reservations; a "Reserved" status cannot say for whom, how much, or until when.

### One Pegging Link per Order

Demand and supply are many to many: one customer order may be covered by stock and two orders, and one order may cover several customer orders.

### Quality as One Pass/Fail Field

Quality requires plans, characteristics, measurements, sampling, decisions, nonconformance, disposition, and evidence.

### Rework as Editing Output

Rework is additional authorized production activity and must preserve instructions, inputs, labor, measurements, results, cost, and genealogy.

### Machine Equals Work Center

A Work Center represents capacity and scheduling context; a Machine Asset is an individual maintained resource.

## Physical mapping examples

| Logical name | Example physical name |
|---|---|
| Product Version | `product_version` |
| Part Revision | `part_revision` |
| Bill of Material | `bill_of_material` |
| BOM Component | `bom_component` |
| Engineering Change Order | `engineering_change_order` |
| Planning Parameters | `part_plant_planning` |
| Planned Order | `planned_order` |
| Supply Pegging | `supply_pegging` |
| Work Order Operation | `work_order_operation` |
| Material Requirement | `material_requirement` |
| Operation Execution | `operation_execution` |
| Production Output | `production_output` |
| Inspection Result | `inspection_result` |
| Product Genealogy | `product_genealogy` |
| Production Variance | `production_variance` |

Logical names remain authoritative. Stack, production mode, plant, regulation, and integration rules generate physical names only after the logical model is accepted.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | ABE |
|---|---|---|
| Product | [Product](../model/subjects/product/product/product.md) | [Product](../model/subjects/product/product/README.md) |
| Product Version | [Product Version](../model/subjects/product/product/product-version.md) | [Product](../model/subjects/product/product/README.md) |
| Part | [Part](../model/subjects/production/bill-of-material/part.md) | [Bill of Material](../model/subjects/production/bill-of-material/README.md) |
| Part Revision | [Part Revision](../model/subjects/product/product/product-version.md) | [Product](../model/subjects/product/product/README.md) |
| Product Specification | [Product Specification](../model/subjects/production/bill-of-material/product-specification.md) | [Bill of Material](../model/subjects/production/bill-of-material/README.md) |
| Bill of Material | [Bill of Material](../model/subjects/production/bill-of-material/bill-of-material.md) | [Bill of Material](../model/subjects/production/bill-of-material/README.md) |
| BOM Component | [BOM Component](../model/subjects/product/product/product-component.md) | [Product](../model/subjects/product/product/README.md) |
| Engineering Change | [Engineering Change](../model/subjects/production/bill-of-material/engineering-change.md) | [Bill of Material](../model/subjects/production/bill-of-material/README.md) |
| Engineering Change Order | [Engineering Change Order](../model/subjects/production/bill-of-material/engineering-change-order.md) | [Bill of Material](../model/subjects/production/bill-of-material/README.md) |
| Routing | [Routing](../model/subjects/production/routing/routing.md) | [Routing](../model/subjects/production/routing/README.md) |
| Operation Definition | [Operation Definition](../model/subjects/production/routing/operation-definition.md) | [Routing](../model/subjects/production/routing/README.md) |
| Resource Requirement | [Resource Requirement](../model/subjects/scheduling/demand/requirement.md) | [Demand](../model/subjects/scheduling/demand/README.md) |
| Work Instruction | [Work Instruction](../model/subjects/work/work-effort/work-instruction.md) | [Work Effort](../model/subjects/work/work-effort/README.md) |
| Recipe or Process Parameter | [Recipe or Process Parameter](../model/subjects/production/routing/recipe-or-process-parameter.md) | [Routing](../model/subjects/production/routing/README.md) |
| Manufacturing Facility | [Manufacturing Facility](../model/subjects/location/facility/facility.md) | [Facility](../model/subjects/location/facility/README.md) |
| Work Center | [Work Center](../model/subjects/production/work-center/work-center.md) | [Work Center](../model/subjects/production/work-center/README.md) |
| Machine Asset | [Machine Asset](../model/subjects/resource/equipment-model/equipment.md) | [Equipment Model](../model/subjects/resource/equipment-model/README.md) |
| Tool | [Tool](../model/subjects/resource/equipment-model/equipment.md) | [Equipment Model](../model/subjects/resource/equipment-model/README.md) |
| Capacity Plan | [Capacity Plan](../model/subjects/production/work-center/capacity-plan.md) | [Work Center](../model/subjects/production/work-center/README.md) |
| Manufacturing Requirement | [Manufacturing Requirement](../model/subjects/scheduling/demand/demand.md) | [Demand](../model/subjects/scheduling/demand/README.md) |
| Master Production Schedule | [Master Production Schedule](../model/subjects/production/planned-order/master-production-schedule.md) | [Planned Order](../model/subjects/production/planned-order/README.md) |
| Planning Parameters | [Planning Parameters](../model/subjects/production/planned-order/planning-parameters.md) | [Planned Order](../model/subjects/production/planned-order/README.md) |
| Planned Order | [Planned Order](../model/subjects/production/planned-order/planned-order.md) | [Planned Order](../model/subjects/production/planned-order/README.md) |
| Supply Pegging | [Supply Pegging](../model/subjects/production/planned-order/supply-pegging.md) | [Planned Order](../model/subjects/production/planned-order/README.md) |
| Production Schedule | [Production Schedule](../model/subjects/scheduling/appointment/schedule.md) | [Appointment](../model/subjects/scheduling/appointment/README.md) |
| Manufacturing Order | [Manufacturing Order](../model/subjects/production/manufacturing-order/manufacturing-order.md) | [Manufacturing Order](../model/subjects/production/manufacturing-order/README.md) |
| Work Order Operation | [Work Order Operation](../model/subjects/production/manufacturing-order/work-order-operation.md) | [Manufacturing Order](../model/subjects/production/manufacturing-order/README.md) |
| Material Requirement | [Material Requirement](../model/subjects/production/manufacturing-order/material-requirement.md) | [Manufacturing Order](../model/subjects/production/manufacturing-order/README.md) |
| Inventory Item | [Inventory Item](../model/subjects/resource/inventory-item/inventory-item.md) | [Inventory Item](../model/subjects/resource/inventory-item/README.md) |
| Material Lot | [Material Lot](../model/subjects/resource/inventory-item/material-lot.md) | [Inventory Item](../model/subjects/resource/inventory-item/README.md) |
| Serialized Unit | [Serialized Unit](../model/subjects/resource/inventory-item/serialized-unit.md) | [Inventory Item](../model/subjects/resource/inventory-item/README.md) |
| Inventory Transaction | [Inventory Transaction](../model/subjects/resource/inventory-item/inventory-transaction.md) | [Inventory Item](../model/subjects/resource/inventory-item/README.md) |
| Material Reservation | [Material Reservation](../model/subjects/scheduling/reservation/reservation.md) | [Reservation](../model/subjects/scheduling/reservation/README.md) |
| Material Issue | [Material Issue](../model/subjects/resource/inventory-item/inventory-transaction.md) | [Inventory Item](../model/subjects/resource/inventory-item/README.md) |
| Production Run | [Production Run](../model/subjects/production/production-run/production-run.md) | [Production Run](../model/subjects/production/production-run/README.md) |
| Operation Execution | [Operation Execution](../model/subjects/production/production-run/operation-execution.md) | [Production Run](../model/subjects/production/production-run/README.md) |
| Labor Entry | [Labor Entry](../model/subjects/workforce/time-entry/time-entry.md) | [Time Entry](../model/subjects/workforce/time-entry/README.md) |
| Machine Entry | [Machine Entry](../model/subjects/measurement/usage-record/usage-record.md) | [Usage Record](../model/subjects/measurement/usage-record/README.md) |
| Process Measurement | [Process Measurement](../model/subjects/measurement/measure/measurement.md) | [Measure](../model/subjects/measurement/measure/README.md) |
| Production Output | [Production Output](../model/subjects/production/production-run/production-output.md) | [Production Run](../model/subjects/production/production-run/README.md) |
| Scrap and Rework | [Scrap and Rework](../model/subjects/production/production-run/scrap-and-rework.md) | [Production Run](../model/subjects/production/production-run/README.md) |
| Quality Plan | [Quality Plan](../model/subjects/quality/quality-plan/quality-plan.md) | [Quality Plan](../model/subjects/quality/quality-plan/README.md) |
| Inspection Characteristic | [Inspection Characteristic](../model/subjects/quality/quality-plan/inspection-characteristic.md) | [Quality Plan](../model/subjects/quality/quality-plan/README.md) |
| Inspection | [Inspection](../model/subjects/quality/quality-plan/inspection.md) | [Quality Plan](../model/subjects/quality/quality-plan/README.md) |
| Inspection Result | [Inspection Result](../model/subjects/quality/quality-plan/inspection-result.md) | [Quality Plan](../model/subjects/quality/quality-plan/README.md) |
| Nonconformance | [Nonconformance](../model/subjects/quality/quality-plan/nonconformance.md) | [Quality Plan](../model/subjects/quality/quality-plan/README.md) |
| Corrective Action | [Corrective Action](../model/subjects/quality/quality-plan/corrective-action.md) | [Quality Plan](../model/subjects/quality/quality-plan/README.md) |
| Product Genealogy | [Product Genealogy](../model/subjects/production/production-run/product-genealogy.md) | [Production Run](../model/subjects/production/production-run/README.md) |
| Maintenance Work Order | [Maintenance Work Order](../model/subjects/work/work-effort/work-order.md) | [Work Effort](../model/subjects/work/work-effort/README.md) |
| Maintenance Requirement | [Maintenance Requirement](../model/subjects/resource/equipment-model/maintenance-requirement.md) | [Equipment Model](../model/subjects/resource/equipment-model/README.md) |
| Product Deployment | [Product Deployment](#concepts-applications-typically-add) | Application |
| Product Usage | [Product Usage](../model/subjects/measurement/usage-record/usage-record.md) | [Usage Record](../model/subjects/measurement/usage-record/README.md) |
| Warranty | [Warranty](../model/subjects/agreement/agreement/warranty-or-service-entitlement.md) | [Agreement](../model/subjects/agreement/agreement/README.md) |
| Warranty or Field Issue | [Warranty or Field Issue](../model/subjects/case/case/case.md) | [Case](../model/subjects/case/case/README.md) |
| Standard Cost | [Standard Cost](../model/subjects/production/standard-cost/standard-cost.md) | [Standard Cost](../model/subjects/production/standard-cost/README.md) |
| Production Variance | [Production Variance](../model/subjects/production/standard-cost/production-variance.md) | [Standard Cost](../model/subjects/production/standard-cost/README.md) |

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named.

- **Product Deployment** (specializes [Fulfillment](../model/subjects/fulfillment/fulfillment/fulfillment.md)): Placement, installation, commissioning, or transfer of a finished Product to a customer, site, asset, or operational context; for serialized products it sets the Serialized Unit's installed status and warranty start.
- **Product Family** (specializes [Product](../model/subjects/product/product/product.md)): A group of products planned together in the Master Production Schedule and forecast as one.
- **Product Configuration and Option Rule** (specializes [Product Variant](../model/subjects/product/product/product-variant.md) and [Offering Condition](../model/subjects/product/offering/offering-condition.md)): The options a customer chooses for a configure-to-order product and the rules that select the BOM lines for them.
- **Approved Manufacturer Part** (specializes [Part](../model/subjects/production/bill-of-material/part.md)): The manufacturers and manufacturer part numbers approved to supply a part.
- **Supplier Qualification** (specializes [Qualification](../model/subjects/workforce/worker/qualification.md)): The approval of a supplier for a part or process, with its audit and first-article evidence.
- **Contract Manufacturing Order** (specializes [Manufacturing Order](../model/subjects/production/manufacturing-order/manufacturing-order.md)): An order produced by a subcontractor with components the business supplies.
- **Batch Record** (specializes [Production Run](../model/subjects/production/production-run/production-run.md)): The reviewed and signed record of a batch in regulated process manufacturing.
- **Deviation** (specializes [Authorization](../model/subjects/case/decision/authorization.md)): A planned, time- or quantity-limited approval to depart from a specification or process before production, distinct from a concession on a Nonconformance after the fact.
- **Statistical Process Control Chart** (specializes [Measure](../model/subjects/measurement/measure/measure.md)): Control limits and run rules for a process characteristic.
- **Field Campaign** (specializes [Work Order](../model/subjects/work/work-effort/work-order.md)): A recall or retrofit of the serial numbers an Engineering Change Order names.
