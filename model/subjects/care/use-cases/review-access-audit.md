---
type: use-case
title: "Review Access Audit"
description: "Review who accessed or disclosed a Patient's information, investigate suspicious access, answer a Patient's accounting-of-disclosures request, and act on breaches."
tags: [health-care, canonical-model, use-case]
---

# Review Access Audit

## Goal

Inappropriate access is found and dealt with, Patients get the accounting of disclosures they are entitled to, and the organization can show regulators that it reviews its audit trails.

## Actors

[Privacy Officer](../roles/privacy-officer.md) (primary); compliance or security staff; the Patient (requests an accounting); managers of the workforce members involved.

## Trigger

A scheduled review (for example monthly samples and reports of high-risk access), an alert (a workforce member opening a record with the same surname, a VIP record, an emergency access), a Patient complaint, or a Patient's request for an accounting of disclosures.

## Preconditions

Access and disclosures are recorded as Audit Events; the reviewer is authorized to query them.

## Input

Patient, workforce member or period; reason for the review.

## Context

HIPAA requires regular review of information-system activity and lets Patients request an accounting of disclosures made outside treatment, payment and operations for up to six years before the request; the accounting is due within 60 days (one 30-day extension). An unauthorized access may be a breach that must be notified to the Patient within 60 days of discovery.

## Flow

1. The reviewer queries the audit events for the Patient, the workforce member or the alert ([Audit Event.query-authorized-audit](../../information/consent/audit-event.md#operations)). *Rules:* [audit-events-are-immutable](../rules/audit-events-are-immutable.md).
2. Each access is compared with a reason to access: a care relationship, an encounter, a billing task, an emergency-access declaration. *Rules:* [minimum-necessary-access](../rules/minimum-necessary-access.md); [emergency-access-requires-review](../rules/emergency-access-requires-review.md).
3. The reviewer records the finding for each access reviewed as appropriate or inappropriate; the review itself is audited ([Audit Event.record](../../information/consent/audit-event.md#operations)). *Rules:* [protected-access-must-be-audited](../rules/protected-access-must-be-audited.md).
4. Inappropriate access is investigated with the member's manager, sanctions applied under the policy, and a breach risk assessment made.

## Alternatives / Conditions

- 1a. A Patient requests an accounting of disclosures: the reviewer lists the accountable disclosures (excluding those for treatment, payment and operations and those the Patient authorized) for the period asked, up to six years, and provides it within 60 days. *Rules:* [disclosures-must-be-accountable](../rules/disclosures-must-be-accountable.md).
- 1b. A Patient requests a list of who accessed the record: it is provided where the organization's policy or state law gives that right.
- 4a. A breach is confirmed: the Patient is notified within 60 days of discovery; breaches affecting 500 or more people are reported to the regulator and the media at the time, smaller ones in the annual log.
- 4b. A law-enforcement request to delay the accounting or notification: the delay and its period are recorded.

## Outcome

Accesses reviewed with findings; accountings provided; breaches handled.

## Output

Review findings; accounting of disclosures; breach assessment and notifications.

## Postconditions

Findings and accountings are kept for six years.

## Related Use Cases

[Invoke Emergency Access](invoke-emergency-access.md) produces accesses that must be reviewed; [Capture Consent](capture-consent.md) records the restrictions checked.

## Invoked Entity Operations

[Audit Event.query-authorized-audit](../../information/consent/audit-event.md#operations); [Audit Event.record](../../information/consent/audit-event.md#operations)

## Role definitions

- [Privacy Officer](../roles/privacy-officer.md)
- [Patient](../roles/patient.md)
