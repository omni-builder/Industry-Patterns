---
type: industry-behavior
title: "Telecommunications: behavior"
description: "The roles, relationships, lifecycles, business events and baseline rules of telecommunications, linking to the definitions in the model."
---

# Telecommunications Model Pattern: business definitions

This page is the overview of telecommunications behavior. The [industry pattern](../telecommunications.md) supplies context, variants, selection guidance, and modeling questions. Each lifecycle and rule summarized here is defined on the concept page it governs; follow the links for the detail. Applications select and specialize these requirements and define their own architecture.

Relationships retain their source expressions and original cardinalities; consult [the manifest](../../model/model.json) and [semantic review](../../model/integration-review.md) before interpreting unresolved endpoints. Lifecycle descriptions are business guidance, not implementation state machines.

## Actors and roles

| Role | Meaning |
|---|---|
| Communications Service Provider | Party offering and operating telecommunications services. |
| Customer | Party purchasing products; holds the credit class. |
| Account Holder | Party liable for a Customer or Billing Account and authorized to order, port, and swap SIMs. |
| Service User | Person, organization, device, or system using a Service (the user of a line). |
| Service Provider | Party technically responsible for all or part of a Service. |
| Network Operator | Party operating network infrastructure or a network domain. |
| Losing (Donor) Provider | Provider from which a number is ported out. |
| Gaining (Recipient) Provider | Provider to which a number is ported in. |
| Wholesale or Roaming Partner | Provider supplying or purchasing wholesale, interconnect, or roaming services. |
| Dealer or Agent | Intermediary selling or servicing offerings. |
| Order Manager | Role resolving order fallout, holds, and in-flight amendments. |
| Field Technician | Role installing, testing, repairing, or recovering resources. |
| Network Engineer | Role designing and changing services or network resources. |
| Service Assurance Agent | Role receiving, diagnosing, and resolving service problems. |
| Collections Agent | Role managing overdue balances, payment arrangements, and dunning exceptions. |
| Fraud Analyst | Role reviewing SIM swaps, port-outs, and usage anomalies. |

Rule: Customer, Account Holder, Service User, Contact, and authenticated User are distinct Party Roles and may be performed by different Parties.

## Relationship model

