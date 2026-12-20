---
type: entity
title: "Referral"
---

# Referral

Subject: [Health Care](../README.md). ABE: [Care Plan](README.md).

Specializes: [Request](../../request/request/request.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A Provider's request that another Provider or Organization evaluate, advise, or deliver care.

Logical attributes: Referral Identifier; Referral Type; Referral Status; Requested Date; Priority; Reason; Referred From; Referred To; Expiration Date.

### In industries

- **Referral** (Physical Therapy): A request or recommendation for physical therapy evaluation or treatment; its type may be a physician, internal, self, employer, or insurer referral, or a post-operative protocol, and it may limit the number of visits. Attributes: Referral Identifier; Referral Type; Referral Status; Referral Date; Referring Provider; Reason; Diagnosis or Concern; Requested Service; Priority; Expiration Date; Visit Limit.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#referral) | Referral |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#referral) | Referral |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Referral | may initiate | [Therapy Episode](../../../../industry-patterns/physical-therapy-clinic.md#concepts-applications-typically-add) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
