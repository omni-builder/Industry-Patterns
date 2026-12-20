---
type: use-case
title: "Change Reserve"
description: "Establish or change the reserve of a claim exposure for a cost category, within authority and with a reason."
tags: [insurance, canonical-model, use-case]
---

# Change Reserve

## Goal

Keep each exposure's reserve equal to the best estimate of what is still to be paid, per cost category, with every change reasoned, within authority and booked in the right accounting period.

## Actors

Claim Adjuster (primary); Claims Supervisor (approver).

## Trigger

An exposure is opened; new information arrives (an estimate, a medical report, a demand, a suit); a settlement is accepted; or the business's periodic reserve review falls due (commonly every 30 to 90 days on open exposures).

## Preconditions

The exposure is open, or is being reopened.

## Input

Exposure; cost category (loss; defense and cost containment; adjusting and other); new outstanding amount; reason; rationale for large changes.

## Context

Claims financials. Case reserves feed incurred losses, loss ratios, reinsurance notices and statutory loss development, so their history matters as much as their current amount.

## Flow

1. Select the exposure and cost category; if no reserve exists for it, establish one — [Reserve.establish](../loss-event/reserve.md#operations) ([Reserve](../loss-event/reserve.md#integrity-rules) rule 1).
2. Enter the new outstanding amount with its reason, and a rationale if the change exceeds the business's threshold — [Reserve.change](../loss-event/reserve.md#operations) (Reserve rule 6). The resulting outstanding may not be negative ([Reserve Transaction](../loss-event/reserve-transaction.md#integrity-rules) rule 1).
3. Check the exposure's resulting incurred for the cost category against the adjuster's reserve authority — [Authority Limit.check](../loss-event/authority-limit.md#operations) (Reserve rule 5; [Authority Limit](../loss-event/authority-limit.md#integrity-rules) rule 2).
4. Record the Reserve Transaction — [Reserve Transaction.record](../loss-event/reserve-transaction.md#operations). Within authority it is approved at once; above it, it is Pending Approval and the reserve is unchanged.
5. The approver, whose limit covers the change and who did not enter it, approves or rejects it — [Reserve Transaction.approve](../loss-event/reserve-transaction.md#operations), [Reserve Transaction.reject](../loss-event/reserve-transaction.md#operations) (Reserve Transaction rule 5).
6. The approved change is booked in the open accounting period with the exposure's accident year and annual statement line (Reserve Transaction rule 3; Reserve rule 8).

## Alternatives / Conditions

1. **Exposure closed** (step 1): the exposure and its reserve are reopened — [Claim Exposure.reopen](../loss-event/claim-exposure.md#operations), [Reserve.reopen](../loss-event/reserve.md#operations).
2. **Rejected** (step 5): the reserve is unchanged; the adjuster receives the reason and may enter a new change.
3. **Reinsurance reporting threshold reached** (step 6): the claim is notified to the reinsurer ([Reinsurance Claim](../reinsurance-contract/reinsurance-claim.md#integrity-rules) rule 1).
4. **Payment pending issue** (step 2): the reserve cannot be reduced below the pending payment, nor closed (Reserve rule 7).
5. **Entered in error after approval**: an opposite transaction corrects it — [Reserve Transaction.reverse](../loss-event/reserve-transaction.md#operations) (Reserve Transaction rule 2).

## Outcome

The reserve shows the new outstanding amount, or the change awaits approval.

## Output

Reserve Transaction with amount, reason, approver and accounting period; updated outstanding and incurred.

## Postconditions

Incurred = paid to date + outstanding for the exposure and cost category; the reserve history is complete.

## Related Use Cases

Invoked from [Open Claim](open-claim.md), [Determine Coverage](determine-coverage.md), [Approve Settlement](approve-settlement.md) and [Issue Claim Payment](issue-claim-payment.md).

## Invoked Entity Operations

[Reserve.establish](../loss-event/reserve.md#operations); [Reserve.change](../loss-event/reserve.md#operations); [Reserve.reopen](../loss-event/reserve.md#operations); [Authority Limit.check](../loss-event/authority-limit.md#operations); [Reserve Transaction.record](../loss-event/reserve-transaction.md#operations); [Reserve Transaction.approve](../loss-event/reserve-transaction.md#operations); [Reserve Transaction.reject](../loss-event/reserve-transaction.md#operations); [Reserve Transaction.reverse](../loss-event/reserve-transaction.md#operations)

## Role definitions

- [Claim Adjuster, Claims Supervisor](../../../../industry-patterns/behavior/insurance.md#insurance-roles)
