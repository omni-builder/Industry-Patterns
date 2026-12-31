---
type: entity
title: "Billing Account"
---

# Billing Account

Subject: [Billing and Payments](../README.md).

Also known as: Billing Account (Insurance), Billing Account (Telecommunications), Patient Account (Health Care).

## Definition and detail

The account that groups a customer's charges, invoices, payments, credits, and balance under one responsible Party and one billing arrangement.

Logical attributes: Billing Account Identifier; Account Number; Account Status; Billing Method; Billing Frequency; Currency; Responsible Party.

### In industries

- **Billing Account** (Insurance): A financial account grouping Policy charges (premium, taxes, fees), invoices, payments, credits, and balances for one or more Policies. Attributes: Billing Account Identifier; Account Number; Account Status; Billing Method; Billing Frequency; Currency; Responsible Party.
- **Billing Account** (Telecommunications): A grouping of recurring, usage, one-time, adjustment, tax, invoice, and payment activity. Its bill cycle day sets the charging periods that proration uses; an overdue balance (excluding amounts under open billing dispute) starts the [dunning treatment](../collection-case/collection-case.md) for the account's collection class. Attributes: Billing Account Identifier; Billing Account Number; Status; Bill Cycle; Currency; Payment Terms; Responsible Party; Delivery Preference.
- **Patient Account** (Health Care): The account that holds a guarantor's patient-responsibility balances (copayments, coinsurance, deductibles, non-covered and self-pay services), separate from what Payers owe; statements, payment plans, prepayments and collection status belong to it, and contractual (group CO) adjustments never reach it. See [Patient Account](../../../../industry-patterns/health-care.md#charges-patient-billing-and-payments).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#billing-and-commission) | Billing Account |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#customers-accounts-and-subscriptions) | Billing Account |
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#charges-patient-billing-and-payments) | Patient Account |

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
| Patient Account | belongs to | [Guarantor](../../party/party/guarantor.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

- **Pending → Active**: the responsible Party is identified and accepted (where the business requires, after a credit check or a deposit), and the billing arrangement (method, frequency or bill cycle, currency, delivery) is set.
- **Active → Closing → Closed**: the last billed item is removed or ends; a final invoice is issued, any credit balance is refunded or transferred, and any debit balance is paid or written off. Closed is terminal.

Collection is not an account status: an overdue balance opens a [Collection Case](../collection-case/collection-case.md) for the account, which stays Active while the case runs.

## Operations

- open
- add-billed-item
- move-billed-item
- change-bill-cycle
- change-responsible-party
- close

## Integrity rules

1. A billing account has one responsible Party and one currency at a time; a change of responsible Party takes effect from a date, and balances already billed stay with the Party who was responsible when they were billed unless the new Party accepts them in writing.
2. Every billed item (a Policy, Subscription, Product Instance, rental, or Patient visit) is billed through exactly one billing account on any date; moving it to another account takes effect from a date, and charges for periods before that date stay on the old account.
3. A change of bill cycle takes effect at the next cycle boundary; the partial period between the old and new cycle dates is billed once, prorated, never twice or not at all.
4. The balance is the sum of open invoice amounts due less unallocated Payments and credits; a negative balance is a credit balance owed to the Party, never silently forfeited.
5. An account with active billed items or a non-zero balance cannot be closed.
