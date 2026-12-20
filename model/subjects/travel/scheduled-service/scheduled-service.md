---
type: entity
title: "Scheduled Service"
---

# Scheduled Service

Subject: [Travel](../README.md). ABE: [Scheduled Service](README.md).

Also known as: Service Instance (Travel).

## Definition and detail

A dated or otherwise bounded occurrence of a Travel Service.

Logical attributes: Service Instance Identifier; Service Date; Scheduled Start; Scheduled End; Actual Start; Actual End; Instance Status; Origin; Destination; Equipment or Property Reference; Capacity by Class; Operating Supplier.

Availability is kept by class of service (for a flight, by booking class; for a hotel night, by room type and rate plan) and is derived from capacity less what is sold and held; it is not a status of the Service Instance.

Examples: a specific flight, train, hotel-night stay, vehicle rental period, cruise sailing, tour departure, or event performance.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#service-instance) | Service Instance |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Travel Service](../../product/product/service.md) | occurs as | Service Instance | 1:M | [travel](../../../../industry-patterns/travel.md) |
| [Schedule](../../scheduling/appointment/schedule.md) | generates or governs | Service Instance | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Service Instance | uses | [Location](../../location/geographic-location/geographic-location.md) | M:M | [travel](../../../../industry-patterns/travel.md) |
| [Segment](../traveler/segment.md) | references | Service Instance | M:0..1 | [travel](../../../../industry-patterns/travel.md) |
| [Disruption](../disruption/disruption.md) | affects | Service Instance | M:M | [travel](../../../../industry-patterns/travel.md) |
| [Availability](../../resource/resource/availability.md) | describes | Service Instance | M:1 | [travel](../../../../industry-patterns/travel.md) |
| [Offer Item](../booking/offer-item.md) | proposes | Service Instance | M:0..1 | [travel](../../../../industry-patterns/travel.md) |
| [Inventory Allotment](inventory-allotment.md) | reserves | Service Instance | M:M | [travel](../../../../industry-patterns/travel.md) |
| [Reservation Item](../../../../industry-patterns/travel.md#concepts-applications-typically-add) | holds | Service Instance | M:1 | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

- **Scheduled → Changed**: the Supplier publishes a new time, routing, or equipment before the service date; Bookings on it are re-evaluated for a schedule change.
- **Scheduled → Operating → Completed**: the service departs and arrives (or the stay date passes).
- **Scheduled or Operating → Delayed, Diverted, or Cancelled**: an operational [Disruption](../disruption/disruption.md) affects it.

## Integrity rules

1. Seats or units sold for a class do not exceed that class's authorized capacity; any overbooking allowance the Supplier sets is stated as a limit per class, and selling past it is refused.
2. A change to a scheduled Service Instance keeps the previous schedule on record, so that each Booking can be judged against what it was sold on.
