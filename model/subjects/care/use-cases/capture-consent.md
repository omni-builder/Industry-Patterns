---
type: use-case
title: "Capture Consent"
description: "Record a Patient's consent, refusal, restriction, authorization or financial acknowledgment with its purpose, scope, period and signer, and honor later revocation."
tags: [health-care, canonical-model, use-case]
---

# Capture Consent

## Goal

The organization can show, for any use or disclosure of the Patient's information and for any treatment or financial agreement, what the Patient agreed to, when, for what purpose, and whether it is still in force.

## Actors

Staff or Provider obtaining consent (primary); Patient or authorized [Related Person](../roles/related-person.md) (signer); [Privacy Officer](../roles/privacy-officer.md) (policy owner).

## Trigger

A first visit, a procedure, a disclosure that needs written authorization, a research enrollment, a Patient request for a restriction, or a Medicare service expected not to be covered.

## Preconditions

The Patient is registered; the consent form version for the purpose is current.

## Input

Kind (consent to treat, procedure consent, privacy-practices acknowledgment, HIPAA authorization for a disclosure, 42 CFR Part 2 consent, restriction request, Advance Beneficiary Notice, financial responsibility); purpose; scope (what information, which recipients); period; signer and authority.

## Context

Treatment, payment and health-care operations do not need the Patient's authorization under HIPAA, but disclosures for other purposes (for example marketing, or to an employer) do. Patients may ask to restrict disclosures, and the organization must agree to a restriction on disclosures to a health plan for services the Patient paid in full. Part 2 records need consent for most disclosures. An ABN must be signed before the service to bill the Patient if Medicare denies it.

## Flow

1. Staff present the right form for the purpose and explain it ([Consent.propose](../../information/consent/consent.md#operations)).
2. The Patient or an authorized Related Person signs or refuses; the decision is recorded with signer, authority, date and form version ([Consent.record-decision](../../information/consent/consent.md#operations)). *Rules:* [Related Person](../patient/related-person.md#integrity-rules).
3. An accepted consent becomes active for its purpose, scope and period ([Consent.activate](../../information/consent/consent.md#operations)). *Rules:* [consent-evaluated-by-purpose-scope-and-time](../rules/consent-evaluated-by-purpose-scope-and-time.md).
4. Uses and disclosures are checked against active consents and restrictions before they happen. *Rules:* [authorization-does-not-replace-consent](../rules/authorization-does-not-replace-consent.md); [minimum-necessary-access](../rules/minimum-necessary-access.md).

## Alternatives / Conditions

- 2a. The Patient refuses: the refusal is recorded; care is not refused for a refused privacy acknowledgment, but a procedure is not performed without its consent.
- 2b. The Patient lacks capacity: an authorized Related Person signs with the authority recorded; in an emergency treatment proceeds under implied consent, recorded by the Provider.
- 3a. A restriction request: the Privacy Officer decides whether to agree, except that a restriction on disclosure to a health plan for a service paid in full must be agreed; agreed restrictions are recorded as Access Restrictions.
- 3b. An ABN: it names the service, the reason Medicare may not pay, and the estimated cost, and the Patient's option choice; the claim line carries the GA modifier.
- 4a. The Patient revokes: the consent is revoked from that date; disclosures already made are not undone ([Consent.revoke](../../information/consent/consent.md#operations)).
- 4b. The consent's end date passes: it expires ([Consent.expire](../../information/consent/consent.md#operations)).
- 4c. A consent was recorded wrongly (wrong form, wrong Patient): it is corrected with a reason ([Consent.correct](../../information/consent/consent.md#operations)).

## Outcome

An active, refused, revoked or expired consent with its purpose, scope, period and signer.

## Output

Consent record and signed form; access restrictions; ABN.

## Postconditions

Access and disclosure decisions use the current consents.

## Related Use Cases

[Check In Patient](check-in-patient.md) collects routine forms; [Invoke Emergency Access](invoke-emergency-access.md) can override restrictions; [Review Access Audit](review-access-audit.md) checks that they were honored.

## Invoked Entity Operations

[Consent.propose](../../information/consent/consent.md#operations); [Consent.record-decision](../../information/consent/consent.md#operations); [Consent.activate](../../information/consent/consent.md#operations); [Consent.revoke](../../information/consent/consent.md#operations); [Consent.expire](../../information/consent/consent.md#operations); [Consent.correct](../../information/consent/consent.md#operations)

## Role definitions

- [Patient](../roles/patient.md)
- [Related Person](../roles/related-person.md)
- [Privacy Officer](../roles/privacy-officer.md)