| Source | Relationship | Target | Cardinality |
|---|---|---|---|
| [Telecommunications Product](../../model/subjects/product/product/product.md) | has | [Product Version](../../model/subjects/product/product/product-version.md) | 1:M |
| [Product Version](../../model/subjects/product/product/product-version.md) | contains | [Product Component](../../model/subjects/product/product/product-component.md) | 1:M |
| [Product Offering](../../model/subjects/product/offering/offering.md) | offers | [Product Version](../../model/subjects/product/product/product-version.md) | M:1 |
| [Product Component](../../model/subjects/product/product/product-component.md) | maps to | [Service Specification](../../model/subjects/network/service-specification/service-specification.md) | M:M |
| [Service Specification](../../model/subjects/network/service-specification/service-specification.md) | requires | [Resource Specification](../../model/subjects/network/service-specification/resource-specification.md) | M:M |
| [Customer](../../model/subjects/party/party/customer.md) | owns | [Customer Account](../../model/subjects/party/customer-account/customer-account.md) | 1:M |
| [Customer Account](../../model/subjects/party/customer-account/customer-account.md) | has | [Billing Account](../../model/subjects/finance/invoice/billing-account.md) | 1:M |
| [Customer Agreement](../../model/subjects/agreement/agreement/agreement.md) | governs | [Subscription](../../model/subjects/agreement/agreement/subscription.md) | 1:M |
| [Service Request](../../model/subjects/request/request/service-request.md) | receives | [Service Qualification](../../model/subjects/network/service-qualification/service-qualification.md) | 1:M |
| [Product Order](../../model/subjects/request/order/product-order.md) | contains | [Product Order Item](../../model/subjects/request/order/product-order-item.md) | 1:M |
| [Product Order Item](../../model/subjects/request/order/product-order-item.md) | decomposes into | [Service Order Item](../../model/subjects/network/service-order/service-order-item.md) | M:M |
| [Service Order](../../model/subjects/network/service-order/service-order.md) | contains | [Service Order Item](../../model/subjects/network/service-order/service-order-item.md) | 1:M |
| [Service Order Item](../../model/subjects/network/service-order/service-order-item.md) | creates or changes | [Service Instance](../../model/subjects/network/service-instance/service-instance.md) | M:1 |
| [Service Instance](../../model/subjects/network/service-instance/service-instance.md) | instantiates | [Service Specification](../../model/subjects/network/service-specification/service-specification.md) | M:1 |
| [Service Instance](../../model/subjects/network/service-instance/service-instance.md) | has | [Service Characteristic](../../model/subjects/network/service-instance/service-characteristic.md) | 1:M |
| [Service Instance](../../model/subjects/network/service-instance/service-instance.md) | uses | [Network Resource](../../model/subjects/network/network-resource/network-resource.md) | M:M through assignment |
| [Resource Reservation](../../model/subjects/scheduling/reservation/reservation.md) | reserves | [Network Resource](../../model/subjects/network/network-resource/network-resource.md) | M:1 |
| [Service Order](../../model/subjects/network/service-order/service-order.md) | contains | [Provisioning Task](../../model/subjects/work/work-effort/work-effort.md) | 1:M |
| [Service Activation](../../model/subjects/network/service-activation/service-activation.md) | activates | [Service Instance](../../model/subjects/network/service-instance/service-instance.md) | M:1 |
| [Trouble Ticket](../../model/subjects/case/case/case.md) | concerns | [Service Instance](../../model/subjects/network/service-instance/service-instance.md) | M:1 |
| [Alarm](../../model/subjects/network/outage/alarm.md) | concerns | [Network Resource](../../model/subjects/network/network-resource/network-resource.md) | M:1 |
| [Service Instance](../../model/subjects/network/service-instance/service-instance.md) | produces | [Usage Event](../../model/subjects/measurement/usage-record/usage-record.md) | 1:M |
| [Usage Event](../../model/subjects/measurement/usage-record/usage-record.md) | is mediated into | [Mediation Record](../../model/subjects/measurement/usage-record/usage-record.md) | M:M |
| [Mediation Record](../../model/subjects/measurement/usage-record/usage-record.md) | is rated as | [Rated Usage](../../model/subjects/finance/invoice/charge.md) | 1:M |
| [Rated Usage](../../model/subjects/finance/invoice/charge.md) | is summarized into | [Charge](../../model/subjects/finance/invoice/charge.md) | M:1 |
| [Circuit](../../model/subjects/network/network-resource/circuit.md) | terminates at A end | [Network Endpoint](../../model/subjects/network/network-resource/network-endpoint.md) | M:1 |
| [Circuit](../../model/subjects/network/network-resource/circuit.md) | terminates at Z end | [Network Endpoint](../../model/subjects/network/network-resource/network-endpoint.md) | M:1 |
| [Subscription](../../model/subjects/agreement/agreement/subscription.md) | includes | [Product Instance](../../model/subjects/product/product-instance/product-instance.md) | 1:M |
| [Product Instance](../../model/subjects/product/product-instance/product-instance.md) | instantiates | [Product Offering](../../model/subjects/product/offering/offering.md) | M:1 |
| [Product Instance](../../model/subjects/product/product-instance/product-instance.md) | contains | [Product Instance](../../model/subjects/product/product-instance/product-instance.md) | 1:M |
| [Product Order Item](../../model/subjects/request/order/product-order-item.md) | creates or changes | [Product Instance](../../model/subjects/product/product-instance/product-instance.md) | M:1 |
| [Product Order Item](../../model/subjects/request/order/product-order-item.md) | raises | [Port Request](../../model/subjects/network/service-order/port-request.md) | 1:0..1 |
| [Product Instance](../../model/subjects/product/product-instance/product-instance.md) | is realized by | [Customer-Facing Service](../../model/subjects/network/service-instance/customer-facing-service.md) | M:M |
| [Customer-Facing Service](../../model/subjects/network/service-instance/customer-facing-service.md) | is implemented by | [Resource-Facing Service](../../model/subjects/network/service-instance/resource-facing-service.md) | M:M |
| [Outage](../../model/subjects/network/outage/outage.md) | causes | [Service Impact](../../model/subjects/network/outage/service-impact.md) | 1:M |
| [Alarm](../../model/subjects/network/outage/alarm.md) | may indicate | [Service Impact](../../model/subjects/network/outage/service-impact.md) | 1:M |
| [Billing Account](../../model/subjects/finance/invoice/billing-account.md) | receives | [Charge](../../model/subjects/finance/invoice/charge.md) | 1:M |
| [Billing Account](../../model/subjects/finance/invoice/billing-account.md) | receives | [Invoice](../../model/subjects/finance/invoice/invoice.md) | 1:M |
| [Billing Account](../../model/subjects/finance/invoice/billing-account.md) | receives | [Payment](../../model/subjects/finance/payment/payment.md) | 1:M |
| [Dunning Treatment](../../model/subjects/finance/collection-case/collection-case.md) | pursues | [Billing Account](../../model/subjects/finance/invoice/billing-account.md) | M:1 |
| [Dunning Treatment](../../model/subjects/finance/collection-case/collection-case.md) | follows | [Dunning Plan](../../model/subjects/finance/collection-case/dunning-plan.md) | M:1 |
| [Dunning Treatment](../../model/subjects/finance/collection-case/collection-case.md) | may agree | [Payment Arrangement](../../model/subjects/finance/collection-case/payment-arrangement.md) | 1:0..M |
| [Interconnect Agreement](../../model/subjects/network/interconnect-agreement/interconnect-agreement.md) | governs | [Partner Service](../../model/subjects/network/interconnect-agreement/partner-service.md) | 1:M |
| [Interconnect Agreement](../../model/subjects/network/interconnect-agreement/interconnect-agreement.md) | governs | [Settlement](../../model/subjects/finance/payment/settlement.md) | 1:M |
| [Partner Usage](../../model/subjects/network/interconnect-agreement/partner-usage.md) | is settled by | [Settlement](../../model/subjects/finance/payment/settlement.md) | M:1 |
| [Communication Identifier](../../model/subjects/network/network-resource/communication-identifier.md) | is assigned through | [Service-Resource Assignment](../../model/subjects/network/service-instance/service-resource-assignment.md) | 1:M |
| [Port Request](../../model/subjects/network/service-order/port-request.md) | transfers | [Communication Identifier](../../model/subjects/network/network-resource/communication-identifier.md) | M:M |
| [SIM Profile](../../model/subjects/network/network-resource/sim-profile.md) | holds | [Communication Identifier](../../model/subjects/network/network-resource/communication-identifier.md) | 1:M |
| [Service Order](../../model/subjects/network/service-order/service-order.md) | releases | [Resource Order](../../model/subjects/network/service-order/resource-order.md) | 1:M |
| [Service Qualification](../../model/subjects/network/service-qualification/service-qualification.md) | produces | [Qualification Result](../../model/subjects/network/service-qualification/qualification-result.md) | 1:M |
| [Service Activation](../../model/subjects/network/service-activation/service-activation.md) | is evidenced by | [Activation Test](../../model/subjects/network/service-activation/activation-test.md) | 1:M |
| [Product Offering](../../model/subjects/product/offering/offering.md) | has | [Product Offering Price](../../model/subjects/product/offering/price.md) | 1:M |

