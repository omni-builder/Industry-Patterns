---
type: use-case
title: "Record On-Rent and Off-Rent"
description: "Start rent on a rental line when the crane is delivered or dispatched, keep its usage, breakdowns, and exchanges, and stop rent when the customer calls it off."
tags: [crane-rental, canonical-model, use-case]
---

# Record On-Rent and Off-Rent

## Goal

Record, for each rental line, the exact periods for which the customer owes rent, with the evidence that supports them: when the crane went on rent, how many hours it worked or stood by, when rent was suspended for breakdown, when the unit was exchanged, and when it came off rent.

## Actors

Dispatcher or Rental Coordinator (primary); Driver; Crane Operator; Customer's site representative.

## Trigger

A crane is dispatched or delivered against a booked rental line; a usage reading or time ticket arrives; a breakdown is reported; the customer calls the crane off.

## Preconditions

The Rental Agreement is executed and the line has an assigned unit.

## Input

Delivery ticket with time and condition; hour-meter readings; operator time tickets; breakdown report; off-hire notice.

## Context

Rental administration. Rent follows the line, not the job's planned dates.

## Flow

1. Confirm the assigned unit has a current release for its configuration ([Release Equipment for Service](../../case/use-cases/release-equipment-for-service.md)) and, for bare rental, that the certificate of insurance or damage waiver and the operator confirmation are on file.
2. Put the line on rent at the actual delivery time (bare rental) or departure from the yard (operated, portal to portal), recording the hour meter — [Rental Agreement Line.put-on-rent](../agreement/rental-agreement-line.md#operations). Enforces [Rental Agreement Line](../agreement/rental-agreement-line.md#integrity-rules) rules 1–3 and [Rental Agreement](../agreement/rental-agreement.md#integrity-rules) rules 1, 3, 4, and 6. The first line on rent makes the agreement Active.
3. Record hour-meter readings (at least weekly on long rentals) and operator time tickets — [Usage Record.record](../../measurement/usage-record/usage-record.md#operations); verify them — [Usage Record.verify](../../measurement/usage-record/usage-record.md#operations). Enforces [Usage Record](../../measurement/usage-record/usage-record.md#integrity-rules) rules 1 and 2. Approve the operator's timesheet — [Timesheet.approve](../../workforce/time-entry/timesheet.md#operations).
4. When the customer gives off-hire notice, issue an off-hire reference and record the notice time — [Rental Agreement Line.call-off](../agreement/rental-agreement-line.md#operations). If the line is supplied by cross-hire, call off the hire-in line with the supplier the same day (Rental Agreement Line rule 8).
5. Take the line off rent at the notice time if the crane can be collected, otherwise when it can — [Rental Agreement Line.take-off-rent](../agreement/rental-agreement-line.md#operations). Enforces Rental Agreement Line rules 4 and 5. Release the crane's reservation — [Reservation.release](../../scheduling/reservation/reservation.md#operations).
6. On return to the yard, receive and inspect the crane and count its components — [Return.receive](../../fulfillment/return/return.md#operations), [Return.inspect](../../fulfillment/return/return.md#operations); record the closing hour meter and fuel level.
7. Close the line once the final rent, fuel, damage, and missing-component charges are raised — [Rental Agreement Line.close](../agreement/rental-agreement-line.md#operations).

## Alternatives / Conditions

1. **No current release, no insurance evidence, or credit hold** (step 2): put-on-rent is refused; the crane is not left on site for use.
2. **Breakdown not caused by the customer** (any time on rent): suspend rent from the reported time — [Rental Agreement Line.suspend-rent](../agreement/rental-agreement-line.md#operations) — and resume when repaired — [Rental Agreement Line.resume-rent](../agreement/rental-agreement-line.md#operations). Breakdown time is not charged (Rental Agreement Line rule 6).
3. **Unit exchanged** (any time on rent): the replacement must meet the same requirement and, for a planned lift, the Lift Plan — [Rental Agreement Line.exchange-unit](../agreement/rental-agreement-line.md#operations) (Rental Agreement Line rule 7). The withdrawn unit goes to maintenance.
4. **Crane not accessible for collection** (step 5): rent continues until it can be collected; the reason is recorded with the call-off.
5. **Called off before the minimum period** (step 5): the line is still charged its minimum (Rental Agreement Line rule 5).
6. **Meter reading lower than the previous one** (step 3): refused unless a meter replacement is recorded (Usage Record rule 1).
7. **Damage found on return** (step 6): a Damage Report is opened, compared with the delivery condition, and charged only on evidence and contractual basis.

## Outcome

Each line has its on-rent, suspension, exchange, call-off, and off-rent times and its verified usage; the agreement completes when every line is closed.

## Output

On-rent and off-rent records; off-hire reference; verified usage records; return inspection.

## Postconditions

The crane's availability reflects its return; billing can rate every period from recorded evidence.

## Related Use Cases

Follows [Release Equipment for Service](../../case/use-cases/release-equipment-for-service.md); followed by [Invoice Rental Charges](invoice-rental-charges.md).

## Invoked Entity Operations

[Rental Agreement Line.put-on-rent](../agreement/rental-agreement-line.md#operations); [Usage Record.record](../../measurement/usage-record/usage-record.md#operations); [Usage Record.verify](../../measurement/usage-record/usage-record.md#operations); [Timesheet.approve](../../workforce/time-entry/timesheet.md#operations); [Rental Agreement Line.call-off](../agreement/rental-agreement-line.md#operations); [Rental Agreement Line.take-off-rent](../agreement/rental-agreement-line.md#operations); [Reservation.release](../../scheduling/reservation/reservation.md#operations); [Return.receive](../../fulfillment/return/return.md#operations); [Return.inspect](../../fulfillment/return/return.md#operations); [Rental Agreement Line.close](../agreement/rental-agreement-line.md#operations); [Rental Agreement Line.suspend-rent](../agreement/rental-agreement-line.md#operations); [Rental Agreement Line.resume-rent](../agreement/rental-agreement-line.md#operations); [Rental Agreement Line.exchange-unit](../agreement/rental-agreement-line.md#operations)

## Role definitions

- [Dispatcher, Driver, Crane Operator, Customer](../../../../industry-patterns/behavior/crane-rental.md#actors-and-roles)
