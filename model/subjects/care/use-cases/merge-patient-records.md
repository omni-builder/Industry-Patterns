---
type: use-case
title: "Merge Patient Records"
description: "Combine two records that represent the same Patient into one surviving record without losing history, or reverse a merge made in error."
tags: [health-care, canonical-model, use-case]
---

# Merge Patient Records

## Goal

One person has one record: duplicates are merged into a survivor with every encounter, document, coverage, account and claim moved and every identifier kept; a wrong merge can be undone exactly.

## Actors

Health-information-management (HIM) or identity specialist (primary); registration staff (report suspected duplicates); Billing Specialist (claims and accounts affected); recipients of the Patient's data (external systems and partners, notified).

## Trigger

Registration flags a likely duplicate, a duplicate-detection report lists candidates above the matching threshold, a remittance or result cannot be matched because of a duplicate, or a clinician reports two records for one person. For unmerge: a merged record is found to belong to two different people.

## Preconditions

Both records exist and are not entered in error; the specialist has identity-management authority.

## Input

The two records; match evidence (name, date of birth, sex, address, phone, identifiers, photo or insurance card); for unmerge, the merge record and the records added since.

## Context

Duplicate records split a Patient's allergies, problems and results across two charts, which is a safety risk, and cause unmatched remittances and duplicate statements. Overlays (two different people in one record) are worse. Most organizations keep the duplicate rate under a target (often below 1–2 % of records) and require a second review before merging records with conflicting clinical data.

## Flow

1. The specialist compares the two records and the match evidence ([Patient.search](../patient/patient.md#operations)). *Rules:* [Patient](../patient/patient.md#integrity-rules) rule 2.
2. The specialist confirms they are the same person and chooses the survivor (usually the older record or the one with the most activity) ([Patient.reconcile-identity](../patient/patient.md#operations)). *Rules:* [patient-identity-must-be-traceable](../rules/patient-identity-must-be-traceable.md).
3. The system checks the merge is allowed. *Rules:* [Patient](../patient/patient.md#integrity-rules) rule 4 (overlapping inpatient stays, different dates of death, legal hold).
4. The records are merged: everything linked to the merged record moves to the survivor; the merged record's identifiers become alternate identifiers; the merged record is kept read-only pointing to the survivor ([Patient.merge](../patient/patient.md#operations)). *Rules:* [Patient](../patient/patient.md#integrity-rules) rules 1 and 3.
5. Billing reviews moved coverages, accounts and open claims: duplicate coverages are combined, guarantor balances combined, and claims already submitted under the merged record's identifier are corrected by replacement where the Payer requires it.
6. Recipients that received data under either record are notified of the merge.

## Alternatives / Conditions

- 2a. Not the same person: the specialist records "not a duplicate" so the pair is not proposed again.
- 3a. The merge is refused by rule 4: the case goes to identity review with clinical input; it may need a manual record-by-record move instead.
- 4a. Conflicting clinical data (different allergies or blood type): a clinician reviews the survivor's clinical summary before the merge is completed.
- U1. Unmerge: the specialist identifies what belonged to each person; the system restores exactly what the merge moved and splits what was added since by the specialist's decision ([Patient.unmerge](../patient/patient.md#operations)). *Rules:* [Patient](../patient/patient.md#integrity-rules) rule 5. Claims, results and documents filed to the wrong person are corrected, and the privacy impact (one person's information seen in another's record) is assessed with the [Privacy Officer](../roles/privacy-officer.md).

## Outcome

One surviving record holds the Patient's whole history, or an unmerge has restored two correct records.

## Output

Merge or unmerge record with what moved; alternate identifiers; notifications sent.

## Postconditions

Searches by any former identifier find the survivor; remittances and results for the former identifier match the survivor.

## Related Use Cases

[Register Patient](register-patient.md) is where most duplicates are prevented; [Post Remittance](post-remittance.md) matches adjudications that a duplicate had left unmatched.

## Invoked Entity Operations

[Patient.search](../patient/patient.md#operations); [Patient.reconcile-identity](../patient/patient.md#operations); [Patient.merge](../patient/patient.md#operations); [Patient.unmerge](../patient/patient.md#operations)

## Role definitions

- [Privacy Officer](../roles/privacy-officer.md)
- [Billing Specialist](../roles/billing-specialist.md)
- [Scheduler](../roles/scheduler.md)
