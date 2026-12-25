---
type: industry-pattern
title: "Travel"
description: "Offers and bookings, itineraries and tickets, traveler documents, disruption and reaccommodation."
---

# Travel Model Pattern

Domain: [Hospitality and Travel](../domains/function-matrix.md#hospitality-and-travel): the business functions to discover first ([all functions](../business-functions/functions.md)).

## Intent

Model travel businesses that publish and sell transport, lodging, activities, packages, and related services; shop and price offers; build itineraries; hold and book supplier inventory; issue tickets, miscellaneous documents, and vouchers; collect payment; service changes and cancellations; respond to schedule changes and operational disruptions; compensate travelers; and settle with suppliers.

This pattern specializes the Cross-Industry Party, Role, Product, Service, Quote, Order, Agreement, Reservation, Fulfillment, Price, Payment, Event, Status, Location, and Measurement concepts.

## Business overview

**Traveler Need → Shopping → Offer → Booking (PNR or Order) → Ticketing and Payment → Check-in and Use → Change, Schedule Change, or Disruption → Refund, Compensation, and Settlement**

Suppliers (carriers, hotels, rental companies, rail and cruise operators) publish scheduled or availability-based Travel Services, priced by fares and rates with conditions. A shopping request returns time-limited Travel Offers, either built by the supplier itself (in air, an NDC offer) or assembled by a distributor from content it receives through a global distribution system. When the customer accepts an offer, a Booking is created: in air, the Passenger Name Record (PNR) or Order, identified by its record locator, holding each Traveler's place on each Segment. A held air Booking must be ticketed by its ticketing time limit or its seats are released.

Ticketing turns the Booking into entitlement: one Ticket per Traveler with one coupon per flight, and Electronic Miscellaneous Documents for seats, bags, and fees. Lodging and car bookings are held by a guarantee or deposit and carry a cancellation deadline. Before travel, a voluntary change is priced from the unused value of the ticket (fare difference, change fee, residual value) and the ticket reissued; a supplier schedule change or a day-of-operations disruption is reaccommodated at no charge and may bring statutory compensation and care. Cancellation stops the service; refund returns only what the conditions allow. Agency sales are settled with carriers through their settlement plans, and commission and markup reconcile to the documents issued.

## Pattern variants

### Simple

Use for one supplier type or a focused booking prototype: a hotel booking engine, a single-carrier booking flow, a tour operator's departures.

Core concepts: Traveler; Travel Service; Travel Offer; Offer Item; Itinerary; Segment; Booking; Booking Item; Traveler Assignment; Payment; Ticket; Voucher.

### Standard

Use as the default for operational travel applications: an online travel agency, a carrier's own servicing, a travel management company's mid-office.

Adds: Customer; Travel Arranger; Supplier; Distribution Channel; Location; Schedule; Service Instance; Availability; Fare or Rate; Fare Component; Price Component; Fare Rule or Rate Rule; Traveler Document; Connection; Reservation; Reservation Item; Booking Party; Supplier Confirmation; Ancillary Service; Travel Document; Ticket Coupon; Electronic Miscellaneous Document; Fulfillment; Payment Authorization; Change Request; Booking Change; Cancellation; Refund; Disruption; Reaccommodation; Traveler Compensation.

### Enterprise

Use for travel marketplaces, agencies, tour operators, corporate travel, global distribution, packages, loyalty, settlement, or multi-supplier servicing.

Adds: Travel Product; Supplier Agreement; Distribution Agreement; Agency; Corporate Account; Travel Policy; Approval; Package; Package Component; Inventory Allotment; Rate Plan; Commission or Markup; Currency Conversion; Loyalty Account; Loyalty Transaction; Supplier Settlement; Payment Allocation; Interline Agreement; Disruption Protection; Duty of Care Case.

## Travel roles

See [canonical travel roles](behavior/travel.md#travel-roles).

## Parties and roles

### Customer

Canonical concept: [Customer](../model/subjects/party/party/customer.md).

The Party that buys and owns the commercial relationship; it is often not the Traveler (a company, a parent, a tour group organizer), and refunds go back to it or to the Payer, not to whoever travelled.

### Travel Arranger

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Travel Arranger).

A person who books for others (an executive assistant, a travel coordinator); the Booking records them as the booker and contact, while the Traveler's own name and documents are what the Supplier checks.

### Supplier

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Supplier).

The carrier, hotel, rental company, or operator that holds the inventory and delivers the service; in air a Segment may name a marketing carrier, an operating carrier, and, on the Ticket, a validating carrier, three supplier roles that can be three different airlines.

