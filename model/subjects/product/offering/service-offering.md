---
type: entity
title: "Service Offering"
---

# Service Offering

Subject: [Products, Offerings, and Prices](../README.md). ABE: [Offering](README.md).

Specializes: [Offering](offering.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A defined service option with price, estimated duration, scope, eligibility and availability.

Logical attributes: Service Offering Identifier; Name; Service; Scope Description; Pricing Basis (fixed fee, rate, time and materials, subscription); Estimated Duration; Eligibility; Availability; Version; Status; Effective From; Effective Through.

### In industries

- **Service Offering** (Professional Services): a packaged service a practice sells (an audit, a security assessment, an implementation package), with its standard scope, deliverables, staffing model, and pricing basis; an Engagement that includes it starts from its scope and estimate and records any deviation.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#service-offering) | Service Offering |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Engagement](../../agreement/agreement/engagement.md) | includes | Service Offering | M:M | [professional-services](../../../../industry-patterns/professional-services.md) |

## Integrity rules

1. When an accepted Service Offering's definition is revised, the revision is a new version; Quotes, Orders, and Agreements already accepted keep the version they were accepted under.
