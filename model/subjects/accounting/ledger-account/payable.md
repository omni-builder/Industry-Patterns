---
type: entity
title: "Payable"
---

# Payable

Subject: [Accounting](../README.md). ABE: [Ledger Account](README.md).

## Definition and detail

An amount the Organization owes, recorded from a supplier invoice or other obligation until paid.

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Payable | is recorded in | [Ledger Account](ledger-account.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Supplier Account](../../party/customer-account/supplier-account.md) | has | Payable | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Disbursement](../../finance/payment/disbursement.md) | settles | Payable | M:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
