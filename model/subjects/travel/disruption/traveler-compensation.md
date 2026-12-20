---
type: entity
title: "Traveler Compensation"
---

# Traveler Compensation

Subject: [Travel](../README.md). ABE: [Disruption](README.md).

Also known as: Denied Boarding Compensation; Delay Compensation.

## Definition and detail

Money, a voucher, loyalty value, or a service owed or offered to a Traveler because of a [Disruption](disruption.md), with its legal or commercial basis. Statutory compensation (for example under EU Regulation 261/2004, its UK equivalent, or the US denied-boarding rule) is owed whatever the fare; goodwill compensation is the Supplier's choice.

Logical attributes: Compensation Identifier; Traveler; Disruption; Legal Basis (regulation, Supplier policy, goodwill); Compensation Type (cash, voucher, loyalty value, meal, accommodation, transport); Flight Distance; Arrival Delay; Amount; Currency; Reduction Applied; Status; Offered At; Accepted At; Paid At; Payment Reference.

Care (meals, refreshments, hotel, transport to it) owed while the Traveler waits is recorded as Traveler Compensation of a service type; it is independent of monetary compensation.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#traveler-compensation) | Traveler Compensation |
| EU Regulation 261/2004 | Compensation; Right to Care; Right to Reimbursement or Re-routing |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Disruption](disruption.md) | gives rise to | Traveler Compensation | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Traveler Compensation | is owed to | [Traveler](../traveler/traveler.md) | M:1 | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

- **Assessed → Offered → Accepted → Paid**: entitlement is established, offered, accepted, and paid.
- **Assessed → Not Eligible**: the rules give no entitlement; the reason is recorded.
- **Offered → Claimed**: the Traveler declines the offer and claims the statutory amount; the claim is assessed and paid or refused.
- **Offered → Declined**: the Traveler refuses goodwill compensation.

Paid, Not Eligible, and Declined are terminal.

## Operations

- assess
- offer
- accept
- pay
- refuse

## Integrity rules

These rules state EU Regulation 261/2004 as the most widely applied example; other jurisdictions use the same shape with their own amounts.

1. The regulation applies to flights departing from an EU airport on any carrier, and to flights arriving in the EU on an EU carrier.
2. The amount is set by great-circle distance: EUR 250 up to 1,500 km; EUR 400 for flights within the EU over 1,500 km and for other flights of 1,500 to 3,500 km; EUR 600 for all other flights over 3,500 km.
3. Compensation is owed for involuntary denied boarding; for a cancellation notified less than 14 days before departure (unless the rerouting offered keeps within the regulation's time limits); and for arrival at the final destination three hours or more late. It is not owed for a cancellation or delay caused by extraordinary circumstances; denied boarding for overbooking is never extraordinary.
4. The amount is halved when the rerouting offered arrives within 2 hours of the original arrival (flights up to 1,500 km), 3 hours (1,500 to 3,500 km), or 4 hours (over 3,500 km).
5. A voucher replaces cash only with the Traveler's signed agreement.
6. Care is owed during a long delay or after denied boarding or cancellation, whatever the cause; it is recorded and paid separately from compensation.
7. Compensation is paid at most once per Traveler per Disruption; an amount already paid voluntarily is offset against a later statutory claim.
8. Under the US denied-boarding rule, involuntarily bumped passengers receive a multiple of their one-way fare depending on how late they arrive, capped at the amounts the regulator publishes; the Traveler may demand payment in cash.
