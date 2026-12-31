---
type: entity
title: "Change Request"
---

# Change Request

Subject: [Requests, Quotes, and Orders](../README.md).

Also known as: Change Order (Crane Rental), Change Request (Travel), Change Order (Professional Services).

## Definition and detail

A request to change the scope, schedule, items, parties, configuration, price, or responsibilities of an accepted Order, Booking, Agreement, or job, together with the decision on it and its consequences.

Logical attributes: Change Request Identifier; Change Type; Change Status; Requested Date; Requested By; Reason; Decision Date; Approved By; Scope Change; Price Change; Schedule Impact.

### In industries

- **Change Order** (Crane Rental): A governed change to the scope, schedule, equipment, configuration, personnel, assumptions, price, or responsibility of a crane Job or rental. Attributes: Change Order Identifier; Change Type; Change Status; Requested Date; Approved Date; Reason; Scope Change; Price Change; Schedule Impact; Approved By.

- **Change Request** (Travel): A request to modify Traveler, date, route, service, class, room, vehicle, ancillary, or another Booking condition. Attributes: Change Request Identifier; Change Type; Change Status; Requested At; Requested By; Reason; Affected Items; Desired Result.
- **Change Order** (Professional Services): A signed amendment to an Engagement's scope, fee, cap, rates, billing milestones, or dates, with its effective date; once approved by the Engagement Partner and signed by the Client it creates a new Engagement version and, where it changes what was sold, a revised Project Budget baseline. Amounts already billed are corrected only by Adjustment. Attributes: Change Order Identifier; Engagement; Change Type; Change Status; Requested Date; Effective Date; Fee Change; Cap Change; Rate Changes; Hours Change; Schedule Impact; Approved By; Client Signatory; Signed Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#change-orders) | Change Order |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#quotes-and-rental-agreements) | Change Order |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#changes-cancellations-and-refunds) | Change Request |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Booking](../../travel/booking/booking.md) | receives | Change Request | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Change Request | produces | [Booking Change](../../travel/booking/booking-change.md) | 1:0..1 | [travel](../../../../industry-patterns/travel.md) |
| [Engagement](../../agreement/agreement/engagement.md) | is amended by | Change Order | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
