---
type: entity
title: "SIM Profile"
---

# SIM Profile

Subject: [Service Provisioning and Networks](../README.md). ABE: [Network Resource](README.md).

Specializes: [Network Resource](network-resource.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

The subscriber identity module of a mobile line, as a physical SIM card or a downloadable eSIM profile: it carries the subscriber identity (IMSI) and credentials the network authenticates, and is paired with one mobile service at a time.

Logical attributes: SIM Identifier (ICCID); Form (physical SIM or eSIM); IMSI; eUICC Identifier (EID); Profile State; Lifecycle Status; Paired Service; Batch; Stock Location or Dealer; Activation Code Status; Last Swap At.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#sim-profile) | SIM Profile |
| GSMA SGP.22 | eSIM Profile |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| SIM Profile | holds | [Communication Identifier](communication-identifier.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- Physical SIM: **In Stock → Allocated** (to a store, dealer, or order) **→ Active** (paired with a mobile service and activated) **→ Suspended → Active**; **Active → Swapped Out** (replaced by another SIM) or **Deactivated**; **Deactivated or Swapped Out → Retired** (terminal, never reissued).
- eSIM profile states follow GSMA SGP.22: **Released** (available for download) **→ Downloaded → Installed → Enabled ↔ Disabled → Deleted** (terminal). The business status of the line follows the service, not the profile state.

## Operations

- allocate
- pair
- activate
- suspend
- swap
- deactivate
- release-profile
- record-download
- retire

## Integrity rules

1. A SIM Profile is paired with at most one mobile Service Instance at a time, and a mobile line has exactly one primary active SIM Profile (companion devices such as watches have their own profiles under a multi-SIM offering).
2. A SIM swap requires strong authentication of the account holder or an authorized user; after a swap the line is flagged for a hold period (default 72 hours) during which port-out requests and changes to account contact details are held for verification.
3. An eSIM activation code is single-use; a profile that was downloaded cannot be downloaded again, and a reinstall needs a newly released profile.
4. A Retired or Swapped Out SIM is never paired again; its IMSI is not reassigned while any usage or lawful-retention period for it is open.
