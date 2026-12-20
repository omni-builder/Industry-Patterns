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
- **Billing Account** (Telecommunications): A grouping of recurring, usage, one-time, adjustment, tax, invoice, and payment activity. Attributes: Billing Account Identifier; Billing Account Number; Status; Bill Cycle; Currency; Payment Terms; Responsible Party; Delivery Preference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#billing-account) | Billing Account |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#billing-account) | Billing Account |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Billing Account | bills | [Policy](../../coverage/policy/policy.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Billing Account | receives | Invoice and Payment (review) | 1:M each | [insurance](../../../../industry-patterns/insurance.md) |
| [Customer Account](../../party/customer-account/customer-account.md) | has | Billing Account | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Billing Account | receives | Charge, Invoice, and Payment (review) | 1:M each | [telecommunications](../../../../industry-patterns/telecommunications.md) |
