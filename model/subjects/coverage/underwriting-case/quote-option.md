---
type: entity
title: "Quote Option"
---

# Quote Option

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Underwriting Case](README.md).

## Definition and detail

One alternative configuration within a Quote.

Logical attributes: Quote Option Identifier; Option Name; Option Status; Premium; Fees; Taxes; Effective Date; Expiration Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#quote-option) | Quote Option |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Quote](../../request/quote/quote.md) | contains | Quote Option | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Quote Option | is bound as | [Policy](../policy/policy.md) | 1:0..1 | [insurance](../../../../industry-patterns/insurance.md) |
| Quote Option | proposes | [Coverage](../coverage/coverage.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Integrity rules

1. A Quote Option is rated on the [Rating Plan](../insurance-product/rating-plan.md) version effective for the jurisdiction on its proposed effective date, and is valid until its Expiration Date (commonly 30 days). Binding after expiry, or with a different effective date, requires the option to be re-rated.
2. Only one Quote Option of a Quote is bound; binding it closes the others as not taken.
3. An option that includes a coverage, limit or risk outside the producer’s binding authority is referred to an underwriter before it can be offered as bindable.
