---
type: entity
title: "Health Care Organization"
---

# Health Care Organization

Subject: [Health Care](../README.md). ABE: [Health Care Organization](README.md).

Specializes: [Organization](../../party/party/organization.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Physical Therapy Clinic (Physical Therapy).

## Definition and detail

An organization responsible for arranging, governing, funding, or delivering health-care services.

Logical attributes: Organization Identifier; Organization Name; Organization Type (provider organization, hospital, clinic, payer, public health agency); Organization Status; Organization NPI; Tax Identifier; Accreditation reference; Payer Enrollments; Effective From; Effective Through.

### In industries

- **Physical Therapy Clinic** (Physical Therapy): A private practice, hospital outpatient department, rehabilitation agency or home-health organization providing therapy. Its setting decides the Medicare rules that apply (private-practice supervision, institutional billing on the facility claim form). Attributes: Clinic Identifier; Clinic Name; Practice Setting; Organization NPI; Tax Identifier; Locations; Payer Enrollments.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#health-care-organization) | Health Care Organization |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#physical-therapy-clinic) | Physical Therapy Clinic |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Health Care Organization | operates | [Facility](../../location/facility/facility.md) | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Practitioner Role](practitioner-role.md) | acts for | Health Care Organization | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Encounter](../encounter/encounter.md) | is provided by | Health Care Organization | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| Physical Therapy Clinic | operates | [Clinic Location](../../location/facility/facility.md) | 1:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
