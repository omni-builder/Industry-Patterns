---
type: use-case
title: "Conduct Encounter"
description: "Assess and care for a Patient within one bounded interaction, record the evidence and diagnoses, place orders, and complete the encounter with a disposition that billing can trust."
tags: [health-care, canonical-model, use-case]
---

# Conduct Encounter

## Goal

The Provider assesses the Patient, acts on what is found, and leaves a signed record of who was seen, by whom, why, what was found and done, and what happens next.

## Actors

[Provider](../roles/provider.md) (primary); Patient; [Related Person](../roles/related-person.md) where present; other care-team members (nurse, scribe, interpreter).

## Trigger

A checked-in Patient is seen, a virtual visit starts, or an asynchronous message visit is opened.

## Preconditions

The Patient is identified; the Provider's role is active at the location; access to the record is authorized.

## Input

Reason for visit; history; prior results and problems; observations taken during the visit.

## Context

The encounter is the unit that clinical documentation, orders and most professional charges hang off. Its diagnoses, with their ranks, become the claim's diagnoses; its rendering Provider becomes the claim's rendering Provider. Documentation must be signed within the organization's time limit (often 24–72 hours) for the charges to be released.

## Flow

1. The Provider starts the encounter ([Encounter.start](../encounter/encounter.md#operations)). *Rules:* [provider-must-act-within-active-scope](../rules/provider-must-act-within-active-scope.md).
2. Participants are confirmed, including any interpreter or Related Person ([Encounter.add-participant](../encounter/encounter.md#operations)). *Rules:* [minimum-necessary-access](../rules/minimum-necessary-access.md).
3. The Provider takes the history and examines the Patient; observations and conditions are recorded ([Encounter.record-evidence](../encounter/encounter.md#operations); [Observation.record](../observation/observation.md#operations); [Condition.record](../observation/condition.md#operations)). *Rules:* [observation-requires-subject-time-source](../rules/observation-requires-subject-time-source.md); [clinical-assertion-requires-provenance](../rules/clinical-assertion-requires-provenance.md).
4. The Provider records diagnoses with their ranks. *Rules:* [Encounter](../encounter/encounter.md#integrity-rules) rule 4.
5. The Provider places orders and referrals, or changes the care plan ([Order Service](order-service.md); [Create Care Plan](create-care-plan.md)).
6. The Provider gives the Patient the plan and instructions.
7. The Provider completes the encounter with a disposition and signs it ([Encounter.complete](../encounter/encounter.md#operations)). *Rules:* [Encounter](../encounter/encounter.md#integrity-rules) rules 1 and 3; [encounter-end-cannot-precede-start](../rules/encounter-end-cannot-precede-start.md).

## Alternatives / Conditions

- 3a. An emergency is found: the Provider escalates (emergency services, transfer) and records the transfer as the disposition.
- 3b. The Provider needs a record the role does not allow: see [Invoke Emergency Access](invoke-emergency-access.md).
- 6a. The Patient leaves before the visit ends: the encounter is completed with a "left before completion" disposition and only what was done is documented.
- 7a. A correction after signing: the record is amended, keeping the original ([Encounter.correct](../encounter/encounter.md#operations)). *Rules:* [Encounter](../encounter/encounter.md#integrity-rules) rule 5.
- 7b. The encounter was recorded on the wrong Patient: it is marked entered in error and recreated on the right Patient; charges are reversed ([Encounter.mark-entered-in-error](../encounter/encounter.md#operations)). *Rules:* [Encounter](../encounter/encounter.md#integrity-rules) rules 2 and 6.

## Outcome

A completed, signed encounter with diagnoses, evidence, orders and disposition.

## Output

Encounter documentation; diagnoses; orders and referrals; charges ready for billing.

## Postconditions

Evidence is final or explicitly pending; charges can be released to [Submit Claim](submit-claim.md).

## Related Use Cases

[Check In Patient](check-in-patient.md) precedes it; [Record Observation](record-observation.md), [Order Service](order-service.md) and [Create Care Plan](create-care-plan.md) run within it; [Submit Claim](submit-claim.md) follows. For therapy visits see [Record Therapy Visit and Derive Billable Units](record-therapy-visit.md).

## Invoked Entity Operations

[Encounter.start](../encounter/encounter.md#operations); [Encounter.add-participant](../encounter/encounter.md#operations); [Encounter.record-evidence](../encounter/encounter.md#operations); [Observation.record](../observation/observation.md#operations); [Condition.record](../observation/condition.md#operations); [Encounter.complete](../encounter/encounter.md#operations); [Encounter.correct](../encounter/encounter.md#operations); [Encounter.mark-entered-in-error](../encounter/encounter.md#operations)

## Role definitions

- [Patient](../roles/patient.md)
- [Provider](../roles/provider.md)
- [Related Person](../roles/related-person.md)
