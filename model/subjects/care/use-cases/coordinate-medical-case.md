---
type: use-case
title: "Coordinate Medical Case"
description: "Manage a clinical or care-management case for one Patient across encounters and organizations: open it, assign it, gather evidence, decide, resolve and close."
tags: [health-care, canonical-model, use-case]
---

# Coordinate Medical Case

## Goal

A problem that spans several visits, Providers or organizations (a complex discharge, a care-management enrollment, a workers' compensation injury, a utilization review) has one owner, its evidence in one place, and a recorded outcome.

## Actors

[Care Coordinator](../roles/care-coordinator.md) (primary); [Provider](../roles/provider.md)s involved; Patient and [Related Person](../roles/related-person.md); external case managers (payer, employer, workers' compensation adjuster).

## Trigger

A referral to care management, a hospital discharge, a high-risk flag, a workers' compensation claim, or a payer's case-management request.

## Preconditions

The Patient is identified; the coordinator is authorized for the case type.

## Input

Reason for the case; related encounters, conditions and documents; participants.

## Context

Case management is billed or reported in some programs (chronic care, transitional care, workers' compensation) and is the basis for decisions like readiness to return to work. The coordinator works with information from many sources and must share only what each participant needs.

## Flow

1. The coordinator opens the case for the Patient with its type and reason ([Medical Case.open](../encounter/medical-case.md#operations)). *Rules:* [Medical Case](../encounter/medical-case.md#integrity-rules) rule 1.
2. The case is assigned to an owner and the participants are recorded ([Medical Case.assign](../encounter/medical-case.md#operations); [Care Team.add-member](../encounter/care-team.md#operations)).
3. Evidence is gathered from encounters, results and outside records ([Medical Case.add-evidence](../encounter/medical-case.md#operations)). *Rules:* [minimum-necessary-access](../rules/minimum-necessary-access.md); [consent-evaluated-by-purpose-scope-and-time](../rules/consent-evaluated-by-purpose-scope-and-time.md).
4. The team agrees the plan ([Create Care Plan](create-care-plan.md)) and the coordinator tracks its activities.
5. The coordinator records the outcome, the decision reason and the supporting evidence ([Medical Case.resolve](../encounter/medical-case.md#operations)). *Rules:* [Medical Case](../encounter/medical-case.md#integrity-rules) rule 2; [case-resolution-requires-evidence](../rules/case-resolution-requires-evidence.md).
6. The case is closed and the team dissolved where no ongoing care needs it ([Medical Case.close](../encounter/medical-case.md#operations)).

## Alternatives / Conditions

- 3a. Information from a substance-use-disorder program or another sensitive source is needed: the Patient's consent for that disclosure is checked first ([Capture Consent](capture-consent.md)).
- 3b. An external case manager asks for records: only what the purpose needs is disclosed, and the disclosure is accounted for. *Rules:* [disclosures-must-be-accountable](../rules/disclosures-must-be-accountable.md).
- 5a. The Patient declines the program: the case is closed with that outcome.
- 6a. The problem returns: the case is reopened ([Medical Case.reopen](../encounter/medical-case.md#operations)).

## Outcome

A resolved and closed case with its outcome and evidence.

## Output

Case record; participants; evidence; outcome.

## Postconditions

Disclosures made in the case are accounted for.

## Related Use Cases

[Create Care Plan](create-care-plan.md); [Capture Consent](capture-consent.md); [Review Access Audit](review-access-audit.md).

## Invoked Entity Operations

[Medical Case.open](../encounter/medical-case.md#operations); [Medical Case.assign](../encounter/medical-case.md#operations); [Medical Case.add-evidence](../encounter/medical-case.md#operations); [Medical Case.resolve](../encounter/medical-case.md#operations); [Medical Case.close](../encounter/medical-case.md#operations); [Medical Case.reopen](../encounter/medical-case.md#operations); [Care Team.add-member](../encounter/care-team.md#operations)

## Role definitions

- [Care Coordinator](../roles/care-coordinator.md)
- [Provider](../roles/provider.md)
- [Patient](../roles/patient.md)
- [Related Person](../roles/related-person.md)
