---
type: industry-behavior
title: "Manufacturing: behavior"
description: "The roles, relationships, lifecycles, business events and baseline rules of manufacturing, linking to the definitions in the model."
---

# Manufacturing Model Pattern: business definitions

This page is the industry overview of roles, relationships, lifecycles, events, and rules for the [Manufacturing pattern](../manufacturing.md). The lifecycles, operations, and integrity rules themselves live on the canonical entity pages linked below; this page says how they fit together. Applications select and specialize them and define their own architecture.

Relationships retain their source expressions and original cardinalities; consult [the manifest](../../model/model.json) and [semantic review](../../model/integration-review.md) before interpreting any that remain unresolved. Lifecycle descriptions are business guidance, not implementation state machines.

## Roles

| Role | Meaning |
|---|---|
| Manufacturer | Organization responsible for producing or assembling products. |
| Product Owner | Role governing product purpose, market, and lifecycle. |
| Design Engineer | Role defining product design and specifications; approves form-fit-function changes. |
| Manufacturing Engineer | Role defining producibility, routings, tooling, and work instructions. |
| Change Analyst | Role preparing engineering change requests and orders, impact analysis, and dispositions. |
| Change Board | Design, manufacturing, and quality representatives who approve engineering changes by change class. |
| Master Scheduler | Role approving the Master Production Schedule and changes inside its frozen zone. |
| Planner | Role firming and converting planned orders, working exception messages, and releasing orders. |
| Production Supervisor | Role authorizing and coordinating shop-floor execution; approves over-completion and shortage releases. |
| Operator | Person performing or recording production work. |
| Quality Inspector | Qualified role evaluating conformance and deciding inspections. |
| Material Review Board | Quality and engineering (and the customer where required) deciding nonconformance dispositions and concessions. |
| Cost Accountant | Role approving standard costs and reviewing production variances. |
| Maintenance Technician | Role servicing production assets and tools. |
| Supplier | Party providing material, components, or outsourced operations. |
| Customer | Party purchasing or receiving manufactured output. |

Rule: Person identity, employee relationship, application user, qualification, and assigned production role remain separate and effective-dated.

## Relationship model

| Source | Relationship | Target | Cardinality |
|---|---|---|---|
| Product | has | Product Version | 1:M |
| Product Version | has | Product Specification | 1:M |
| Product Version | governed by | Bill of Material | 1:M |
| Product Version | governed by | Routing | 1:M |
| Bill of Material | contains | BOM Component | 1:M |
| BOM Component | references | Part Revision | M:1 |
| Engineering Change | is implemented by | Engineering Change Order | M:M |
| Engineering Change Order | changes | Part, Bill of Material, Routing, Product Specification | M:M each |
| Planning Parameters | govern planning of | Part | M:1 |
| Standard Cost | values | Part | M:1 |
| Routing | contains | Operation Definition | 1:M |
| Operation Definition | has | Resource Requirement | 1:M |
| Operation Definition | is performed at | Work Center | M:1 |
| Facility | contains | Work Center | 1:M |
| Work Center | contains | Machine Asset | 1:M |
| Capacity Plan | loads | Work Center | M:1 |
| Manufacturing Requirement | produces | Manufacturing Order | M:M |
| Supply Pegging | pegs demand | Manufacturing Requirement | M:1 |
| Supply Pegging | pegs supply | Planned Order, Manufacturing Order | M:1 each |
| Planned Order | is converted to | Manufacturing Order | 1:0..1 |
| Manufacturing Order | contains | Work Order Operation | 1:M |
| Manufacturing Order | contains | Material Requirement | 1:M |
| Material Requirement | receives | Material Reservation | 1:M |
| Material Requirement | is satisfied by | Material Issue | 1:M |
| Manufacturing Order | has | Production Run | 1:M |
| Manufacturing Order | settles | Production Variance | 1:M |
| Work Order Operation | receives | Operation Execution | 1:M |
| Operation Execution | consumes | Material Issue | 1:M |
| Operation Execution | produces | Production Output | 1:M |
| Operation Execution | records | Labor Entry, Machine Entry, Process Measurement | 1:M each |
| Production Output | receives | Inspection | 1:M |
| Production Output | becomes | Inventory Item | M:1 |
| Quality Plan | defines | Inspection Characteristic | 1:M |
| Inspection | contains | Inspection Result | 1:M |
| Inspection Result | measures | Inspection Characteristic | M:1 |
| Inspection | evaluates | Material Lot | M:1 |
| Nonconformance | concerns | Material Lot, Serialized Unit, Production Output, Operation Execution, Machine Asset | M:M each |
| Nonconformance | may require | Corrective Action | M:M |
| Corrective Action | may initiate | Engineering Change | 1:M |
| Product Genealogy | links input, links output | Material Lot, Serialized Unit | M:1 each |
| Serialized Unit | records | Product Usage | 1:M |
| Serialized Unit | has | Warranty or Field Issue | 1:M |

