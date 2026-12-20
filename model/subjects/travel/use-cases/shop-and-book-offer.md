---
type: use-case
title: "Shop and Book Offer"
description: "Turn an accepted travel offer into a held or confirmed Booking with a record locator and a ticketing time limit."
tags: [travel, canonical-model, use-case]
---

# Shop and Book Offer

## Goal

Turn the offer a customer chooses into a Booking the Suppliers have confirmed, with every Traveler placed on every Segment and a ticketing time limit set.

## Actors

Customer or Travel Arranger (a corporate travel booker, a leisure customer); Agent at the Owning Office; Supplier (carrier, hotel, rental company).

## Trigger

The customer selects one or more Offer Items from a [Travel Offer](../../request/quote/quote.md) returned by a shopping request.

## Preconditions

The Travel Offer has not expired. The Owning Office is accredited to sell the Suppliers' services through the chosen Distribution Source.

## Input

Selected Offer Items; Travelers (names as on their travel documents, passenger types, dates of birth where required); contact for disruption notification; corporate account and travel policy, if any; form of payment or hold request.

## Context

Shopping and Offers; Reservation and Booking. A held air Booking will be cancelled automatically if not ticketed in time; a lodging item carries a cancellation deadline in the hotel's local time.

## Flow

1. The Agent or customer revalidates the selected Offer Items: price and availability are checked again with each Supplier ([Fare Component.price](../booking/fare-component.md#operations), [Booking.price](../booking/booking.md#operations)).
2. The Booking is created with a record locator, the Owning Office, and the accepted offer snapshot ([Booking.create](../booking/booking.md#operations)).
3. Each Traveler is added and placed on each Segment, with booking class and any special service requests ([Booking.add-traveler](../booking/booking.md#operations), [Traveler Assignment.assign](../booking/traveler-assignment.md#operations), [Traveler Assignment.request-special-service](../booking/traveler-assignment.md#operations)).
4. Each Segment is sold and each Booking Item is requested from its Supplier ([Segment.sell](../traveler/segment.md#operations), [Booking Item.request](../booking/booking-item.md#operations)).
5. Each Supplier confirms and returns its locator ([Segment.confirm](../traveler/segment.md#operations), [Booking Item.confirm](../booking/booking-item.md#operations)).
6. The Booking is confirmed with its Ticketing Time Limit set from the earliest fare and carrier deadline ([Booking.confirm](../booking/booking.md#operations)).
7. The customer receives the itinerary, the record locator, the time limit, and each item's cancellation conditions.

## Alternatives / Conditions

1. **Price or availability changed at step 1**: the customer is shown the new offer; the Booking proceeds only on acceptance of it (Booking rule 3).
2. **A Segment is waitlisted at step 5**: it is held as Waitlisted ([Segment.waitlist](../traveler/segment.md#operations)); the customer decides whether to keep the Booking with a waitlisted Segment or choose another flight.
3. **A Supplier rejects an item at step 5**: the item is rejected ([Booking Item.reject](../booking/booking-item.md#operations)) and the customer chooses a replacement; the Booking is not confirmed while any item is unconfirmed (Booking rule 6).
4. **Booking against a hotel allotment**: the item draws on the allotment if before its release date ([Inventory Allotment.draw](../scheduled-service/inventory-allotment.md#operations)); after it, the item is requested from the hotel's general inventory (Booking Item rule 6).
5. **The ticketing time limit passes unticketed**: unticketed air Segments are cancelled and the seats released ([Booking.cancel-unticketed](../booking/booking.md#operations)).
6. **The corporate travel policy is breached** (for example business class on a flight under six hours): the Booking is held for the approver before ticketing.

## Outcome

A confirmed Booking with a record locator, each Traveler on each Segment, each Supplier's locator, and a ticketing time limit; or a declined attempt with nothing held.

## Output

Record locator; itinerary; ticketing time limit; per-item cancellation deadlines and conditions.

## Postconditions

Held inventory is either ticketed by the time limit ([Issue Ticket and EMD](issue-ticket-and-emd.md)) or released.

## Business rules enforced

[Booking](../booking/booking.md#integrity-rules) rules 1–6; [Traveler Assignment](../booking/traveler-assignment.md#integrity-rules) rules 1, 2, 4, 6; [Segment](../traveler/segment.md#integrity-rules) rules 2, 3, 5; [Fare Component](../booking/fare-component.md#integrity-rules) rules 1–3; [Booking Item](../booking/booking-item.md#integrity-rules) rules 1, 6; [Offer Item](../booking/offer-item.md#integrity-rules) rules 1, 2.

## Related Use Cases

Followed by [Issue Ticket and EMD](issue-ticket-and-emd.md).
