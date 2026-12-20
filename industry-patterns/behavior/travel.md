---
type: industry-behavior
title: "Travel: behavior"
description: "The roles, relationships, lifecycles, business events and baseline rules of travel, linking to the definitions in the model."
---

# Travel Model Pattern: business definitions

An overview of the travel roles, relationships, lifecycles, events, and rules. The [industry pattern](../travel.md) supplies context, variants, selection guidance, and modeling questions. The detail lives on the canonical concept pages linked below: each lifecycle and integrity rule has one home, on the concept it governs.

Relationships retain their source expressions and original cardinalities; consult [the manifest](../../model/model.json) and [semantic review](../../model/integration-review.md) before interpreting unresolved endpoints. Lifecycle descriptions are business guidance, not implementation state machines.

## Travel roles

| Role | Meaning |
|---|---|
| Traveler | Person who consumes the travel service, named as on their travel document. |
| Customer | Party purchasing, arranging, or owning the commercial relationship. |
| Travel Arranger | Party acting for one or more Travelers (an assistant, a travel coordinator). |
| Supplier | Carrier, rail operator, hotel, vehicle provider, cruise line, tour operator, or activity provider. In air, a Segment's marketing carrier, its operating carrier, and the Ticket's validating carrier are three supplier roles. |
| Distributor or Agency | Party presenting and selling supplier or packaged travel services; an accredited agency owns the Bookings it creates and issues documents on a carrier's behalf. |
| Agent | Person assisting search, booking, servicing, or disruption handling at the Owning Office or the Supplier. |
| Payer | Party providing payment; refunds return to it. |
| Beneficiary | Party receiving refund, compensation, insurance, or loyalty benefit. |
| Approver | Corporate role that accepts an out-of-policy booking before ticketing. |

Rule: Traveler, Customer, Booker, Arranger, Payer, and Beneficiary may be different Parties; they are recorded as [Booking Party](../../model/subjects/party/party/party-role.md) roles on the [Booking](../../model/subjects/travel/booking/booking.md).

## Relationship model

| Source | Relationship | Target | Cardinality |
|---|---|---|---|
| Supplier | defines | Travel Product | 1:M |
| Supplier | defines | Travel Service | 1:M |
| Travel Service | occurs as | Service Instance | 1:M |
| Schedule | generates or governs | Service Instance | 1:M |
| Service Instance | uses | Location | M:M |
| Availability | describes | Service Instance | M:1 |
| Inventory Allotment | reserves | Service Instance | M:M |
| Travel Offer | contains | Offer Item | 1:M |
| Offer Item | proposes | Service Instance | M:0..1 |
| Offer Item | proposes | Ancillary Service | M:0..1 |
| Fare or Rate | prices | Offer Item | 1:M |
| Offer Item | contains | Price Component | 1:M |
| Itinerary | contains | Segment | 1:M ordered |
| Segment | references | Service Instance | M:0..1 |
| Itinerary | includes | Traveler | M:M |
| Segment | connects through | Connection | 1:M |
| Reservation | contains | Reservation Item | 1:M |
| Reservation Item | holds | Service Instance | M:1 |
| Travel Offer | is accepted as | Booking | 1:0..1 |
| Reservation | is converted into | Booking | M:0..1 |
| Booking | contains | Booking Item | 1:M |
| Booking | has | Booking Party | 1:M |
| Booking Item | books | Segment | 1:M |
| Booking Item | is priced by | Fare Component | 1:M |
| Fare Component | covers | Segment | 1:M |
| Fare Component | is governed by | Fare Rule or Rate Rule | M:M |
| Booking Item | draws on | Inventory Allotment | M:0..1 |
| Booking Item | receives | Traveler Assignment | 1:M |
| Traveler Assignment | assigns | Traveler | M:1 |
| Traveler Assignment | is for | Segment | M:1 |
| Booking Item | receives | Supplier Confirmation | 1:M |
| Booking | receives | Payment | M:M through Payment Allocation |
| Booking Item | issues | Travel Document | 1:M |
| Ticket | is issued to | Traveler | M:1 |
| Ticket | contains | Ticket Coupon | 1:M |
| Ticket Coupon | entitles | Traveler Assignment | M:1 |
| Ticket | is exchanged for | Ticket | M:M |
| Electronic Miscellaneous Document | is issued to | Traveler | M:1 |
| Electronic Miscellaneous Document | is associated with | Ticket Coupon | M:0..1 |
| Electronic Miscellaneous Document | pays for | Ancillary Service | M:0..1 |
| Travel Document | authorizes | Fulfillment | 1:M |
| Booking | receives | Change Request | 1:M |
| Change Request | produces | Booking Change | 1:0..1 |
| Booking Change | amends | Booking | M:1 |
| Booking Change | reissues | Ticket | 1:M |
| Booking Change | may produce | Refund | 1:M |
| Booking | receives | Cancellation | 1:M |
| Booking Item | receives | Cancellation | 1:M |
| Cancellation | may produce | Refund | 1:M |
| Disruption | affects | Service Instance | M:M |
| Disruption | may produce | Reaccommodation | 1:M |
| Disruption | may produce | Duty of Care Case | 1:M |
| Reaccommodation | produces | Booking Change | 1:0..1 |
| Disruption | gives rise to | Traveler Compensation | 1:M |
| Traveler Compensation | is owed to | Traveler | M:1 |