```mermaid
erDiagram
    PRODUCT ||--o{ PRODUCT_VERSION : versions
    PRODUCT_VERSION ||--o{ BILL_OF_MATERIAL : structured_by
    BILL_OF_MATERIAL ||--o{ BOM_COMPONENT : contains
    PRODUCT_VERSION ||--o{ ROUTING : produced_by
    ROUTING ||--o{ OPERATION_DEFINITION : contains
    ENGINEERING_CHANGE }o--o{ ENGINEERING_CHANGE_ORDER : implemented_by
    MANUFACTURING_REQUIREMENT ||--o{ SUPPLY_PEGGING : pegged_by
    PLANNED_ORDER ||--o{ SUPPLY_PEGGING : pegs
    MANUFACTURING_ORDER ||--o{ SUPPLY_PEGGING : pegs
    PLANNED_ORDER ||--o| MANUFACTURING_ORDER : converted_to
    MANUFACTURING_ORDER ||--o{ WORK_ORDER_OPERATION : authorizes
    MANUFACTURING_ORDER ||--o{ MATERIAL_REQUIREMENT : requires
    MANUFACTURING_ORDER ||--o{ PRODUCTION_RUN : executed_as
    MANUFACTURING_ORDER ||--o{ PRODUCTION_VARIANCE : settles
    WORK_ORDER_OPERATION ||--o{ OPERATION_EXECUTION : performed_as
    OPERATION_EXECUTION ||--o{ MATERIAL_ISSUE : consumes
    OPERATION_EXECUTION ||--o{ PRODUCTION_OUTPUT : produces
    PRODUCTION_OUTPUT ||--o{ INSPECTION : inspected_by
    NONCONFORMANCE }o--o{ MATERIAL_LOT : concerns
    NONCONFORMANCE }o--o{ CORRECTIVE_ACTION : requires
    MATERIAL_LOT ||--o{ PRODUCT_GENEALOGY : traced_by
    SERIALIZED_UNIT ||--o{ PRODUCT_GENEALOGY : traced_by
```

## Lifecycle models

Each lifecycle is defined on its concept page; this is the summary.

