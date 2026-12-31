---
type: industry-pattern
title: "Travel"
description: "Offers and bookings, itineraries and tickets, traveler documents, disruption and reaccommodation."
---

# Travel

Everything needed to elicit the requirements of this kind of business is on this page: its capabilities, and for each one its entities, lifecycles, rules, use cases, and the questions to ask with their defaults. The linked canonical concepts give attribute-level detail when a concept needs it; nothing here requires opening them.

## When to use

The business publishes and sells transport, lodging, activities, packages, and related services. It shops and prices offers, builds itineraries, holds and books supplier inventory, issues tickets, miscellaneous documents, and vouchers, and collects payment. It services changes and cancellations, responds to schedule changes and operational disruptions, compensates travelers, and settles with suppliers.

This pattern specializes the [Cross-Industry](cross-industry.md) Party, Role, Product, Service, Quote, Order, Agreement, Reservation, Fulfillment, Price, Payment, Event, Status, Location, and Measurement concepts.

## How the business works

**Traveler Need → Shopping → Offer → Booking (PNR or Order) → Ticketing and Payment → Check-in and Use → Change, Schedule Change, or Disruption → Refund, Compensation, and Settlement**

Suppliers (carriers, hotels, rental companies, rail and cruise operators) publish scheduled or availability-based Travel Services, priced by fares and rates with conditions. A shopping request returns time-limited Travel Offers, either built by the supplier itself (in air, an NDC offer) or assembled by a distributor from content it receives through a global distribution system. When the customer accepts an offer, a Booking is created: in air, the Passenger Name Record (PNR) or Order, identified by its record locator, holding each Traveler's place on each Segment. A held air Booking must be ticketed by its ticketing time limit or its seats are released.

Ticketing turns the Booking into entitlement: one Ticket per Traveler with one coupon per flight, and Electronic Miscellaneous Documents for seats, bags, and fees. Lodging and car bookings are held by a guarantee or deposit and carry a cancellation deadline. Before travel, a voluntary change is priced from the unused value of the ticket (fare difference, change fee, residual value) and the ticket reissued. A supplier schedule change or a day-of-operations disruption is reaccommodated at no charge and may bring statutory compensation and care. Cancellation stops the service; refund returns only what the conditions allow. Agency sales are settled with carriers through their settlement plans, and commission and markup reconcile to the documents issued.

## Levels

Choose one level for the application. Each capability and entity below is marked with the level it enters at; a higher level includes the lower ones. A relationship, lifecycle, rule, or event that names an entity applies from the level at which that entity enters.

