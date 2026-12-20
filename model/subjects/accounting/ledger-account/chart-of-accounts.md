---
type: entity
title: "Chart of Accounts"
---

# Chart of Accounts

Subject: [Accounting](../README.md). ABE: [Ledger Account](README.md).

## Definition and detail

The governed set of Ledger Accounts an Organization records its transactions in.

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Chart of Accounts | contains | [Ledger Account](ledger-account.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Organization](../../party/party/organization.md) | maintains | Chart of Accounts | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
