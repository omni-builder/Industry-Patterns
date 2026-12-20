---
type: entity
title: "Coverage Definition"
---

# Coverage Definition

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Insurance Product](README.md).

## Definition and detail

A product-level definition of one type of protection (collision, dwelling, general liability per occurrence, accidental death benefit), with the limits, deductibles and options a Policy may choose for it and the forms that word it. Policy [Coverages](../coverage/coverage.md) are created from it.

Logical attributes: Coverage Definition Identifier; Coverage Code; Coverage Name; Coverage Type; Required Indicator; Compulsory by Jurisdiction; Minimum Limits by Jurisdiction; Allowed Limits; Allowed Deductibles; Default Limit; Default Deductible; Coverage Trigger (occurrence or claims-made); Annual Statement Line; Statistical Coverage Code; Effective From; Effective Through.

The statistical coverage code follows the statistical plan the Insurer reports under (in the US, commonly an ISO or other bureau plan); the annual statement line is the NAIC line used in statutory reporting.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#coverage-definition) | Coverage Definition |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Product Version](../../product/product/product-version.md) | contains | Coverage Definition | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Coverage](../coverage/coverage.md) | derives from | Coverage Definition | M:1 | [insurance](../../../../industry-patterns/insurance.md) |

## Integrity rules

1. A Coverage Definition marked required, or compulsory in the policy's jurisdiction, cannot be left off or removed from a Policy of the product; its limits cannot be set below the jurisdiction's minimum (for example motor liability financial-responsibility limits such as 25/50/25 thousand in several US states).
2. A Coverage takes only the limits and deductibles the definition allows, unless an underwriter with authority approves an exception.
3. Every Coverage Definition carries an Annual Statement Line and statistical coverage code before it can be used on a Policy, so premium and losses are reportable from the first transaction.
