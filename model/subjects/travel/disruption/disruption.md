---
type: entity
title: "Disruption"
---

# Disruption

Subject: [Travel](../README.md). ABE: [Disruption](README.md).

## Definition and detail

A Supplier-side event that prevents or materially changes travel already sold: what happened, to which [Service Instances](../scheduled-service/scheduled-service.md), why, and how far in advance the Travelers were told. Its kind and cause decide what each affected Traveler is entitled to.

Logical attributes: Disruption Identifier; Disruption Kind (schedule change, operational irregularity); Disruption Type; Cause Category (within the Supplier's control; extraordinary circumstances such as weather, air traffic control, security, or a strike outside the Supplier); Supplier; Affected Service Instances; Detected At; Travelers Notified At; Notice Given (days before departure); Arrival Delay; Severity; Disruption Status; Description.

Two kinds are kept apart because they are handled differently:

- A **schedule change** is published before the travel date (a retimed, renumbered, rerouted, or cancelled flight; a closed property). It is worked in advance against each Booking, and the Traveler usually chooses among accepting it, an alternative, or a refund.
- An **operational irregularity** occurs on or just before the day (a delay, cancellation, diversion, missed connection, denied boarding on an oversold service, downgrade, a hotel that cannot honor the reservation). It needs immediate [Reaccommodation](reaccommodation.md), care, and often [Traveler Compensation](traveler-compensation.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#disruption) | Disruption |
| Airline practice | Schedule Change; Irregular Operations (IROPS); Involuntary Denied Boarding |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Disruption | affects | [Service Instance](../scheduled-service/scheduled-service.md) | M:M | [travel](../../../../industry-patterns/travel.md) |
| Disruption | may produce | [Reaccommodation](reaccommodation.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Disruption | may produce | [Duty of Care Case](duty-of-care-case.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Disruption | gives rise to | [Traveler Compensation](traveler-compensation.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

- **Detected → Assessed**: the affected Bookings and Travelers are identified and each one's entitlement is determined.
- **Assessed → Travelers Notified**: every affected Traveler (or their booker) is told, with the options open to them.
- **Travelers Notified → Resolved**: every affected Traveler has accepted a Reaccommodation, accepted the change, or been refunded.
- **Resolved → Closed**: compensation and care costs are settled.
- **Any → Escalated**: resolution is overdue or a Traveler needs a [Duty of Care Case](duty-of-care-case.md).

## Operations

- record
- assess
- notify-travelers
- resolve
- close

## Integrity rules

1. Each affected Booking is assessed for itself: the Disruption records, per Traveler, the Segments affected, the option chosen, and the Traveler's entitlements.
2. A schedule change within the Supplier's minor-change threshold (commonly less than 60 minutes, with every connection still at or above minimum connection time) is accepted on the Traveler's behalf and notified. A larger change, or one that breaks a connection, is offered to the Traveler with the choice of accepting it, an alternative at no charge, or a refund of the unused value without penalty.
3. The cause category determines whether compensation is owed; it does not remove the Traveler's right to rerouting, refund, or care.
4. Before denying boarding involuntarily on an oversold service, the Supplier asks for volunteers and records the benefits agreed with each; only when not enough volunteer may it deny boarding involuntarily, by its stated priority rules.
5. A Disruption is not Resolved while any affected Traveler has neither a Reaccommodation accepted, a change accepted, nor a refund recorded.
