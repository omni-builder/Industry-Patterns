---
type: use-case
title: "Issue Ticket and EMD"
description: "Issue one electronic ticket per Traveler for a confirmed air Booking, and EMDs for paid ancillaries, before the ticketing time limit."
tags: [travel, canonical-model, use-case]
---

# Issue Ticket and EMD

## Goal

Turn a confirmed air Booking into travel entitlement: a Ticket for each Traveler with one coupon per Segment, and an EMD for each paid ancillary, paid for and reported for settlement.

## Actors

Agent at the Owning Office, or the carrier's own sales channel; Payer; validating carrier.

## Trigger

The customer pays, or the ticketing time limit approaches.

## Preconditions

The Booking is Confirmed; every Segment to be ticketed is Confirmed; the fare is priced and its advance-purchase condition can still be met.

## Input

Booking; form of payment; Travelers; paid ancillaries selected (seats, bags); commission and tour code, if any.

## Context

Payment and Ticketing. Tickets are issued on behalf of a validating carrier; agency-issued documents are reported for settlement through the carrier's settlement plan.

## Flow

1. The fare is revalidated against its conditions at the issue date, including advance purchase ([Fare Component.revalidate](../booking/fare-component.md#operations)).
2. Payment is authorized for the total of fares, taxes, fees, and ancillaries — [Payment Authorization.authorize](../../finance/payment/payment-authorization.md#operations).
3. A Ticket is issued for each Traveler, with conjunction tickets where the journey has more than four flight coupons ([Ticket.issue](../travel-document/ticket.md#operations)).
4. Each coupon is linked to its Traveler Assignment, and each Traveler Assignment now has an open coupon.
5. An EMD is issued for each paid ancillary and associated with the flight coupon it belongs to ([Electronic Miscellaneous Document.issue](../travel-document/electronic-miscellaneous-document.md#operations), [Electronic Miscellaneous Document.associate](../travel-document/electronic-miscellaneous-document.md#operations)).
6. The ticket and EMD numbers are recorded on the Booking and sent to the Traveler with the receipt.

## Alternatives / Conditions

1. **Advance purchase no longer met at step 1**: the fare is repriced; the customer accepts the new fare or the Booking stays unticketed until its time limit.
2. **Payment declined at step 2**: [Payment Authorization.decline](../../finance/payment/payment-authorization.md#operations); nothing is issued; the Booking remains held until its time limit.
3. **Validating carrier lacks an interline agreement with a marketing carrier at step 3**: issue is refused (Ticket rule 4); the journey is split and ticketed on separate validating carriers, and the connection between them becomes unprotected.
4. **The customer cancels on the day of issue**: the Ticket and its EMDs are voided before the sales-reporting cut-off ([Ticket.void](../travel-document/ticket.md#operations), [Electronic Miscellaneous Document.void](../travel-document/electronic-miscellaneous-document.md#operations)); otherwise the [Cancel and Refund Booking](cancel-and-refund-booking.md) use case applies.

## Outcome

Each Traveler holds a Ticket with an open coupon for each Segment, and EMDs for paid ancillaries.

## Output

Ticket and EMD numbers; itinerary receipt.

## Postconditions

The Booking's ticketing status is fully ticketed, so the ticketing time limit no longer applies; documents are reportable for settlement.

## Business rules enforced

[Ticket](../travel-document/ticket.md#integrity-rules) rules 1–4; [Ticket Coupon](../travel-document/ticket-coupon.md#integrity-rules) rule 4; [Electronic Miscellaneous Document](../travel-document/electronic-miscellaneous-document.md#integrity-rules) rule 1; [Fare Component](../booking/fare-component.md#integrity-rules) rule 2; [Booking](../booking/booking.md#integrity-rules) rule 8.

## Related Use Cases

Preceded by [Shop and Book Offer](shop-and-book-offer.md); followed, when needed, by [Handle Voluntary Change](handle-voluntary-change.md) or [Cancel and Refund Booking](cancel-and-refund-booking.md).

## Invoked Entity Operations

[Payment Authorization.authorize](../../finance/payment/payment-authorization.md#operations); [Payment Authorization.decline](../../finance/payment/payment-authorization.md#operations)
