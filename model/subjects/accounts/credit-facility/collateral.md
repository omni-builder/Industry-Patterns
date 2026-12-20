---
type: entity
title: "Collateral"
---

# Collateral

Subject: [Financial Accounts](../README.md). ABE: [Credit Facility](README.md).

## Definition and detail

An asset or right supporting an obligation.

Logical attributes: Collateral Identifier; Collateral Type; Description; Owner; Valuation; Valuation Method; Valuation Date; Next Revaluation Date; Haircut; Lendable Value; Currency; Lien Priority; Lien Perfection Status; Lien Perfected Date; Insurance Expiry; Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#collateral) | Collateral |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Collateral Asset Administration; Collateral Allocation Management |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Credit Facility](credit-facility.md) | is secured by | Collateral | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Loan](loan.md) | is secured by | Collateral | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Proposed → Pledged**: the owner pledges it and the lien is perfected (registered or filed).
- **Pledged → Released**: the obligations it secures are paid, or a partial release is approved. Terminal.
- **Pledged → In Enforcement → Liquidated**: after default, the institution repossesses or forecloses and sells it; proceeds are applied to the debt. Terminal.

## Operations

- pledge
- perfect-lien
- revalue
- release
- enforce

## Integrity rules

1. Loan-to-value is the secured exposure divided by the lendable value (valuation minus haircut) of the collateral securing it; a draw that would take it above the agreed maximum (for example 80%) is refused or needs credit approval.
2. Collateral is revalued at the frequency its type requires (for example listed securities daily, real estate every one to three years or on a trigger event); a stale valuation is flagged and its lendable value is not increased.
3. A lien is perfected before a secured loan is disbursed.
4. Collateral is released only when every obligation it secures is paid, or when a partial release leaves loan-to-value within the limit.
5. Liquidation proceeds pay enforcement costs and then the secured debt in its waterfall order; any surplus goes to the owner or to junior lienholders.
