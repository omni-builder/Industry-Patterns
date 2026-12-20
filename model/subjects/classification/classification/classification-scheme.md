---
type: entity
title: "Classification Scheme"
---

# Classification Scheme

Subject: [Classification](../README.md). ABE: [Classification](README.md).

Also known as: Code System (Health Care).

## Definition and detail

A governed vocabulary or taxonomy.

Logical attributes: Scheme Identifier; Scheme Name; Scheme Version; Scheme Status; Effective From; Effective Through.

### In industries

- **Code System** (Health Care): a versioned code set used to code diagnoses, procedures, services, observations and claim adjustments: CPT and HCPCS for services, ICD-10-CM for diagnoses, LOINC for observations, SNOMED CT for clinical findings, plus place-of-service, modifier and adjustment-reason code lists. Each version has effective dates; each code is valid for a period within it, and a service or diagnosis is coded with the version in effect on its date, never recoded when a later version is published. Attributes: Code System URI or Name; Publisher; Version; Effective From; Effective Through; License Terms.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#classification-scheme) | Classification Scheme |
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#code-system) | Code System |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Classification Scheme | contains | [Classification](classification.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |

## Integrity rules

1. A published scheme version is not edited: adding, renaming, or retiring categories publishes a new version with its own effective date.
2. A scheme states whether its categories are mutually exclusive for a subject, since assignment rules depend on it.
