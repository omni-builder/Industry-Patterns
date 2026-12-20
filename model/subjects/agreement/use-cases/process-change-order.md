---
type: use-case
title: "Process Change Order"
description: "Amend a professional-services Engagement's scope, fee, cap, rates, or dates through an approved Change Order, with the budget, staffing, and billing effects it states."
tags: [professional-services, canonical-model, use-case]
---

# Process Change Order

## Goal

Change what the Client has bought (scope, fee, cap, rates, or dates) only with the Client's agreement, and carry the change into the budget, staffing, billing, and revenue from its effective date.

## Actors

Engagement Manager; Engagement Partner; Client signatory; Project Manager.

## Trigger

The Client asks for more or different work, a cap is close to being reached, or the firm finds the scope cannot be delivered within the agreed fee.

## Preconditions

The Engagement is Contracted or Active.

## Input

The [Change Order](../../request/order/change-request.md): scope added or removed, fee or cap change, rate change, new dates, effective date, and its effect on billing milestones.

## Context

Engagement and Project Setup. A Change Order is the only way to change an Engagement's commercial terms.

## Flow

1. The Engagement Manager prepares the Change Order with its fee, hours, schedule, and rate effects and the budget revision it needs.
2. The Engagement Partner approves it internally, and the Client signs it.
3. The Engagement is amended to a new version effective from the stated date ([Engagement.amend](../agreement/engagement.md#operations)); billing milestones are added, changed, or removed with it.
4. The Project Budget is revised to match and approved as the new baseline ([Project Budget.revise](../../work/project/project-budget.md#operations), [Project Budget.approve](../../work/project/project-budget.md#operations)).
5. Deliverables removed from scope are cancelled ([Deliverable.cancel](../../work/project/deliverable.md#operations)); new staffing needs are raised and released ones freed ([Staffing Request.open](../../workforce/staffing-request/staffing-request.md#operations), [Staffing Request.release](../../workforce/staffing-request/staffing-request.md#operations)).
6. For a fixed-fee Engagement, the estimate at completion is reforecast and revenue recognized is updated for the change in contract value ([Project Budget.reforecast](../../work/project/project-budget.md#operations), [Engagement.recognize-revenue](../agreement/engagement.md#operations)).

## Alternatives / Conditions

1. **The Client does not sign**: nothing changes; work beyond the existing scope or cap stays unbilled and the Engagement Manager decides whether to stop work or write the overrun down (Engagement rule 3).
2. **Rate change**: applies to time with work dates from the effective date; time already approved keeps its applied rate (Engagement rule 2).
3. **Retroactive price change agreed**: amounts already billed are corrected by an Adjustment on the next invoice, never by changing the invoice already issued (Engagement rule 14).
4. **Change reduces a fixed fee below revenue already recognized**: the excess is reversed in the period of the change.

## Outcome

A new Engagement version, a revised budget baseline, and staffing and milestones that match it.

## Output

Signed Change Order; Engagement version number; revised budget.

## Postconditions

Billing and revenue from the effective date follow the new version; earlier versions remain on record.

## Business rules enforced

[Engagement](../agreement/engagement.md#integrity-rules) rules 2–4, 14; [Project Budget](../../work/project/project-budget.md#integrity-rules) rules 1, 3; [Deliverable](../../work/project/deliverable.md#integrity-rules) rule 5.

## Related Use Cases

[Set Up Engagement](set-up-engagement.md); [Bill Engagement](bill-engagement.md); [Recognize Engagement Revenue](recognize-engagement-revenue.md).
