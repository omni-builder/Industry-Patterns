---
type: use-case
title: "Recognize Engagement Revenue"
description: "Recognize a period's revenue on each professional-services Engagement by its method (as performed, input, output, or straight-line), and state the contract asset or liability against billing."
tags: [professional-services, canonical-model, use-case]
---

# Recognize Engagement Revenue

## Goal

State, for each Engagement and period, the revenue earned under ASC 606 (or IFRS 15) by the Engagement's recognition method, any expected loss, and the contract asset or contract liability against what was billed.

## Actors

Project accountant; Engagement Manager (provides the estimate to complete); Controller (reviews and approves the period).

## Trigger

Accounting period end.

## Preconditions

The period's time and expenses are approved; the period's invoices are issued; each Active fixed-fee Project has a current estimate to complete.

## Input

Cost and hours incurred to date; estimate to complete; contract value by Engagement version; accepted milestones; billing to date; retainer received.

## Context

Billing and Revenue. Revenue follows performance, billing follows the contract; their difference is reported, not forced to zero.

## Flow

1. Each Project Manager reforecasts the estimate to complete ([Project Budget.reforecast](../../work/project/project-budget.md#operations)).
2. Revenue to date is calculated by the Engagement's method ([Engagement.recognize-revenue](../agreement/engagement.md#operations)), for each of its Performance Obligations ([Performance Obligation.measure-progress](../../accounting/performance-obligation/performance-obligation.md#operations), [Performance Obligation.recognize-revenue](../../accounting/performance-obligation/performance-obligation.md#operations); [Performance Obligation](../../accounting/performance-obligation/performance-obligation.md#integrity-rules) rule 3):
   - time and materials: the billable value of the work performed to date, billed or not;
   - fixed fee, input method: contract value × (cost incurred to date ÷ estimated total cost at completion);
   - output method: the value of milestones whose Deliverables are accepted;
   - periodic retainer: the fee spread evenly over the period.
3. The period's revenue is revenue to date less revenue recognized in earlier periods.
4. If the estimated total cost at completion of a fixed-fee Engagement exceeds its contract value, the whole expected loss is recognized now.
5. Revenue to date is compared with billing to date (including retainer received): the excess of revenue is the contract asset, the excess of billing the contract liability, stated as one net [Contract Balance](../../accounting/performance-obligation/contract-balance.md#integrity-rules) per Engagement (rules 1–2).
6. The Controller reviews the movements, especially large changes in estimates, and approves the period's results for posting.

## Alternatives / Conditions

1. **No current estimate to complete for a fixed-fee Project**: its revenue is not updated for the period and the Project is reported to the Controller (Project Budget rule 4).
2. **Change Order in the period**: revenue uses the new contract value from its effective date; the cumulative effect of the change in estimate is recognized in this period.
3. **Engagement suspended**: revenue is recognized only for work performed; an advance retainer stays a liability.
4. **Collectability in doubt**: revenue is held until the doubt is resolved, as accounting policy states.

## Outcome

Revenue for the period per Engagement, expected losses recognized, and contract asset or liability balances stated.

## Output

Revenue schedule by Engagement; contract asset and liability balances; backlog (contract value not yet recognized).

## Postconditions

Revenue to date never exceeds contract value plus approved Change Orders, except time-and-materials revenue within its cap.

## Business rules enforced

[Engagement](../agreement/engagement.md#integrity-rules) rules 6, 10–12; [Project Budget](../../work/project/project-budget.md#integrity-rules) rules 4, 5.

## Related Use Cases

[Bill Engagement](bill-engagement.md); [Process Change Order](process-change-order.md).
