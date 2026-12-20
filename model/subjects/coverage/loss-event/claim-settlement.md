---
type: entity
title: "Claim Settlement"
---

# Claim Settlement

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Loss Event](README.md).

Also known as: Settlement (Insurance).

## Definition and detail

An agreed resolution of all or part of an [Insurance Claim](../coverage/insurance-claim.md) or [Claim Exposure](claim-exposure.md): the amount or remedy offered, the claimant's acceptance, and the release given in return. It is paid through one or more Claim Payments ([Disbursements](../../finance/payment/disbursement.md)); it is not the interbank or partner [Settlement](../../finance/payment/settlement.md) that discharges payment obligations between institutions.

Logical attributes: Settlement Identifier; Settlement Type; Settlement Status; Offered Date; Accepted Date; Gross Amount; Deductible Amount; Net Amount; Payee; Release Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#settlement) | Settlement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Claim or Exposure (review) | resolves through | Settlement | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
