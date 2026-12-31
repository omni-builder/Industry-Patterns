---
type: entity
title: "Claim Denial"
---

# Claim Denial

Subject: [Health Care](../README.md).

Specializes: [Case](../../case/case/case.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Denial (Health Care); Denial (Physical Therapy).

## Definition and detail

The billing office's managed follow-up of a claim or claim line that a Payer denied, rejected as unprocessable, or paid below the contracted amount, from finding the cause to a resolution: a corrected claim, an appeal, billing another payer or the Patient, or a write-off. The Payer's decision itself is the [Claim Adjudication](claim-adjudication.md) and its [Claim Adjustments](claim-adjustment.md); the Claim Denial is the provider's work on it.

Logical attributes: Denial Identifier; Health Care Claim; Claim Lines; Claim Adjudication; Payer; Denied Amount; Denial Category (eligibility or coverage; authorization or referral; medical necessity; coding or modifier; missing information; timely filing; duplicate; coordination of benefits; non-covered service; underpayment); Reason and Remark Codes; Root Cause; Preventable Indicator; Owner; Opened Date; Appeal Deadline; Status; Resolution (corrected claim; appeal; billed to another payer; transferred to patient responsibility; written off); Recovered Amount; Written-Off Amount.

### In industries

- **Denial** (Health Care): Worked in queues by payer and category, prioritized by amount and by the days left before the appeal or corrected-claim deadline; denial rates by category and preventable share are the measures revenue-cycle managers watch.
- **Denial** (Physical Therapy): The frequent categories are missing or exhausted authorization, plan-of-care certification missing or late, units above the payer's limit, the KX modifier missing above the therapy threshold, and correct-coding bundling of same-day services.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#remittance-denials-and-appeals) | Denial |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#claims-and-remittance) | Denial |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Denial | arises from | [Adjudication](claim-adjudication.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| Denial | is pursued by | [Appeal](appeal.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

- **Open → In Work**: an owner is assigned and the root cause is identified.
- **In Work → Resolution Pending**: a corrected or replacement claim, an appeal, or a claim to another payer is submitted.
- **Resolution Pending → Resolved**: the Payer's new adjudication is posted, or the appeal is decided.
- **In Work or Resolution Pending → Resolved**: the amount is written off with approval, or transferred to patient responsibility where rule 4 allows it.
- **Resolved → Closed**: root cause and preventable indicator are recorded. Terminal.
- **Resolved or Closed → In Work** (reopened): a later appeal level is pursued or the Payer reprocesses the claim.

## Operations

- open
- assign
- resubmit-corrected-claim
- appeal
- write-off
- transfer-to-patient
- resolve
- close

## Integrity rules

1. A denial is opened for each claim line adjudicated with a denying or reducing reason code (see [Claim Adjustment](claim-adjustment.md) rule 3), for a claim the Payer rejected as unprocessable, and for an underpayment beyond tolerance ([Claim Adjudication](claim-adjudication.md) rule 6).
2. The appeal deadline is computed from the date the adjudication was received, using the Payer's rules (Medicare redetermination: 120 days; commercial plans: per contract, often 60 to 180 days); the corrected-claim deadline is the Payer's timely-filing limit from the date of service. After both deadlines pass, the denial can only be resolved by write-off.
3. A write-off needs a reason; above the amount the business sets it also needs a manager's approval.
4. A denied amount adjusted under group CO (for example no authorization, timely filing, bundling) is never transferred to the Patient. A Medicare medical-necessity denial may be transferred to the Patient only when a valid Advance Beneficiary Notice was signed before the service and the line carried the GA modifier; otherwise the provider is liable.
5. A denial cannot be closed without a root cause and a preventable indicator.
