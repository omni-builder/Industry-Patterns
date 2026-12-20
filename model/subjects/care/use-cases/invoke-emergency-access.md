---
type: use-case
title: "Invoke Emergency Access"
description: "Let a clinician open a record their role or the Patient's restrictions would deny, when care cannot wait, with a declared reason, full audit, and mandatory Privacy Officer review."
tags: [health-care, canonical-model, use-case]
---

# Invoke Emergency Access

## Goal

A clinician gets the information needed to treat a Patient in an emergency without waiting for permission, and the organization can show afterwards that every such access was justified or was dealt with.

## Actors

Provider or other clinical workforce member (primary); [Privacy Officer](../roles/privacy-officer.md) (reviews); the Patient (subject; may later ask who saw the record).

## Trigger

A clinician tries to open a Patient's record, or a restricted part of it, that the clinician's role, care relationship or an [Access Restriction](../../information/consent/access-restriction.md) denies, and the clinician judges the need urgent.

## Preconditions

The clinician is an authenticated workforce member with an active clinical role; the organization's emergency-access policy defines the reasons, the access period and the review deadline.

## Input

Patient; part of the record requested; declared reason; free-text justification.

## Context

Role-based access keeps most workforce members out of records they do not need, but an emergency (an unconscious Patient brought to a clinic, a covering clinician at night, a Patient whose record is restricted) cannot wait for an approval. "Break the glass" lets the clinician through, at the price of a declaration and a review. The review catches curiosity access (a celebrity, a colleague, a family member), which is a reportable breach in many cases. Records of a 42 CFR Part 2 substance-use-disorder program may be disclosed without consent only for a bona fide medical emergency.

## Flow

1. The system refuses the access and offers emergency access, stating that it will be reviewed. *Rules:* [minimum-necessary-access](../rules/minimum-necessary-access.md).
2. The clinician chooses a reason and writes a justification; without both the access stays refused. *Rules:* [emergency-access-requires-review](../rules/emergency-access-requires-review.md).
3. Access is granted for this Patient only, for the period the policy sets, and the declaration is recorded as an Audit Event ([Audit Event.record](../../information/consent/audit-event.md#operations)). *Rules:* [protected-access-must-be-audited](../rules/protected-access-must-be-audited.md); [audit-events-are-immutable](../rules/audit-events-are-immutable.md).
4. Every record the clinician views or changes during the period is audited with the declaration.
5. A review is opened for the Privacy Officer, who retrieves the declaration and the accesses ([Audit Event.query-authorized-audit](../../information/consent/audit-event.md#operations)), compares them with the Patient's care at the time (an encounter, an emergency, a covering assignment) and records the finding as justified or not justified within the review deadline (see [Review Access Audit](review-access-audit.md)).

## Alternatives / Conditions

- 2a. The clinician cancels: no access is granted; the attempt is still audited.
- 3a. The record is a 42 CFR Part 2 record: the disclosure is recorded with the date, the recipient, and the nature of the emergency, and the Part 2 program is informed.
- 4a. The access period ends while care continues: a new declaration is needed; the clinician should instead be added to the Patient's care team so routine access applies.
- 5a. Not justified: the Privacy Officer opens an investigation, applies the sanctions policy, and assesses whether the access is a breach requiring notification to the Patient (and, by size, to the regulator).
- 5b. The review deadline passes without a finding: the review is escalated to the Privacy Officer's manager; the access is never treated as approved by default.

## Outcome

The clinician had the information needed for care; the access is reviewed and recorded as justified, or dealt with as a privacy incident.

## Output

Emergency-access declaration; audit trail of accesses; review finding.

## Postconditions

The access period has ended; the Patient's accounting of access shows the access if the Patient asks.

## Related Use Cases

[Review Access Audit](review-access-audit.md) is the general audit review; [Capture Consent](capture-consent.md) records the restrictions this use case may override.

## Invoked Entity Operations

[Audit Event.record](../../information/consent/audit-event.md#operations); [Audit Event.query-authorized-audit](../../information/consent/audit-event.md#operations)

## Role definitions

- [Provider](../roles/provider.md)
- [Privacy Officer](../roles/privacy-officer.md)
- [Patient](../roles/patient.md)
