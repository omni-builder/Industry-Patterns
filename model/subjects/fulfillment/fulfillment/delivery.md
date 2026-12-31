---
type: entity
title: "Delivery"
---

# Delivery

Subject: [Fulfillment and Logistics](../README.md).

Also known as: Delivery (Crane Rental), Delivery (E-Commerce).

## Definition and detail

The arrival of goods or equipment at a destination and their handover to a recipient, with evidence of what was received, by whom, when, and in what condition.

Logical attributes: Delivery Identifier; Delivery Status; Shipment; Delivered At; Recipient; Received By; Condition; Evidence Reference; Exception Reason.

### In industries

- **Delivery** (Crane Rental): The arrival of Equipment or Components at a Job Site and the transfer of custody to the customer or crew, completing a Transport Movement. Attributes: Delivery Identifier; Delivery Status; Job Order; Movement; Delivered At; Received By; Asset List; Condition; Document Reference.
- **Delivery** (E-Commerce): Evidence that fulfillment reached its destination or recipient. Attributes: Delivery Identifier; Delivery Status; Delivered At; Recipient Name; Evidence Reference; Exception Reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#delivery-setup-and-release) | Delivery |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#fulfillment-and-delivery) | Delivery |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Delivery | completes | [Transport Movement](shipment.md) | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Shipment](shipment.md) | results in | Delivery | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Operations

- record-delivery
- record-failed-attempt
- record-refusal

## Integrity rules

1. A delivery records its evidence (signature, photo, safe-place description, pickup code, or receiving crew) and the time; the delivery time starts any return window or rental period that counts from delivery.
2. Delivery to someone other than the named recipient (a neighbor, a locker, a site gatekeeper) records who received it.
3. After the carrier's maximum failed attempts (commonly three), the goods are held for collection or returned to sender; the customer is told before the holding period ends.
