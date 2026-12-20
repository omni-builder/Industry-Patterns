---
type: entity
title: "Claim Exposure"
---

# Claim Exposure

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Loss Event](README.md).

## Definition and detail

One claimant's demand under one [Coverage](../coverage/coverage.md) within an [Insurance Claim](../coverage/insurance-claim.md): the unit that is assessed, reserved, settled and paid. A single auto accident may have an exposure for the insured's vehicle under collision, one for the other driver's vehicle under property-damage liability and one for a passenger's injury under bodily-injury liability, each with its own coverage decision, reserves and payments.

Logical attributes: Exposure Identifier; Exposure Type (property damage, bodily injury, medical payments, loss of use, defense); Claim; Claimant; Coverage; Insured Object; Coverage Position; Exposure Status; Assigned Handler; Limit Applied; Deductible Applied; Annual Statement Line; Accident Year; Opened Date; Closed Date; Close Reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#claim-exposure) | Claim Exposure |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Claim](../coverage/insurance-claim.md) | contains | Claim Exposure | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim Exposure | evaluates | [Coverage](../coverage/coverage.md) | M:1 | [insurance](../../../../industry-patterns/insurance.md) |
| Claim Exposure | receives | [Claim Assessment](../coverage/claim-assessment.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim Exposure | has | [Reserve](reserve.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim Exposure | resolves through | [Settlement](claim-settlement.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim Exposure | is claimed by | [Claim Party](../../party/party/party-role.md) | M:1 | [insurance](../../../../industry-patterns/insurance.md) |
| [Recovery](recovery.md) | is credited to | Claim Exposure | M:1 | [insurance](../../../../industry-patterns/insurance.md) |
| Claim Exposure | is charged with | [Claim Payment](../../finance/payment/disbursement.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

Two dimensions are tracked separately.

Handling status:

- **Open**: set up with a claimant, a Coverage and an initial reserve.
- **Open → Closed**: paid in full, settled, denied, withdrawn, or closed without payment; the close reason is recorded.
- **Closed → Reopened**: a supplement, a new demand, a suit, or a recovery requires further handling.

Coverage position:

- **Pending**: coverage is being investigated.
- **Pending → Accepted**: the policy responds without reservation.
- **Pending → Reserved Rights**: the Insurer handles the exposure while reserving its right to deny on cited provisions.
- **Reserved Rights → Accepted** or **Reserved Rights → Denied**: the reserved question is decided.
- **Pending → Denied** or **Pending → Partially Denied**: the policy does not respond, or responds only in part.

## Operations

- open
- determine-coverage
- deny
- close
- reopen

## Integrity rules

1. An exposure names exactly one claimant and one [Coverage](../coverage/coverage.md) of the Policy version in force on the loss date; a coverage not on that version cannot be chosen.
2. When the exposure is opened, an initial loss [Reserve](reserve.md) is set, from the business's average reserve for the exposure type unless the handler sets an amount.
3. Indemnity is paid only when the Coverage Position is Accepted, or Reserved Rights for amounts the reservation letter does not dispute. Expense (defense, independent adjuster, appraisal) may be paid while coverage is Pending or Reserved Rights.
4. A denial cites the coverage, [Exclusion](../policy/exclusion.md) or condition relied on (form, edition, paragraph), references the [Claim Assessment](../coverage/claim-assessment.md) and evidence, is made by someone whose [Authority Limit](authority-limit.md) includes denial, and is sent to the claimant in writing within the claim's Coverage Decision Due Date. Denial reduces the loss reserve to zero.
5. A reservation of rights is sent in writing to the insured, citing the provisions on which rights are reserved, as soon as the coverage question is known and before the Insurer takes control of the defense.
6. Total indemnity paid on all exposures sharing a limit stays within the [Coverage Term](../policy/coverage-term.md) limits (per person, per occurrence, aggregate); the deductible is applied once per its basis across those exposures.
7. An exposure is closed only when every one of its reserves has zero outstanding and no payment is approved but not issued.
