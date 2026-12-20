---
type: entity
title: "Rating Plan"
---

# Rating Plan

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Insurance Product](README.md).

## Definition and detail

A governed, versioned method for determining premium for a product in a jurisdiction: the base rates, the [Rating Factors](rating-factor.md) and their tables, and the order in which they are applied, as filed with the regulator.

Logical attributes: Rating Plan Identifier; Plan Name; Version; Jurisdiction; Status; Currency; Filing Reference; New Business Effective Date; Renewal Effective Date; Effective Through; Calculation Rule Reference; Minimum Premium.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#rating-plan) | Rating Plan |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Rating Plan | uses | [Rating Factor](rating-factor.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Product Version](../../product/product/product-version.md) | is rated by | Rating Plan | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Integrity rules

1. A Policy Period is rated on the version effective for its jurisdiction on the term effective date: new-business terms by the New Business Effective Date, renewals by the Renewal Effective Date.
2. Midterm changes and premium audits are rated with the version used for the term, not the version current on the processed date.
3. A version in use on any Policy is never changed; a rate change is a new version with its own effective dates.
4. Every premium calculation keeps the version, the factor values used and the intermediate results, so the premium can be reproduced and explained to the regulator or policyholder.
