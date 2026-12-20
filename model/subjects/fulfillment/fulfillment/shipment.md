---
type: entity
title: "Shipment"
---

# Shipment

Subject: [Fulfillment and Logistics](../README.md). ABE: [Fulfillment](README.md).

Also known as: Transport Movement (Crane Rental), Shipment (E-Commerce).

## Definition and detail

A consignment of goods or equipment moved from an origin to a destination to satisfy a demand, under a carrier, tracked from dispatch until delivery.

Logical attributes: Shipment Identifier; Shipment Number; Shipment Type; Shipment Status; Origin; Destination; Carrier; Service Level; Tracking Reference; Planned Departure; Actual Departure; Planned Arrival; Actual Arrival.

### In industries

- **Transport Movement** (Crane Rental): A movement of a crane, its components, or support equipment between a yard, a Job Site, and other locations, planned in a Dispatch Plan, often under permits and escorts. Attributes: Movement Identifier; Movement Type; Movement Status; Origin; Destination; Planned Departure; Actual Departure; Planned Arrival; Actual Arrival; Carrier; Vehicle; Route Reference.
- **Shipment** (E-Commerce): A physical dispatch from a fulfillment location to a destination. Attributes: Shipment Identifier; Shipment Number; Shipment Status; Ship Date; Carrier; Service Level; Tracking Number; Estimated Delivery Date; Actual Delivery Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#transport-movement) | Transport Movement |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#shipment) | Shipment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Dispatch Plan](../../../../industry-patterns/crane-rental-orchestration.md#concepts-applications-typically-add) | contains | Transport Movement | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Transport Movement | carries | [Crane Asset](../../resource/equipment-model/equipment.md) | M:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Transport Movement | carries | [Equipment Component](../../resource/equipment-model/equipment-component.md) | M:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Delivery](delivery.md) | completes | Transport Movement | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Shipment | contains | [Shipment Item](shipment-item.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Shipment | results in | [Delivery](delivery.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Lifecycle

- **Planned → Packed**: contents and packages are confirmed.
- **Packed → Dispatched**: the carrier collects it, or the provider's vehicle departs; the dispatch time is the shipment date.
- **Dispatched → In Transit → Delivered**: carrier events track progress; Delivered is recorded from the [Delivery](delivery.md) evidence.
- **In Transit → Exception**: delay, damage, address problem, or failed delivery attempt; **Exception → In Transit** when resolved.
- **Exception → Lost** or **Returned to Sender**: terminal; the contents are reshipped or refunded.

## Operations

- pack
- dispatch
- record-carrier-event
- record-exception
- deliver
- declare-lost

## Integrity rules

1. A shipment is dispatched only with its contents recorded (shipment items, or the asset list); what was dispatched is never edited afterwards, only corrected by a later shipment or a return.
2. Each dispatch of goods sold on card triggers capture of the value of the lines it contains (see [Order Payment](../../request/order/order-payment.md)); nothing is captured for goods not yet dispatched.
3. A shipment not delivered by the carrier's lost-parcel threshold (default 10 business days after the expected delivery date) is declared Lost, and a replacement or refund is issued without waiting for the carrier claim.
