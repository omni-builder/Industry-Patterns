---
type: entity
title: "Provider"
---

# Provider

Subject: [Health Care](../README.md). ABE: [Health Care Organization](README.md).

Specializes: [Party Role](../../party/party/party-role.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Therapy Provider (Physical Therapy).

## Definition and detail

A Party authorized or assigned to deliver, order, supervise, interpret, or coordinate care.

Logical attributes: Provider Identifier; National Provider Identifier (United States: type 1 for an individual, type 2 for an organization); Provider Type; Provider Status; Primary Specialty and Taxonomy; Licenses (jurisdiction, number, effective period); Payer Enrollments (payer, effective period, status); Effective From; Effective Through.

On a claim the same Party can appear in several capacities: the **billing provider** (the organization or individual paid), the **rendering provider** (who performed the service), the **referring or ordering provider**, and the **supervising provider**. Each must be enrolled with the Payer where the Payer requires it.

### In industries

- **Therapy Provider** (Physical Therapy): A physical therapist (licensed; evaluates, plans, treats and supervises), a physical therapist assistant (licensed or certified; treats under a therapist's plan and supervision; carries the CQ payment modifier with Medicare), or an aide or technician (not a Provider for billing: aide time is not billable as skilled therapy). Attributes: Provider Identifier; Discipline; License Type and Number; License State; NPI; Payer Enrollments; Supervising Therapist reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#provider) | Provider |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#therapy-provider) | Therapy Provider |
| HL7 FHIR (standard) | Practitioner; Organization |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Provider | performs | [Practitioner Role](practitioner-role.md) | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| Provider | participates in | [Encounter](../encounter/encounter.md) | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| Therapy Provider | receives | [Provider Assignment](../../work/work-effort/assignment.md) | 1:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

- **Proposed → Credentialed → Active**: licenses, board certifications, sanctions screening and references are verified, then privileges or a role are granted.
- **Active → Suspended** and back: a license lapses, a sanction appears, or privileges are restricted pending review.
- **Active → Inactive**: the Provider leaves; terminal for new care, records retained.
- Payer enrollment has its own status per Payer (applied, enrolled, terminated) and is not implied by credentialing.

## Operations

- register
- verify-credential
- enroll-with-payer
- assign-role
- suspend-role

## Integrity rules

1. A Provider may perform, order or sign care only within an active role, license, organization, Location and scope on the date ([provider-must-act-within-active-scope](../rules/provider-must-act-within-active-scope.md)).
2. A license or certification past its expiration date suspends the Provider's clinical roles from the next day until renewal is verified.
3. A claim may name a Provider as rendering, referring or billing provider only when the Provider's NPI is recorded and, for Payers that require it, the Provider's enrollment with that Payer is effective on the date of service.
4. A Provider found on a federal or state exclusion list cannot render, order or refer services billed to a public program.
