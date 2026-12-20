---
type: business-rule
title: "Authorization Does Not Replace Consent"
description: "A Payer's prior authorization does not substitute for the Patient's consent, a valid clinical order, or a required referral."
tags: [health-care, canonical-model, business-rule]
---

# Authorization Does Not Replace Consent

## Statement

An approved Prior Authorization permits the Payer's funding of a service; it does not establish the Patient's consent to it, a valid signed order for it, the referral the Payer or state may also require, or the Provider's scope to perform it.

## Applies To

Scheduling, check-in and service delivery for services under a prior authorization.

## Condition

An approved Prior Authorization exists for the service.

## Constraint / Result

Consent to treat (and informed consent for procedures), the signed order, any required referral and the Provider's scope are each checked on their own; a service with an authorization but without any of them is refused.

## Exceptions

Only where governing law provides authority without consent (for example emergency treatment of an incapacitated Patient), recorded with the legal basis.

## Canonical entities

- [Prior Authorization](../../case/decision/prior-authorization.md)
- [Consent](../../information/consent/consent.md)
