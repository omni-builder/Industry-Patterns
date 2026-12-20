---
type: use-case
title: "Register Patient"
description: "Create or confirm a Patient record with traceable identity, contacts, related persons, coverage and the guarantor, without creating a duplicate."
tags: [health-care, canonical-model, use-case]
---

# Register Patient

## Goal

The person has exactly one record, with identity, demographics, contacts, related persons, coverage in the right order and a guarantor, complete enough to schedule, treat and bill.

## Actors

Registration or front-desk staff ([Scheduler](../roles/scheduler.md)) (primary); Patient or [Related Person](../roles/related-person.md); the Patient (self-registration online).

## Trigger

A new Patient calls, books online, arrives, or is referred; or a returning Patient's details must be updated.

## Preconditions

Staff are authorized to register Patients.

## Input

Legal name and any other names, date of birth, sex and gender identity where recorded, address, phone, email, preferred language, identifiers (for example a medical record number from another organization), emergency contact, insurance cards, guarantor.

## Context

Most duplicate records are created at registration, usually by a search that was too narrow (a nickname, a typo in the date of birth, a changed surname). Organizations set a matching threshold and require staff to review candidates above it. Coverage captured here drives eligibility, authorization and the order in which payers are billed.

## Flow

1. Staff search for an existing record on name, date of birth, sex, phone and identifiers ([Patient.search](../patient/patient.md#operations)). *Rules:* [Patient](../patient/patient.md#integrity-rules) rule 2.
2. If no candidate is above the threshold, staff create the record ([Patient.register](../patient/patient.md#operations)); otherwise staff confirm the existing record and update it ([Patient.update-demographics](../patient/patient.md#operations)). *Rules:* [patient-identity-must-be-traceable](../rules/patient-identity-must-be-traceable.md).
3. Staff record related persons with their relationship and authority (parent of a minor, legal guardian, health-care agent) ([Patient.record-related-person](../patient/patient.md#operations); [Related Person.record](../patient/related-person.md#operations)).
4. Staff record each coverage from the cards with subscriber and relationship, and set the payer order (Medicare Secondary Payer questions for Medicare beneficiaries) ([Health Coverage.record](../../coverage/coverage/health-coverage.md#operations); [Health Coverage.set-order](../../coverage/coverage/health-coverage.md#operations)).
5. Staff open the Patient Account with the guarantor responsible for the patient balance (the Patient, or a parent or guardian for a minor) — [Patient Account.open](../../finance/invoice/billing-account.md#operations); a later change of guarantor applies from a date — [Patient Account.change-responsible-party](../../finance/invoice/billing-account.md#operations) ([Billing Account](../../finance/invoice/billing-account.md#integrity-rules) rule 1).
6. Eligibility is verified for the first service date ([Verify Eligibility and Benefits](verify-eligibility-and-benefits.md)).

## Alternatives / Conditions

- 1a. A candidate is above the threshold but staff are not sure it is the same person: the new record is created and flagged for identity review ([Merge Patient Records](merge-patient-records.md)), rather than guessing.
- 1b. An unidentified Patient in an emergency: a temporary record with a placeholder name is created and reconciled later ([Patient.reconcile-identity](../patient/patient.md#operations)).
- 3a. A Related Person claims authority to act for an adult Patient: the authority is verified before it is used ([Related Person.verify-authority](../patient/related-person.md#operations)).
- 4a. No coverage: the Patient is registered as self-pay and offered a good-faith estimate.
- 4b. Injury from work or a vehicle accident: the workers' compensation or auto claim is recorded as primary for that condition, with the claim number and adjuster.

## Outcome

One record for the person, ready to schedule and bill.

## Output

Patient record; related persons; coverages in order; guarantor.

## Postconditions

Every identifier keeps its source and dates; possible duplicates are queued for review.

## Related Use Cases

[Schedule Appointment](schedule-appointment.md) and [Verify Eligibility and Benefits](verify-eligibility-and-benefits.md) follow; [Merge Patient Records](merge-patient-records.md) resolves duplicates; [Capture Consent](capture-consent.md) records the Patient's consents.

## Invoked Entity Operations

[Patient.search](../patient/patient.md#operations); [Patient.register](../patient/patient.md#operations); [Patient.update-demographics](../patient/patient.md#operations); [Patient.record-related-person](../patient/patient.md#operations); [Patient.reconcile-identity](../patient/patient.md#operations); [Related Person.record](../patient/related-person.md#operations); [Related Person.verify-authority](../patient/related-person.md#operations); [Health Coverage.record](../../coverage/coverage/health-coverage.md#operations); [Health Coverage.set-order](../../coverage/coverage/health-coverage.md#operations); [Patient Account.open](../../finance/invoice/billing-account.md#operations); [Patient Account.change-responsible-party](../../finance/invoice/billing-account.md#operations)

## Role definitions

- [Patient](../roles/patient.md)
- [Related Person](../roles/related-person.md)
- [Scheduler](../roles/scheduler.md)