```mermaid
erDiagram
    SUPPLIER ||--o{ TRAVEL_SERVICE : defines
    TRAVEL_SERVICE ||--o{ SERVICE_INSTANCE : occurs_as
    SCHEDULE ||--o{ SERVICE_INSTANCE : governs
    INVENTORY_ALLOTMENT }o--o{ SERVICE_INSTANCE : reserves
    TRAVEL_OFFER ||--o{ OFFER_ITEM : contains
    OFFER_ITEM }o--o| SERVICE_INSTANCE : proposes
    TRAVEL_OFFER ||--o| BOOKING : accepted_as
    ITINERARY ||--o{ SEGMENT : contains
    SEGMENT }o--o| SERVICE_INSTANCE : references
    BOOKING ||--o{ BOOKING_ITEM : contains
    BOOKING ||--o{ BOOKING_PARTY : involves
    BOOKING_ITEM ||--o{ SEGMENT : books
    BOOKING_ITEM ||--o{ FARE_COMPONENT : priced_by
    BOOKING_ITEM ||--o{ TRAVELER_ASSIGNMENT : receives
    TRAVELER_ASSIGNMENT }o--|| TRAVELER : assigns
    TRAVELER_ASSIGNMENT }o--|| SEGMENT : is_for
    TICKET ||--o{ TICKET_COUPON : contains
    TICKET_COUPON }o--|| TRAVELER_ASSIGNMENT : entitles
    EMD }o--o| TICKET_COUPON : associated_with
    BOOKING ||--o{ CHANGE_REQUEST : receives
    CHANGE_REQUEST ||--o| BOOKING_CHANGE : produces
    BOOKING_CHANGE }o--|| BOOKING : amends
    BOOKING_CHANGE ||--o{ TICKET : reissues
    BOOKING ||--o{ CANCELLATION : receives
    CANCELLATION ||--o{ REFUND : may_produce
    DISRUPTION }o--o{ SERVICE_INSTANCE : affects
    DISRUPTION ||--o{ REACCOMMODATION : may_produce
    REACCOMMODATION ||--o| BOOKING_CHANGE : produces
    DISRUPTION ||--o{ TRAVELER_COMPENSATION : gives_rise_to
```

## Lifecycle models

Status is kept in independent dimensions; no single chain represents a Booking. Each lifecycle is defined on its concept page:

