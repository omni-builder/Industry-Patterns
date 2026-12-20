---
type: business-rule
title: "Claim Totals Must Reconcile"
description: "A claim's total charge equals the sum of its line charges, and every adjudication posted to it balances charges, payments and adjustments."
tags: [health-care, canonical-model, business-rule]
---

# Claim Totals Must Reconcile

## Statement

A Health Care Claim's total charge equals the sum of its line charges; every Claim Adjudication posted to it balances (line charge minus adjustments equals line paid), and the claim's open balance equals total charge minus payments and adjustments posted from all of its adjudications.

## Applies To

Claim scrubbing, remittance posting, and claim closure.

## Condition

Before submission, before posting an adjudication, and before closing the claim.

## Constraint / Result

A claim whose totals do not reconcile is not submitted; an adjudication that does not balance is held; a claim cannot be closed while its open balance is not zero, and the remaining balance is moved to the next Payer, to patient responsibility, or written off with a reason.

## Exceptions

None; Payer rounding is reflected in the adjustments the Payer sends.

## Canonical entities

- [Health Care Claim](../../coverage/coverage/health-care-claim.md)
- [Claim Adjudication](../claim-adjudication/claim-adjudication.md)
