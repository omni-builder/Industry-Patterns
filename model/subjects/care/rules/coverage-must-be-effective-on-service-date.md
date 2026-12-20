---
type: business-rule
title: "Coverage Must Be Effective On Service Date"
description: "Health Coverage used for an estimate, an authorization or a claim must be effective and verified for the Patient on the date of service."
tags: [health-care, canonical-model, business-rule]
---

# Coverage Must Be Effective On Service Date

## Statement

A Health Coverage may be used for an estimate, a prior authorization or a claim line only if the Payer's latest eligibility response shows it active for the Patient on that line's date of service, and it holds the order position (primary, secondary) the claim states.

## Applies To

Patient responsibility estimates, prior-authorization requests, check-in, and claim scrubbing.

## Condition

A coverage is selected for a service date.

## Constraint / Result

- The date of service falls within the coverage's effective period as last reported by the Payer, and the verification is no older than the period the business sets (commonly 30 days and never from a previous benefit year); otherwise verification is repeated first.
- Member identifier, subscriber, Patient name and date of birth match the Payer's response; a mismatch blocks claim submission until corrected.
- A claim for a date the Payer reported inactive is not submitted to that Payer; the service is billed to the next coverage in order or to the Patient.

## Exceptions

Retroactive enrollment (for example Medicaid eligibility granted back to an earlier date) is held as pending until the Payer confirms it; services in the retroactive period are then billed within the Payer's timely-filing rules for retroactive eligibility.

## Canonical entities

- [Health Coverage](../../coverage/coverage/health-coverage.md)
- [Eligibility Verification](../../coverage/coverage/eligibility-verification.md)
