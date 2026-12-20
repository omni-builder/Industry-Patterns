---
type: entity
title: "Endorsement"
---

# Endorsement

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Policy](README.md).

## Definition and detail

The written amendment attached to a [Policy](policy.md) that adds, removes, or changes its terms, usually a numbered [Policy Form](../insurance-product/policy-form.md) completed with the policy's own values. It is the document, not the change: the change that puts it into effect is a [Policy Transaction](policy-transaction.md), and one transaction may attach several endorsements. Endorsements attached at issue are part of the original contract. Practitioners also call a midterm policy change "an endorsement"; model that as the transaction.

Logical attributes: Endorsement Identifier; Endorsement Number (sequence on the policy); Policy Form (form number and edition date); Effective Date; Description; Manuscript Indicator; Scheduled Values (the policy-specific entries completed on the form).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#endorsement) | Endorsement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Policy Transaction](policy-transaction.md) | may create | Endorsement | 1:0..M | [insurance](../../../../industry-patterns/insurance.md) |
| Endorsement | uses | [Policy Form](../insurance-product/policy-form.md) | M:1 | [insurance](../../../../industry-patterns/insurance.md) |

## Integrity rules

1. An Endorsement's [Policy Form](../insurance-product/policy-form.md) must be approved for the policy's jurisdiction and Product Version and effective on the endorsement's effective date. A manuscript (non-standard) endorsement requires underwriter approval and is flagged for the jurisdiction's filing rules.
2. An Endorsement's effective date is the effective date of the [Policy Transaction](policy-transaction.md) that attaches it, or the term effective date when it is attached at issue.
3. An issued Endorsement is not edited; a change attaches a new endorsement and, where needed, removes the old one from a later effective date.
