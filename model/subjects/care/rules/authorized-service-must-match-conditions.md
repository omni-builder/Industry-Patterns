---
type: business-rule
title: "Authorized Service Must Match Conditions"
description: "A service billed under a prior authorization must match its Patient, service codes, provider or location, remaining quantity and dates."
tags: [health-care, canonical-model, business-rule]
---

# Authorized Service Must Match Conditions

## Statement

A service performed and billed under a Prior Authorization must match the authorization's Patient, service codes, rendering Provider or Location where stated, remaining quantity in its unit (visits, units or days), and effective dates.

## Applies To

Signing a visit or service delivery, creating its charges, and claim scrubbing.

## Condition

The Patient's Payer requires authorization for the service.

## Constraint / Result

The service consumes the authorization's quantity on its date of service; a service outside the dates, beyond the remaining quantity, with a different code or by a provider or location the authorization excludes is not billed to that Payer, and is worked as an extension request, a self-pay or financial agreement, or a denial.

## Exceptions

An approved amendment or extension recorded by the Payer; emergency services where the Payer's rules or law waive authorization.

## Canonical entities

- [Prior Authorization](../../case/decision/prior-authorization.md)
