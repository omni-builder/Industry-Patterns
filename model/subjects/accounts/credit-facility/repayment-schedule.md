---
type: entity
title: "Repayment Schedule"
---

# Repayment Schedule

Subject: [Financial Accounts](../README.md). ABE: [Credit Facility](README.md).

## Definition and detail

A versioned plan of expected principal, interest, fee, and escrow obligations.

Logical attributes: Schedule Identifier; Version; Version Reason (origination, rate reset, modification, prepayment recast, forbearance); Effective Date; Amortization Method (level payment, equal principal, interest-only period, balloon); Payment Frequency; Installment Count; Installment Amount; Rate at Generation; Day-Count Convention; First Payment Date; Maturity Date; Balloon Amount; Status; Calculation Reference.

For an amortizing loan this is the **amortization schedule**: each installment's split between interest and principal, and the principal outstanding after it.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#repayment-schedule) | Repayment Schedule |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Loan](loan.md) | has | Repayment Schedule | 1:M versions | [financial-services](../../../../industry-patterns/financial-services.md) |
| Repayment Schedule | contains | [Scheduled Payment](scheduled-payment.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Draft → Active**: the loan is disbursed or the modification takes effect.
- **Active → Superseded**: a new version replaces it from its effective date. Terminal.
- **Active → Completed**: every installment is paid or the loan is paid off. Terminal.

## Operations

- generate
- recast
- supersede

## Integrity rules

1. The principal due across a version's installments equals the principal it amortizes (original principal plus capitalized amounts minus prepayments, on its effective date); the last installment absorbs rounding.
2. A level installment is P × r / (1 − (1 + r)^−n), where P is the principal, r the periodic rate, and n the number of installments; each installment's interest is the outstanding principal times the periodic rate (or, for daily simple interest, the interest accrued by the day-count convention since the last payment).
3. Due dates fall on the contractual day of each period, moved by the agreement's business-day convention ([Business Day Calendar](../financial-institution/business-day-calendar.md)).
4. A new version never changes installments already due; it starts with a future installment, and earlier versions are kept.
5. A balloon schedule states the balloon amount and date; an interest-only schedule states when amortization starts.
