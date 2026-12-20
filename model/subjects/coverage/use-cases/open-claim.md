---
type: use-case
title: "Open Claim"
description: "Confirm the policy in force on the loss date, set up the claim's exposures and initial reserves, and assign the adjuster."
tags: [insurance, canonical-model, use-case]
---

# Open Claim

## Goal

Turn a reported loss into a claim that can be handled: the policy and term that respond on the loss date are confirmed, each claimant's demand under each coverage is set up as an exposure with an initial reserve, and the claim is assigned to an adjuster who has the license and authority it needs.

## Actors

Claims Supervisor or the business's assignment rules (primary); Claim Adjuster.

## Trigger

A claim is in Reported status, or a closed claim receives a supplement.

## Preconditions

The claim has a Loss Event with a loss date and a candidate Policy.

## Input

Claim; candidate Policy; loss date; involved claimants, insured objects and injuries.

## Context

Claims setup. Opening decides which policy version, coverages and limits the claim is handled under, so it is done on the loss date, not on today's policy.

## Flow

1. Confirm that a Policy Period covers the loss date and was not cancelled before it, using the policy version in force on that date — [Policy.verify-in-force](../policy/policy.md#operations). Enforces [Insurance Claim](../coverage/insurance-claim.md#integrity-rules) rules 1 and 3 and [Policy](../policy/policy.md#integrity-rules) rule 3.
2. Check for policy transactions processed after the loss date but effective before it; a coverage increase among them is not used until underwriting confirms it (Insurance Claim rule 2).
3. For each claimant and each coverage the loss affects, open a Claim Exposure on that policy version's coverage — [Claim Exposure.open](../loss-event/claim-exposure.md#operations). Enforces [Claim Exposure](../loss-event/claim-exposure.md#integrity-rules) rule 1.
4. Set each exposure's initial loss reserve from the average reserve for its exposure type, or the amount the adjuster sets — [Reserve.establish](../loss-event/reserve.md#operations). Enforces Claim Exposure rule 2 and [Reserve](../loss-event/reserve.md#integrity-rules) rules 1 and 5.
5. Open the claim — [Insurance Claim.open](../coverage/insurance-claim.md#operations).
6. Assign the claim and its exposures to an adjuster licensed in the loss jurisdiction whose Authority Limit suits the expected severity — [Authority Limit.check](../loss-event/authority-limit.md#operations); [Insurance Claim.assign](../coverage/insurance-claim.md#operations).
7. The adjuster contacts the insured and each claimant before the acknowledgement due date (Insurance Claim rule 5).

## Alternatives / Conditions

1. **No term covers the loss date** (step 1): the claim is opened with every exposure's coverage position Pending, no indemnity reserve beyond the expected investigation expense, and goes to [Determine Coverage](determine-coverage.md).
2. **Term cancelled for nonpayment before the loss date** (step 1): as alternative 1; the cancellation notice and its proof of mailing are attached as evidence for the coverage decision.
3. **Claims-made coverage** (step 1): the claim must be first made within the term or extended reporting period, for an act on or after the retroactive date; otherwise as alternative 1.
4. **Fraud indicators present** (any step): the claim is referred to the special investigation unit — [Insurance Claim.refer-for-investigation](../coverage/insurance-claim.md#operations) (Insurance Claim rule 8). Undisputed amounts may still be paid.
5. **Notice only** (step 3): the reporter asks only that the Insurer be told; no exposure is opened and the claim is closed — [Insurance Claim.close](../coverage/insurance-claim.md#operations).
6. **Supplement on a closed claim**: the claim and the affected exposure are reopened — [Insurance Claim.reopen](../coverage/insurance-claim.md#operations), [Claim Exposure.reopen](../loss-event/claim-exposure.md#operations) — and a reserve is set again.

## Outcome

The claim is Open, with its exposures, initial reserves and an assigned adjuster, or is held with coverage pending.

## Output

Exposures with their coverages and initial reserves; assigned adjuster; acknowledgement sent or scheduled.

## Postconditions

The policy version used is recorded on the claim; initial reserves are booked in the open accounting period by accident year.

## Related Use Cases

Follows [Report Loss](report-loss.md); followed by [Determine Coverage](determine-coverage.md) and [Change Reserve](change-reserve.md).

## Invoked Entity Operations

[Policy.verify-in-force](../policy/policy.md#operations); [Claim Exposure.open](../loss-event/claim-exposure.md#operations); [Reserve.establish](../loss-event/reserve.md#operations); [Insurance Claim.open](../coverage/insurance-claim.md#operations); [Insurance Claim.assign](../coverage/insurance-claim.md#operations); [Authority Limit.check](../loss-event/authority-limit.md#operations)

## Role definitions

- [Claims Supervisor, Claim Adjuster](../../../../industry-patterns/behavior/insurance.md#insurance-roles)
