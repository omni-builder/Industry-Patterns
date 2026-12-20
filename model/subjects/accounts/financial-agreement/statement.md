---
type: entity
title: "Statement"
---

# Statement

Subject: [Financial Accounts](../README.md). ABE: [Financial Agreement](README.md).

## Definition and detail

A governed presentation of Account activity, balances, fees, interest, and required disclosures for a period.

Logical attributes: Statement Identifier; Statement Type; Statement Cycle; Period Start; Period End; Cut-off Time; Generated Date; Account; Opening Balance; Total Credits; Total Debits; Fees Charged; Interest Paid or Charged; Closing Balance; Minimum Payment Due; Payment Due Date; Currency; Delivery Channel; Delivery Status; Version.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#statement) | Statement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Account](account.md) | produces | Statement | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Reconciliation](../../finance/payment/reconciliation.md) | compares | Statement | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Open cycle → Cut off**: the cycle's cut-off passes; later bookings go to the next cycle.
- **Cut off → Generated**: the statement is produced and proves (rule 2).
- **Generated → Delivered or Undeliverable**: it reaches the customer through the chosen channel, or is returned.
- **Delivered → Superseded**: a corrected version replaces it; the original stays on record.

## Operations

- cut-off
- generate
- deliver
- correct

## Integrity rules

1. A statement covers transactions booked from the previous cut-off up to its own cut-off on the [Business Day Calendar](../financial-institution/business-day-calendar.md). An item booked after cut-off with an earlier value date appears on the next statement with its value date shown.
2. The opening balance equals the previous statement's closing balance, and the closing balance equals opening balance plus credits minus debits; a statement that does not prove is not issued.
3. Statements are issued at least as often as the product and regulation require: for example under US Regulation E, monthly for any month with an electronic transfer and at least quarterly otherwise; under Regulation Z, a credit card statement is delivered at least 21 days before the payment due date.
4. An issued statement is never regenerated in place; a correction is a new version that references the original.
5. A statement returned as undeliverable stops further mail delivery and starts a lost-contact review, which feeds the [Account](account.md) dormancy and escheatment rules.
