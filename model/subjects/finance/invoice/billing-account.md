---
type: entity
title: "Billing Account"
---

# Billing Account

Subject: [Billing and Payments](../README.md). ABE: [Invoice](README.md).

Also known as: Billing Account (Insurance), Billing Account (Telecommunications).

## Definition and detail

The account that groups a customer's charges, invoices, payments, credits, and balance under one responsible Party and one billing arrangement.

Logical attributes: Billing Account Identifier; Account Number; Account Status; Billing Method; Billing Frequency; Currency; Responsible Party.

### In industries

- **Billing Account** (Insurance): A financial account grouping Policy charges (premium, taxes, fees), invoices, payments, credits, and balances for one or more Policies. Attributes: Billing Account Identifier; Account Number; Account Status; Billing Method; Billing Frequency; Currency; Responsible Party.
- **Billing Account** (Telecommunications): A grouping of recurring, usage, one-time, adjustment, tax, invoice, and payment activity. Its bill cycle day sets the charging periods that proration uses; an overdue balance (excluding amounts under open billing dispute) starts the dunning treatment for the account's collection class. Attributes: Billing Account Identifier; Billing Account Number; Status; Bill Cycle; Currency; Payment Terms; Responsible Party; Delivery Preference.
- **Patient Account** (Health Care): The account that holds a guarantor's patient-responsibility balances (copayments, coinsurance, deductibles, non-covered and self-pay services), separate from what Payers owe; statements, payment plans, prepayments and collection status belong to it, and contractual (group CO) adjustments never reach it. See [Patient Account](../../../../industry-patterns/health-care.md#patient-account).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#billing-account) | Billing Account |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#billing-account) | Billing Account |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Billing Account | bills | [Policy](../../coverage/policy/policy.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Billing Account | receives | [Invoice](invoice.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Billing Account | receives | [Payment](../payment/payment.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Customer Account](../../party/customer-account/customer-account.md) | has | Billing Account | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Billing Account | receives | [Charge](charge.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Billing Account | receives | [Invoice](invoice.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Billing Account | receives | [Payment](../payment/payment.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Billing Account (Patient Account) | belongs to | [Guarantor](../../party/party/guarantor.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
