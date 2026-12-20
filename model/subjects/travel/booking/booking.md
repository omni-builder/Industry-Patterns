---
type: entity
title: "Booking"
---

# Booking

Subject: [Travel](../README.md). ABE: [Booking](README.md).

Specializes: [Order](../../request/order/order.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Passenger Name Record or PNR (IATA, air); Order (IATA NDC and ONE Order); Reservation (lodging and car rental, in the supplier's own words).

## Definition and detail

The durable commercial and servicing record of the travel services a seller or Supplier has accepted for one or more Travelers: what was booked, for whom, on what terms, by which office, and how it is to be paid for and documented. It is identified by a record locator, and every later change, ticket, payment, refund, and disruption is serviced against it.

Logical attributes: Booking Identifier; Record Locator; Booking Status; Booked At; Distribution Source (global distribution system, direct supplier connection or NDC, supplier website, contact center); Owning Office (the agency or point of sale that created and services it, identified by its IATA or other accreditation number); Point of Sale Country; Customer; Corporate Account; Contact for Disruption Notification; Currency; Total Amount; Ticketing Time Limit; Payment Time Limit; Version.

The Booking carries the record locator of the system that holds it; each Supplier that holds inventory for it gives its own locator, kept on the [Booking Item](booking-item.md). Status is kept in independent dimensions: the Booking's commercial status (below), each Booking Item's supplier status, each [Segment](../traveler/segment.md)'s status, ticketing status (derived from the [Tickets](../travel-document/ticket.md) and coupons for each [Traveler Assignment](traveler-assignment.md)), and payment status (derived from payments and refunds). None of them is folded into another.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#booking) | Booking |
| IATA reservations practice | Passenger Name Record (PNR); Record Locator |
| IATA NDC and ONE Order | Order; Order Identifier |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Travel Offer](../../request/quote/quote.md) | is accepted as | Booking | 1:0..1 | [travel](../../../../industry-patterns/travel.md) |
| [Reservation](../../scheduling/reservation/reservation.md) | is converted into | Booking | M:0..1 | [travel](../../../../industry-patterns/travel.md) |
| Booking | contains | [Booking Item](booking-item.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Booking | has | [Booking Party](../../party/party/party-role.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Booking | receives | [Payment](../../finance/payment/payment.md) | M:M through Payment Allocation | [travel](../../../../industry-patterns/travel.md) |
| Booking | receives | [Change Request](../../request/order/change-request.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Booking | receives | [Cancellation](../../request/order/cancellation.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| [Booking Change](booking-change.md) | amends | Booking | M:1 | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

The Booking's commercial status only. Ticketing, payment, and each item's supplier status are separate.

- **Held → Confirmed**: every Booking Item is confirmed by its Supplier and, where the fare or rate requires it, payment is authorized or the Booking is ticketed.
- **Held → Cancelled**: the ticketing or payment time limit passes with nothing ticketed or paid, or the customer withdraws; held inventory is released.
- **Confirmed → Confirmed (new version)**: an applied [Booking Change](booking-change.md) amends it; the status does not move, the version does.
- **Confirmed → Cancelled**: every Booking Item is cancelled, voluntarily or by the Supplier.
- **Confirmed → Completed**: every Booking Item is used, recorded as no-show, or cancelled, and the last service end date has passed.

Cancelled and Completed are terminal for servicing, but a Completed or Cancelled Booking still receives refunds, [Traveler Compensation](../disruption/traveler-compensation.md), and settlement adjustments.

## Operations

- create
- add-traveler
- price
- confirm
- cancel-unticketed
- cancel
- split
- complete

## Integrity rules

1. A Booking has exactly one record locator, unique in the system that holds it. A [Booking Item](booking-item.md) counts as confirmed only when its Supplier has returned its own locator or confirmation number.
2. A Booking is not confirmed without at least one [Traveler](../traveler/traveler.md), each named exactly as on the travel document they will travel on, and, for air, a contact for disruption notification or the Traveler's recorded refusal to give one.
3. Price and availability are revalidated at confirmation. If either differs from the accepted [Travel Offer](../../request/quote/quote.md), the Booking is not confirmed at the new price until the customer accepts a new offer.
4. A held air Booking carries a Ticketing Time Limit no later than the earliest of the fare's ticketing deadline and the carrier's. When the limit passes, every air [Segment](../traveler/segment.md) on which a Traveler Assignment has no issued coupon is cancelled and its seats released (cancel-unticketed); the Booking remains while any item remains.
5. A Booking keeps the accepted offer, fare and rate conditions, taxes, and participant snapshots. Current supplier content is never used to reconstruct what was sold.
6. A Booking with several Suppliers is Confirmed only when every Booking Item is; an unconfirmed item stays visible with its own status rather than being hidden under a "partially confirmed" Booking.
7. Changes after confirmation are made only through a [Booking Change](booking-change.md); each applied change creates a new version and the prior version is kept.
8. Only the Owning Office, a Party it has granted servicing access, or the Supplier itself may issue, exchange, void, or refund documents for the Booking.
9. Splitting a Booking moves one or more Travelers, with their Traveler Assignments and documents, to a new Booking with its own record locator; both Bookings keep a reference to each other, and the split does not reprice either.
