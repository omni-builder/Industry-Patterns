---
type: entity
title: "Credit Facility"
---

# Credit Facility

Subject: [Financial Accounts](../README.md). ABE: [Credit Facility](README.md).

Specializes: [Agreement](../../agreement/agreement/agreement.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An Agreement defining credit capacity and borrowing terms.

Logical attributes: Facility Identifier; Facility Type; Revolving Indicator; Facility Status; Approved Limit; Utilized Amount; Pending Draws; Available Amount; Currency; Start Date; Availability Period End; Maturity Date; Borrower; Commitment Fee Rate; Covenants; Next Review Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#credit-facility) | Credit Facility |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Credit Facility |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Credit Facility | governs | [Loan](loan.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Credit Facility | is secured by | [Collateral](collateral.md) | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Proposed → Approved**: credit approves the limit and terms at the authority level the amount requires.
- **Approved → Available**: the conditions precedent are met (documents signed, collateral perfected) and draws may be made.
- **Available → Suspended → Available**: a covenant breach or event of default stops new draws until it is waived or cured.
- **Available → Expired, Terminated, or Fully Drawn**: the availability period ends, a party terminates, or a non-revolving facility is fully drawn. Terminal for new draws; the loans under it run to repayment.

## Operations

- approve
- make-available
- draw
- suspend
- review
- terminate

## Integrity rules

1. Available amount = approved limit − outstanding principal of loans under it − pending draws − letters of credit and guarantees issued against it; a draw above the available amount is refused.
2. Repayment restores availability on a revolving facility, and does not on a non-revolving one.
3. No draw is made before the conditions precedent are met, during a suspension, or after the availability period ends.
4. A commitment fee accrues daily on the undrawn committed amount at the agreed rate.
5. A facility is reviewed by its review date (commonly annually); an overdue review blocks new draws unless credit extends it.
