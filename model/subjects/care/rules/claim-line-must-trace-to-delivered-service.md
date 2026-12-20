---
type: business-rule
title: "Claim Line Must Trace To Delivered Service"
description: "Every Claim Line must trace to a signed, documented service delivery and the charges created from it."
tags: [health-care, canonical-model, business-rule]
---

# Claim Line Must Trace To Delivered Service

## Statement

Every Claim Line must trace to a signed, documented service (encounter, procedure or therapy visit) and to the Charges created from it, for the same Patient, date of service, rendering Provider, service code and units.

## Applies To

Claim assembly and scrubbing.

## Condition

Before a Claim Line is validated.

## Constraint / Result

A line without a signed source document, or whose units exceed the units its Charges carry, is refused; the source note must be signed by the rendering Provider (and co-signed where the Payer requires it) before the claim is submitted.

## Exceptions

Supplies and administrative charges the Payer pays need their own documented source (for example a supply log), not a clinical note.

## Canonical entities

- [Claim Line](../../coverage/coverage/claim-line.md)
- [Health Care Claim](../../coverage/coverage/health-care-claim.md)
