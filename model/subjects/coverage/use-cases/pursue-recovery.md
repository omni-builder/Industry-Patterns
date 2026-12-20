---
type: use-case
title: "Pursue Recovery"
description: "Pursue salvage or subrogation on a paid exposure, apply the receipts, and return the insured's deductible share."
tags: [insurance, canonical-model, use-case]
---

# Pursue Recovery

## Goal

Recover what can be recovered on a paid exposure (from the responsible party, from the salvage) at a cost worth the result and before legal deadlines pass, credit it to the right exposure and cost category, and reimburse the insured's deductible as the jurisdiction requires.

## Actors

Recovery Specialist (primary); Claim Adjuster; the liable party or its insurer; the salvage buyer.

## Trigger

A payment is made on an exposure where another party may be at fault, or a total loss is paid on an insured object with salvage value.

## Preconditions

The exposure has payments; the recovery potential (liability evidence, salvage) is documented.

## Input

Exposure and payments; liable party, its insurer and claim number; liability percentage; the insured's deductible; the insured object and its title; policy and contract waivers.

## Context

Claims recovery. Recoveries reduce net incurred loss; they do not change what was owed to the claimant.

## Flow

1. Record the recovery potential, type and expected amount on the exposure — [Recovery.identify](../loss-event/recovery.md#operations).
2. **Subrogation**: confirm no waiver of subrogation applies and the liable party is not insured under the same policy ([Subrogation](../loss-event/subrogation.md#integrity-rules) rule 1); set the limitation date (rule 2); send the demand for amounts paid times the liable party's share, plus the insured's deductible — [Subrogation.send-demand](../loss-event/subrogation.md#operations) (rule 3).
3. **Subrogation disputed**: file with the inter-company arbitration forum — [Subrogation.file-arbitration](../loss-event/subrogation.md#operations) (rule 5) — or, where arbitration does not apply, refer for suit — [Subrogation.file-suit](../loss-event/subrogation.md#operations).
4. **Salvage**: obtain the title and lien releases — [Salvage.obtain-title](../loss-event/salvage.md#operations) ([Salvage](../loss-event/salvage.md#integrity-rules) rule 1); report the total loss for title branding (rule 2); assign the property for disposal — [Salvage.assign-for-disposal](../loss-event/salvage.md#operations); record the sale and costs — [Salvage.record-sale](../loss-event/salvage.md#operations) (rule 4).
5. Record each receipt against the exposure and cost category it reimburses — [Recovery.record-receipt](../loss-event/recovery.md#operations). It increases recovered to date and never erodes the reserve ([Recovery](../loss-event/recovery.md#integrity-rules) rules 1 and 3).
6. Compute the insured's deductible share under the jurisdiction's rule and pay it to the insured as a claim payment — [Claim Payment.approve](../../finance/payment/disbursement.md#operations); [Claim Payment.issue](../../finance/payment/disbursement.md#operations) (Recovery rule 2; Subrogation rule 4; [Disbursement](../../finance/payment/disbursement.md#integrity-rules) rule 1).
7. When reinsurance was recovered on the claim, share the recovery with the reinsurer in proportion ([Reinsurance Claim](../reinsurance-contract/reinsurance-claim.md#integrity-rules) rule 3), then close — [Recovery.close](../loss-event/recovery.md#operations).

## Alternatives / Conditions

1. **Liable party uninsured or uncollectable, or cost exceeds the expected recovery**: the recovery is abandoned with a reason — [Recovery.abandon](../loss-event/recovery.md#operations), with approval when the expected amount exceeds the specialist's authority (Recovery rule 4).
2. **Limitation date approaching** (step 2): within the set period before it, the matter is referred for suit or abandoned with approval (Subrogation rule 2).
3. **Owner keeps the salvage** (step 4): the settlement was reduced by the salvage value and no receipt is recorded (Salvage rule 3); the title is still branded.
4. **Partial liability** (step 2): the demand is limited to the liable party's percentage of the amounts paid (Subrogation rule 3).
5. **Receipt arrives on a closed claim** (step 5): the claim is reopened first — [Insurance Claim.reopen](../coverage/insurance-claim.md#operations) ([Insurance Claim](../coverage/insurance-claim.md#integrity-rules) rule 7).
6. **Collection counsel used** (step 5): the fee is recorded so that net recovered = gross recovered − fees (Subrogation rule 4).

## Outcome

The recovery is collected and applied, or abandoned with a reason and approval.

## Output

Receipts with exposure, cost category and accounting period; insured's deductible reimbursement; net recovered.

## Postconditions

Net incurred for the exposure is reduced by the recovery; paid to date and outstanding are unchanged.

## Related Use Cases

Follows [Issue Claim Payment](issue-claim-payment.md).

## Invoked Entity Operations

[Recovery.identify](../loss-event/recovery.md#operations); [Subrogation.send-demand](../loss-event/subrogation.md#operations); [Subrogation.file-arbitration](../loss-event/subrogation.md#operations); [Subrogation.file-suit](../loss-event/subrogation.md#operations); [Salvage.obtain-title](../loss-event/salvage.md#operations); [Salvage.assign-for-disposal](../loss-event/salvage.md#operations); [Salvage.record-sale](../loss-event/salvage.md#operations); [Recovery.record-receipt](../loss-event/recovery.md#operations); [Recovery.abandon](../loss-event/recovery.md#operations); [Recovery.close](../loss-event/recovery.md#operations); [Insurance Claim.reopen](../coverage/insurance-claim.md#operations); [Claim Payment.approve](../../finance/payment/disbursement.md#operations); [Claim Payment.issue](../../finance/payment/disbursement.md#operations)

## Role definitions

- [Recovery Specialist, Claim Adjuster](../../../../industry-patterns/behavior/insurance.md#insurance-roles)
