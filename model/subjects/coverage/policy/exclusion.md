---
type: entity
title: "Exclusion"
---

# Exclusion

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Policy](README.md).

## Definition and detail

A provision of the policy wording under which loss or liability that would otherwise fall within a [Coverage](../coverage/coverage.md) is not covered (for example wear and tear, intentional acts, flood under a homeowners form). It is cited by form and paragraph when a claim is denied.

Logical attributes: Exclusion Identifier; Exclusion Code; Description; Policy Form Reference (form number, edition and paragraph); Effective From; Effective Through; Buy-back Coverage (the coverage that restores what it excludes, where one exists).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#exclusion) | Exclusion |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Coverage](../coverage/coverage.md) | is subject to | Exclusion | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Integrity rules

1. An Exclusion applies to a loss only if it is part of the policy version in force on the loss date; an exclusion added by a later endorsement does not apply to earlier losses.
2. A denial or partial denial of a [Claim Exposure](../loss-event/claim-exposure.md) based on an Exclusion cites its form, edition and paragraph.
