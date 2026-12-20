---
type: use-case
title: "Cancel and Refund Booking"
description: "Cancel all or part of a Booking and refund exactly the unused, refundable value its documents and conditions allow."
tags: [travel, canonical-model, use-case]
---

# Cancel and Refund Booking

## Goal

Stop the services the customer no longer wants, or the Supplier can no longer provide, and return the value the conditions say is due, to the original form of payment.

## Actors

Customer or Travel Arranger; Agent at the Owning Office or the Supplier; Payer.

## Trigger

The customer asks to cancel (a [Cancellation](../../request/order/cancellation.md)), or an involuntary refund follows a Disruption.

## Preconditions

The Booking exists; the items to cancel are not yet used.

## Input

Booking; items or Travelers to cancel; voluntary or involuntary reason.

## Context

Servicing and Refunds. Cancellation stops the service; refund decides the money. Either can happen without the other.

## Flow

1. The items to cancel are identified and the cancellation conditions found for each (fare conditions; lodging cancellation deadline in the hotel's local time).
2. The Booking Items are cancelled, or the whole Booking if nothing remains ([Booking Item.cancel](../booking/booking-item.md#operations), [Booking.cancel](../booking/booking.md#operations)).
3. Air Segments are cancelled and the Travelers' places released ([Segment.cancel](../traveler/segment.md#operations)).
4. For each ticket with open coupons, the refund is calculated: unused fare value, plus unflown taxes and fees, minus the penalty ([Ticket.refund](../travel-document/ticket.md#operations)); the coupons become Refunded ([Ticket Coupon.refund](../travel-document/ticket-coupon.md#operations)). EMDs for undelivered ancillaries are refunded as their conditions allow ([Electronic Miscellaneous Document.refund](../travel-document/electronic-miscellaneous-document.md#operations)).
5. The refund is approved and paid to the original form of payment — [Refund.approve](../../finance/payment/refund.md#operations); [Refund.issue](../../finance/payment/refund.md#operations) ([Refund](../../finance/payment/refund.md#integrity-rules) rules 1–3); lodging and car penalties are charged under their guarantees.

## Alternatives / Conditions

1. **Same-day cancellation of tickets before the sales-reporting cut-off**: tickets and EMDs are voided instead of refunded, with no penalty ([Ticket.void](../travel-document/ticket.md#operations)).
2. **Non-refundable fare**: only the unflown taxes and fees that are refundable are returned (Ticket rule 6); the residual may be kept as credit if the fare conditions allow.
3. **Involuntary refund after a Disruption**: no penalty applies, and used Segments that no longer serve the journey's purpose are refunded too (Reaccommodation rule 2).
4. **Lodging cancelled after the deadline**: the penalty stated in the rate conditions is charged (Booking Item rule 2).
5. **Partial cancellation of one Traveler**: the Traveler's Assignments are cancelled; if the remaining Travelers' fare depended on the party size, the remaining Booking is repriced.
6. **Ticket past its validity**: open coupons can no longer be refunded (Ticket rule 7), except refundable taxes where the jurisdiction requires it.

## Outcome

The cancelled services are released and the refundable value is returned or credited; penalties are recorded with their basis.

## Output

Refund amount and breakdown (fare, taxes, penalty); cancellation confirmations from Suppliers.

## Postconditions

Refunded coupons cannot be used; the Booking shows what was cancelled, when, and with what refund.

## Business rules enforced

[Ticket](../travel-document/ticket.md#integrity-rules) rules 3, 6, 7; [Ticket Coupon](../travel-document/ticket-coupon.md#integrity-rules) rule 2; [Booking Item](../booking/booking-item.md#integrity-rules) rules 2–4, 7; [Electronic Miscellaneous Document](../travel-document/electronic-miscellaneous-document.md#integrity-rules) rules 2, 4; [Fare Component](../booking/fare-component.md#integrity-rules) rule 5.

## Related Use Cases

[Handle Voluntary Change](handle-voluntary-change.md); [Handle Schedule Change or Disruption](handle-schedule-change-or-disruption.md).

## Invoked Entity Operations

[Refund.approve](../../finance/payment/refund.md#operations); [Refund.issue](../../finance/payment/refund.md#operations)
