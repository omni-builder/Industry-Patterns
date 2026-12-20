---
type: use-case
title: "Bill Engagement"
description: "Produce a professional-services invoice for a billing period from approved time and expenses, fixed-fee installments, accepted milestones, or retainer drawdown, as the Engagement's contract type says."
tags: [professional-services, canonical-model, use-case]
---

# Bill Engagement

## Goal

Invoice the Client exactly what the Engagement allows for the period, explained line by line, with write-downs approved and realization known.

## Actors

Project accountant or billing specialist; Engagement Manager (reviews the draft bill); Engagement Partner (approves write-downs above threshold).

## Trigger

The billing date of the Engagement's billing frequency, a milestone becoming billable, or the Engagement's completion.

## Preconditions

The Engagement is Active or Completed and not Suspended; the period's timesheets are approved.

## Input

Approved, unbilled billable Time Entries and Expenses (unbilled work in progress); the billing schedule and milestones; accepted Deliverables; retainer balance.

## Context

Billing and Revenue. Time and expenses become Billing Events, Billing Events become Invoice Lines; the standard value of each entry is kept beside what is billed.

## Flow

1. The billable amounts for the period are gathered according to the contract type ([Engagement.bill](../agreement/engagement.md#operations)):
   - time and materials: approved billable hours at the rate applied at approval, plus billable expenses under the expense policy;
   - capped: the same, up to the Not-to-Exceed Amount;
   - fixed fee: the installments due;
   - milestone: the milestones whose Deliverable is accepted or whose date is reached ([Deliverable.accept](../../work/project/deliverable.md#operations));
   - periodic retainer: the period fee plus hours over the allowance.
2. The Engagement Manager reviews the draft bill, edits narratives, and proposes write-downs, write-ups, or holds ([Write-down or Write-up.request](../../finance/invoice/adjustment.md#operations)); write-downs above 10% of the bill's standard value go to the Engagement Partner for approval with a reason ([Write-down or Write-up.approve](../../finance/invoice/adjustment.md#operations); [Adjustment](../../finance/invoice/adjustment.md#integrity-rules) rules 1 and 3).
3. An advance retainer balance is applied first ([Engagement.draw-down-retainer](../agreement/engagement.md#operations)).
4. The invoice is issued ([Invoice.issue](../../finance/invoice/invoice.md#operations); [Invoice](../../finance/invoice/invoice.md#integrity-rules) rules 2–3); the billed Time Entries and Expenses move to Billed or Written Off, and held items stay unbilled work in progress.
5. Revenue and billing are compared for the period (see [Recognize Engagement Revenue](recognize-engagement-revenue.md)).

## Alternatives / Conditions

1. **Cap reached**: billing stops at the cap; the remainder is held for a Change Order or written down (Engagement rule 3).
2. **Milestone Deliverable rejected**: the milestone stays unbilled until a revised version is accepted, or deemed accepted after the acceptance period ([Deliverable.deem-accepted](../../work/project/deliverable.md#operations)).
3. **Expense without a receipt above the threshold**: not billed until the receipt is provided, or written off (Engagement rule 8).
4. **Correction after billing**: an entry billed in error is credited and reversed, then re-recorded and rebilled ([Time Entry.reverse](../../workforce/time-entry/time-entry.md#operations), [Time Entry.transfer](../../workforce/time-entry/time-entry.md#operations); Time Entry rule 6).
5. **Final bill at completion**: remaining retainer applied or refunded; any unbilled work in progress billed or written off, so the Engagement can close ([Engagement.complete](../agreement/engagement.md#operations), [Engagement.close](../agreement/engagement.md#operations)).
6. **Engagement suspended**: no invoice is produced; time continues to be approved and held.

## Outcome

An issued invoice whose lines trace to Billing Events, and unbilled work in progress reduced by what was billed or written off.

## Output

Invoice; write-down and write-up Adjustments with reasons; realization for the period.

## Postconditions

Billed entries cannot be billed again; standard and billed values are both kept.

## Business rules enforced

[Engagement](../agreement/engagement.md#integrity-rules) rules 3–9, 13; [Deliverable](../../work/project/deliverable.md#integrity-rules) rules 1, 3; [Time Entry](../../workforce/time-entry/time-entry.md#integrity-rules) rules 5, 6.

## Related Use Cases

[Submit and Approve Timesheet](../../workforce/use-cases/submit-and-approve-timesheet.md); [Recognize Engagement Revenue](recognize-engagement-revenue.md).

## Invoked Entity Operations

[Write-down or Write-up.request](../../finance/invoice/adjustment.md#operations); [Write-down or Write-up.approve](../../finance/invoice/adjustment.md#operations); [Invoice.issue](../../finance/invoice/invoice.md#operations)
