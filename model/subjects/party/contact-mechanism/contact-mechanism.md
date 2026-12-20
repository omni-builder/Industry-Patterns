---
type: entity
title: "Contact Mechanism"
---

# Contact Mechanism

Subject: [Parties and Roles](../README.md). ABE: [Contact Mechanism](README.md).

## Definition and detail

A means by which a Party can be contacted.

Logical attributes: Contact Mechanism Identifier; Mechanism Type; Value; Status; Verified Indicator; Effective From; Effective Through.

Specializations: Postal Address; Email Address; Telephone Number; Web Address; Communication Identifier.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#contact-mechanism) | Contact Mechanism |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Party](../party/party.md) | uses | Contact Mechanism | M:M through Party Contact | [cross-industry](../../../../industry-patterns/cross-industry.md) |

## Operations

- add-mechanism
- verify
- end-use

## Integrity rules

1. The verified indicator is set only by a recorded verification (a confirmation code, a returned letter, a successful call), with its date.
2. A notice the law or the agreement requires to be delivered to a verified address is not sent to an unverified mechanism.
3. A mechanism used by any communication is ended (Effective Through), never deleted, so the record of where each communication went stays intact.
