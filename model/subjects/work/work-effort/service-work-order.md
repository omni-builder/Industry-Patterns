---
type: entity
title: "Service Work Order"
---

# Service Work Order

Subject: [Work and Projects](../README.md). ABE: [Work Effort](README.md).

Specializes: [Work Order](work-order.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An authorized job to install, inspect, maintain, or repair one or more equipment items for a customer, at the customer's site or in a workshop or depot. It is created from a [Service Request](../../request/request/service-request.md), from a due occurrence of a [Service Plan](../../request/request/service-plan.md), or from a returned unit, and it carries what the request alone does not: the coverage decision (warranty, contract, or billable), the service level clocks, the arrival window promised to the customer, the parts the work needs, and the basis on which the work is charged.

One request may lead to several work orders (a diagnosis visit and then the repair, or work at two sites); a preventive maintenance order for a fleet may cover several equipment items.

Logical attributes: Work Order Number; Work Type (breakdown repair, preventive maintenance, inspection, installation, depot repair, warranty repair, field campaign); Origin (service request, plan occurrence, return, campaign); Customer; Bill-To Party; Equipment; Service Site; Priority; Problem Description; Symptom Code; Coverage Determination (covered, partially covered, billable, goodwill); Entitlements Applied; Billing Type (fixed price, time and material, no charge); Not-to-Exceed Amount; Approved Quote; Promised Window Start; Promised Window End; Status; Hold Reason; Expected Resume Date; Cause Code; Remedy Code; Completed At; Customer Acceptance (signature and name, or reason none); Callback Of; First-Time Fix Indicator.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#service-work-order-standard) | Service Work Order (Standard) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Service Request](../../request/request/service-request.md) | creates | Service Work Order | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Service Plan](../../request/request/service-plan.md) | generates | Service Work Order | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Return Material Authorization](../../fulfillment/return/return.md) | creates | Service Work Order | 1:0..1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Work Order | services | [Equipment](../../resource/equipment-model/equipment.md) | M:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Work Order | is covered by | [Warranty or Service Entitlement](../../agreement/agreement/warranty-or-service-entitlement.md) | M:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Work Order | is measured by | [Service Level Clock](service-level-clock.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Work Order | has | [Service Request Assignment](assignment.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Work Order | has | [Service Visit](../service-event/service-event.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Work Order | has | [Parts Requirement](../../production/manufacturing-order/material-requirement.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Work Order | records | [Time Entry](../../workforce/time-entry/time-entry.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Work Order | produces | [Service Outcome and Finding](outcome.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Work Order | may require | [Service Quote](../../request/quote/quote.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Work Order | produces | [Service Charge](../../finance/invoice/charge.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Work Order | is billed to | [Customer](../../party/party/customer.md) | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Work Order | contains | [Work Effort](work-effort.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

Hold reason, coverage, and billing status are separate dimensions from the status below; the service level clocks run on their own ([Service Level Clock](service-level-clock.md)).

- **New → Scheduled**: an arrival window is agreed with the customer. No technician needs to be assigned yet.
- **New or Scheduled → Dispatched**: a qualified technician is assigned and the visit is sent to them.
- **Dispatched → In Progress**: the technician starts the visit on site (travel to site may already be recorded).
- **In Progress → On Hold**: the visit ends with the work incomplete, with a hold reason: awaiting parts, awaiting customer approval of a quote, awaiting access, or awaiting the customer.
- **On Hold → Scheduled**: the hold reason is cleared (parts received, quote accepted, access confirmed) and a new window is agreed.
- **In Progress → Completed**: the work is done, codes and checklist recorded, and customer acceptance captured or its absence explained.
- **Completed → Closed**: time and parts are reviewed and the charges are released for billing, or confirmed as no charge. Terminal.
- **New, Scheduled, Dispatched, or On Hold → Cancelled**: with a reason (customer cancelled, duplicate, fixed by phone). Terminal.

## Operations

- open
- determine-coverage
- quote
- approve-quote
- promise-window
- dispatch
- start
- hold
- resume
- complete
- review-for-billing
- close
- cancel

## Integrity rules

1. Coverage is determined when the order is opened, from the equipment's [Warranty or Service Entitlements](../../agreement/agreement/warranty-or-service-entitlement.md) active on the failure date (or the planned service date for preventive work): covered, partially covered (for example labor covered and parts billable), or billable. The determination and the entitlements used are recorded on the order, and it is determined again when the work type or the cause code changes.
2. Billable work whose estimate exceeds the order's not-to-exceed amount (or the customer's standing approval limit, default zero for depot repair) cannot proceed beyond diagnosis until the customer accepts a [Service Quote](../../request/quote/quote.md); meanwhile the order is On Hold with reason awaiting customer approval.
3. An arrival window may be promised before any technician is assigned. Dispatch requires an assigned technician who holds every required skill with a valid certification on the visit date, covers the service site's territory, and is available for the whole window.
4. A hold records its reason. A hold awaiting parts requires at least one Parts Requirement with an open supply (an order or a transfer) and its expected date.
5. Time can be recorded from dispatch: travel time from the technician's departure, work time from the start of the visit. Time recorded before dispatch or after completion is refused unless a service manager approves it.
6. Completion of corrective work requires a symptom code, a cause code, and a remedy code, and every visit closed. Completion of preventive or inspection work requires every mandatory item of the inspection checklist answered.
7. Completion requires the customer's acceptance (signature and printed name of the acceptor) or a recorded reason none was obtained (unattended site, customer refused); a refusal opens a review by the service manager before billing.
8. Charges released at billing review exclude labor, parts, and travel covered by the applied entitlements; covered work still records its cost, and work covered by a manufacturer's warranty creates a warranty claim to the manufacturer.
9. A closed order is not reopened. A failure of the same equipment for the same symptom within the callback period (default 30 days) after completion is a new order linked as a callback of the first.
10. An order counts as fixed first time when it was completed in a single visit and no callback order follows within the callback period.
