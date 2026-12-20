---
type: use-case
title: "Verify Eligibility And Benefits"
description: "Confirm with the Payer that the Patient's coverage is active for the planned service, record the benefits per service type, set the coverage order, and estimate what the Patient will owe."
tags: [health-care, canonical-model, use-case]
---

# Verify Eligibility And Benefits

## Goal

Know, before the Patient is seen, which Payer will pay, in which order, what the plan covers for this service, whether authorization or a referral is needed, and what the Patient will be asked to pay.

## Actors

Scheduler or registration staff (primary); Billing Specialist for exceptions; the Payer's eligibility service (external); the Patient supplies cards and answers coordination-of-benefits questions.

## Trigger

An appointment is booked for a new episode or a new Patient, the scheduled visit is within the verification window the business sets (commonly 3 business days before the visit), a new benefit year starts, or the Patient reports a change of insurance.

## Preconditions

The Patient is registered; at least one [Health Coverage](../../coverage/coverage/health-coverage.md) is recorded with Payer, member identifier and subscriber; the planned service and date are known.

## Input

Coverage details, subscriber name and date of birth, planned service type (for example physical therapy, office visit), date of service, rendering Provider and location.

## Context

Most avoidable denials (inactive coverage, wrong payer order, missing authorization) are decided here, days before the visit, and the copayment the front desk collects at arrival comes from the benefits recorded here. A clinic verifies every new episode and re-verifies monthly during long episodes; Patients with several coverages answer the coordination-of-benefits questions once a year, Medicare beneficiaries the Medicare Secondary Payer questions at each new episode.

## Flow

1. Staff select the Patient's coverages for the date of service and confirm the card details with the Patient. *Rules:* [Health Coverage](../../coverage/coverage/health-coverage.md#integrity-rules) rule 3 (subscriber recorded when the Patient is not the subscriber).
2. The system sends an eligibility inquiry for each coverage and the planned service type ([Eligibility Verification.request](../../coverage/coverage/eligibility-verification.md#operations)).
3. The Payer's response is recorded as received, with each benefit per service type: active coverage, copayment, coinsurance, deductible and out-of-pocket remaining, visit limits used and remaining, authorization required, network status ([Eligibility Verification.record-response](../../coverage/coverage/eligibility-verification.md#operations)). *Rules:* [Eligibility Verification](../../coverage/coverage/eligibility-verification.md#integrity-rules) rule 4 (Payer corrections to member data are applied).
4. Staff confirm the coverage order from the Patient's answers and the responses ([Health Coverage.set-order](../../coverage/coverage/health-coverage.md#operations)) and mark the coverages verified ([Health Coverage.verify](../../coverage/coverage/health-coverage.md#operations)). *Rules:* [Health Coverage](../../coverage/coverage/health-coverage.md#integrity-rules) rule 2 (one coverage per order position, with its basis), rule 4 (injury coverage only for the accepted injury); [coverage-must-be-effective-on-service-date](../rules/coverage-must-be-effective-on-service-date.md).
5. Staff review the benefits that matter for the episode and resolve discrepancies ([Eligibility Verification.review](../../coverage/coverage/eligibility-verification.md#operations)). *Rules:* [Eligibility Verification](../../coverage/coverage/eligibility-verification.md#integrity-rules) rule 3 (authorization required starts [Request Prior Authorization](request-prior-authorization.md)), rule 5 (visit limits compared with the visits planned).
6. The system prepares a Patient Responsibility Estimate ([Patient Responsibility Estimate.draft](../../request/quote/quote.md#operations); [Patient Responsibility Estimate.price](../../request/quote/quote.md#operations)) from the Payer's contracted amount for the planned services and the remaining deductible, coinsurance and copayment; staff give the Patient the expected copayment and estimate before the visit ([Patient Responsibility Estimate.issue](../../request/quote/quote.md#operations)).

## Alternatives / Conditions

- 2a. The Payer offers no electronic inquiry (some workers' compensation and auto carriers, small plans): staff call or use the Payer's portal and record the representative's name and call reference as the source.
- 3a. The response says coverage inactive or member not found: staff check the card and subscriber data and send a corrected inquiry; if still inactive, the Patient is asked for other coverage or offered self-pay terms, and the appointment is flagged ([Eligibility Verification](../../coverage/coverage/eligibility-verification.md#integrity-rules) rule 2).
- 3b. No response in the time the business sets: the visit may proceed as unverified only with the Patient told that they may be responsible; the verification is repeated before the claim.
- 4a. The Patient has Medicare and an employer plan: the Medicare Secondary Payer answers decide the order (for example the employer plan is primary for a working beneficiary when the employer has 20 or more employees).
- 5a. The benefits show the plan requires a primary-care referral: the scheduler requests it from the referring office before the visit.
- 6a. The Patient is uninsured or chooses self-pay and the service is scheduled at least 3 business days ahead: a good faith estimate is given in writing within the federal deadlines (1 business day after scheduling when the visit is 3 to 9 business days away, 3 business days when it is 10 or more).

## Outcome

Each coverage is verified, ordered, or found inactive with evidence; the benefits for the service are recorded; the Patient knows the expected copayment and estimate.

## Output

Eligibility Verification records with benefits; coverage order; authorization or referral needs; Patient Responsibility Estimate.

## Postconditions

The verification is valid for decisions for the window the business sets; the claim for the visit will be billed in the recorded coverage order.

## Related Use Cases

[Register Patient](register-patient.md) precedes it; [Request Prior Authorization](request-prior-authorization.md) follows when a benefit requires it; [Check In Patient](check-in-patient.md) uses its copayment; [Submit Claim](submit-claim.md) relies on its coverage order.

## Invoked Entity Operations

[Eligibility Verification.request](../../coverage/coverage/eligibility-verification.md#operations); [Eligibility Verification.record-response](../../coverage/coverage/eligibility-verification.md#operations); [Eligibility Verification.review](../../coverage/coverage/eligibility-verification.md#operations); [Health Coverage.set-order](../../coverage/coverage/health-coverage.md#operations); [Health Coverage.verify](../../coverage/coverage/health-coverage.md#operations); [Patient Responsibility Estimate.draft](../../request/quote/quote.md#operations); [Patient Responsibility Estimate.price](../../request/quote/quote.md#operations); [Patient Responsibility Estimate.issue](../../request/quote/quote.md#operations)

## Role definitions

- [Scheduler](../roles/scheduler.md)
- [Billing Specialist](../roles/billing-specialist.md)
- [Patient](../roles/patient.md)
