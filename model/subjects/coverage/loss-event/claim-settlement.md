---
type: entity
title: "Claim Settlement"
---

# Claim Settlement

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Loss Event](README.md).

Also known as: Settlement (Insurance).

## Definition and detail

An agreed resolution of all or part of an [Insurance Claim](../coverage/insurance-claim.md) or [Claim Exposure](claim-exposure.md): the amount or remedy offered, the claimant's acceptance, and the release given in return. It is paid through one or more Claim Payments ([Disbursements](../../finance/payment/disbursement.md)); it is not the interbank or partner [Settlement](../../finance/payment/settlement.md) that discharges payment obligations between institutions.

Logical attributes: Settlement Identifier; Settlement Type (first-party property, third-party liability, structured, policy limits); Settlement Status; Claim Exposure; Settlement Basis (actual cash value, replacement cost, agreed value, negotiated); Gross Amount; Deductible Applied; Prior Payments; Net Payable; Payees (claimant, attorney, mortgagee, lienholder, medical lien holder); Authorized By; Offered Date; Offer Expiry Date; Accepted Date; Release Type; Release Received Date; Court Approval Required.

A global settlement of several exposures allocates its amount to each exposure, because reserves, limits and statistical reporting are kept per exposure.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#settlement) | Settlement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Claim Exposure](claim-exposure.md) | resolves through | Settlement | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim Settlement | produces | [Claim Payment](../../finance/payment/disbursement.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Proposed**: the handler sets the amount from the damages assessment and negotiation.
- **Proposed → Authorized**: someone whose settlement authority covers the amount authorizes it.
- **Authorized → Offered**: the offer is communicated, with an expiry date.
- **Offered → Accepted**: the claimant accepts; for bodily injury the signed release is received.
- **Offered → Rejected**: the claimant rejects or counters. A counter-offer is a new Proposed settlement.
- **Accepted → Paid**: every payment of Net Payable is issued. Terminal.
- **Proposed, Authorized or Offered → Withdrawn**: the Insurer withdraws or the offer expires. Terminal.
- **Accepted → Voided**: the release is not executed, a required court approval is refused, or the acceptance is rescinded. Terminal; payments issued are voided.

## Operations

- propose
- authorize
- offer
- record-acceptance
- record-rejection
- withdraw
- void

## Integrity rules

1. A settlement is offered only after it is authorized, and the authorizer's settlement [Authority Limit](authority-limit.md) must cover the Gross Amount.
2. Net Payable = Gross Amount − Deductible Applied − Prior Payments of indemnity on the exposure, and is not negative.
3. Gross Amount plus indemnity already paid under the same limit stays within the applicable [Coverage Term](../policy/coverage-term.md) limit. Settling above the limit requires the insured's or an excess insurer's contribution, recorded on the settlement.
4. A time-limited demand to settle within policy limits is escalated on receipt and answered in writing before its deadline; letting it lapse unanswered is refused.
5. A bodily-injury settlement is not paid before the signed release is received, except advance payments made without a release. A settlement with a minor or legally incapacitated claimant is not paid before court approval where the jurisdiction requires it.
6. The payments of a settlement total its Net Payable, and every party with a recorded interest (attorney, mortgagee, lienholder, a medical or government lien holder) is named as payee or has released its interest.
7. On acceptance, the exposure's loss reserve is set to Net Payable less amounts already issued under the settlement.
