---
type: entity
title: "Charge"
---

# Charge

Subject: [Billing and Payments](../README.md). ABE: [Invoice](README.md).

Also known as: Charge Event (Crane Rental), Fee (Financial Services), Charge (Health Care), Therapy Charge (Physical Therapy), Billing Event (Professional Services), Rated Usage (Telecommunications), Charge (Telecommunications).

## Definition and detail

An amount a Party is expected to pay because of a Product, Service, Usage, Event, Fee, Penalty, Tax, or Adjustment.

Logical attributes: Charge Identifier; Charge Type; Charge Date; Amount; Currency; Charge Status; Source Reference.

### In industries

- **Charge Event** (Crane Rental): A billable occurrence or measured quantity arising from the Agreement or Job. Attributes: Charge Event Identifier; Charge Type; Status; Occurred At; Job Order; Resource; Quantity; Unit; Rate; Amount; Currency; Source Evidence.
- **Fee** (Financial Services): A charge assessed for a product, service, event, or exception (a monthly maintenance fee, a wire fee, an overdraft or returned-item fee, a late fee on a loan), priced by the Pricing Plan version in force on the event date and posted as its own Financial Transaction. A waiver records its reason and the authority that granted it; a refunded fee is a new reversing transaction, never a deletion; and caps the agreement or regulation sets (for example a maximum number of overdraft fees per day) are checked before assessment. Attributes: Fee Identifier; Fee Type; Fee Status; Assessment Date; Amount; Currency; Pricing Plan; Pricing Plan Version; Triggering Event; Waiver Reason; Waived By; Source Transaction.
- **Charge** (Health Care): A billable amount arising from a delivered service, supply, facility use, or adjustment. Attributes: Charge Identifier; Charge Code; Charge Type; Charge Status; Service Date; Quantity; Unit Price; Amount; Currency; Source reference.
- **Therapy Charge** (Physical Therapy): A billable amount arising from a documented evaluation, intervention, supply, or other service. Attributes: Charge Identifier; Charge Code; Charge Status; Service Date; Visit; Intervention Delivery; Quantity; Unit; Unit Price; Amount; Currency; Rendering Provider; Location.
- **Billing Event** (Professional Services): approved time, milestone, retainer, installment, expense, or deliverable acceptance that generates an Invoice Line.
- **Rated Usage** (Telecommunications): A rated result derived from one or more Mediation Records. Attributes: Rated Usage Identifier; Service; Billing Account; Usage Period; Quantity; Unit; Rate; Amount; Currency; Rating Rule Version; Status.
- **Charge** (Telecommunications): A one-time, recurring, usage, adjustment, penalty, credit, tax, or discount amount. Recurring charges are billed in advance for the bill cycle and prorated by day for a start, stop, or price change inside the cycle (see [Price](../../product/offering/price.md)); an early termination charge arises from the Minimum Term Commitment. Attributes: Charge Identifier; Charge Type; Charge Status; Billing Account; Service or Subscription; Charge Date; Period; Amount; Currency; Source.
- **Service Charge** (Equipment Service): A billable amount from a Service Work Order: labor hours by rate type (normal, overtime, call-out), parts used, travel, fixed-price services, less the share covered by warranty or contract. Covered work produces no customer charge but its cost is still recorded. Attributes: Charge Identifier; Service Work Order; Charge Type (labor, part, travel, fixed price, fee); Quantity; Rate; Gross Amount; Covered Amount; Billable Amount; Currency; Entitlement Applied; Charge Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#charge) | Charge |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#charge-event) | Charge Event |
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#fee) | Fee |
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#charge) | Charge |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#therapy-charge) | Therapy Charge |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#detailed-logical-model) | Billing Event |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#rated-usage) | Rated Usage |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#charge) | Charge |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Charge | may arise from | [Order Line](../../request/order/order-line.md) | M:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Charge | may arise from | [Usage Record](../../measurement/usage-record/usage-record.md) | M:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Charge | may arise from | [Fulfillment](../../fulfillment/fulfillment/fulfillment.md) | M:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Charge | may arise from | [Business Event](../../work/status-type/business-event.md) | M:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Invoice Line](invoice-line.md) | explains | Charge | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Job Order](../../work/work-effort/work-order.md) | produces | Charge Event | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Invoice Line](invoice-line.md) | derives from | Charge Event | M:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Service Delivery](../../fulfillment/fulfillment/fulfillment.md) | produces | Charge | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Intervention Delivery](../../../../industry-patterns/physical-therapy-clinic.md#concepts-applications-typically-add) | produces | Therapy Charge | 1:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Claim Line](../../coverage/coverage/claim-line.md) | references | Therapy Charge | M:1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Mediation Record](../../measurement/usage-record/usage-record.md) | is rated as | Rated Usage | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Rated Usage | is summarized into | Charge | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Billing Account](billing-account.md) | receives | Charge | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Service Work Order](../../work/work-effort/service-work-order.md) | produces | Service Charge | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Time Entry](../../workforce/time-entry/time-entry.md) | produces | Billing Event | 1:0..1 | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Expense](expense.md) | produces | Billing Event | 1:0..1 | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Billing Milestone](../../agreement/agreement/agreement-term.md) | produces | Billing Event | 1:0..1 | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Invoice Line](invoice-line.md) | bills | Billing Event | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Write-down or Write-up](adjustment.md) | adjusts | Billing Event | M:1 | [professional-services](../../../../industry-patterns/professional-services.md) |