| Dimension | Lifecycle on | Main path | Exceptions |
|---|---|---|---|
| Offer | [Quote](../../model/subjects/request/quote/quote.md) (as Travel Offer) | Priced → Accepted | Expired; Repriced; Withdrawn |
| Hold | [Reservation](../../model/subjects/scheduling/reservation/reservation.md) | Held → Converted | Expired; Released; Waitlisted |
| Booking (commercial) | [Booking](../../model/subjects/travel/booking/booking.md#lifecycle) | Held → Confirmed → Completed | Cancelled |
| Supplier status per item | [Booking Item](../../model/subjects/travel/booking/booking-item.md#lifecycle) | Requested → Confirmed → Used | Waitlisted; Rejected; Cancelled; No-Show |
| Segment | [Segment](../../model/subjects/travel/traveler/segment.md#lifecycle) | Requested → Confirmed → Flown | Waitlisted; Unable; Schedule Changed; Cancelled by Carrier |
| Traveler on segment | [Traveler Assignment](../../model/subjects/travel/booking/traveler-assignment.md#lifecycle) | Booked → Checked In → Boarded → Flown | Offloaded; Denied Boarding; No-Show; Cancelled |
| Ticket | [Ticket](../../model/subjects/travel/travel-document/ticket.md#lifecycle) | Issued → Partially Used → Used | Voided; Exchanged; Refunded; Expired |
| Coupon | [Ticket Coupon](../../model/subjects/travel/travel-document/ticket-coupon.md#lifecycle) | Open for Use → Airport Control → Checked In → Boarded → Flown | Exchanged; Refunded; Void; Suspended; Irregular Operations |
| EMD | [Electronic Miscellaneous Document](../../model/subjects/travel/travel-document/electronic-miscellaneous-document.md#lifecycle) | Issued → Associated → Used | Exchanged; Refunded; Voided; Expired |
| Change | [Booking Change](../../model/subjects/travel/booking/booking-change.md#lifecycle) | Priced → Accepted → Applied | Expired; Declined; Failed |
| Allotment | [Inventory Allotment](../../model/subjects/travel/scheduled-service/inventory-allotment.md#lifecycle) | Contracted → Active → Partially Released → Released | Cancelled |
| Disruption | [Disruption](../../model/subjects/travel/disruption/disruption.md#lifecycle) | Detected → Assessed → Travelers Notified → Resolved → Closed | Escalated |
| Reaccommodation | [Reaccommodation](../../model/subjects/travel/disruption/reaccommodation.md#lifecycle) | Proposed → Accepted → Applied | Declined; Superseded |
| Compensation | [Traveler Compensation](../../model/subjects/travel/disruption/traveler-compensation.md#lifecycle) | Assessed → Offered → Accepted → Paid | Not Eligible; Claimed; Declined |

Payment and refund states are those of [Payment](../../model/subjects/finance/payment/payment.md) and [Refund](../../model/subjects/finance/payment/refund.md).

## Business events

- Shopping Requested; Offer Returned, Repriced, Accepted, or Expired
- Availability Checked; Inventory Held, Released, or Waitlisted; Allotment Released
- Booking Created, Confirmed, Split, Cancelled, or Completed; Ticketing Time Limit Reached
- Segment Confirmed, Waitlist Cleared, Unable, Schedule Changed, or Cancelled by Carrier
- Supplier Confirmation Received or Rejected
- Payment Authorized, Captured, Failed, or Refunded
- Ticket Issued, Voided, Exchanged, Revalidated, Refunded, or Expired; EMD Issued, Associated, Used, or Refunded
- Coupon Controlled, Checked In, Boarded, or Flown
- Traveler Checked In, Boarded, Offloaded, Denied Boarding, or No-Show
- Booking Change Priced, Accepted, Applied, or Failed
- Service Delayed, Cancelled, Diverted, or Oversold; Connection Missed
- Reaccommodation Proposed, Accepted, or Declined
- Compensation Assessed, Offered, Paid, or Refused
- Duty of Care Case Opened or Closed
- Supplier Settlement Completed

## Baseline business and integrity rules

The rules live on the concepts they govern. The baseline, with where each is defined:

1. An Offer identifies its seller, services, Travelers or occupancy, currency, price components, conditions, and expiry; its price holds only until it expires. See [Offer Item](../../model/subjects/travel/booking/offer-item.md#integrity-rules).
2. Price and availability are revalidated before Booking confirmation; a changed price needs the customer's acceptance. See [Booking](../../model/subjects/travel/booking/booking.md#integrity-rules) rule 3.
3. A Booking keeps the accepted offer, conditions, tax, and participant snapshots. See [Booking](../../model/subjects/travel/booking/booking.md#integrity-rules) rule 5 and [Fare Component](../../model/subjects/travel/booking/fare-component.md#integrity-rules) rule 6.
4. An unticketed air Booking is cancelled at its ticketing time limit. See [Booking](../../model/subjects/travel/booking/booking.md#integrity-rules) rule 4.
5. Traveler names and documents match what the Supplier and destination require for the service date. See [Traveler Assignment](../../model/subjects/travel/booking/traveler-assignment.md#integrity-rules) rules 3–4 and [Traveler Document](../../model/subjects/travel/traveler/traveler-document.md#integrity-rules).
6. One Booking may contain several Suppliers, Travelers, Segments, payments, currencies, and documents; each item keeps its own supplier status. See [Booking](../../model/subjects/travel/booking/booking.md#integrity-rules) rule 6.
7. A Ticket is issued per Traveler for confirmed Segments, with at most four flight coupons; coupons are used in sequence; only open coupons are exchanged or refunded. See [Ticket](../../model/subjects/travel/travel-document/ticket.md#integrity-rules) and [Ticket Coupon](../../model/subjects/travel/travel-document/ticket-coupon.md#integrity-rules).
8. A no-show cancels the Traveler's onward Segments of the journey. See [Traveler Assignment](../../model/subjects/travel/booking/traveler-assignment.md#integrity-rules) rule 5.
9. Voluntary changes are priced from unused value (fare difference, change fee, residual value); involuntary ones carry no charge; prior versions are kept. See [Booking Change](../../model/subjects/travel/booking/booking-change.md#integrity-rules).
10. Lodging guarantees, deposits, cancellation deadlines, and no-show charges follow the accepted rate conditions in the hotel's local time. See [Booking Item](../../model/subjects/travel/booking/booking-item.md#integrity-rules) rules 2–5.
11. Refund amounts are explainable from unused value, conditions, penalties, refundable taxes, and prior refunds. See [Ticket](../../model/subjects/travel/travel-document/ticket.md#integrity-rules) rule 6.
12. Disruption handling distinguishes schedule change from operational irregularity, and Supplier-caused from extraordinary circumstances; every affected Traveler is resolved. See [Disruption](../../model/subjects/travel/disruption/disruption.md#integrity-rules) and [Reaccommodation](../../model/subjects/travel/disruption/reaccommodation.md#integrity-rules).
13. Statutory compensation and care are assessed per Traveler and paid once. See [Traveler Compensation](../../model/subjects/travel/disruption/traveler-compensation.md#integrity-rules).
14. Sensitive identity and document data is collected and disclosed only for an authorized purpose and minimum scope. See [Traveler Document](../../model/subjects/travel/traveler/traveler-document.md#integrity-rules) rule 3.
15. Supplier settlement, commission, markup, payment, exchange, void, and refund amounts reconcile to the documents they came from. See [Settlement](../../model/subjects/finance/payment/settlement.md).