### Agency

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Agency).

A distributor accredited to sell and issue documents on a supplier's behalf, identified by its accreditation number; it owns the Bookings it creates and reports its ticket sales for settlement.

### Corporate Account

Canonical concept: [Customer Account](../model/subjects/party/customer-account/customer-account.md) (as Corporate Account).

A company's account with negotiated fares and rates, a travel policy, approvers, and billing arrangements; it decides which offers its travelers may see and whether a booking needs approval.

## Product, service, and schedule concepts

### Travel Product

Canonical concept: [Product](../model/subjects/product/product/product.md) (as Travel Product).

The marketable definition (a fare brand, a room type, a car class, a tour); Enterprise applications keep it apart from the dated service because brands and room types outlive any one flight or night.

### Travel Service

Canonical concept: [Service](../model/subjects/product/product/service.md) (as Travel Service).

The service a Supplier operates (a flight number on a route, a property, a rental station's fleet), from which dated Service Instances are generated.

### Service Instance

Canonical concept: [Scheduled Service](../model/subjects/travel/scheduled-service/scheduled-service.md) (as Service Instance).

The dated flight, hotel night, or departure that inventory is sold on; availability is counted by class on it, and disruptions are recorded against it.

### Schedule

Canonical concept: [Schedule](../model/subjects/scheduling/appointment/schedule.md).

The published pattern of operation (days of week, times, effective dates) from which Service Instances are generated; a change to it triggers schedule-change handling of every Booking sold on the old pattern.

### Location

Canonical concept: [Geographic Location](../model/subjects/location/geographic-location/geographic-location.md) (as Location).

Airports, stations, cities, and properties, identified by their industry codes; fares, taxes, minimum connection times, and passenger rights all depend on them.

### Availability

Canonical concept: [Availability](../model/subjects/resource/resource/availability.md).

Seats per booking class or rooms per type and rate plan on a Service Instance, derived from capacity less what is sold and held; never a status of the Service Instance.

### Inventory Allotment

Canonical concept: [Inventory Allotment](../model/subjects/travel/scheduled-service/inventory-allotment.md).

Rooms or seats a Supplier commits to a tour operator, agency, or group until a release date; it lets the holder sell without asking the Supplier each time, and returns unsold units automatically at release.

## Offering and pricing

### Travel Offer

Canonical concept: [Quote](../model/subjects/request/quote/quote.md) (as Travel Offer).

The time-limited, priced proposal returned to a shopping request for stated Travelers; its expiry is the price guarantee, and accepting it is what creates the Booking.

### Offer Item

Canonical concept: [Offer Item](../model/subjects/travel/booking/offer-item.md).

One priced flight, room, car, or ancillary in an offer, with the conditions the customer accepts with it; items priced together (an outbound and return on one fare) are accepted together.

### Distribution Channel

Canonical concept: [Channel](../model/subjects/product/offering/channel.md) (as Distribution Channel).

The route by which the sale is made (global distribution system, a direct supplier connection, the supplier's own website, a contact center); it decides which content and fares are available and who owns the Booking.

### Fare or Rate

Canonical concept: [Price](../model/subjects/product/offering/price.md) (as Fare or Rate).

The filed fare or room rate; in air it is identified by its fare basis and permitted booking classes, in lodging by its rate code within a rate plan.

### Fare Component

Canonical concept: [Fare Component](../model/subjects/travel/booking/fare-component.md).

The priced portion of the journey between fare break points; it is the unit for fare rules, change fees, refunds, and residual value, so changes are priced component by component.

### Rate Plan

Canonical concept: [Price List](../model/subjects/product/offering/price-list.md) (as Rate Plan).

A lodging or car supplier's named set of rates with shared conditions (best available, advance purchase non-refundable, corporate negotiated, breakfast included); the rate plan decides the guarantee and cancellation policy of the booking.

### Price Component

Canonical concept: [Price Component](../model/subjects/product/offering/price-component.md).

Base fare, each tax by its code, carrier-imposed charges, service fees, and markup, kept separately because each refunds differently.

### Fare Rule or Rate Rule

Canonical concept: [Offering Condition](../model/subjects/product/offering/offering-condition.md) (as Fare Rule or Rate Rule).

The conditions of a fare or rate (advance purchase, minimum and maximum stay, change and refund penalties, no-show fee, cancellation deadline); the accepted conditions decide every later change and refund.

### Ancillary Service

Canonical concept: [Ancillary Service](../model/subjects/travel/scheduled-service/ancillary-service.md).

Seats, bags, meals, lounge, and similar extras sold with or after the fare; in air they are paid on an EMD and tied to the Traveler's Segment.

## Traveler and itinerary concepts

### Traveler

Canonical concept: [Traveler](../model/subjects/travel/traveler/traveler.md).

The person who travels, named exactly as on their travel document; passenger type (adult, child, infant) changes fares, seating, and documents required.

### Traveler Document

Canonical concept: [Traveler Document](../model/subjects/travel/traveler/traveler-document.md).

Passport, visa, or identity document supplied as advance passenger information; carriers check it at check-in against the destination's entry requirements.

### Itinerary

Canonical concept: [Itinerary](../model/subjects/travel/traveler/itinerary.md).

The Traveler's ordered plan across Bookings and Suppliers; a trip may span several Bookings (a flight booked with the carrier, a hotel through an agency), and the itinerary is what the Traveler and duty-of-care teams see.

### Segment

Canonical concept: [Segment](../model/subjects/travel/traveler/segment.md).

One flight, stay, or rental in sequence, carrying booking class, marketing and operating carrier, and the Supplier's status code; Segment status is not the Traveler's check-in status.

### Connection

Canonical concept: [Connection](../model/subjects/travel/traveler/connection.md).

The link between consecutive Segments, checked against minimum connection time; whether it is protected decides who pays when the Traveler misconnects.

## Reservation and booking concepts

### Reservation

Canonical concept: [Reservation](../model/subjects/scheduling/reservation/reservation.md).

A hold on supplier inventory before or during booking (an option on a cruise cabin, a seat hold while payment is collected); it expires unless converted into a Booking.

### Reservation Item

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

One held seat, cabin, room or vehicle within a Reservation, with its own hold expiry; a multi-item hold (a flight plus a hotel) can release one item without the others, and each item converts into its own Booking Item when the trip is booked.

### Booking

Canonical concept: [Booking](../model/subjects/travel/booking/booking.md).

The PNR or Order with its record locator, owning office, and ticketing time limit; everything after the sale is serviced against it, and its status is kept apart from ticketing, payment, and segment status.

### Booking Item

Canonical concept: [Booking Item](../model/subjects/travel/booking/booking-item.md).

One supplier's confirmed component (an air journey, a hotel stay, a car rental) with the supplier's own locator, guarantee, and cancellation deadline; partial cancellation and supplier settlement work item by item.

### Booking Party

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Booking Party).

Each Party with a role on the Booking (booker, payer, contact, corporate account, beneficiary of refunds); refunds, notifications, and invoices go to different ones.

### Traveler Assignment

Canonical concept: [Traveler Assignment](../model/subjects/travel/booking/traveler-assignment.md).

One Traveler on one Segment, with booking class, seat, special service requests, and check-in status; tickets, no-shows, and denied boarding are recorded here.

### Supplier Confirmation

Application detail: not in the canonical model; an application adds it ([concepts applications typically add](#concepts-applications-typically-add)).

The Supplier's confirmation number and the terms it confirmed for one Booking Item; an item is not confirmed to the traveler until it arrives, and a confirmation that differs from what was booked (another room type, a changed time) is a schedule or booking change to work, not a silent update.

## Payment and settlement

### Payment Authorization

Canonical concept: [Payment Authorization](../model/subjects/finance/payment/payment-authorization.md).

Authorization of the card or other form of payment before ticketing, and for lodging the guarantee held against no-show and late cancellation.

### Payment

Canonical concept: [Payment](../model/subjects/finance/payment/payment.md).

The money collected for fares, taxes, fees, and ancillaries; in agency sales it may be collected by the agency or charged directly by the carrier to the customer's card.

### Payment Allocation

Canonical concept: [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md).

The split of one payment across Booking Items, tickets, and EMDs, or of several payments (split tender, a voucher plus a card) across one Booking; refunds go back along the same allocation.

### Commission or Markup

Canonical concept: [Commission](../model/subjects/finance/invoice/commission.md) (as Commission or Markup).

The agency's commission on the supplier's fare or rate, or the markup it adds to a net fare; both are recorded per document so settlement and refunds reverse them correctly.

### Supplier Settlement

Canonical concept: [Settlement](../model/subjects/finance/payment/settlement.md) (as Supplier Settlement).

The periodic settlement of agency sales, refunds, and commission with carriers through their settlement plans, and the hotel and car payments against vouchers or virtual cards; it must reconcile to every document issued, exchanged, refunded, and voided in the period.

## Ticketing and fulfillment

### Travel Document

Canonical concept: [Travel Document](../model/subjects/travel/travel-document/travel-document.md).

The general evidence of entitlement; applications that sell only one kind may use just Ticket or Voucher.

### Ticket

Canonical concept: [Ticket](../model/subjects/travel/travel-document/ticket.md).

The electronic ticket for one Traveler, holding the fare paid and up to four flight coupons (more as conjunction tickets); it is what is exchanged, refunded, voided, and reported for settlement.

### Ticket Coupon

Canonical concept: [Ticket Coupon](../model/subjects/travel/travel-document/ticket-coupon.md).

The entitlement to one flight, whose status the operating carrier moves from open to checked in, boarded, and flown; only open coupons can be exchanged or refunded.

### Electronic Miscellaneous Document

Canonical concept: [Electronic Miscellaneous Document](../model/subjects/travel/travel-document/electronic-miscellaneous-document.md).

The EMD that records payment for a seat, a bag, a change fee, or residual value held as credit; associated EMDs follow their flight coupon through changes and refunds.

### Voucher

Canonical concept: [Voucher](../model/subjects/travel/travel-document/voucher.md).

The document a hotel, car, transfer, or activity supplier redeems for a prepaid service; the supplier's settlement claim must match it.

### Fulfillment

Canonical concept: [Fulfillment](../model/subjects/fulfillment/fulfillment/fulfillment.md).

The delivery of the service against the document (a flown coupon, a checked-out stay); it closes the Booking Item and supports supplier payment.

## Change, cancellation, and disruption

### Change Request

Canonical concept: [Change Request](../model/subjects/request/order/change-request.md).

The customer's request to change dates, flights, class, or Travelers, with the decision on it; it is priced before anything changes.

### Booking Change

Canonical concept: [Booking Change](../model/subjects/travel/booking/booking-change.md).

The applied change with its fare difference, change fee, residual value, and reissued documents; it is produced by a voluntary request or by an involuntary schedule change or reaccommodation, and keeps the prior Booking version.

### Cancellation

Canonical concept: [Cancellation](../model/subjects/request/order/cancellation.md).

The stopping of a Booking or Booking Item, voluntary or by the Supplier; the penalty depends on the conditions and on whether it falls before the cancellation deadline.

### Refund

Canonical concept: [Refund](../model/subjects/finance/payment/refund.md).

The return of unused, refundable value to the original form of payment; it may follow a cancellation, a negative fare difference, or a disruption, and taxes for unflown segments are refundable even on non-refundable fares.

### Disruption

Canonical concept: [Disruption](../model/subjects/travel/disruption/disruption.md).

A schedule change published in advance, or an operational irregularity on the day (delay, cancellation, misconnection, denied boarding); its kind and cause decide each Traveler's options and compensation.

### Reaccommodation

Canonical concept: [Reaccommodation](../model/subjects/travel/disruption/reaccommodation.md).

The replacement flight, hotel, or car offered at no charge; once accepted it produces an involuntary Booking Change and revalidated or reissued tickets.

### Traveler Compensation

Canonical concept: [Traveler Compensation](../model/subjects/travel/disruption/traveler-compensation.md).

Statutory or goodwill compensation and care owed to a disrupted Traveler (for example EUR 250, 400, or 600 under EU Regulation 261/2004 by flight distance); it is assessed per Traveler and paid once.

### Duty of Care Case

Canonical concept: [Duty of Care Case](../model/subjects/travel/disruption/duty-of-care-case.md).

A corporate or tour operator's case to locate and support Travelers caught in an emergency or long disruption; it stays open until each Traveler is confirmed safe.

## Agreements and policy

### Supplier Agreement

Canonical concept: [Agreement](../model/subjects/agreement/agreement/agreement.md) (as Supplier Agreement).

The contract between a distributor or corporate customer and a Supplier: negotiated fares and rates, allotments, commission, and payment terms.

### Distribution Agreement

Canonical concept: [Agreement](../model/subjects/agreement/agreement/agreement.md) (as Distribution Agreement).

The terms under which an agency may sell and issue a supplier's documents, including the right to ticket, the commission, and the settlement plan used.

### Approval

Canonical concept: [Approval](../model/subjects/case/decision/approval.md).

A corporate approver's acceptance of a booking outside travel policy before it is ticketed; an unapproved hold is cancelled at the ticketing time limit like any other.

## Relationship model

See [canonical relationship model](behavior/travel.md#relationship-model).

## Lifecycle models

See [canonical lifecycle models](behavior/travel.md#lifecycle-models).

## Business events

See [canonical business events](behavior/travel.md#business-events).

## Baseline business and integrity rules

See [canonical baseline business and integrity rules](behavior/travel.md#baseline-business-and-integrity-rules).

## AI modeling questions

1. Is the business a Supplier, agency, marketplace, tour operator, corporate travel manager, or a combination? **Default:** agency (a distributor selling other Suppliers' services) — it is the most common application; a Supplier owns inventory and schedules and needs Schedule, Service Instance, and Availability as its own data rather than as received content.
2. Which travel services are supported: air, rail, hotel, vehicle, cruise, tour, transfer, activity, insurance, or package? **Default:** air and hotel — they carry most of the rules (tickets, coupons, guarantees, deadlines); add others as Booking Item types with vouchers.
3. Are Products, Services, Service Instances, Offers, Reservations, and Bookings independently meaningful? **Default:** Service Instance, Offer, and Booking are always separate; Product and Reservation only in Enterprise — a separate Reservation matters only where inventory is held before the commercial booking exists (cruise options, group holds).
4. Which distribution sources are used: global distribution system, direct supplier connection (NDC), supplier website, or a mix? **Default:** a mix, recorded per Booking as its Distribution Source — the source decides who owns the Booking, which fares apply, and how documents are issued and settled.
5. Are Travelers, Customers, Arrangers, Bookers, Payers, and Beneficiaries different roles? **Default:** yes, as Booking Party roles on one Booking — corporate and family travel always separate them, and refunds must return to the Payer.
6. Which identity, passport, visa, accessibility, loyalty, and preference data is legitimately required? **Default:** names as on the travel document and passenger type always; document data only for international Segments and only when the carrier requests it; accessibility needs as special service requests — collect nothing a Supplier or authority does not require.
7. Is inventory live, allotted, request-based, on-demand, or externally confirmed? **Default:** live from the Supplier, with Inventory Allotment for tour operators and group business — request-based inventory needs a Waitlisted or Requested item state and a confirmation deadline.
8. How long may inventory and price be held? **Default:** price until the Travel Offer expires (minutes to hours); seats until the Booking's ticketing time limit, set from the earliest of the fare's and carrier's deadlines — never hold beyond the Supplier's limit.
9. Which fare and rate conditions, taxes, fees, commissions, markups, and currencies apply? **Default:** store each fare's conditions as accepted on the Fare Component and each tax separately on Price Components, in the selling currency with the fare currency kept — refunds and exchanges need both.
10. Can an Itinerary contain multiple Suppliers and independently changeable Segments? **Default:** yes — one Booking holds several Booking Items, each changeable and cancellable on its own unless married or priced together.
11. Which services require tickets, EMDs, vouchers, confirmations, or no document? **Default:** air: Ticket plus EMD for paid ancillaries; rail and ferry: Ticket; hotel and car: supplier confirmation, with a Voucher only when prepaid through the distributor.
12. How are voluntary changes priced? **Default:** from the unused value of the ticket: fare difference plus tax difference plus the old fare's change fee, with residual value refunded, held as EMD credit, or forfeited per the conditions — never by repricing from today's fare alone.
13. How are no-shows handled? **Default:** the carrier cancels the Traveler's onward Segments of the same journey and applies the fare's no-show fee at refund or change; guaranteed hotel no-shows are charged the first night and the rest of the stay cancelled.
14. What is the ticketing time limit policy, and what happens when it passes? **Default:** cancel unticketed air Segments automatically at the limit and notify the booker — leaving them in place exposes the agency to carrier penalties for unticketed bookings.
15. Which connections are protected, and who owns reaccommodation? **Default:** connections on one Ticket are protected and the validating or operating carrier reaccommodates; self-transfers across separate tickets are unprotected unless the seller sells disruption protection.
16. How are schedule changes and operational disruptions handled? **Default:** as separate Disruption kinds: minor schedule changes (under 60 minutes, connections still legal) accepted and notified; larger ones offered for choice; operational disruptions reaccommodated immediately with compensation and care assessed per Traveler.
17. Which passenger-rights regimes apply, and is compensation paid by the seller or claimed from the carrier? **Default:** apply EU Regulation 261/2004 (and its UK equivalent) to flights departing the EU or UK and to EU or UK carriers arriving there, plus the US denied-boarding rule; a carrier pays; an agency records the entitlement and supports the Traveler's claim.
18. Are hotel bookings guaranteed, deposited, or prepaid, and how is the cancellation deadline expressed? **Default:** card guarantee with a cancellation deadline in the hotel's local time (commonly 24 to 72 hours before arrival); prepaid non-refundable rates as a separate rate plan.
19. Are codeshare and interline Segments sold? **Default:** yes — record marketing and operating carrier on every air Segment and check interline ticketing agreements at issue.
20. Are loyalty accounts and accrual required? **Default:** record the Traveler's loyalty number on each Traveler Assignment for the Supplier to credit; a Loyalty Account with accrual and redemption is application detail for a Supplier's own program.
21. Are corporate policy, approval, duty of care, or traveler tracking required? **Default:** only for corporate travel: travel policy checked at booking, approval before ticketing for out-of-policy bookings, and the Itinerary as the source for traveler tracking.
22. How are supplier settlement and financial reconciliation performed? **Default:** reconcile every Ticket, EMD, exchange, refund, and void to the carrier settlement for the period, and every hotel and car payment to its Booking Item and Voucher; differences become reconciliation exceptions.
23. Which operational, customer, financial, and sustainability measures are required? **Default:** bookings, tickets issued, revenue and commission by Supplier, refund and change volumes, disruption counts and compensation paid; add emissions per Segment only when a corporate customer asks for it.

## MDE modeling guidance

- Reuse Cross-Industry Party and Party Role; do not collapse Traveler, Customer, Arranger, Payer, and User.
- Keep Product, Service, Service Instance, Offer, Reservation, Booking, Booking Item, Travel Document, and Fulfillment distinct.
- Treat Itinerary as the Traveler's organized plan and Booking as the commercial servicing record.
- Model the Traveler Assignment (passenger on segment) explicitly: tickets, seats, special service requests, check-in, and no-show attach there.
- Preserve supplier references and accepted commercial snapshots; current supplier content cannot reconstruct history reliably.
- Model multi-segment, multi-traveler, multi-supplier, split-payment, exchange, and partial-refund relationships explicitly.
- Keep voluntary Change Request, Booking Change, Cancellation, supplier Disruption, and Reaccommodation as separate concepts.
- Put availability, eligibility, pricing, ticketing, change, refund, compensation, and settlement rules on the entity operations that own them.
- Use cases orchestrate search, choice, servicing, and exception paths while invoking those operations.

## Anti-patterns

### Itinerary Equals Booking

An Itinerary organizes travel intent and sequence; a Booking records accepted commercial commitments and servicing references.

### Offer Equals Reservation Equals Ticket

An Offer proposes; a Reservation holds; a Booking confirms; a Ticket proves entitlement.

### Ticket Equals Booking

A Booking can exist unticketed until its time limit; one Booking has one Ticket per Traveler; an exchange creates a new Ticket while the Booking keeps its record locator.

### Traveler Equals Customer Equals Payer

The traveler may be a child, employee, guest, or beneficiary while another Party arranges and pays.

### One Booking, One Supplier, One Traveler

This fails for families, groups, packages, corporate travel, connections, and marketplaces.

### Current Schedule Reconstructs History

Schedules and supplier content change. Historical Bookings require accepted snapshots and source references.

### Repricing a Change from Today's Fare

A voluntary change is priced from the unused value of the old ticket and its conditions; ignoring residual value overcharges or undercharges.

### Cancellation Equals Refund

Cancellation terminates service; refund determines recoverable value and payment. Either may occur without the other.

### Booking Status as Everything

Booking commercial status, Booking Item supplier status, Segment status, coupon status, Traveler check-in status, payment, change, refund, and disruption are independent; a single status chain such as "Confirmed → Ticketed → In Travel" cannot represent a partly ticketed, partly flown, partly refunded Booking.

### Availability as a Status

Availability is derived from capacity, sales, and holds per class on a Service Instance; it is not a state of the Service Instance or of an Inventory Allotment.

## Candidate capabilities and use cases

Use cases for the main path, owned by the [Travel subject](../model/subjects/travel/use-cases/README.md):

1. [Shop and Book Offer](../model/subjects/travel/use-cases/shop-and-book-offer.md)
2. [Issue Ticket and EMD](../model/subjects/travel/use-cases/issue-ticket-and-emd.md)
3. [Handle Voluntary Change](../model/subjects/travel/use-cases/handle-voluntary-change.md)
4. [Handle Schedule Change or Disruption](../model/subjects/travel/use-cases/handle-schedule-change-or-disruption.md)
5. [Cancel and Refund Booking](../model/subjects/travel/use-cases/cancel-and-refund-booking.md)

Candidate further use cases: Check In Traveler, Record No-Show, Release Inventory Allotment, Reconcile Supplier Settlement, Approve Out-of-Policy Booking, Split Booking.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | Subject |
|---|---|---|
| Customer | [Customer](../model/subjects/party/party/customer.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Travel Arranger | [Travel Arranger](../model/subjects/party/party/party-role.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Supplier | [Supplier](../model/subjects/party/party/party-role.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Agency | [Agency](../model/subjects/party/party/party-role.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Corporate Account | [Corporate Account](../model/subjects/party/customer-account/customer-account.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Travel Product | [Travel Product](../model/subjects/product/product/product.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Travel Service | [Travel Service](../model/subjects/product/product/service.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Service Instance | [Service Instance](../model/subjects/travel/scheduled-service/scheduled-service.md) | [Travel](../model/subjects/travel/README.md) |
| Schedule | [Schedule](../model/subjects/scheduling/appointment/schedule.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Location | [Location](../model/subjects/location/geographic-location/geographic-location.md) | [Locations and Sites](../model/subjects/location/README.md) |
| Availability | [Availability](../model/subjects/resource/resource/availability.md) | [Resources and Assets](../model/subjects/resource/README.md) |
| Inventory Allotment | [Inventory Allotment](../model/subjects/travel/scheduled-service/inventory-allotment.md) | [Travel](../model/subjects/travel/README.md) |
| Travel Offer | [Travel Offer](../model/subjects/request/quote/quote.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Offer Item | [Offer Item](../model/subjects/travel/booking/offer-item.md) | [Travel](../model/subjects/travel/README.md) |
| Distribution Channel | [Distribution Channel](../model/subjects/product/offering/channel.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Fare or Rate | [Fare or Rate](../model/subjects/product/offering/price.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Fare Component | [Fare Component](../model/subjects/travel/booking/fare-component.md) | [Travel](../model/subjects/travel/README.md) |
| Rate Plan | [Rate Plan](../model/subjects/product/offering/price-list.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Price Component | [Price Component](../model/subjects/product/offering/price-component.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Fare Rule or Rate Rule | [Fare Rule or Rate Rule](../model/subjects/product/offering/offering-condition.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Ancillary Service | [Ancillary Service](../model/subjects/travel/scheduled-service/ancillary-service.md) | [Travel](../model/subjects/travel/README.md) |
| Traveler | [Traveler](../model/subjects/travel/traveler/traveler.md) | [Travel](../model/subjects/travel/README.md) |
| Traveler Document | [Traveler Document](../model/subjects/travel/traveler/traveler-document.md) | [Travel](../model/subjects/travel/README.md) |
| Itinerary | [Itinerary](../model/subjects/travel/traveler/itinerary.md) | [Travel](../model/subjects/travel/README.md) |
| Segment | [Segment](../model/subjects/travel/traveler/segment.md) | [Travel](../model/subjects/travel/README.md) |
| Connection | [Connection](../model/subjects/travel/traveler/connection.md) | [Travel](../model/subjects/travel/README.md) |
| Reservation | [Reservation](../model/subjects/scheduling/reservation/reservation.md) | [Scheduling and Reservations](../model/subjects/scheduling/README.md) |
| Reservation Item | [Reservation Item](#concepts-applications-typically-add) | Application |
| Booking | [Booking](../model/subjects/travel/booking/booking.md) | [Travel](../model/subjects/travel/README.md) |
| Booking Item | [Booking Item](../model/subjects/travel/booking/booking-item.md) | [Travel](../model/subjects/travel/README.md) |
| Booking Party | [Booking Party](../model/subjects/party/party/party-role.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Traveler Assignment | [Traveler Assignment](../model/subjects/travel/booking/traveler-assignment.md) | [Travel](../model/subjects/travel/README.md) |
| Supplier Confirmation | [Supplier Confirmation](#concepts-applications-typically-add) | Application |
| Payment Authorization | [Payment Authorization](../model/subjects/finance/payment/payment-authorization.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment | [Payment](../model/subjects/finance/payment/payment.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment Allocation | [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Commission or Markup | [Commission or Markup](../model/subjects/finance/invoice/commission.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Supplier Settlement | [Supplier Settlement](../model/subjects/finance/payment/settlement.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Travel Document | [Travel Document](../model/subjects/travel/travel-document/travel-document.md) | [Travel](../model/subjects/travel/README.md) |
| Ticket | [Ticket](../model/subjects/travel/travel-document/ticket.md) | [Travel](../model/subjects/travel/README.md) |
| Ticket Coupon | [Ticket Coupon](../model/subjects/travel/travel-document/ticket-coupon.md) | [Travel](../model/subjects/travel/README.md) |
| Electronic Miscellaneous Document | [Electronic Miscellaneous Document](../model/subjects/travel/travel-document/electronic-miscellaneous-document.md) | [Travel](../model/subjects/travel/README.md) |
| Voucher | [Voucher](../model/subjects/travel/travel-document/voucher.md) | [Travel](../model/subjects/travel/README.md) |
| Fulfillment | [Fulfillment](../model/subjects/fulfillment/fulfillment/fulfillment.md) | [Fulfillment and Logistics](../model/subjects/fulfillment/README.md) |
| Change Request | [Change Request](../model/subjects/request/order/change-request.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Booking Change | [Booking Change](../model/subjects/travel/booking/booking-change.md) | [Travel](../model/subjects/travel/README.md) |
| Cancellation | [Cancellation](../model/subjects/request/order/cancellation.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Refund | [Refund](../model/subjects/finance/payment/refund.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Disruption | [Disruption](../model/subjects/travel/disruption/disruption.md) | [Travel](../model/subjects/travel/README.md) |
| Reaccommodation | [Reaccommodation](../model/subjects/travel/disruption/reaccommodation.md) | [Travel](../model/subjects/travel/README.md) |
| Traveler Compensation | [Traveler Compensation](../model/subjects/travel/disruption/traveler-compensation.md) | [Travel](../model/subjects/travel/README.md) |
| Duty of Care Case | [Duty of Care Case](../model/subjects/travel/disruption/duty-of-care-case.md) | [Travel](../model/subjects/travel/README.md) |
| Supplier Agreement | [Supplier Agreement](../model/subjects/agreement/agreement/agreement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Distribution Agreement | [Distribution Agreement](../model/subjects/agreement/agreement/agreement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Approval | [Approval](../model/subjects/case/decision/approval.md) | [Cases and Decisions](../model/subjects/case/README.md) |

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named.

- **Reservation Item**: a held quantity or entitlement for one Service Instance, rate, room, seat, vehicle, or ancillary within a [Reservation](../model/subjects/scheduling/reservation/reservation.md).
- **Supplier Confirmation**: the Supplier's acceptance of a Booking Item (confirmation number, time, terms confirmed), specializing [Communication](../model/subjects/document/evidence/communication.md); the model keeps only the confirmation reference on the Booking Item.
- **Travel Policy**: a corporate customer's rules for its travelers (cabin by flight duration, lowest logical fare within a window, hotel rate caps by city, advance booking), as [Agreement Terms](../model/subjects/agreement/agreement/agreement-term.md) of the Corporate Account's agreement.
- **Package** and **Package Component**: a combination of travel services sold at one price (a flight plus hotel holiday), specializing [Offering](../model/subjects/product/offering/offering.md) and [Product Component](../model/subjects/product/product/product-component.md); package-travel law gives the organizer responsibility for every component.
- **Currency Conversion**: the rate and source used to convert a fare or rate into the selling currency, specializing [Price Component](../model/subjects/product/offering/price-component.md) detail; air fares use the published conversion rates of the fare construction.
- **Loyalty Account** and **Loyalty Transaction**: a member's account in a Supplier's program with accrual and redemption, specializing [Customer Account](../model/subjects/party/customer-account/customer-account.md) and [Charge](../model/subjects/finance/invoice/charge.md) respectively; a distributor needs only the member number on the Traveler Assignment.
- **Interline Agreement**: the agreement between carriers to accept each other's tickets and transfer coupons, specializing [Agreement](../model/subjects/agreement/agreement/agreement.md); the model checks it at ticket issue and reaccommodation.
- **Disruption Protection**: a seller's guarantee or insurance that covers self-transfer misconnections or trip cancellation, specializing [Offering](../model/subjects/product/offering/offering.md).
- **Married Segment Group**: segments sold together under one origin-and-destination availability, recorded on [Segment](../model/subjects/travel/traveler/segment.md) as its Married Segment Group.
