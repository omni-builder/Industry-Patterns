---
type: entity
title: "Financial Instrument"
---

# Financial Instrument

Subject: [Financial Accounts](../README.md). ABE: [Financial Instrument](README.md).

## Definition and detail

A governed definition or issued instance of a security, fund, derivative, currency, or other tradable financial asset.

Logical attributes: Instrument Identifier; Instrument Type; Instrument Name; Issuer; Currency; Market Identifier; Issue Date; Maturity Date; Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#financial-instrument) | Financial Instrument |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Financial Instrument Reference Data Management |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Order](trade-order.md) | is for | Financial Instrument | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Position](investment-position.md) | holds | Financial Instrument | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |
