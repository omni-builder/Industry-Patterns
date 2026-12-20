---
type: entity
title: "Insurance Claim"
---

# Insurance Claim

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Coverage](README.md).

Specializes: [Claim](claim.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Claim (Insurance).

## Definition and detail

A Claim arising from a Loss Event, seeking Policy benefits, defense, indemnity, service, or another contractual response to the loss. It is handled through its Claim Exposures, each assessed, reserved, and settled on its own.

Logical attributes: Claim Identifier; Claim Number; Claim Type; Claim Status; Reported Date; Loss Date; Opened Date; Closed Date; Policy; Reporting Party; Assigned Adjuster.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#claim) | Claim |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Loss Event](../loss-event/loss-event.md) | gives rise to | Claim | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Policy](../policy/policy.md) | responds to | Claim | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim | has | [Claim Party](../../party/party/party-role.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim | contains | [Claim Exposure](../loss-event/claim-exposure.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim | contains | Evidence Item and Claim Note (review) | 1:M each | [insurance](../../../../industry-patterns/insurance.md) |
| Claim | may produce | [Recovery](../loss-event/recovery.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim | may produce | [Reinsurance Claim](../reinsurance-contract/reinsurance-claim.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
