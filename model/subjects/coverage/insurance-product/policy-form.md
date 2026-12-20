---
type: entity
title: "Policy Form"
---

# Policy Form

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Insurance Product](README.md).

## Definition and detail

A governed contractual document used by a Product Version (coverage form, endorsement form, declarations, notice, or disclosure), identified by form number and edition date, and filed with the regulators of each jurisdiction where it is used. Forms may be bureau forms (in the US, commonly ISO) or the Insurer's own.

Logical attributes: Form Identifier; Form Number; Edition Date; Form Title; Form Type; Bureau or Proprietary; Jurisdiction; Filing Reference; Filing Status (filed, approved, disapproved, withdrawn); New Business Effective Date; Renewal Effective Date; Withdrawal Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#policy-form) | Policy Form |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Endorsement](../policy/endorsement.md) | uses | Policy Form | M:1 | [insurance](../../../../industry-patterns/insurance.md) |

## Integrity rules

1. A form is attached to a Policy only in a jurisdiction where its filing is approved (or filed, where the jurisdiction allows file-and-use), and only when its New Business Effective Date (new business) or Renewal Effective Date (renewals) is on or before the term effective date.
2. A withdrawn edition is not attached to new business after its Withdrawal Date; on renewal it is replaced by its successor edition from that edition's renewal effective date.
3. A form edition, once used on a Policy, is never changed; a revised wording is a new edition date.
