---
type: entity
title: "Claim Assessment"
---

# Claim Assessment

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Coverage](README.md).

## Definition and detail

An evidence-based evaluation of coverage, causation, liability, damage, benefit eligibility, or amount.

Logical attributes: Assessment Identifier; Assessment Type; Assessment Status; Assessed Date; Assessor; Finding; Amount; Rationale; Evidence Reference.

### In industries

- **Claim Assessment** (Insurance): An adjuster's or expert's evaluation of one [Claim Exposure](../loss-event/claim-exposure.md): coverage (does the policy respond, under which provisions), liability (percentage of fault of each party), damages (repair estimate, appraisal, medical evaluation), or causation. A coverage assessment sets the exposure's Coverage Position; a damages assessment is the basis for the reserve and the settlement range. Attributes: Assessment Identifier; Assessment Type; Claim Exposure; Assessor; Assessed Date; Finding; Liability Percentage; Estimated Amount; Policy Provisions Cited; Evidence Reference; Superseded By. Rules: an assessment is final once recorded; a later assessment supersedes it with a reason and both are kept.
- **Adjudication** (Health Care, Physical Therapy): not a Claim Assessment. A Payer's decision on a Health Care Claim (allowed, paid, adjusted, denied and patient-responsibility amounts per line) is its own concept: see [Claim Adjudication](../../care/claim-adjudication/claim-adjudication.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#claim-assessment) | Claim Assessment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Claim Exposure](../loss-event/claim-exposure.md) | receives | Claim Assessment | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Operations

- record
- supersede