| Concept | Main path | Notes |
|---|---|---|
| [Engineering Change](../../model/subjects/production/bill-of-material/engineering-change.md#lifecycle) | Submitted → Under Review → Approved → Incorporated → Closed | Rejected and Withdrawn are terminal. |
| [Engineering Change Order](../../model/subjects/production/bill-of-material/engineering-change-order.md#lifecycle) | Draft → In Approval → Released → Implemented → Closed | Release creates new revisions; implementation completes the dispositions. |
| [Bill of Material](../../model/subjects/production/bill-of-material/bill-of-material.md#lifecycle), [Routing](../../model/subjects/production/routing/routing.md#lifecycle) | Draft → Released → Superseded | Changed only through an Engineering Change Order. |
| [Part](../../model/subjects/production/bill-of-material/part.md#lifecycle) | Prototype → Released → Phase-Out → Obsolete | Phase-Out stops new planned supply. |
| [Planned Order](../../model/subjects/production/planned-order/planned-order.md#lifecycle) | Proposed → Firmed → Converted | Proposed orders are regenerated every planning run. |
| [Manufacturing Order](../../model/subjects/production/manufacturing-order/manufacturing-order.md#lifecycle) | Firm Planned → Released → In Process → Completed → Closed | Hold is a separate condition with a reason, not a status; cancellation only before any issue or report. |
| [Work Order Operation](../../model/subjects/production/manufacturing-order/work-order-operation.md#lifecycle) | Created → Ready → In Setup → Running → Confirmed | Blocking is a reason on the operation, not a status. |
| [Material Requirement](../../model/subjects/production/manufacturing-order/material-requirement.md#lifecycle) | Open → Partially Issued → Fully Issued → Closed | Reserved quantity is derived from reservations. |
| [Material Lot](../../model/subjects/resource/inventory-item/material-lot.md#lifecycle) | Quality Inspection → Released → Consumed | On Hold, Rejected, and Expired are quality statuses; there is no Reserved status. |
| [Inventory Item](../../model/subjects/resource/inventory-item/inventory-item.md#lifecycle) | Quality Inspection → Available | On Hold and Rejected; only available stock is reserved or issued. |
| [Production Output](../../model/subjects/production/production-run/production-output.md#lifecycle) | Received → In Inspection → Accepted or Rejected | |
| [Inspection](../../model/subjects/quality/quality-plan/inspection.md#lifecycle) | Planned → In Progress → Results Recorded → Accepted, Rejected, or Accepted with Concession | A decision is never changed; re-inspection is a new inspection. |
| [Nonconformance](../../model/subjects/quality/quality-plan/nonconformance.md#lifecycle) | Open → Contained → Dispositioned → Disposition Completed → Closed | Its disposition and the Corrective Action have their own lifecycles. |
| [Corrective Action](../../model/subjects/quality/quality-plan/corrective-action.md#lifecycle) | Open → Root Cause Identified → Actions Implemented → Effectiveness Verification → Closed | Recurrence sends it back to root cause. |
| [Standard Cost](../../model/subjects/production/standard-cost/standard-cost.md#lifecycle) | Draft → Approved → Current → Historical | Becomes current only at the start of a costing period. |

## Business events

- Part Revision, BOM, Routing, Specification, or Quality Plan Released or Superseded
- Engineering Change Submitted, Approved, or Rejected; Engineering Change Order Released or Implemented
- Master Production Schedule Approved; Customer Order Promised
- Planning Run Completed; Planned Order Firmed or Converted
- Manufacturing Order Released, Held, Hold Removed, Completed, Closed, or Cancelled
- Material Reserved, Issued, Backflushed, Returned, Transferred, or Scrapped
- Operation Started, Confirmed, or Blocked; Production Run Reviewed
- Process Measurement Out of Limits
- Output Received, Accepted, or Rejected
- Inspection Decided; Lot Released, Held, Rejected, or Expired
- Nonconformance Opened, Dispositioned, or Closed; Corrective Action Opened, Verified, or Closed
- Standard Cost Released; Production Variance Settled
- Machine Out of Service or Returned to Service; Maintenance Work Order Opened
- Serialized Unit Shipped, Installed, Returned, or Reported Failed

## Baseline business and integrity rules

The rules are stated, testably, on the concept they govern. The main ones, by concern:

- **Engineering release and change.** Released definitions change only through a released [Engineering Change Order](../../model/subjects/production/bill-of-material/engineering-change-order.md#integrity-rules), which states effectivity and the disposition of stock, work in process, and open orders; non-interchangeable changes need a new part number. [Bill of Material](../../model/subjects/production/bill-of-material/bill-of-material.md#integrity-rules) versions may not overlap and may not contain their own parent; the engineering and manufacturing BOMs are reconciled before release.
- **Planning.** [Planned Orders](../../model/subjects/production/planned-order/planned-order.md#integrity-rules) follow the part's lot-sizing and lead-time [Planning Parameters](../../model/subjects/production/planned-order/planning-parameters.md#integrity-rules) and are not moved inside the planning time fence; [Supply Pegging](../../model/subjects/production/planned-order/supply-pegging.md#integrity-rules) never over-pegs a demand or a supply, and make-to-order supply is hard-pegged; the [Master Production Schedule](../../model/subjects/production/planned-order/master-production-schedule.md#integrity-rules) limits promises to available-to-promise and protects its frozen zone.
- **Order release and execution.** A [Manufacturing Order](../../model/subjects/production/manufacturing-order/manufacturing-order.md#integrity-rules) is released only with effective BOM and routing and a passed availability check, copies them at release, cannot be cancelled once work is recorded, and closes only with its work in process settled. [Work Order Operations](../../model/subjects/production/manufacturing-order/work-order-operation.md#integrity-rules) cannot confirm more than the previous operation, and inspection points wait for the inspection decision. [Operation Executions](../../model/subjects/production/production-run/operation-execution.md#integrity-rules) are corrected only by reversal and require qualified operators and serviceable machines.
- **Material.** [Material Requirements](../../model/subjects/production/manufacturing-order/material-requirement.md#integrity-rules) state the backflush formula, the lot-determination condition for backflushing traced parts, substitution only from approved alternates or deviations, and issue only from available stock. [Inventory Items](../../model/subjects/resource/inventory-item/inventory-item.md#integrity-rules) and [Inventory Transactions](../../model/subjects/resource/inventory-item/inventory-transaction.md#integrity-rules) keep balances derived and transactions immutable. [Material Lots](../../model/subjects/resource/inventory-item/material-lot.md#integrity-rules) enforce shelf life at receipt, expiry at issue, and lot-wide holds.
- **Quality.** [Inspections](../../model/subjects/quality/quality-plan/inspection.md#integrity-rules) are decided only when every mandatory characteristic has a result; [Inspection Characteristics](../../model/subjects/quality/quality-plan/inspection-characteristic.md#integrity-rules) of critical class tolerate no failure; a [Nonconformance](../../model/subjects/quality/quality-plan/nonconformance.md#integrity-rules) holds its stock until dispositioned, concessions need the material review board, and repeated or critical cases require a [Corrective Action](../../model/subjects/quality/quality-plan/corrective-action.md#integrity-rules), closed only after verified effectiveness.
- **Traceability.** Lot- and serial-controlled [Production Output](../../model/subjects/production/production-run/production-output.md#integrity-rules) cannot be received without its [Product Genealogy](../../model/subjects/production/production-run/product-genealogy.md#integrity-rules) links, which are never edited; a [Serialized Unit](../../model/subjects/resource/inventory-item/serialized-unit.md#integrity-rules) keeps its as-built revision and never reuses a scrapped serial number.
- **Cost.** [Standard Cost](../../model/subjects/production/standard-cost/standard-cost.md#integrity-rules) changes only at period start with revaluation; [Production Variances](../../model/subjects/production/standard-cost/production-variance.md#integrity-rules) clear the order's work in process and need an explanation above the threshold.
- **Resources.** [Equipment](../../model/subjects/resource/equipment-model/equipment.md#integrity-rules) out of service, past its maintenance, or past calibration cannot be scheduled; [Maintenance Requirements](../../model/subjects/resource/equipment-model/maintenance-requirement.md#integrity-rules) define the intervals and tolerance windows.
- **People.** Operators and inspectors act only under an active role and qualification on the date of the work; completed production records are immutable and corrected by attributed reversing records.
