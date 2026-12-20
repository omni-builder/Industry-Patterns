---
type: entity
title: "Reaccommodation"
---

# Reaccommodation

Subject: [Travel](../README.md). ABE: [Disruption](README.md).

## Definition and detail

Replacement travel or service arranged for a Traveler because of a [Disruption](disruption.md), at the Supplier's cost: a later or alternative flight, another carrier, a different hotel, a replacement vehicle.

Logical attributes: Reaccommodation Identifier; Disruption; Traveler; Status; Proposed At; Accepted At; Original Item; Replacement Item; Carrier or Supplier Providing; Additional Cost; Responsible Party.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#reaccommodation) | Reaccommodation |
| Airline practice | Rebooking; Reprotection |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Disruption](disruption.md) | may produce | Reaccommodation | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Reaccommodation | produces | [Booking Change](../booking/booking-change.md) | 1:0..1 | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

- **Proposed → Accepted → Applied**: the Traveler (or a rule on their behalf) accepts and the involuntary [Booking Change](../booking/booking-change.md) is applied.
- **Proposed → Declined**: the Traveler declines and chooses a refund or another option.
- **Proposed → Superseded**: a better option replaces it before acceptance.

## Operations

- propose
- accept
- decline
- apply

## Integrity rules

1. A Reaccommodation costs the Traveler nothing: no fare difference, change fee, or new taxes are collected for the replacement.
2. The Traveler is offered, at least, rerouting at the earliest opportunity, rerouting at a later date of their choice, or a refund of the unused value (and of used Segments that no longer serve their purpose, with a return to the origin where needed).
3. Rebooking onto another carrier is done only where an interline agreement allows the original carrier to transfer the coupons, or the original carrier buys the new ticket; the Additional Cost is recorded against the Responsible Party.
4. A Reaccommodation keeps the Traveler's protected connections: every connection in the replacement meets minimum connection time.
5. A Traveler with a confirmed special service request keeps it on the replacement, or the Reaccommodation is not applied without their consent.
