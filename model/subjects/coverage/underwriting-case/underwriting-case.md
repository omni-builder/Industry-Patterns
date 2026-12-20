---
type: entity
title: "Underwriting Case"
---

# Underwriting Case

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Underwriting Case](README.md).

Specializes: [Case](../../case/case/case.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A managed evaluation of an Application, Quote, Policy change, or renewal risk.

Logical attributes: Underwriting Case Identifier; Case Type; Case Status; Opened Date; Priority; Assigned Underwriter; Decision Due Date; Product Version.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#underwriting-case) | Underwriting Case |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Underwriting Case | evaluates | [Insurance Application](../../request/request/application.md) | M:0..1 | [insurance](../../../../industry-patterns/insurance.md) |
| Underwriting Case | evaluates | [Quote](../../request/quote/quote.md) | M:0..1 | [insurance](../../../../industry-patterns/insurance.md) |
| Underwriting Case | evaluates | [Policy Transaction](../policy/policy-transaction.md) | M:0..1 | [insurance](../../../../industry-patterns/insurance.md) |
| Underwriting Case | contains | [Underwriting Requirement](underwriting-requirement.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Underwriting Case | produces | [Underwriting Decision](../../case/decision/decision.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Open → Referred**: a rule or the risk’s size requires a decision above the current underwriter’s [Authority Limit](../loss-event/authority-limit.md).
- **Open or Referred → Decided**: the underwriter records the [Underwriting Decision](../../case/decision/decision.md): accept, accept with conditions (modified terms, higher deductible, exclusion), or decline.
- **Open → Withdrawn**: the applicant withdraws or the quote expires. Terminal.

## Integrity rules

1. A case evaluates exactly one subject: an Insurance Application, a Quote, or a Policy Transaction (a midterm change or renewal).
2. A case is not decided while a mandatory [Underwriting Requirement](underwriting-requirement.md) is outstanding, unless the requirement is waived with a reason, or deferred as a binding condition with a due date.
3. The decision records the underwriter, the authority used, the information and rules relied on, and the rationale. A decline gives the reason the jurisdiction requires to be disclosed to the applicant (for example an adverse action notice when a consumer report was used).
4. A risk above the underwriter’s authority (insured value, limit, class of business) is decided only by someone whose authority covers it.
