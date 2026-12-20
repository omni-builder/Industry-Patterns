---
type: use-case
title: "Determine Coverage"
description: "Decide, for each claim exposure, whether the policy responds: accept, reserve rights, or deny with the provisions cited."
tags: [insurance, canonical-model, use-case]
---

# Determine Coverage

## Goal

Decide, exposure by exposure, whether the policy in force on the loss date responds, and tell the insured and claimant in writing within the jurisdiction's deadline: coverage accepted, accepted under a reservation of rights, partially denied, or denied with the provisions relied on.

## Actors

Claim Adjuster (primary); Claims Supervisor (for decisions above the adjuster's authority); coverage counsel where the business uses it.

## Trigger

An exposure is opened with coverage pending, or new facts (a statement, an inspection, a late notice, a suit) raise a coverage question on an accepted exposure.

## Preconditions

The claim is Open; the policy version in force on the loss date is identified.

## Input

Policy version in force on the loss date, with coverages, coverage terms, forms and editions, exclusions and conditions; facts and evidence (statements, photos, reports, estimates); notice dates.

## Context

Claims handling. Coverage decisions are regulated: an unjustified denial, or a reservation of rights sent late, exposes the Insurer to bad-faith claims and market-conduct findings.

## Flow

1. Collect the policy wording that applied on the loss date: the coverage, its [Coverage Terms](../policy/coverage-term.md), the form editions and their [Exclusions](../policy/exclusion.md) ([Exclusion](../policy/exclusion.md#integrity-rules) rule 1).
2. Collect the facts and evidence the decision needs.
3. Record a coverage assessment of the exposure, citing the provisions considered and the evidence — [Claim Assessment.record](../coverage/claim-assessment.md#operations).
4. Decide the coverage position: accepted, or accepted under a reservation of rights — [Claim Exposure.determine-coverage](../loss-event/claim-exposure.md#operations). A reservation of rights is sent to the insured in writing, citing the provisions, before the Insurer takes control of the defense ([Claim Exposure](../loss-event/claim-exposure.md#integrity-rules) rule 5).
5. Or deny or partially deny — [Claim Exposure.deny](../loss-event/claim-exposure.md#operations), by someone whose [Authority Limit](../loss-event/authority-limit.md#integrity-rules) includes denial, citing form, edition and paragraph (Claim Exposure rule 4; [Exclusion](../policy/exclusion.md#integrity-rules) rule 2).
6. Send the coverage position letter before the claim's coverage decision due date ([Insurance Claim](../coverage/insurance-claim.md#integrity-rules) rule 5).
7. Bring reserves in line: a denied exposure's loss reserve is reduced to zero — [Reserve.change](../loss-event/reserve.md#operations).

## Alternatives / Conditions

1. **Late notice** (step 2): late reporting is assessed for prejudice to the Insurer under the jurisdiction's standard; it is not a denial by itself (Insurance Claim rule 6).
2. **Decision not possible before the due date** (step 6): the claimant receives a written explanation of what is outstanding and when the decision will follow; the explanation is repeated at the interval the jurisdiction sets.
3. **Denial above the adjuster's authority** (step 5): the denial waits for approval by someone whose authority covers it.
4. **New facts after a decision**: a new assessment supersedes the earlier one — [Claim Assessment.supersede](../coverage/claim-assessment.md#operations) — and the position is decided again; both assessments are kept.
5. **Part of the damage is excluded** (step 5): the exposure is partially denied; the covered part proceeds to reserve, settlement and payment.
6. **Policy not in force on the loss date**: every exposure is denied with the cancellation or expiration as the reason, and the claim is closed after the letters are sent.

## Outcome

Each exposure has a recorded coverage position with its reasons and evidence, and the insured and claimant have been told in writing.

## Output

Coverage assessments; coverage positions; reservation-of-rights or denial letters.

## Postconditions

Indemnity can be paid only on accepted exposures (or undisputed amounts under a reservation); the decision and letters are kept unchanged.

## Related Use Cases

Follows [Open Claim](open-claim.md); followed by [Change Reserve](change-reserve.md) and [Approve Settlement](approve-settlement.md).

## Invoked Entity Operations

[Claim Assessment.record](../coverage/claim-assessment.md#operations); [Claim Assessment.supersede](../coverage/claim-assessment.md#operations); [Claim Exposure.determine-coverage](../loss-event/claim-exposure.md#operations); [Claim Exposure.deny](../loss-event/claim-exposure.md#operations); [Reserve.change](../loss-event/reserve.md#operations)

## Role definitions

- [Claim Adjuster, Claims Supervisor](../../../../industry-patterns/behavior/insurance.md#insurance-roles)