```mermaid
erDiagram
    TELECOMMUNICATIONS_PRODUCT ||--o{ PRODUCT_VERSION : versions
    PRODUCT_OFFERING }o--|| PRODUCT_VERSION : offers
    SUBSCRIPTION ||--o{ PRODUCT_INSTANCE : includes
    PRODUCT_INSTANCE }o--|| PRODUCT_OFFERING : instantiates
    PRODUCT_INSTANCE ||--o{ PRODUCT_INSTANCE : contains
    PRODUCT_ORDER ||--o{ PRODUCT_ORDER_ITEM : contains
    PRODUCT_ORDER_ITEM }o--|| PRODUCT_INSTANCE : changes
    PRODUCT_ORDER_ITEM }o--o{ SERVICE_ORDER_ITEM : decomposes_into
    PRODUCT_INSTANCE }o--o{ CUSTOMER_FACING_SERVICE : realized_by
    CUSTOMER_FACING_SERVICE }o--o{ RESOURCE_FACING_SERVICE : implemented_by
    SERVICE_INSTANCE ||--o{ SERVICE_RESOURCE_ASSIGNMENT : uses
    NETWORK_RESOURCE ||--o{ SERVICE_RESOURCE_ASSIGNMENT : assigned_to
    COMMUNICATION_IDENTIFIER ||--o{ SERVICE_RESOURCE_ASSIGNMENT : assigned_through
    PORT_REQUEST }o--o{ COMMUNICATION_IDENTIFIER : transfers
    SERVICE_INSTANCE ||--o{ USAGE_EVENT : produces
    USAGE_EVENT }o--o{ MEDIATION_RECORD : mediated_into
    MEDIATION_RECORD ||--o{ RATED_USAGE : rated_as
    BILLING_ACCOUNT ||--o{ CHARGE : receives
    BILLING_ACCOUNT ||--o{ INVOICE : receives
```