| Level | Use for | In short |
|---|---|---|
| **Simple** | One supplier type or a focused booking prototype: a hotel booking engine, a single-carrier booking flow, a tour operator's departures | Traveler, Travel Service, Travel Offer and Offer Item, Itinerary and Segment, Booking and Booking Item, Traveler Assignment, Payment, Ticket, and Voucher. |
| **Standard** | The default for operational travel applications: an online travel agency, a carrier's own servicing, a travel management company's mid-office | Adds customers, arrangers, and suppliers, distribution channels, locations, schedules, service instances and availability, fares and rates with their components and rules, traveler documents, connections, reservations, booking parties, supplier confirmations, ancillaries, coupons and EMDs, fulfillment, payment authorization, changes, cancellations, refunds, disruption, reaccommodation, and compensation. |
| **Enterprise** | Travel marketplaces, agencies, tour operators, corporate travel, global distribution, packages, loyalty, settlement, or multi-supplier servicing | Adds travel products, supplier and distribution agreements, agencies, corporate accounts, approvals, inventory allotments, rate plans, commission or markup, supplier settlement, payment allocation, duty of care cases, and these concepts under [Concepts applications typically add](#concepts-applications-typically-add): Travel Policy, Package, Package Component, Currency Conversion, Loyalty Account, Loyalty Transaction, Interline Agreement, and Disruption Protection. |

In Simple, the Supplier is named on the Travel Service, and the dates sold are on the Segment. From Standard, the Supplier is its own entity, and inventory is sold on dated Service Instances.

## Roles

| Role | What they do |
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

Traveler, Customer, Booker, Arranger, Payer, and Beneficiary may be different Parties; they are recorded as Booking Party roles on the Booking.

## Capabilities

| Capability | Level | What the business does | Main entities |
|---|---|---|---|
| [Travelers and Customers](#travelers-and-customers) | Simple | Keeps who travels, who buys and arranges, and the documents travelers must carry | Traveler, Customer |
| [Services, Schedules and Availability](#services-schedules-and-availability) | Simple | Keeps the services suppliers operate, their dated instances, and what is left to sell | Travel Service, Service Instance |
| [Shopping, Offers and Pricing](#shopping-offers-and-pricing) | Simple | Answers a shopping request with time-limited, priced offers and their conditions | Travel Offer, Fare or Rate |
| [Itinerary and Booking](#itinerary-and-booking) | Simple | Holds inventory and records the accepted commitment for each traveler on each segment | Booking, Itinerary |
| [Payment](#payment) | Simple | Authorizes and collects the money for fares, taxes, fees, and ancillaries | Payment |
| [Ticketing and Travel Documents](#ticketing-and-travel-documents) | Simple | Turns the booking into entitlement: tickets, EMDs, and vouchers | Ticket, Voucher |
| [Check-in and Use](#check-in-and-use) | Standard | Delivers the service against the document and records check-in, boarding, and no-show | Fulfillment |
| [Changes, Cancellations and Refunds](#changes-cancellations-and-refunds) | Standard | Prices and applies voluntary changes, stops bookings, and returns what the conditions allow | Change Request, Cancellation, Refund |
| [Disruption and Reaccommodation](#disruption-and-reaccommodation) | Standard | Responds to schedule changes and operational irregularities, rebooks travelers, and compensates them | Disruption, Reaccommodation |
| [Corporate Travel](#corporate-travel) | Enterprise | Applies a company's negotiated terms and approves bookings outside its policy | Corporate Account, Approval |
| [Distribution and Settlement](#distribution-and-settlement) | Enterprise | Sells under supplier and distribution agreements and settles sales, refunds, and commission with suppliers | Supplier Settlement, Distribution Agreement |

Business functions each capability answers to, from the [function list](../business-functions/functions.md), are named under it. The main entities are a judgement of what a user starts from in that capability.

### Travelers and Customers

Keeps the people who travel, the parties who buy and arrange travel for them, and the identity documents a supplier or authority requires.

Business functions: Manage Party Relationships.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Traveler | Simple | The person who travels, named exactly as on their travel document; passenger type (adult, child, infant) changes fares, seating, and documents required. | [Traveler](../model/subjects/travel/traveler/traveler.md) |
| Customer | Standard | The Party that buys and owns the commercial relationship; it is often not the Traveler (a company, a parent, a tour group organizer), and refunds go back to it or to the Payer, not to whoever travelled. | [Customer](../model/subjects/party/party/customer.md) |
| Travel Arranger | Standard | A person who books for others (an executive assistant, a travel coordinator); the Booking records them as the booker and contact, while the Traveler's own name and documents are what the Supplier checks. | [Party Role](../model/subjects/party/party/party-role.md) (as Travel Arranger) |
| Traveler Document | Standard | Passport, visa, or identity document supplied as advance passenger information; carriers check it at check-in against the destination's entry requirements. | [Traveler Document](../model/subjects/travel/traveler/traveler-document.md) |

Rules:

- Traveler names and documents match what the Supplier and destination require for the service date.
- Sensitive identity and document data is collected and disclosed only for an authorized purpose and minimum scope.

Questions:

1. Are Travelers, Customers, Arrangers, Bookers, Payers, and Beneficiaries different roles? **Default:** yes, as Booking Party roles on one Booking — corporate and family travel always separate them, and refunds must return to the Payer.
2. Which identity, passport, visa, accessibility, loyalty, and preference data is legitimately required? **Default:** names as on the travel document and passenger type always; document data only for international Segments and only when the carrier requests it; accessibility needs as special service requests — collect nothing a Supplier or authority does not require.
3. Are loyalty accounts and accrual required? **Default:** record the Traveler's loyalty number on each Traveler Assignment for the Supplier to credit; a Loyalty Account with accrual and redemption is application detail for a Supplier's own program.

### Services, Schedules and Availability

Keeps what suppliers operate and sell: the service, its published schedule, the dated instances inventory is sold on, the places they use, and the availability left on each. In Enterprise it also keeps the marketable product definitions and the inventory committed to distributors.

Business functions: Manage Product and Service Catalogs; Manage Availability; Manage Facilities and Locations.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Travel Service | Simple | The service a Supplier operates (a flight number on a route, a property, a rental station's fleet), from which dated Service Instances are generated. | [Service](../model/subjects/product/product/service.md) (as Travel Service) |
| Supplier | Standard | The carrier, hotel, rental company, or operator that holds the inventory and delivers the service; in air a Segment may name a marketing carrier, an operating carrier, and, on the Ticket, a validating carrier, three supplier roles that can be three different airlines. | [Party Role](../model/subjects/party/party/party-role.md) (as Supplier) |
| Location | Standard | Airports, stations, cities, and properties, identified by their industry codes; fares, taxes, minimum connection times, and passenger rights all depend on them. | [Geographic Location](../model/subjects/location/geographic-location/geographic-location.md) (as Location) |
| Schedule | Standard | The published pattern of operation (days of week, times, effective dates) from which Service Instances are generated; a change to it triggers schedule-change handling of every Booking sold on the old pattern. | [Schedule](../model/subjects/scheduling/appointment/schedule.md) |
| Service Instance | Standard | The dated flight, hotel night, or departure that inventory is sold on; availability is counted by class on it, and disruptions are recorded against it. | [Scheduled Service](../model/subjects/travel/scheduled-service/scheduled-service.md) (as Service Instance) |
| Availability | Standard | Seats per booking class or rooms per type and rate plan on a Service Instance, derived from capacity less what is sold and held; never a status of the Service Instance. | [Availability](../model/subjects/resource/resource/availability.md) |
| Ancillary Service | Standard | Seats, bags, meals, lounge, and similar extras sold with or after the fare; in air they are paid on an EMD and tied to the Traveler's Segment. | [Ancillary Service](../model/subjects/travel/scheduled-service/ancillary-service.md) |
| Travel Product | Enterprise | The marketable definition (a fare brand, a room type, a car class, a tour); Enterprise applications keep it apart from the dated service because brands and room types outlive any one flight or night. | [Product](../model/subjects/product/product/product.md) (as Travel Product) |
| Inventory Allotment | Enterprise | Rooms or seats a Supplier commits to a tour operator, agency, or group until a release date; it lets the holder sell without asking the Supplier each time, and returns unsold units automatically at release. | [Inventory Allotment](../model/subjects/travel/scheduled-service/inventory-allotment.md) |

Relationships: a Supplier defines Travel Products (1:M) and Travel Services (1:M). A Travel Service occurs as Service Instances (1:M). A Schedule generates or governs Service Instances (1:M). A Service Instance uses Locations (M:M). Availability describes one Service Instance (M:1). An Inventory Allotment reserves Service Instances (M:M).

Lifecycles:

- Inventory Allotment: Contracted → Active → Partially Released → Released. Exception: Cancelled.

Events: Availability Checked. Allotment Released.

Candidate use cases: Release Inventory Allotment.

Questions:

1. Is the business a Supplier, agency, marketplace, tour operator, corporate travel manager, or a combination? **Default:** agency (a distributor selling other Suppliers' services) — it is the most common application; a Supplier owns inventory and schedules and needs Schedule, Service Instance, and Availability as its own data rather than as received content.
2. Which travel services are supported: air, rail, hotel, vehicle, cruise, tour, transfer, activity, insurance, or package? **Default:** air and hotel — they carry most of the rules (tickets, coupons, guarantees, deadlines); add others as Booking Item types with vouchers.
3. Is inventory live, allotted, request-based, on-demand, or externally confirmed? **Default:** live from the Supplier, with Inventory Allotment for tour operators and group business — request-based inventory needs a Waitlisted or Requested item state and a confirmation deadline.

### Shopping, Offers and Pricing

Answers a shopping request for stated Travelers with time-limited, priced offers. Keeps the fares and rates, the components a price is made of, and the conditions the customer accepts with it.

Business functions: Manage Pricing and Terms; Respond to Inquiries.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Travel Offer | Simple | The time-limited, priced proposal returned to a shopping request for stated Travelers; its expiry is the price guarantee, and accepting it is what creates the Booking. | [Quote](../model/subjects/request/quote/quote.md) (as Travel Offer) |
| Offer Item | Simple | One priced flight, room, car, or ancillary in an offer, with the conditions the customer accepts with it; items priced together (an outbound and return on one fare) are accepted together. | [Offer Item](../model/subjects/travel/booking/offer-item.md) |
| Distribution Channel | Standard | The route by which the sale is made (global distribution system, a direct supplier connection, the supplier's own website, a contact center); it decides which content and fares are available and who owns the Booking. | [Channel](../model/subjects/product/offering/channel.md) (as Distribution Channel) |
| Fare or Rate | Standard | The filed fare or room rate; in air it is identified by its fare basis and permitted booking classes, in lodging by its rate code within a rate plan. | [Price](../model/subjects/product/offering/price.md) (as Fare or Rate) |
| Fare Component | Standard | The priced portion of the journey between fare break points; it is the unit for fare rules, change fees, refunds, and residual value, so changes are priced component by component. | [Fare Component](../model/subjects/travel/booking/fare-component.md) |
| Price Component | Standard | Base fare, each tax by its code, carrier-imposed charges, service fees, and markup, kept separately because each refunds differently. | [Price Component](../model/subjects/product/offering/price-component.md) |
| Fare Rule or Rate Rule | Standard | The conditions of a fare or rate (advance purchase, minimum and maximum stay, change and refund penalties, no-show fee, cancellation deadline); the accepted conditions decide every later change and refund. | [Offering Condition](../model/subjects/product/offering/offering-condition.md) (as Fare Rule or Rate Rule) |
| Rate Plan | Enterprise | A lodging or car supplier's named set of rates with shared conditions (best available, advance purchase non-refundable, corporate negotiated, breakfast included); the rate plan decides the guarantee and cancellation policy of the booking. | [Price List](../model/subjects/product/offering/price-list.md) (as Rate Plan) |

Relationships: a Travel Offer contains Offer Items (1:M). An Offer Item proposes at most one Service Instance (M:0..1) or Ancillary Service (M:0..1), is priced by one Fare or Rate (a Fare or Rate prices Offer Items, 1:M), and contains Price Components (1:M). A Booking Item is priced by Fare Components (1:M). A Fare Component covers Segments (1:M) and is governed by Fare Rules or Rate Rules (M:M).

Lifecycles:

- Travel Offer: Priced → Accepted. Exceptions: Expired; Repriced; Withdrawn.

Rules:

- An Offer identifies its seller, services, Travelers or occupancy, currency, price components, conditions, and expiry; its price holds only until it expires.

Events: Shopping Requested. Offer Returned, Repriced, Accepted, or Expired.

Use cases: [Shop and Book Offer](../model/subjects/travel/use-cases/shop-and-book-offer.md).

Questions:

1. Which distribution sources are used: global distribution system, direct supplier connection (NDC), supplier website, or a mix? **Default:** a mix, recorded per Booking as its Distribution Source — the source decides who owns the Booking, which fares apply, and how documents are issued and settled.
2. Which fare and rate conditions, taxes, fees, commissions, markups, and currencies apply? **Default:** store each fare's conditions as accepted on the Fare Component and each tax separately on Price Components, in the selling currency with the fare currency kept — refunds and exchanges need both.

### Itinerary and Booking

Holds supplier inventory and records the accepted commitment: the Booking with its items, the Traveler's place on each Segment, the parties with a role on it, and what each supplier confirmed. The Itinerary is the Traveler's ordered plan; the Booking is the commercial servicing record.

Business functions: Manage Appointments and Reservations; Prepare and Accept Orders.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Itinerary | Simple | The Traveler's ordered plan across Bookings and Suppliers; a trip may span several Bookings (a flight booked with the carrier, a hotel through an agency), and the itinerary is what the Traveler and duty-of-care teams see. | [Itinerary](../model/subjects/travel/traveler/itinerary.md) |
| Segment | Simple | One flight, stay, or rental in sequence, carrying booking class, marketing and operating carrier, and the Supplier's status code; Segment status is not the Traveler's check-in status. | [Segment](../model/subjects/travel/traveler/segment.md) |
| Booking | Simple | The PNR or Order with its record locator, owning office, and ticketing time limit; everything after the sale is serviced against it, and its status is kept apart from ticketing, payment, and segment status. | [Booking](../model/subjects/travel/booking/booking.md) |
| Booking Item | Simple | One supplier's confirmed component (an air journey, a hotel stay, a car rental) with the supplier's own locator, guarantee, and cancellation deadline; partial cancellation and supplier settlement work item by item. | [Booking Item](../model/subjects/travel/booking/booking-item.md) |
| Traveler Assignment | Simple | One Traveler on one Segment, with booking class, seat, special service requests, and check-in status; tickets, no-shows, and denied boarding are recorded here. | [Traveler Assignment](../model/subjects/travel/booking/traveler-assignment.md) |
| Connection | Standard | The link between consecutive Segments, checked against minimum connection time; whether it is protected decides who pays when the Traveler misconnects. | [Connection](../model/subjects/travel/traveler/connection.md) |
| Reservation | Standard | A hold on supplier inventory before or during booking (an option on a cruise cabin, a seat hold while payment is collected); it expires unless converted into a Booking. | [Reservation](../model/subjects/scheduling/reservation/reservation.md) |
| Reservation Item | Standard | A held quantity or entitlement for one Service Instance, rate, room, seat, vehicle, or ancillary within a Reservation. One held seat, cabin, room or vehicle within a Reservation, with its own hold expiry; a multi-item hold (a flight plus a hotel) can release one item without the others, and each item converts into its own Booking Item when the trip is booked. | Not in the model. Part of a [Reservation](../model/subjects/scheduling/reservation/reservation.md) |
| Booking Party | Standard | Each Party with a role on the Booking (booker, payer, contact, corporate account, beneficiary of refunds); refunds, notifications, and invoices go to different ones. | [Party Role](../model/subjects/party/party/party-role.md) (as Booking Party) |
| Supplier Confirmation | Standard | The Supplier's acceptance of a Booking Item (confirmation number, time, terms confirmed); the model keeps only the confirmation reference on the Booking Item. The Supplier's confirmation number and the terms it confirmed for one Booking Item; an item is not confirmed to the traveler until it arrives, and a confirmation that differs from what was booked (another room type, a changed time) is a schedule or booking change to work, not a silent update. | Not in the model. Specializes [Communication](../model/subjects/document/evidence/communication.md) |

Relationships: an Itinerary contains Segments (1:M, ordered) and includes Travelers (M:M). A Segment references at most one Service Instance (M:0..1) and connects through Connections (1:M). A Reservation contains Reservation Items (1:M), each holding one Service Instance (M:1). A Travel Offer is accepted as at most one Booking (1:0..1), and Reservations are converted into at most one Booking (M:0..1). A Booking contains Booking Items (1:M) and has Booking Parties (1:M). A Booking Item books Segments (1:M), draws on at most one Inventory Allotment (M:0..1), receives Traveler Assignments (1:M), and receives Supplier Confirmations (1:M). A Traveler Assignment assigns one Traveler (M:1) and is for one Segment (M:1).

Lifecycles:

Status is kept in independent dimensions; no single chain represents a Booking.

- Reservation (hold): Held → Converted. Exceptions: Expired; Released; Waitlisted.
- Booking (commercial): Held → Confirmed → Completed. Exception: Cancelled.
- Booking Item (supplier status per item): Requested → Confirmed → Used. Exceptions: Waitlisted; Rejected; Cancelled; No-Show.
- Segment: Requested → Confirmed → Flown. Exceptions: Waitlisted; Unable; Schedule Changed; Cancelled by Carrier.
- Traveler Assignment (traveler on segment): Booked → Checked In → Boarded → Flown. Exceptions: Offloaded; Denied Boarding; No-Show; Cancelled.

Rules:

- Price and availability are revalidated before Booking confirmation; a changed price needs the customer's acceptance.
- A Booking keeps the accepted offer, conditions, tax, and participant snapshots.
- One Booking may contain several Suppliers, Travelers, Segments, payments, currencies, and documents; each item keeps its own supplier status.
- Lodging guarantees, deposits, cancellation deadlines, and no-show charges follow the accepted rate conditions in the hotel's local time.

Events: Inventory Held, Released, or Waitlisted. Booking Created, Confirmed, Split, Cancelled, or Completed. Segment Confirmed, Waitlist Cleared, Unable, Schedule Changed, or Cancelled by Carrier. Supplier Confirmation Received or Rejected.

Use cases: booking is the second half of [Shop and Book Offer](../model/subjects/travel/use-cases/shop-and-book-offer.md), listed under [Shopping, Offers and Pricing](#shopping-offers-and-pricing). Candidates: Split Booking.

Questions:

1. Are Products, Services, Service Instances, Offers, Reservations, and Bookings independently meaningful? **Default:** Service Instance, Offer, and Booking are always separate; Product only in Enterprise, and Reservation from Standard — a separate Reservation matters only where inventory is held before the commercial booking exists (cruise options, group holds).
2. How long may inventory and price be held? **Default:** price until the Travel Offer expires (minutes to hours); seats until the Booking's ticketing time limit, set from the earliest of the fare's and carrier's deadlines — never hold beyond the Supplier's limit.
3. Can an Itinerary contain multiple Suppliers and independently changeable Segments? **Default:** yes — one Booking holds several Booking Items, each changeable and cancellable on its own unless married or priced together.
4. Are codeshare and interline Segments sold? **Default:** yes — record marketing and operating carrier on every air Segment and check interline ticketing agreements at issue.

### Payment

Authorizes the form of payment and collects the money for fares, taxes, fees, and ancillaries. For lodging it holds the guarantee against no-show and late cancellation.

Business functions: Collect and Disburse Payments.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Payment | Simple | The money collected for fares, taxes, fees, and ancillaries; in agency sales it may be collected by the agency or charged directly by the carrier to the customer's card. | [Payment](../model/subjects/finance/payment/payment.md) |
| Payment Authorization | Standard | Authorization of the card or other form of payment before ticketing, and for lodging the guarantee held against no-show and late cancellation. | [Payment Authorization](../model/subjects/finance/payment/payment-authorization.md) |
| Payment Allocation | Enterprise | The split of one payment across Booking Items, tickets, and EMDs, or of several payments (split tender, a voucher plus a card) across one Booking; refunds go back along the same allocation. | [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md) |

Relationships: a Booking receives Payments (M:M, through Payment Allocation).

Lifecycles:

- Payment and refund states are those of the canonical [Payment](../model/subjects/finance/payment/payment.md) and [Refund](../model/subjects/finance/payment/refund.md).

Events: Payment Authorized, Captured, Failed, or Refunded.

Questions:

1. Are hotel bookings guaranteed, deposited, or prepaid, and how is the cancellation deadline expressed? **Default:** card guarantee with a cancellation deadline in the hotel's local time (commonly 24 to 72 hours before arrival); prepaid non-refundable rates as a separate rate plan.

### Ticketing and Travel Documents

Turns the Booking into entitlement: one Ticket per Traveler with its flight coupons, EMDs for seats, bags, and fees, and Vouchers for prepaid hotel, car, transfer, or activity services. A held air Booking must be ticketed by its ticketing time limit.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Ticket | Simple | The electronic ticket for one Traveler, holding the fare paid and up to four flight coupons (more as conjunction tickets); it is what is exchanged, refunded, voided, and reported for settlement. | [Ticket](../model/subjects/travel/travel-document/ticket.md) |
| Voucher | Simple | The document a hotel, car, transfer, or activity supplier redeems for a prepaid service; the supplier's settlement claim must match it. | [Voucher](../model/subjects/travel/travel-document/voucher.md) |
| Travel Document | Standard | The general evidence of entitlement; applications that sell only one kind may use just Ticket or Voucher. | [Travel Document](../model/subjects/travel/travel-document/travel-document.md) |
| Ticket Coupon | Standard | The entitlement to one flight, whose status the operating carrier moves from open to checked in, boarded, and flown; only open coupons can be exchanged or refunded. | [Ticket Coupon](../model/subjects/travel/travel-document/ticket-coupon.md) |
| Electronic Miscellaneous Document | Standard | The EMD that records payment for a seat, a bag, a change fee, or residual value held as credit; associated EMDs follow their flight coupon through changes and refunds. | [Electronic Miscellaneous Document](../model/subjects/travel/travel-document/electronic-miscellaneous-document.md) |

Relationships: a Booking Item issues Travel Documents (1:M). A Ticket is issued to one Traveler (M:1), contains Ticket Coupons (1:M), and is exchanged for Tickets (M:M). A Ticket Coupon entitles one Traveler Assignment (M:1). An Electronic Miscellaneous Document is issued to one Traveler (M:1), is associated with at most one Ticket Coupon (M:0..1), and pays for at most one Ancillary Service (M:0..1).

Lifecycles:

- Ticket: Issued → Partially Used → Used. Exceptions: Voided; Exchanged; Refunded; Expired.
- Ticket Coupon: Open for Use → Airport Control → Checked In → Boarded → Flown. Exceptions: Exchanged; Refunded; Void; Suspended; Irregular Operations.
- Electronic Miscellaneous Document: Issued → Associated → Used. Exceptions: Exchanged; Refunded; Voided; Expired.

Rules:

- A Ticket is issued per Traveler for confirmed Segments, with at most four flight coupons; coupons are used in sequence; only open coupons are exchanged or refunded.
- An unticketed air Booking is cancelled at its ticketing time limit.

Events: Ticketing Time Limit Reached. Ticket Issued, Voided, Exchanged, Revalidated, Refunded, or Expired. EMD Issued, Associated, Used, or Refunded.

Use cases: [Issue Ticket and EMD](../model/subjects/travel/use-cases/issue-ticket-and-emd.md).

Questions:

1. Which services require tickets, EMDs, vouchers, confirmations, or no document? **Default:** air: Ticket plus EMD for paid ancillaries; rail and ferry: Ticket; hotel and car: supplier confirmation, with a Voucher only when prepaid through the distributor.
2. What is the ticketing time limit policy, and what happens when it passes? **Default:** cancel unticketed air Segments automatically at the limit and notify the booker — leaving them in place exposes the agency to carrier penalties for unticketed bookings.

### Check-in and Use

Delivers the service against the document: the Traveler checks in, boards, and travels, or stays and checks out. Use closes the Booking Item and supports supplier payment. A Traveler who does not show is recorded as a no-show.

Business functions: Deliver Services.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Fulfillment | Standard | The delivery of the service against the document (a flown coupon, a checked-out stay); it closes the Booking Item and supports supplier payment. | [Fulfillment](../model/subjects/fulfillment/fulfillment/fulfillment.md) |

It uses the Traveler Assignment and its lifecycle from [Itinerary and Booking](#itinerary-and-booking), and the Ticket Coupon and its lifecycle from [Ticketing and Travel Documents](#ticketing-and-travel-documents).

Relationships: a Travel Document authorizes Fulfillments (1:M).

Rules:

- A no-show cancels the Traveler's onward Segments of the journey.

Events: Coupon Controlled, Checked In, Boarded, or Flown. Traveler Checked In, Boarded, Offloaded, Denied Boarding, or No-Show.

Candidate use cases: Check In Traveler; Record No-Show.

Questions:

1. How are no-shows handled? **Default:** the carrier cancels the Traveler's onward Segments of the same journey and applies the fare's no-show fee at refund or change; guaranteed hotel no-shows are charged the first night and the rest of the stay cancelled.

### Changes, Cancellations and Refunds

Services the Booking after the sale at the customer's request. A voluntary change is priced before anything changes, then applied and the documents reissued. Cancellation stops the service; refund returns only what the conditions allow.

Business functions: Manage Service Follow-up; Collect and Disburse Payments.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Change Request | Standard | The customer's request to change dates, flights, class, or Travelers, with the decision on it; it is priced before anything changes. | [Change Request](../model/subjects/request/order/change-request.md) |
| Booking Change | Standard | The applied change with its fare difference, change fee, residual value, and reissued documents; it is produced by a voluntary request or by an involuntary schedule change or reaccommodation, and keeps the prior Booking version. | [Booking Change](../model/subjects/travel/booking/booking-change.md) |
| Cancellation | Standard | The stopping of a Booking or Booking Item, voluntary or by the Supplier; the penalty depends on the conditions and on whether it falls before the cancellation deadline. | [Cancellation](../model/subjects/request/order/cancellation.md) |
| Refund | Standard | The return of unused, refundable value to the original form of payment; it may follow a cancellation, a negative fare difference, or a disruption, and taxes for unflown segments are refundable even on non-refundable fares. | [Refund](../model/subjects/finance/payment/refund.md) |

Relationships: a Booking receives Change Requests (1:M), each producing at most one Booking Change (1:0..1). A Booking Change amends one Booking (M:1), reissues Tickets (1:M), and may produce Refunds (1:M). A Booking receives Cancellations (1:M), and so does a Booking Item (1:M). A Cancellation may produce Refunds (1:M).

Lifecycles:

- Booking Change: Priced → Accepted → Applied. Exceptions: Expired; Declined; Failed.

Rules:

- Voluntary changes are priced from unused value (fare difference, change fee, residual value); involuntary ones carry no charge; prior versions are kept.
- Refund amounts are explainable from unused value, conditions, penalties, refundable taxes, and prior refunds.

Events: Booking Change Priced, Accepted, Applied, or Failed.

Use cases: [Handle Voluntary Change](../model/subjects/travel/use-cases/handle-voluntary-change.md); [Cancel and Refund Booking](../model/subjects/travel/use-cases/cancel-and-refund-booking.md).

Questions:

1. How are voluntary changes priced? **Default:** from the unused value of the ticket: fare difference plus tax difference plus the old fare's change fee, with residual value refunded, held as EMD credit, or forfeited per the conditions — never by repricing from today's fare alone.

### Disruption and Reaccommodation

Responds to a schedule change published in advance or an operational irregularity on the day. Offers each affected Traveler a replacement at no charge, assesses the compensation and care owed, and in Enterprise locates and supports Travelers caught in an emergency.

Business functions: Manage Service Follow-up.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Disruption | Standard | A schedule change published in advance, or an operational irregularity on the day (delay, cancellation, misconnection, denied boarding); its kind and cause decide each Traveler's options and compensation. | [Disruption](../model/subjects/travel/disruption/disruption.md) |
| Reaccommodation | Standard | The replacement flight, hotel, or car offered at no charge; once accepted it produces an involuntary Booking Change and revalidated or reissued tickets. | [Reaccommodation](../model/subjects/travel/disruption/reaccommodation.md) |
| Traveler Compensation | Standard | Statutory or goodwill compensation and care owed to a disrupted Traveler (for example EUR 250, 400, or 600 under EU Regulation 261/2004 by flight distance); it is assessed per Traveler and paid once. | [Traveler Compensation](../model/subjects/travel/disruption/traveler-compensation.md) |
| Duty of Care Case | Enterprise | A corporate or tour operator's case to locate and support Travelers caught in an emergency or long disruption; it stays open until each Traveler is confirmed safe. | [Duty of Care Case](../model/subjects/travel/disruption/duty-of-care-case.md) |

Relationships: a Disruption affects Service Instances (M:M), may produce Reaccommodations (1:M) and Duty of Care Cases (1:M), and gives rise to Traveler Compensation (1:M). A Reaccommodation produces at most one Booking Change (1:0..1). Traveler Compensation is owed to one Traveler (M:1).

Lifecycles:

- Disruption: Detected → Assessed → Travelers Notified → Resolved → Closed. Exception: Escalated.
- Reaccommodation: Proposed → Accepted → Applied. Exceptions: Declined; Superseded.
- Traveler Compensation: Assessed → Offered → Accepted → Paid. Exceptions: Not Eligible; Claimed; Declined.

Rules:

- Disruption handling distinguishes schedule change from operational irregularity, and Supplier-caused from extraordinary circumstances; every affected Traveler is resolved.
- Statutory compensation and care are assessed per Traveler and paid once.

Events: Service Delayed, Cancelled, Diverted, or Oversold; Connection Missed. Reaccommodation Proposed, Accepted, or Declined. Compensation Assessed, Offered, Paid, or Refused. Duty of Care Case Opened or Closed.

Use cases: [Handle Schedule Change or Disruption](../model/subjects/travel/use-cases/handle-schedule-change-or-disruption.md).

Questions:

1. Which connections are protected, and who owns reaccommodation? **Default:** connections on one Ticket are protected and the validating or operating carrier reaccommodates; self-transfers across separate tickets are unprotected unless the seller sells disruption protection.
2. How are schedule changes and operational disruptions handled? **Default:** as separate Disruption kinds: minor schedule changes (under 60 minutes, connections still legal) accepted and notified; larger ones offered for choice; operational disruptions reaccommodated immediately with compensation and care assessed per Traveler.
3. Which passenger-rights regimes apply, and is compensation paid by the seller or claimed from the carrier? **Default:** apply EU Regulation 261/2004 (and its UK equivalent) to flights departing the EU or UK and to EU or UK carriers arriving there, plus the US denied-boarding rule; a carrier pays; an agency records the entitlement and supports the Traveler's claim.

### Corporate Travel

Serves a company's travelers under its account: negotiated fares and rates, a travel policy, and approval of bookings that fall outside it before they are ticketed.

Business functions: Manage Party Relationships.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Corporate Account | Enterprise | A company's account with negotiated fares and rates, a travel policy, approvers, and billing arrangements; it decides which offers its travelers may see and whether a booking needs approval. | [Customer Account](../model/subjects/party/customer-account/customer-account.md) (as Corporate Account) |
| Approval | Enterprise | A corporate approver's acceptance of a booking outside travel policy before it is ticketed; an unapproved hold is cancelled at the ticketing time limit like any other. | [Approval](../model/subjects/case/decision/approval.md) |

Candidate use cases: Approve Out-of-Policy Booking.

Questions:

1. Are corporate policy, approval, duty of care, or traveler tracking required? **Default:** only for corporate travel: travel policy checked at booking, approval before ticketing for out-of-policy bookings, and the Itinerary as the source for traveler tracking.

### Distribution and Settlement

Sells and issues documents on suppliers' behalf under agreements, earns commission or adds markup, and settles sales, refunds, and commission with suppliers for each period.

Business functions: Manage Party Relationships; Collect and Disburse Payments.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Agency | Enterprise | A distributor accredited to sell and issue documents on a supplier's behalf, identified by its accreditation number; it owns the Bookings it creates and reports its ticket sales for settlement. | [Party Role](../model/subjects/party/party/party-role.md) (as Agency) |
| Supplier Agreement | Enterprise | The contract between a distributor or corporate customer and a Supplier: negotiated fares and rates, allotments, commission, and payment terms. | [Agreement](../model/subjects/agreement/agreement/agreement.md) (as Supplier Agreement) |
| Distribution Agreement | Enterprise | The terms under which an agency may sell and issue a supplier's documents, including the right to ticket, the commission, and the settlement plan used. | [Agreement](../model/subjects/agreement/agreement/agreement.md) (as Distribution Agreement) |
| Commission or Markup | Enterprise | The agency's commission on the supplier's fare or rate, or the markup it adds to a net fare; both are recorded per document so settlement and refunds reverse them correctly. | [Commission](../model/subjects/finance/invoice/commission.md) (as Commission or Markup) |
| Supplier Settlement | Enterprise | The periodic settlement of agency sales, refunds, and commission with carriers through their settlement plans, and the hotel and car payments against vouchers or virtual cards; it must reconcile to every document issued, exchanged, refunded, and voided in the period. | [Settlement](../model/subjects/finance/payment/settlement.md) (as Supplier Settlement) |

Rules:

- Supplier settlement, commission, markup, payment, exchange, void, and refund amounts reconcile to the documents they came from.

Events: Supplier Settlement Completed.

Candidate use cases: Reconcile Supplier Settlement.

Questions:

1. How are supplier settlement and financial reconciliation performed? **Default:** reconcile every Ticket, EMD, exchange, refund, and void to the carrier settlement for the period, and every hotel and car payment to its Booking Item and Voucher; differences become reconciliation exceptions.
2. Which operational, customer, financial, and sustainability measures are required? **Default:** bookings, tickets issued, revenue and commission by Supplier, refund and change volumes, disruption counts and compensation paid; add emissions per Segment only when a corporate customer asks for it.

## First slice

The use cases of the main path, owned by the [Travel subject](../model/subjects/travel/use-cases/README.md):

1. Shop and Book Offer ([Shopping, Offers and Pricing](#shopping-offers-and-pricing), [Itinerary and Booking](#itinerary-and-booking))
2. Issue Ticket and EMD ([Ticketing and Travel Documents](#ticketing-and-travel-documents))
3. Handle Voluntary Change ([Changes, Cancellations and Refunds](#changes-cancellations-and-refunds))
4. Handle Schedule Change or Disruption ([Disruption and Reaccommodation](#disruption-and-reaccommodation))
5. Cancel and Refund Booking ([Changes, Cancellations and Refunds](#changes-cancellations-and-refunds))

## Modeling guidance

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

- **Itinerary Equals Booking.** An Itinerary organizes travel intent and sequence; a Booking records accepted commercial commitments and servicing references.
- **Offer Equals Reservation Equals Ticket.** An Offer proposes; a Reservation holds; a Booking confirms; a Ticket proves entitlement.
- **Ticket Equals Booking.** A Booking can exist unticketed until its time limit; one Booking has one Ticket per Traveler; an exchange creates a new Ticket while the Booking keeps its record locator.
- **Traveler Equals Customer Equals Payer.** The traveler may be a child, employee, guest, or beneficiary while another Party arranges and pays.
- **One Booking, One Supplier, One Traveler.** This fails for families, groups, packages, corporate travel, connections, and marketplaces.
- **Current Schedule Reconstructs History.** Schedules and supplier content change. Historical Bookings require accepted snapshots and source references.
- **Repricing a Change from Today's Fare.** A voluntary change is priced from the unused value of the old ticket and its conditions; ignoring residual value overcharges or undercharges.
- **Cancellation Equals Refund.** Cancellation terminates service; refund determines recoverable value and payment. Either may occur without the other.
- **Booking Status as Everything.** Booking commercial status, Booking Item supplier status, Segment status, coupon status, Traveler check-in status, payment, change, refund, and disruption are independent; a single status chain such as "Confirmed → Ticketed → In Travel" cannot represent a partly ticketed, partly flown, partly refunded Booking.
- **Availability as a Status.** Availability is derived from capacity, sales, and holds per class on a Service Instance; it is not a state of the Service Instance or of an Inventory Allotment.

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named.

| Concept | Capability | What it is | Specializes |
|---|---|---|---|
| Travel Policy | Corporate Travel | A corporate customer's rules for its travelers (cabin by flight duration, lowest logical fare within a window, hotel rate caps by city, advance booking), as Agreement Terms of the Corporate Account's agreement. | [Agreement Term](../model/subjects/agreement/agreement/agreement-term.md) |
| Package and Package Component | Services, Schedules and Availability | A combination of travel services sold at one price (a flight plus hotel holiday); package-travel law gives the organizer responsibility for every component. | [Offering](../model/subjects/product/offering/offering.md) and [Product Component](../model/subjects/product/product/product-component.md) |
| Currency Conversion | Shopping, Offers and Pricing | The rate and source used to convert a fare or rate into the selling currency; air fares use the published conversion rates of the fare construction. | [Price Component](../model/subjects/product/offering/price-component.md) detail |
| Loyalty Account and Loyalty Transaction | Travelers and Customers | A member's account in a Supplier's program with accrual and redemption; a distributor needs only the member number on the Traveler Assignment. | [Customer Account](../model/subjects/party/customer-account/customer-account.md) and [Charge](../model/subjects/finance/invoice/charge.md) respectively |
| Interline Agreement | Distribution and Settlement | The agreement between carriers to accept each other's tickets and transfer coupons; the model checks it at ticket issue and reaccommodation. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |
| Disruption Protection | Disruption and Reaccommodation | A seller's guarantee or insurance that covers self-transfer misconnections or trip cancellation. | [Offering](../model/subjects/product/offering/offering.md) |
| Married Segment Group | Itinerary and Booking | Segments sold together under one origin-and-destination availability, recorded on Segment as its Married Segment Group. | Recorded on [Segment](../model/subjects/travel/traveler/segment.md) |
