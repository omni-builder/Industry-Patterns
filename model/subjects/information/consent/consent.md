---
type: entity
title: "Consent"
---

# Consent

Subject: [Information Governance](../README.md). ABE: [Consent](README.md).

Also known as: Advance Beneficiary Notice (Physical Therapy).

## Definition and detail

A party's or an authorized representative's permission, refusal, or directive concerning a specified use of their information or a specified activity, for a stated purpose, scope, and period.

Logical attributes: Consent Identifier; Consent Type; Consent Status; Decision; Given By; Recorded By; Effective From; Effective Through; Scope; Revocation Date.

### In industries

- **Consent** (Health Care): A Patient's or authorized representative's permission, refusal, or directive concerning care, disclosure, research, or another specified activity. It concerns a Patient and authorizes or refuses a defined purpose, actor, information scope, or service.
- **Advance Beneficiary Notice** (Physical Therapy): Medicare's written notice, signed before a service the provider expects Medicare to deny as not medically necessary, naming the service, the reason and the estimated cost, with the Patient's chosen option. Without a valid notice the provider cannot bill the Patient for the denied service; claim lines carry modifier GA when a notice is on file. See [Advance Beneficiary Notice](../../../../industry-patterns/physical-therapy-clinic.md#advance-beneficiary-notice).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#consent) | Consent |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#advance-beneficiary-notice) | Advance Beneficiary Notice |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Consent | given by | [Patient](../../care/patient/patient.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| Consent | given by | [Related Person](../../care/patient/related-person.md) | M:0..1 | [health-care](../../../../industry-patterns/health-care.md) |

## Operations

- propose
- record-decision
- activate
- revoke
- expire
- correct

## States

proposed; active; inactive; rejected; revoked; entered-in-error

## Rules

Health Care rules:


- [consent-evaluated-by-purpose-scope-and-time](../../care/rules/consent-evaluated-by-purpose-scope-and-time.md)
- [authorization-does-not-replace-consent](../../care/rules/authorization-does-not-replace-consent.md)