## Lifecycle models

Orders, order items, product instances, services, resources, identifiers, ports, tests, appointments, and billing each have their own lifecycle; one status for all of them is the anti-pattern *One Status for Order and Service*. The lifecycles are on the concept pages:

- [Product Order](../../model/subjects/request/order/product-order.md#lifecycle): Draft → Submitted → Acknowledged → In Progress → Completed, with Pending, Held, Partial, Failed, Rejected, and Assessing Cancellation → Cancelled (TM Forum TMF622 states).
- [Product Order Item](../../model/subjects/request/order/product-order-item.md#lifecycle): per item, with its own point of no return.
- [Product Instance](../../model/subjects/product/product-instance/product-instance.md#lifecycle): Pending Active → Active ↔ Suspended → Pending Terminate → Terminated; Aborted when the order is cancelled before activation.
- [Service Order](../../model/subjects/network/service-order/service-order.md#lifecycle) and [Service Order Item](../../model/subjects/network/service-order/service-order-item.md#lifecycle): Pending → Designed → Resources Assigned → Provisioning → Testing → Completed, with Fallout and rework.
- [Service Instance](../../model/subjects/network/service-instance/service-instance.md#lifecycle): Designed → Reserved → Inactive → Active ↔ Restricted ↔ Suspended → Terminated.
- [Network Resource](../../model/subjects/network/network-resource/network-resource.md#lifecycle): independent lifecycle, administrative, and operational states; availability is derived from assignments and reservations, never a "Reserved" status.
- [Communication Identifier](../../model/subjects/network/network-resource/communication-identifier.md#lifecycle): Available → Reserved → Assigned → Quarantined → Available, with Ported In, Ported Out, and Retired.
- [SIM Profile](../../model/subjects/network/network-resource/sim-profile.md#lifecycle): physical SIM stock lifecycle and GSMA SGP.22 eSIM profile states.
- [Port Request](../../model/subjects/network/service-order/port-request.md#lifecycle): Submitted → Confirmed → Activated → Completed, or Rejected with a reason code.
- [Service Qualification](../../model/subjects/network/service-qualification/service-qualification.md#lifecycle), [Service Activation](../../model/subjects/network/service-activation/service-activation.md#lifecycle), [Resource Order](../../model/subjects/network/service-order/resource-order.md#lifecycle).
- Assurance: [Trouble Ticket](../../model/subjects/case/case/case.md#lifecycle), [Alarm](../../model/subjects/network/outage/alarm.md#lifecycle), [Outage](../../model/subjects/network/outage/outage.md#lifecycle).
- Collections: [Dunning Treatment](../../model/subjects/finance/collection-case/collection-case.md#lifecycle): Open → In Treatment ↔ On Hold → Resolved, or Referred → Closed; [Payment Arrangement](../../model/subjects/finance/collection-case/payment-arrangement.md#lifecycle): Proposed → Active → Completed or Broken.
- Usage and partners: [Usage Record](../../model/subjects/measurement/usage-record/usage-record.md) (Usage Event → Mediation Record → Rated Usage), [Price Rule](../../model/subjects/product/offering/price-rule.md#lifecycle) versions, [Partner Usage](../../model/subjects/network/interconnect-agreement/partner-usage.md#lifecycle): Received → Validated → Reconciled → Disputed → Settled.

## Business events

- Offering Published, Changed, or Withdrawn
- Service Qualification Requested, Completed, or Expired
- Quote Issued or Accepted
- Credit Check Completed
- Product Order Submitted, Acknowledged, Amended, Held, Cancelled, or Completed
- Point of No Return Reached
- Service Order Decomposed; Order Item in Fallout
- Resource Reserved, Assigned, Configured, Recovered, or Retired
- Number Reserved, Assigned, Quarantined, Released, Ported In, or Ported Out
- Port Request Submitted, Confirmed, Rejected, or Completed
- SIM Allocated, Activated, Swapped, or Deactivated
- Field Appointment Scheduled, Missed, or Completed
- Service Tested, Activated, Restricted, Suspended, Resumed, Migrated, or Terminated
- Product Instance Activated, Changed, Suspended, or Terminated (billing start, change, and stop)
- Alarm Raised, Acknowledged, Correlated, or Cleared
- Trouble Reported, Resolved, or Reopened
- Outage Started or Restored
- Usage Event Received, Rejected, Recycled, or Rated
- Allowance Consumed, Exhausted, or Reset; Prepaid Balance Topped Up
- Bill Cycle Closed; Invoice Issued
- Payment Received; Dunning Step Applied; Payment Arrangement Agreed
- Charge Created, Adjusted, or Reversed; Billing Dispute Opened or Resolved
- Partner Usage Reconciled or Disputed; Settlement Completed

## Baseline business and integrity rules

An overview; each rule is stated in full, testably, on the concept it governs.

1. Offerings are sold only while Active for the market, channel, segment, and date, and a change creates a new version ([Offering](../../model/subjects/product/offering/offering.md#integrity-rules), [Eligibility Rule](../../model/subjects/product/offering/offering-condition.md)).
2. Qualification results expire and keep their evidence and rule version; commercial, coverage, feasibility, capacity, and date decisions are separate ([Service Qualification](../../model/subjects/network/service-qualification/service-qualification.md#integrity-rules), [Qualification Result](../../model/subjects/network/service-qualification/qualification-result.md#integrity-rules)).
3. A Product Order is validated (account, billing account, qualification, credit class) before submission; item actions must match the product inventory; amendment and cancellation are possible only before the point of no return ([Product Order](../../model/subjects/request/order/product-order.md#integrity-rules), [Product Order Item](../../model/subjects/request/order/product-order-item.md#integrity-rules)).
4. Decomposition keeps traceability from product order items to service and resource order items, and dependencies gate their start ([Service Order](../../model/subjects/network/service-order/service-order.md#integrity-rules), [Service Order Item](../../model/subjects/network/service-order/service-order-item.md#integrity-rules)).
5. Product Instances are created, changed, and ended only by order items; they keep their agreed prices; recurring charges are prorated by day; early termination raises the commitment's charge ([Product Instance](../../model/subjects/product/product-instance/product-instance.md#integrity-rules), [Price](../../model/subjects/product/offering/price.md#integrity-rules), [Minimum Term Commitment](../../model/subjects/agreement/agreement/commitment.md)).
6. Customer-facing services realize Product Instances and carry trouble and SLAs; resource-facing services are never priced ([Customer-Facing Service](../../model/subjects/network/service-instance/customer-facing-service.md#integrity-rules), [Resource-Facing Service](../../model/subjects/network/service-instance/resource-facing-service.md#integrity-rules)).
7. Assignments never exceed capacity and an exclusive resource has one active assignment at a time; history is never deleted ([Service-Resource Assignment](../../model/subjects/network/service-instance/service-resource-assignment.md#integrity-rules), [Network Resource](../../model/subjects/network/network-resource/network-resource.md#integrity-rules)).
8. Identifiers are unique in their namespace, reservations expire, released numbers rest in quarantine, ported-in numbers return to the range holder, and usage is guided by the assignment at event time ([Communication Identifier](../../model/subjects/network/network-resource/communication-identifier.md#integrity-rules)).
9. Ports need the subscriber's authorization, respect the minimum porting interval, and cannot be refused for debt; SIM swaps need strong authentication and hold port-outs ([Port Request](../../model/subjects/network/service-order/port-request.md#integrity-rules), [SIM Profile](../../model/subjects/network/network-resource/sim-profile.md#integrity-rules)).
10. Activation requires approved configuration, completed blocking tasks, valid assignments, and passed tests; it sets the billing start ([Service Activation](../../model/subjects/network/service-activation/service-activation.md#integrity-rules), [Service Instance](../../model/subjects/network/service-instance/service-instance.md#integrity-rules)).
11. Configurations are versioned; differences with the network are reconciled, not overwritten ([Service Configuration](../../model/subjects/network/service-activation/service-configuration.md#integrity-rules)).
12. Alarm, trouble ticket, outage, service impact, and SLA keep independent status and evidence; SLA outage periods run to restoration ([Alarm](../../model/subjects/network/outage/alarm.md#integrity-rules), [Outage](../../model/subjects/network/outage/outage.md#integrity-rules), [Service Impact](../../model/subjects/network/outage/service-impact.md#integrity-rules)).
13. Usage is deduplicated before rating, rated with the rule version in force at event time, consumes allowances first, and keeps its lineage ([Usage Record](../../model/subjects/measurement/usage-record/usage-record.md), [Rating Rule](../../model/subjects/product/offering/price-rule.md#integrity-rules), [Allowance or Bucket](../../model/subjects/agreement/agreement/allowance-or-bucket.md)).
14. Barring for non-payment is lifted only by the collections decision, keeps identifiers and resources, and keeps emergency calls where required; disputed amounts are excluded from dunning ([Service Instance](../../model/subjects/network/service-instance/service-instance.md#integrity-rules), [Billing Dispute](../../model/subjects/case/case/dispute.md), [Apply Dunning](../../model/subjects/network/use-cases/apply-dunning.md)).
15. Adjustments carry reason and approval and never edit an issued invoice ([Adjustment](../../model/subjects/finance/invoice/adjustment.md)).
16. Partner batches are processed once, late roaming records may be rejected, and differences beyond tolerance become disputes before settlement ([Partner Usage](../../model/subjects/network/interconnect-agreement/partner-usage.md#integrity-rules), [Interconnect Agreement](../../model/subjects/network/interconnect-agreement/interconnect-agreement.md#integrity-rules)).
17. Finalized orders, configurations, usage lineage, invoices, and assurance evidence are corrected by amendment or supersession, not overwrite.
18. Access to customer communications, location, usage, identifiers, and network data follows purpose, role, jurisdiction, and minimum-necessary rules; usage and assignment history are retained for the legally required period.
