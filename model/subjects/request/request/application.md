---
type: entity
title: "Application"
---

# Application

Subject: [Requests, Quotes, and Orders](../README.md).

Also known as: Product Application (Financial Services), Insurance Application (Insurance), Patient Intake (Physical Therapy).

## Definition and detail

A formal request by an applicant to be accepted for a product, agreement, account, coverage, or service, supplying the information and declarations the provider needs to decide on it.

Logical attributes: Application Identifier; Application Number; Application Type; Application Status; Submitted Date; Applicant; Requested Product or Service; Channel; Decision; Decision Date.

### In industries

- **Product Application** (Financial Services): A request to establish or change a Financial Agreement or Account. Attributes: Application Identifier; Application Number; Application Type; Application Status; Submitted Date; Requested Product Version; Applicant; Channel; Decision Date.

- **Insurance Application** (Insurance): A formal request for insurance containing applicant declarations and risk information. Attributes: Application Identifier; Application Number; Application Type; Application Status; Submitted Date; Requested Effective Date; Applicant; Product Version; Source Channel.
- **Patient Intake** (Physical Therapy): A controlled collection of demographic, contact, medical, functional, financial, consent, and administrative information before care begins. Attributes: Intake Identifier; Intake Status; Started Date; Completed Date; Source; Preferred Communication; Accessibility Need; Responsible Staff.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#customer-onboarding-and-due-diligence) | Product Application |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#application-and-underwriting) | Insurance Application |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#referral-intake-and-episode) | Patient Intake |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Applicant](../../party/party/party.md) | submits | Product Application | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Applicant](../../party/party/party-role.md) | submits | Insurance Application | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Insurance Application | describes | [Risk Item](../../coverage/underwriting-case/risk-item.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Product Application | establishes | [Financial Agreement](../../accounts/financial-agreement/financial-agreement.md) | 1:0..M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Product Application | triggers | [Due Diligence Case](../../accounts/due-diligence-case/due-diligence-case.md) | 1:0..1 | [financial-services](../../../../industry-patterns/financial-services.md) |
