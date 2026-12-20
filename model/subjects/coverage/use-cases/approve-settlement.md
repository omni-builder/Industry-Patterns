---
type: use-case
title: "Approve Settlement"
description: "Authorize, offer and record acceptance of a settlement of a claim exposure within limits and authority."
tags: [insurance, canonical-model, use-case]
---

# Approve Settlement

## Goal

Resolve an exposure for an amount the Insurer can justify: within the policy limits, net of the deductible and prior payments, authorized by someone with enough authority, accepted with a release, and set up for payment to every party with an interest.

## Actors

Claim Adjuster (primary); Claims Supervisor or Manager (authorizer); claimant or claimant's attorney.

## Trigger

Damages are assessed and liability decided on an exposure; or the claimant makes a demand, including a time-limited demand to settle within policy limits.

## Preconditions

The exposure's coverage position is Accepted, or Reserved Rights with the settlement limited to undisputed amounts; a damages assessment exists.

## Input

Exposure; damages assessment and liability percentage; demand; settlement basis (actual cash value, replacement cost, agreed value, negotiated); deductible; prior payments; parties with an interest (attorney, mortgagee, lienholder, medical or government lien holder).

## Context

Claims handling. Settlement authority is the main control on claim cost; deadlines on policy-limits demands and court approval for minors are the main legal exposures.

## Flow

1. Propose the settlement: gross amount, basis, deductible applied, prior payments and payees — [Claim Settlement.propose](../loss-event/claim-settlement.md#operations). Net Payable is computed ([Claim Settlement](../loss-event/claim-settlement.md#integrity-rules) rule 2) and checked against the remaining limits and the deductible basis ([Coverage Term](../policy/coverage-term.md#integrity-rules) rules 1–3; Claim Settlement rule 3).
2. Check the gross amount against the proposer's settlement authority — [Authority Limit.check](../loss-event/authority-limit.md#operations) — and obtain authorization from someone whose limit covers it — [Claim Settlement.authorize](../loss-event/claim-settlement.md#operations) (Claim Settlement rule 1).
3. Communicate the offer with its expiry date — [Claim Settlement.offer](../loss-event/claim-settlement.md#operations).
4. Record the claimant's acceptance and, for bodily injury, the signed release — [Claim Settlement.record-acceptance](../loss-event/claim-settlement.md#operations) (Claim Settlement rule 5).
5. Set the exposure's loss reserve to Net Payable less anything already issued under the settlement — [Reserve.change](../loss-event/reserve.md#operations) (Claim Settlement rule 7).
6. Hand the settlement to [Issue Claim Payment](issue-claim-payment.md), with every interested party named as payee (Claim Settlement rule 6).

## Alternatives / Conditions

1. **Rejected or countered** (step 4): the rejection is recorded — [Claim Settlement.record-rejection](../loss-event/claim-settlement.md#operations) — and a new settlement is proposed from step 1.
2. **Time-limited demand within policy limits** (trigger): the demand is escalated on receipt and answered in writing before its deadline (Claim Settlement rule 4).
3. **Amount above the remaining limit** (step 1): the insured or an excess insurer must contribute or consent, and the contribution is recorded on the settlement.
4. **Minor or incapacitated claimant** (step 4): payment waits for court approval where the jurisdiction requires it.
5. **Offer expires or is withdrawn** (step 3): [Claim Settlement.withdraw](../loss-event/claim-settlement.md#operations).
6. **Release not executed or court approval refused** (after step 4): [Claim Settlement.void](../loss-event/claim-settlement.md#operations); the reserve is set back to the best estimate.
7. **Owner retains salvage on a total loss** (step 1): the gross amount is reduced by the salvage value ([Salvage](../loss-event/salvage.md#integrity-rules) rule 3).

## Outcome

The exposure is settled for an authorized amount with an accepted offer and release, or the negotiation continues.

## Output

Settlement with gross amount, net payable, payees, authorizer and release; reserve adjusted.

## Postconditions

The settlement's Net Payable is the ceiling for its payments; the exposure can close once they are issued.

## Related Use Cases

Follows [Determine Coverage](determine-coverage.md); followed by [Issue Claim Payment](issue-claim-payment.md); uses [Change Reserve](change-reserve.md).

## Invoked Entity Operations

[Claim Settlement.propose](../loss-event/claim-settlement.md#operations); [Authority Limit.check](../loss-event/authority-limit.md#operations); [Claim Settlement.authorize](../loss-event/claim-settlement.md#operations); [Claim Settlement.offer](../loss-event/claim-settlement.md#operations); [Claim Settlement.record-acceptance](../loss-event/claim-settlement.md#operations); [Claim Settlement.record-rejection](../loss-event/claim-settlement.md#operations); [Claim Settlement.withdraw](../loss-event/claim-settlement.md#operations); [Claim Settlement.void](../loss-event/claim-settlement.md#operations); [Reserve.change](../loss-event/reserve.md#operations)

## Role definitions

- [Claim Adjuster, Claims Supervisor, Claimant](../../../../industry-patterns/behavior/insurance.md#insurance-roles)
