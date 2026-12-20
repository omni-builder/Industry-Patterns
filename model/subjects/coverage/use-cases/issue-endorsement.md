---
type: use-case
title: "Issue Endorsement"
description: "Change an issued policy midterm, rate it on the term's rates, reapply later changes when it is out of sequence, and book the premium."
tags: [insurance, canonical-model, use-case]
---

# Issue Endorsement

## Goal

Make a requested midterm change to an issued policy (add a vehicle, change a limit, add an additional insured) effective on the requested date, with approved forms, premium rated on the term's rates, later changes reapplied when the change is out of sequence, and the premium change booked in the current accounting period.

## Actors

Policy Service Representative or Underwriter (primary); Producer; Policyholder.

## Trigger

The policyholder or producer requests a change to an issued policy.

## Preconditions

The Policy is Issued, and a Policy Period covers the requested effective date.

## Input

Policy; requested change; requested effective date; reason; supporting information (vehicle details, new address, additional insured's name).

## Context

Policy administration. Endorsements are the most frequent policy transaction; backdated and out-of-sequence changes are where premium and coverage errors arise.

## Flow

1. Record the requested change and effective date; the date must lie within the term ([Policy Transaction](../policy/policy-transaction.md#integrity-rules) rule 1; [Policy Period](../policy/policy-period.md#integrity-rules) rule 2).
2. Check the backdating limit: a change effective more than the limit before today needs underwriter approval, and a backdated coverage increase needs a signed statement of no known losses (Policy Transaction rule 5).
3. Choose the endorsement forms approved for the jurisdiction and product version on the effective date ([Endorsement](../policy/endorsement.md#integrity-rules) rule 1; [Policy Form](../insurance-product/policy-form.md#integrity-rules) rule 1).
4. Rate the change on the term's rating plan version — [Policy Transaction.rate](../policy/policy-transaction.md#operations) (Policy Transaction rule 6; [Rating Plan](../insurance-product/rating-plan.md#integrity-rules) rule 2); show the written premium change.
5. If the change is out of sequence, reapply every later-effective issued transaction on top of it and re-rate each — [Policy Transaction.reapply](../policy/policy-transaction.md#operations) (Policy Transaction rule 2).
6. Bind and issue the change — [Policy Transaction.bind](../policy/policy-transaction.md#operations), [Policy Transaction.issue](../policy/policy-transaction.md#operations) — producing the new policy version from the effective date — [Policy.endorse](../policy/policy.md#operations).
7. Post the premium transactions per coverage in the open accounting period with their statistical codes — [Premium Transaction.post](../premium/premium-transaction.md#operations) ([Premium Transaction](../premium/premium-transaction.md#integrity-rules) rules 1–4).
8. Bill the additional premium, or credit the return premium, on the policy's billing account; deliver the revised declarations and endorsements; notify any additional interest the change affects.

## Alternatives / Conditions

1. **Effective date outside the term** (step 1): refused; a change for the next term is made on the renewal.
2. **Out-of-sequence conflict** (step 5): a later transaction conflicts with the new one; the change is held until a processor resolves it.
3. **Outside the representative's or producer's authority** (step 4): referred to an [Underwriting Case](../underwriting-case/underwriting-case.md); if declined, the change is withdrawn — [Policy Transaction.withdraw](../policy/policy-transaction.md#operations).
4. **Correction of an issued change**: the issued transaction is reversed and a new one issued — [Policy Transaction.reverse](../policy/policy-transaction.md#operations) (Policy Transaction rule 3).
5. **Change would remove every coverage**: not an endorsement; the request is handled as a cancellation under the [Policy](../policy/policy.md#integrity-rules) cancellation rules.
6. **A claim exists with a loss date after the effective date of a coverage increase processed after that loss**: the increase is not applied to that loss until underwriting confirms it ([Insurance Claim](../coverage/insurance-claim.md#integrity-rules) rule 2).

## Outcome

The policy is changed from the requested date, its later changes are consistent with it, and the premium change is booked.

## Output

Issued Policy Transaction; new policy version; endorsements; premium transactions; revised declarations.

## Postconditions

The policy in force on any date can be reproduced from its transactions; term written premium equals the sum of the term's transactions.

## Related Use Cases

Precedes claims that test the changed coverage: [Open Claim](open-claim.md).

## Invoked Entity Operations

[Policy Transaction.rate](../policy/policy-transaction.md#operations); [Policy Transaction.reapply](../policy/policy-transaction.md#operations); [Policy Transaction.bind](../policy/policy-transaction.md#operations); [Policy Transaction.issue](../policy/policy-transaction.md#operations); [Policy Transaction.withdraw](../policy/policy-transaction.md#operations); [Policy Transaction.reverse](../policy/policy-transaction.md#operations); [Policy.endorse](../policy/policy.md#operations); [Premium Transaction.post](../premium/premium-transaction.md#operations)

## Role definitions

- [Underwriter, Producer, Policyholder](../../../../industry-patterns/behavior/insurance.md#insurance-roles)
