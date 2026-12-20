---
type: use-case
title: "Build and Accept Rental Quote"
description: "Price a qualified lift request from the rate card, issue the quote, and turn the accepted quote into an executed Rental Agreement with its rental lines."
tags: [crane-rental, canonical-model, use-case]
---

# Build and Accept Rental Quote

## Goal

Give the customer a price it can accept for the right crane, with the assumptions and responsibilities stated, and, on acceptance, fix those rates and responsibilities in an executed Rental Agreement with one rental line per crane or support unit.

## Actors

Sales Representative (primary); Lift Planner; Customer; Credit Controller.

## Trigger

A Lift Request is Qualified.

## Preconditions

The request has a site, dates, service model, loads, and derived resource requirements; a site survey has been accepted where one was needed.

## Input

Lift Request; Site Survey; [Rate Card](../../product/offering/price-list.md) for the branch and crane class; customer account and any master agreement.

## Context

Commercial. The quote is a proposal; the Rental Agreement is what fixes the rates, the off-hire terms, and who is responsible for lift planning, rigging, ground, and permits.

## Flow

1. Draft the quote from the qualified Lift Request — [Quote.draft](../../request/quote/quote.md#operations) — selecting the crane class and configuration that can make the lifts at the stated radius with margin, from the manufacturer's charts for the model; record the capacity basis as the quote's configuration assumption.
2. Price each [Quote Line](../../request/quote/quote-line.md) from the rate card — [Quote.price](../../request/quote/quote.md#operations): time rental with its basis and minimum, operator labor and overtime, travel, mobilization and demobilization, assembly and dismantle, permits and escorts, and the damage waiver for bare rental. A discount or rate outside the preparer's authority is approved before issue ([Quote](../../request/quote/quote.md#integrity-rules) rule 5).
3. State assumptions (ground bearing, access, working hours, weather days) and exclusions, and the responsibility split for the service model; issue the quote with its expiry date — [Quote.issue](../../request/quote/quote.md#operations). Extend the tentative crane hold to that date ([Reserve Crane and Crew](../../scheduling/use-cases/reserve-crane-and-crew.md)).
4. On acceptance (signed quote or customer purchase order referencing it, by a person authorized to commit the customer, on or before the expiry date) — [Quote.accept](../../request/quote/quote.md#operations) ([Quote](../../request/quote/quote.md#integrity-rules) rules 3 and 6) — draft the Rental Agreement from the accepted quote version — [Rental Agreement.draft](../agreement/rental-agreement.md#operations).
5. Copy each time-rental quote line into a rental line with its Rental Rates — [Rental Agreement Line.book](../agreement/rental-agreement-line.md#operations). Enforces [Rental Rate](../agreement/rental-rate.md#integrity-rules) rule 1 and [Rental Agreement](../agreement/rental-agreement.md#integrity-rules) rule 2.
6. Assign each responsibility for operated rental or managed lift (lift planning, rigging, signal person, ground, permits, traffic control) to a named party (Rental Agreement rule 5).
7. Execute the agreement — [Rental Agreement.execute](../agreement/rental-agreement.md#operations). Enforces [Agreement](../agreement/agreement.md#integrity-rules) rule 2 and [Agreement Role](../agreement/agreement-role.md#integrity-rules) rule 3.
8. Confirm the crane reservation against the executed agreement — [Reservation.confirm](../../scheduling/reservation/reservation.md#operations).

## Alternatives / Conditions

1. **Customer asks for a change before accepting** (step 3): a new quote version is issued — [Quote.revise](../../request/quote/quote.md#operations); the earlier version stays as it was ([Quote](../../request/quote/quote.md#integrity-rules) rule 1).
2. **Quote expires** (step 3): [Quote.expire](../../request/quote/quote.md#operations); the tentative hold lapses; acceptance after expiry needs a re-priced quote.
3. **Master agreement exists** (step 4): its negotiated rates replace rate-card rates and its insurance and liability terms apply; the Rental Agreement references it.
4. **Unassigned responsibility** (step 6): execution is refused (Rental Agreement rule 5) until the customer confirms who prepares ground, plans the lift, or obtains permits.
5. **Credit limit exceeded by the estimated value** (step 7): the agreement may be executed, but no line goes on rent until a credit authority overrides or a deposit is received (Rental Agreement rule 6).
6. **Customer rejects the quote**: the quote is closed as rejected with a reason — [Quote.reject](../../request/quote/quote.md#operations) — and the tentative hold is cancelled — [Reservation.cancel](../../scheduling/reservation/reservation.md#operations).

## Outcome

An executed Rental Agreement with booked rental lines and confirmed reservations, or a rejected or expired quote.

## Output

Issued quote version; executed Rental Agreement; rental lines with Rental Rates; confirmed reservation.

## Postconditions

Rates on the agreement no longer follow rate-card changes; the accepted quote version is the record of what the customer accepted.

## Related Use Cases

Follows [Submit Lift Request](../../scheduling/use-cases/submit-lift-request.md); followed by [Reserve Crane and Crew](../../scheduling/use-cases/reserve-crane-and-crew.md) and [Approve Lift Plan](../../document/use-cases/approve-lift-plan.md).

## Invoked Entity Operations

[Rental Agreement.draft](../agreement/rental-agreement.md#operations); [Rental Agreement Line.book](../agreement/rental-agreement-line.md#operations); [Rental Agreement.execute](../agreement/rental-agreement.md#operations); [Reservation.confirm](../../scheduling/reservation/reservation.md#operations); [Reservation.cancel](../../scheduling/reservation/reservation.md#operations); [Quote.draft](../../request/quote/quote.md#operations); [Quote.price](../../request/quote/quote.md#operations); [Quote.issue](../../request/quote/quote.md#operations); [Quote.accept](../../request/quote/quote.md#operations); [Quote.revise](../../request/quote/quote.md#operations); [Quote.expire](../../request/quote/quote.md#operations); [Quote.reject](../../request/quote/quote.md#operations)

## Role definitions

- [Sales Representative, Lift Planner, Customer](../../../../industry-patterns/behavior/crane-rental.md#actors-and-roles)
