---
type: entity
title: "Site Assessment"
---

# Site Assessment

Subject: [Locations and Sites](../README.md). ABE: [Site](README.md).

Also known as: Site Survey (Crane Rental).

## Definition and detail

An assessment of conditions, access, measurements, requirements, and risks at a [Site](site.md) before work is estimated or scheduled.

### In industries

- **Site Survey** (Crane Rental): A controlled assessment of the site, load path, access, setup area, hazards, and coordination requirements, done before a crane is quoted or planned for a site the provider does not know. It is the source of the allowable ground bearing pressure and the power-line distances the [Lift Plan](../../document/controlled-document/lift-plan.md) checks against. Attributes: Survey Identifier; Survey Status; Survey Date; Surveyor; Site; Request; Setup Area Dimensions; Access Route Restrictions (width, height, weight, turning); Ground Description; Allowable Ground Bearing Pressure; Bearing Pressure Source (geotechnical report, site engineer, assumed table value); Underground Services; Overhead Power Lines (voltage, distance); Adjacent Structures; Findings; Media Reference; Recommended Action; Approval Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#site-survey) | Site Survey |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Lift Request](../../request/request/service-request.md) | receives | Site Survey | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |

## Lifecycle

- **Requested → Scheduled**: an assessor and a date are agreed with the site contact.
- **Scheduled → Completed**: findings, measurements, and media are recorded.
- **Completed → Accepted**: the party who relies on it (estimator, planner) accepts it as the basis for the quote or plan.
- **Accepted → Superseded**: a later assessment of the same site and purpose replaces it; terminal.
- **Requested or Scheduled → Cancelled**: the assessment is no longer needed; terminal.

## Operations

- request
- schedule
- record-findings
- accept
- supersede
- cancel

## Integrity rules

1. A Site Assessment references the [Site](site.md) it assesses.
2. An assessment that an estimate or plan relied on is kept as it was recorded; a later reassessment is a new Site Assessment.
3. Each measurement or condition records its source and whether it was measured, documented by a third party, or assumed; an assumed value is shown as assumed wherever it is relied on.
