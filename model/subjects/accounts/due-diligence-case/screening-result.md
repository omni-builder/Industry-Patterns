---
type: entity
title: "Screening Result"
---

# Screening Result

Subject: [Financial Accounts](../README.md). ABE: [Due Diligence Case](README.md).

## Definition and detail

A possible or confirmed match produced by sanctions, politically exposed person, adverse-media, or other screening.

Logical attributes: Screening Result Identifier; Screening Type; Screening Trigger (onboarding, list update, data change, payment, periodic); Screened Party; Screened Payment; Result Status; Screened Date; Source List; List Version; Matched List Entry; Match Score; Disposition; Disposition Reason; Reviewer; Second Reviewer; Disposition Time.

Rule: identity evidence and screening results are sourced assertions. Preserve source, time, method, reviewer, disposition, and supporting evidence.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#screening-result) | Screening Result |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Party Lifecycle Management |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Due Diligence Case](due-diligence-case.md) | reviews | Screening Result | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Screening Result | concerns | [Party](../../party/party/party.md) | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Payment Order](../payment-order/payment-order.md) | is screened by | Screening Result | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Potential Match → Under Review**: an analyst takes the match.
- **Under Review → False Positive**: distinguishing identifiers show the screened Party is not the listed one. Terminal.
- **Under Review → True Match**: the screened Party or payment is the listed one; the match is escalated to Compliance for blocking, rejection, or exit, and for reporting. Terminal.
- **Under Review → Escalated**: the analyst cannot decide; a senior reviewer or Compliance decides.

## Operations

- screen
- review
- dispose
- escalate

## Integrity rules

1. A match is a signal, not a finding. Disposing of it requires the distinguishing evidence (date of birth, nationality, address, registration number) and a reason.
2. A True Match disposition, and a False Positive disposition above the score the institution sets, need a second reviewer.
3. A confirmed sanctions match blocks or rejects the funds, refuses onboarding, or freezes the accounts concerned, as the regime requires, and is reported to the sanctions authority within its deadline (for example, to US OFAC within 10 business days).
4. Customers are re-screened when a sanctions list changes (for example within 24 hours of the update) and when their own name, address, or ownership data changes.
5. A payment with an open potential match is not released until the match is dispositioned ([Payment Order](../payment-order/payment-order.md)).
