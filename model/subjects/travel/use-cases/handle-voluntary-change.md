---
type: use-case
title: "Handle Voluntary Change"
description: "Change a ticketed Booking at the customer's request, pricing the fare difference, change fee, and residual value, and reissuing the tickets."
tags: [travel, canonical-model, use-case]
---

# Handle Voluntary Change

## Goal

Change a ticketed Booking as the customer asks, charge or return exactly what the fare conditions say, and leave every Traveler with valid documents for the new itinerary.

## Actors

Customer or Travel Arranger; Agent at the Owning Office or the carrier; Payer.

## Trigger

The customer asks to change a date, flight, route, class, or Traveler detail (a [Change Request](../../request/order/change-request.md)).

## Preconditions

The Booking is Confirmed and ticketed; the coupons to be changed are Open for Use.

## Input

Change Request; the new Segments wanted; form of payment for any additional collection.

## Context

Servicing and Refunds. The old fare's conditions decide whether the change is allowed, the change fee, and what happens to residual value.

## Flow

1. The change is checked against the old fare's change conditions (permitted, change window, fee).
2. The new Segments are priced and the Booking Change is priced from the unused value of the old ticket: fare difference, tax difference, change fee, and residual value ([Fare Component.calculate-residual-value](../booking/fare-component.md#operations), [Booking Change.price](../booking/booking-change.md#operations)).
3. The customer is shown the total to pay or the residual and its treatment, valid until the price expires, and accepts ([Booking Change.accept](../booking/booking-change.md#operations)).
4. The new Segments are sold and the replaced Segments cancelled, married Segments together ([Segment.sell](../traveler/segment.md#operations), [Segment.cancel](../traveler/segment.md#operations)).
5. The additional collection is paid; the old Ticket is exchanged for a new one recording the original issue, and any residual credit is issued on an EMD ([Ticket.exchange](../travel-document/ticket.md#operations), [Electronic Miscellaneous Document.issue](../travel-document/electronic-miscellaneous-document.md#operations)).
6. The Booking Change is applied and the Booking moves to its new version ([Booking Change.apply](../booking/booking-change.md#operations)).

## Alternatives / Conditions

1. **The fare does not permit the change at step 1**: the change is refused, or offered only as cancellation of the old ticket (refunding any refundable value) and purchase of a new one (Booking Change rule 6).
2. **The price expires before acceptance at step 3**: the Booking Change expires and is repriced.
3. **Negative fare difference at step 2**: the residual is refunded, held as credit on an EMD, or forfeited, as the old fare's conditions state (Booking Change rule 1); a refund follows [Cancel and Refund Booking](cancel-and-refund-booking.md) steps 4–5.
4. **Inventory or payment fails at steps 4–5**: the Booking Change fails as a whole; the Booking and its tickets stay as they were (Booking Change rule 4).
5. **Name change requested**: refused unless the fare permits it; a spelling correction within the carrier's limit is applied without reissue (Traveler Assignment rule 4).

## Outcome

The Booking reflects the new itinerary, each Traveler holds a reissued Ticket with open coupons for the new Segments, and the money collected or returned matches the priced Booking Change.

## Output

New ticket numbers; receipt showing fare difference, taxes, fee, and residual treatment.

## Postconditions

The prior Booking version and the exchanged tickets remain on record; exchanged coupons are in status Exchanged.

## Business rules enforced

[Booking Change](../booking/booking-change.md#integrity-rules) rules 1, 3–6; [Fare Component](../booking/fare-component.md#integrity-rules) rules 4–6; [Ticket](../travel-document/ticket.md#integrity-rules) rules 2, 5; [Ticket Coupon](../travel-document/ticket-coupon.md#integrity-rules) rule 2; [Segment](../traveler/segment.md#integrity-rules) rule 2; [Booking](../booking/booking.md#integrity-rules) rule 7.

## Related Use Cases

[Issue Ticket and EMD](issue-ticket-and-emd.md); [Cancel and Refund Booking](cancel-and-refund-booking.md).
