---
type: entity
title: "Insured Object"
---

# Insured Object

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Policy](README.md).

## Definition and detail

A thing, person, location, or activity scheduled on a [Policy](policy.md) and protected by one or more of its Coverages: a vehicle, a building, a scheduled item, an insured life, a business operation. It is the policy-level record of the [Risk Item](../underwriting-case/risk-item.md) that was underwritten.

Logical attributes: Insured Object Identifier; Object Type; Description; External Identifier (vehicle identification number, address, serial number); Valuation and Valuation Basis (actual cash value, replacement cost, agreed value); Location; Additional Interests (mortgagee, loss payee, lienholder); Status; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#insured-object) | Insured Object |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Policy](policy.md) | covers | Insured Object | M:M through Coverage | [insurance](../../../../industry-patterns/insurance.md) |
| [Coverage](../coverage/coverage.md) | protects | Insured Object | M:0..1 | [insurance](../../../../industry-patterns/insurance.md) |

## Integrity rules

1. A payment for damage to an Insured Object that has a mortgagee, loss payee or lienholder names that Additional Interest as a payee, as the policy's mortgage or loss-payable clause requires, unless it has released its interest in writing.
2. Every Additional Interest receives notice of cancellation or non-renewal of the [Policy](policy.md) within the period the clause or jurisdiction sets.
3. An object removed from the Policy keeps its history: removal sets Effective Through, and losses dated before it remain covered.
