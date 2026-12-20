---
type: use-case
title: "Report Loss"
description: "Record the first notice of a loss so that a claim can be set up and the claimant knows what happens next."
tags: [insurance, canonical-model, use-case]
---

# Report Loss

## Goal

Record the first notice of a loss (FNOL) accurately and once, so that a claim can be set up against the right policy and the reporter receives a claim number and the next steps.

## Actors

First Notice of Loss Representative (primary); the reporting party: insured, claimant, producer, or a representative of any of them.

## Trigger

An insured, claimant or producer reports a loss: by telephone, on an ACORD loss notice (ACORD 1 property, ACORD 2 automobile, ACORD 3 liability), or through the producer.

## Preconditions

None about the policy: reporters often do not know the policy number, and third-party claimants never do.

## Input

Reporter and their relationship to the loss; loss date and time; loss location; cause; description; involved people, vehicles and property; injuries; police or fire report reference; policy number or other identifiers if known (insured name, vehicle identification number, property address).

## Context

Claims intake. Many losses are reported in the first hours after a storm or accident, so intake records facts as reported and leaves coverage decisions to later use cases.

## Flow

1. Record the reporter and their relationship to the loss (insured, claimant, producer, attorney).
2. Record the loss: date and time, location, cause and description — [Loss Event.record](../loss-event/loss-event.md#operations). Enforces [Loss Event](../loss-event/loss-event.md#integrity-rules) rule 1: the loss date is not after the report date.
3. Search for the policy by policy number, insured name, vehicle identification number or address, as of the loss date, and record the candidate Policy, checking it was in force on that date — [Policy.verify-in-force](../policy/policy.md#operations).
4. If the loss date and location fall within a declared catastrophe, assign its catastrophe code — [Loss Event.assign-catastrophe](../loss-event/loss-event.md#operations) (Loss Event rule 2).
5. Check for an existing claim on the same policy with the same loss date and the same insured object or claimant ([Insurance Claim](../coverage/insurance-claim.md#integrity-rules) rule 4).
6. Record the claim as Reported with the involved parties, objects, injuries and evidence received — [Insurance Claim.report](../coverage/insurance-claim.md#operations). Its acknowledgement and coverage decision due dates are set from the jurisdiction of the loss (Insurance Claim rule 5).
7. Give the reporter the claim number, what documents to keep, and who will contact them.

## Alternatives / Conditions

1. **Policy not found** (step 3): the claim is reported without a policy and routed for policy search; no exposure is opened until a policy is confirmed in Open Claim.
2. **Duplicate found** (step 5): the report is added as evidence to the existing claim; no new claim is created.
3. **Injury, fatality or serious property loss** (step 6): the claim is flagged for immediate assignment to an adjuster with the matching authority.
4. **Reporter is a third-party claimant** (step 1): recorded as a claimant on the claim; the insured is contacted to confirm the facts.
5. **Report adds a new loss to a closed claim with the same loss date**: treated as a supplement on that claim, which is reopened in Open Claim.

## Outcome

The loss is recorded once, as reported, with a claim in Reported status.

## Output

Claim number; acknowledgement due date; coverage decision due date.

## Postconditions

The Loss Event and the reported claim exist; the first-notice facts are kept exactly as reported and later corrections are recorded as new evidence.

## Related Use Cases

Followed by [Open Claim](open-claim.md).

## Invoked Entity Operations

[Loss Event.record](../loss-event/loss-event.md#operations); [Loss Event.assign-catastrophe](../loss-event/loss-event.md#operations); [Insurance Claim.report](../coverage/insurance-claim.md#operations); [Policy.verify-in-force](../policy/policy.md#operations)

## Role definitions

- [First Notice of Loss Representative, Claimant, Producer](../../../../industry-patterns/behavior/insurance.md#insurance-roles)
