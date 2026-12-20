---
type: use-case
title: "Invoice Rental Charges"
description: "Rate each rental line's period from its on-rent record, usage, and rates, raise the one-time charges, and invoice them with their evidence."
tags: [crane-rental, canonical-model, use-case]
---

# Invoice Rental Charges

## Goal

Bill the customer, for each billing period, exactly what the agreement and the evidence support: rent per line with minimums and capping, overtime and standby, travel, mobilization, assembly, dismantle, fuel, damage, and damage waiver, each traced to its rate and evidence and never billed twice.

## Actors

Billing Clerk (primary); Rental Coordinator; Customer.

## Trigger

A billing period ends (weekly, or the 28-day cycle from on-rent), or a line goes off rent.

## Preconditions

Lines have on-rent records; usage records and time tickets for the period are recorded.

## Input

Rental lines and their Rental Rates; on-rent, suspension, and off-rent records; verified usage records; approved timesheets; transport movements and setup activities; return inspection and damage reports.

## Context

Billing. Most invoice disputes in crane rental are about hours, standby, minimums, and damage, so every amount carries its evidence.

## Flow

1. For each line, take the chargeable time in the period: from on-rent (or the last Billed Through) to the period end or off-rent, less suspended breakdown time (Rental Agreement Line rules 3–6).
2. Rate the time with the line's rates: hourly with the minimum call for operated rental; day, week, and 4-week with capping for bare rental ([Rental Rate](../agreement/rental-rate.md#integrity-rules) rules 2 and 4).
3. Add overtime for usage beyond the included hours from verified meter readings or approved timesheets (Rental Rate rule 3), and standby where it was caused by the customer, site, or weather (Rental Rate rule 5).
4. Raise each amount as a Charge Event traced to its line, rate version and evidence — [Charge.raise](../../finance/invoice/charge.md#operations) ([Charge](../../finance/invoice/charge.md#integrity-rules) rules 1–2). Add one-time charges once each, with the transport movement, setup activity, or permit that evidences them (Rental Rate rule 6), and the damage waiver for lines without a valid certificate of insurance (Rental Rate rule 7).
5. Record the line as billed through the period end — [Rental Agreement Line.bill-period](../agreement/rental-agreement-line.md#operations). Enforces [Rental Agreement Line](../agreement/rental-agreement-line.md#integrity-rules) rule 9.
6. Draft and issue the invoice with one [Invoice Line](../../finance/invoice/invoice-line.md) per line and charge type, the customer's purchase order, and the signed tickets attached — [Invoice.draft](../../finance/invoice/invoice.md#operations); [Invoice.issue](../../finance/invoice/invoice.md#operations); the charges become billed — [Charge.bill](../../finance/invoice/charge.md#operations). Enforces [Invoice](../../finance/invoice/invoice.md#integrity-rules) rules 2–3.
7. When every line is closed and finally billed, complete the agreement — [Rental Agreement.complete](../agreement/rental-agreement.md#operations).

## Alternatives / Conditions

1. **Usage without evidence** (step 3): the hours are not billed as overtime until a reading or signed ticket is verified (Usage Record rule 2).
2. **Period already billed** (step 5): refused; a correction is a credit and re-bill, never an edit of the invoice — [Invoice.credit](../../finance/invoice/invoice.md#operations); [Invoice.rebill](../../finance/invoice/invoice.md#operations) (Invoice rules 1 and 4).
3. **Rate amended during the period** (step 2): each part of the period is rated with the rate version in force on its dates ([Agreement Term](../agreement/agreement-term.md#integrity-rules) rule 3).
4. **Cross-hired line** (step 1): the customer is billed on the hire-out line's rates; the supplier's invoice for the hire-in line is matched against the same on-rent and off-rent dates.
5. **Customer disputes the invoice**: a dispute is opened for the disputed lines only — [Dispute.open](../../case/case/dispute.md#operations); collection of the undisputed remainder continues ([Dispute](../../case/case/dispute.md#integrity-rules) rule 2). An upheld dispute is settled by a credit (Dispute rule 3).
6. **Agreement cancelled before on-rent**: only the cancellation charge the terms provide is invoiced ([Rental Agreement](../agreement/rental-agreement.md#integrity-rules) rule 7) — [Rental Agreement.cancel](../agreement/rental-agreement.md#operations).

## Outcome

An invoice for the period whose every line traces to its rate and evidence, or a held charge awaiting evidence.

## Output

Invoice and invoice lines; Billed Through advanced on each line; disputes where raised.

## Postconditions

No period of any line is billed twice; a completed agreement has every line closed and billed.

## Related Use Cases

Follows [Record On-Rent and Off-Rent](record-on-rent-and-off-rent.md).

## Invoked Entity Operations

[Rental Agreement Line.bill-period](../agreement/rental-agreement-line.md#operations); [Rental Agreement.complete](../agreement/rental-agreement.md#operations); [Rental Agreement.cancel](../agreement/rental-agreement.md#operations); [Dispute.open](../../case/case/dispute.md#operations); [Charge.raise](../../finance/invoice/charge.md#operations); [Invoice.draft](../../finance/invoice/invoice.md#operations); [Invoice.issue](../../finance/invoice/invoice.md#operations); [Charge.bill](../../finance/invoice/charge.md#operations); [Invoice.credit](../../finance/invoice/invoice.md#operations); [Invoice.rebill](../../finance/invoice/invoice.md#operations)

## Role definitions

- [Customer](../../../../industry-patterns/behavior/crane-rental.md#actors-and-roles)
