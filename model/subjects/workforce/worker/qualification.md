---
type: entity
title: "Qualification"
---

# Qualification

Subject: [Workforce](../README.md). ABE: [Worker](README.md).

## Definition and detail

Evidence that a Person or organization meets a training, license, certification, competency, or authorization requirement. A Qualification is the home of certification detail (issuer, reference or certificate number, issue and expiry dates); a [Worker Skill](worker-skill.md) that requires certification references it.

Logical attributes: Qualification Identifier; Qualification Type; Holder; Issuer; Reference; Status; Issued Date; Expiration Date; Scope; Evidence Document.

### In industries

- **Qualification** (Crane Rental): Operator certification by crane type and capacity (in the US, OSHA 1926.1427, for example through NCCCO), rigger and signal-person qualification, and inspector competence, each with an expiry; checked for every work date before a Crew Assignment is confirmed. Attributes: Certification Body; Crane Type; Capacity Range; Expiration Date; Practical Exam Date.
- **Producer License** (Insurance): A license issued by a jurisdiction to an agent, broker or agency for stated lines of authority (property, casualty, life, health), with a license number and expiry. A producer may sell or service a Policy, and be paid commission on it, only while licensed for the line in the policy’s jurisdiction; see [Policy](../../coverage/policy/policy.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#qualification) | Qualification |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Operator](worker.md) | holds | Qualification | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
