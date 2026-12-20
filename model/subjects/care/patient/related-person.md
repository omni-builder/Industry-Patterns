---
type: entity
title: "Related Person"
---

# Related Person

Subject: [Health Care](../README.md). ABE: [Patient](README.md).

Specializes: [Party Role](../../party/party/party-role.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A Person related to a Patient for care, consent, contact, or financial purposes.

Logical attributes: Related Person Identifier; Relationship Type (parent, spouse, guardian, health-care agent, caregiver, emergency contact, guarantor, subscriber); Legal Authority (none, parent of a minor, legal guardian, health-care power of attorney, personal representative) and its evidence; Relationship Status; Effective From; Effective Through; Contact Priority.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#related-person) | Related Person |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Patient](patient.md) | relates to | Related Person | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Consent](../../information/consent/consent.md) | given by | Related Person | M:0..1 | [health-care](../../../../industry-patterns/health-care.md) |

## Operations

- record
- verify-authority
- end-relationship

## Integrity rules

1. A Related Person can give consent, sign an authorization or receive information on the Patient's behalf only with a recorded legal authority that is effective on the date and covers the act; being listed as an emergency contact grants none.
2. A parent's authority over a minor ends when the minor reaches the age of majority or is emancipated, and does not extend to services the minor may consent to alone under state law.
