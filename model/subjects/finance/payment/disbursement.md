---
type: entity
title: "Disbursement"
---

# Disbursement

Subject: [Billing and Payments](../README.md). ABE: [Payment](README.md).

Specializes: [Payment](payment.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Claim Payment (Insurance).

## Definition and detail

A Payment the business makes out to a payee to discharge what it owes: a claim payment, a [Refund](refund.md), a payout, or another outbound settlement. It is approved before it is issued and can be voided or stopped after issue.

Logical attributes: Disbursement Identifier; Disbursement Type; Disbursement Status; Payee; Amount; Currency; Payment Method; Approved Date; Issued Date; Payment Reference.

### In industries

- **Claim Payment** (Insurance): A payment made to satisfy an approved benefit, expense, service, or [Claim Settlement](../../coverage/loss-event/claim-settlement.md), charged to a Claim Exposure and drawing down its Reserve. Attributes: Claim Payment Identifier; Payment Type; Payment Status; Requested Date; Approved Date; Issued Date; Amount; Currency; Payee; Payment Reference; Claim Exposure; Cost Category (indemnity or expense); Reserve Eroded; Void or Stop-Payment Date; Void or Stop-Payment Reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#claim-payment) | Claim Payment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Settlement or approved expense (review) | produces | Claim Payment | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
