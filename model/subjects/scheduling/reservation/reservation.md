---
type: entity
title: "Reservation"
---

# Reservation

Subject: [Scheduling and Reservations](../README.md).

Also known as: Reservation (Crane Rental), Inventory Reservation (E-Commerce), Material Reservation (Manufacturing), Resource Reservation (Telecommunications), Reservation (Travel).

## Definition and detail

A time-bounded commitment of a resource, capacity, or stock to a demand (an order, booking, job, or appointment), holding it so that it cannot be committed elsewhere until the reservation is used, released, or expires.

Logical attributes: Reservation Identifier; Reservation Status; Reserved Resource, Capacity, or Stock; Demand Reference; Quantity; Reserved From; Reserved Through; Expires At; Priority.

### In industries

- **Reservation** (Crane Rental): A time-bounded allocation of a crane, component, or support unit to a Job Order, fulfilling one of its Resource Requirements. Dispatchers distinguish a tentative hold ("pencilled", against a quote not yet accepted) from a confirmed booking ("inked", against an executed agreement). The reserved period covers the whole time the asset is away from the fleet: travel, assembly, the rental itself, dismantling, and return travel. Crew members are not reserved here; they receive [Crew Assignments](../../work/work-effort/assignment.md). Attributes: Reservation Identifier; Reservation Status; Resource; Job Order; Reserved From; Reserved Through; Hold Type (tentative or confirmed); Quantity; Priority; Conflict Status.
- **Inventory Reservation** (E-Commerce): A time-bounded hold of inventory for a Cart, Order Line, or Fulfillment Order. Attributes: Reservation Identifier; Reserved Quantity; Reservation Status; Reserved At; Expires At; Released At.
- **Material Reservation** (Manufacturing): A planned allocation of inventory to a Manufacturing Order or Operation. Attributes: Reservation Identifier; Order; Material Requirement; Inventory Item; Reserved Quantity; Status; Reserved At; Released At.
- **Resource Reservation** (Telecommunications): A temporary allocation of resource or capacity for an Order. Attributes: Reservation Identifier; Resource or Pool; Quantity; Service Order; Reserved From; Reserved Through; Status; Expiration.
- **Reservation** (Travel): A temporary or confirmed hold on supplier inventory before or as part of Booking. Attributes: Reservation Identifier; Reservation Reference; Reservation Status; Created At; Expires At; Supplier; Source System.

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/service-scheduling.md](../../../../modeling-patterns/service-scheduling.md#reservation) | Reservation |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#reservation-crew-and-dispatch) | Reservation |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#inventory-and-availability) | Inventory Reservation |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#inventory-and-material-control) | Material Reservation |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#fulfillment-and-activation) | Resource Reservation |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#itinerary-and-booking) | Reservation |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Resource Requirement](../demand/requirement.md) | fulfilled by | Reservation | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Reservation | allocates | [Resource](../../resource/resource/resource.md) | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Inventory Reservation | reserves | [Inventory Item](../../resource/inventory-item/inventory-item.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Order Line](../../request/order/order-line.md) | receives | Inventory Reservation | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Resource Reservation | reserves | [Network Resource](../../network/network-resource/network-resource.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Reservation | contains | [Reservation Item](../../../../industry-patterns/travel.md#concepts-applications-typically-add) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Reservation | is converted into | [Booking](../../travel/booking/booking.md) | M:0..1 | [travel](../../../../industry-patterns/travel.md) |
| [Material Requirement](../../production/manufacturing-order/material-requirement.md) | receives | Material Reservation | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Tentative → Confirmed**: the demand behind it is committed (an accepted quote, an executed agreement, a paid booking).
- **Tentative → Expired**: Expires At passes without confirmation; the hold lapses; terminal.
- **Confirmed → In Use**: the reserved resource, capacity, or stock starts to be used by the demand (dispatched, picked, checked in).
- **In Use → Released**: the use ends and the remaining capacity returns to availability; terminal.
- **Tentative or Confirmed → Cancelled**: the demand is cancelled or moved elsewhere; terminal.
- **Confirmed → Substituted**: another resource that satisfies the same requirement replaces the one reserved; the substitute gets its own Reservation linked to this one.

## Operations

- hold
- confirm
- extend
- substitute
- start-use
- release
- cancel
- expire

## Integrity rules

1. Confirmed reservations of one resource whose periods overlap may not together exceed its capacity; for a single unit (a crane, a room, a seat) any overlap is refused.
2. Tentative reservations may overlap one another and a confirmed one. Confirming a reservation is refused while it would break rule 1, and the holders of tentative reservations it overlaps are told of the conflict.
3. A tentative reservation has an Expires At and lapses then unless confirmed. **Default:** the expiry of the quote or offer it supports.
4. Availability is derived, not stored on the resource: it is the resource's working [Schedule](../appointment/schedule.md), less its confirmed reservations, less the periods it is out of service. A resource therefore never has a status "reserved"; its own status describes only its condition and custody.
5. The reserved period covers every part of the demand that takes the resource away from other use, including the travel, setup, and teardown time the [Requirement](../demand/requirement.md) states.
6. A substitute must satisfy every hard requirement of the original; the original Reservation is released when the substitute is confirmed, not before.
