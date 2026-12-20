---
type: use-case
title: "Handle Schedule Change or Disruption"
description: "Assess a Supplier schedule change or operational disruption against each affected Booking, reaccommodate or refund each Traveler, and settle compensation and care."
tags: [travel, canonical-model, use-case]
---

# Handle Schedule Change or Disruption

## Goal

Give every Traveler affected by a Supplier change or disruption a valid way to travel or their money back, without charge, and pay the compensation and care they are owed.

## Actors

Carrier or Supplier operations; servicing Agent; Traveler; Duty of Care coordinator for corporate travelers.

## Trigger

A Supplier publishes a schedule change, or a service is delayed, cancelled, diverted, or oversold.

## Preconditions

The affected Service Instances are known; Bookings with Segments on them are identifiable.

## Input

The change or irregularity (new times, cancellation, delay at arrival, cause); affected Service Instances.

## Context

Disruption Management. A schedule change is worked in advance; an operational irregularity is worked on the day and usually brings statutory compensation and care.

## Flow

1. The Disruption is recorded with its kind, cause category, and notice given ([Disruption.record](../disruption/disruption.md#operations)).
2. Each affected Booking is assessed: Segments affected, connections broken, Travelers' options and entitlements ([Disruption.assess](../disruption/disruption.md#operations)). For a schedule change the Segments are marked changed ([Segment.record-schedule-change](../traveler/segment.md#operations)).
3. Each Traveler is notified with their options ([Disruption.notify-travelers](../disruption/disruption.md#operations)).
4. A Reaccommodation is proposed and accepted, or the change itself is accepted ([Reaccommodation.propose](../disruption/reaccommodation.md#operations), [Reaccommodation.accept](../disruption/reaccommodation.md#operations), [Segment.accept-schedule-change](../traveler/segment.md#operations)).
5. The involuntary Booking Change is applied; tickets are revalidated when only flight details change, or reissued involuntarily, with no fare difference or fee ([Reaccommodation.apply](../disruption/reaccommodation.md#operations), [Booking Change.apply](../booking/booking-change.md#operations), [Ticket.revalidate](../travel-document/ticket.md#operations), [Ticket.exchange](../travel-document/ticket.md#operations)).
6. Compensation and care are assessed, offered, and paid per Traveler ([Traveler Compensation.assess](../disruption/traveler-compensation.md#operations), [Traveler Compensation.offer](../disruption/traveler-compensation.md#operations), [Traveler Compensation.pay](../disruption/traveler-compensation.md#operations)).
7. When every Traveler is resolved and compensation settled, the Disruption is closed ([Disruption.resolve](../disruption/disruption.md#operations), [Disruption.close](../disruption/disruption.md#operations)).

## Alternatives / Conditions

1. **Minor schedule change** (within the Supplier's threshold, connections still valid): accepted on the Traveler's behalf and notified; no reissue (Disruption rule 2).
2. **The Traveler declines reaccommodation at step 4**: the unused value is refunded without penalty ([Reaccommodation.decline](../disruption/reaccommodation.md#operations), then [Cancel and Refund Booking](cancel-and-refund-booking.md) as an involuntary refund).
3. **Oversold service**: volunteers are sought first; Travelers denied boarding involuntarily are recorded ([Traveler Assignment.deny-boarding](../booking/traveler-assignment.md#operations)) and owed compensation (Disruption rule 4; Traveler Compensation rule 3).
4. **Extraordinary circumstances**: no statutory compensation is owed ([Traveler Compensation.refuse](../disruption/traveler-compensation.md#operations)), but rerouting, refund, and care still are (Disruption rule 3).
5. **Rebooking on another carrier**: done only under an interline agreement or by buying a new ticket; the cost is recorded against the responsible carrier (Reaccommodation rule 3).
6. **A Traveler cannot be located or is at risk**: a Duty of Care Case is opened and the Disruption escalated.

## Outcome

Every affected Traveler is reaccommodated, has accepted the change, or is refunded, and owed compensation and care are paid.

## Output

Revalidated or reissued tickets; notifications; compensation payments.

## Postconditions

Each Booking holds the involuntary Booking Change and its prior version; the Disruption is Closed.

## Business rules enforced

[Disruption](../disruption/disruption.md#integrity-rules) rules 1–5; [Reaccommodation](../disruption/reaccommodation.md#integrity-rules) rules 1–5; [Booking Change](../booking/booking-change.md#integrity-rules) rules 2, 4, 5; [Traveler Compensation](../disruption/traveler-compensation.md#integrity-rules) rules 1–7; [Connection](../traveler/connection.md#integrity-rules) rules 2, 3; [Electronic Miscellaneous Document](../travel-document/electronic-miscellaneous-document.md#integrity-rules) rule 2.

## Related Use Cases

[Handle Voluntary Change](handle-voluntary-change.md); [Cancel and Refund Booking](cancel-and-refund-booking.md).
