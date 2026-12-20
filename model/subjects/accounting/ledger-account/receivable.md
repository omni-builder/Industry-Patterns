---
type: entity
title: "Receivable"
---

# Receivable

Subject: [Accounting](../README.md). ABE: [Ledger Account](README.md).

## Definition and detail

An amount owed to the Organization, recorded from an Invoice or other claim until settled.

Logical attributes: Receivable Identifier; Debtor; Source Document (Invoice, claim, or other); Original Amount; Open Amount; Currency; Document Date; Due Date; Days Past Due; Ageing Bucket; Collection Status; Credit Loss Allowance; Written Off Amount; Ledger Account.

The receivable is the accounting view of what an issued [Invoice](../../finance/invoice/invoice.md) leaves unpaid: payments, credits, and write-offs reduce its open amount, and its ageing drives collection ([Collection Case](../../finance/collection-case/collection-case.md)) and the allowance for expected credit losses (ASC 326, IFRS 9).

### In industries

- **Receivable** (Professional Services): what the Client owes on issued invoices, reported by Engagement and partner; the Engagement Partner is usually accountable for collecting it, an amount overdue beyond the terms (for example 60 days) can suspend new work on the Engagement, and unbilled work in progress is not a receivable but a contract asset ([Contract Balance](../performance-obligation/contract-balance.md)).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#receivable) | Receivable |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Invoice](../../finance/invoice/invoice.md) | creates | Receivable | 1:0..1 | [professional-services](../../../../industry-patterns/professional-services.md) |
| Receivable | is recorded in | [Ledger Account](ledger-account.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |

## Lifecycle

- **Open → Partially Settled → Settled**: payments and credits are allocated to it until the open amount is zero. Settled is terminal.
- **Open → Past Due**: the due date passes with an open amount; it ages through the buckets (1–30, 31–60, 61–90, over 90 days) and may enter collection.
- **Open or Past Due → Disputed → Open**: the debtor disputes part of it; the disputed part is not pursued until the dispute is decided.
- **Past Due → Written Off**: it is judged uncollectable and written off against the credit loss allowance with approval. Terminal; a later recovery is recorded as a new receipt, not by reopening it.

## Integrity rules

1. Every receivable traces to the document that created it; open amount = original amount − allocated payments − credits − write-offs, and it is never negative (an overpayment is a credit balance owed to the debtor).
2. Ageing is counted from the due date, not the document date; the ageing buckets and the allowance are recalculated at each reporting date.
3. A write-off needs approval within the approver's limit and a recorded reason; it is posted against the allowance for credit losses, not directly to revenue.
4. The sum of open receivables in the subledger equals the balance of the receivables control Ledger Account at each period end.
