---
type: entity
title: "Evidence"
---

# Evidence

Subject: [Documents and Evidence](../README.md). ABE: [Evidence](README.md).

Also known as: Certificate of Insurance (Crane Rental), Identity Evidence (Financial Services), Evidence Item (Insurance).

## Definition and detail

A sourced document, image, record, statement, assertion, or verification result kept to support a business decision, such as establishing identity or authority or evaluating a claim.

Logical attributes: Evidence Identifier; Evidence Type; Evidence Status; Source; Issuer; Reference; Received or Issued Date; Expiration Date; Verification Status; Integrity Hash.

### In industries

- **Certificate of Insurance** (Crane Rental): The customer's insurer's certificate that the customer holds the cover the Rental Agreement requires, most importantly for bare rental: physical damage to rented equipment and general liability naming the rental company as loss payee or additional insured. Its expiration date is checked before each line goes on rent. Attributes: Insurer; Policy Number; Cover Types; Limits; Named Additional Insured; Effective Date; Expiration Date.
- **Identity Evidence** (Financial Services): A sourced document, assertion, or verification result used to establish a Customer's identity or authority. Attributes: Evidence Identifier; Evidence Type; Issuer; Reference; Issued Date; Expiration Date; Verification Status; Verified Date; Source; Integrity Hash.
- **Service Evidence** (Equipment Service): Photos, measurements, checklist answers, and the customer's signature captured on a Service Visit, each with who captured it and when; it supports billing, warranty claims to the manufacturer, and regulated inspection records.

- **Evidence Item** (Insurance): A document, image, statement, report, estimate, invoice, record, or other information used in claim evaluation. Attributes: Evidence Identifier; Evidence Type; Evidence Status; Received Date; Source; Description; Integrity Hash; Confidentiality Classification.
- **Supporting Document** (Health Care): Documentation sent to a Payer to support a claim, an authorization request or an appeal (visit notes, plan of care, outcome scores, operative report), in reply to a records request or attached to a claim by attachment control number. See [Supporting Document](../../../../industry-patterns/health-care.md#supporting-document).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#certificate-of-insurance) | Certificate of Insurance |
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#identity-evidence) | Identity Evidence |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#evidence-item) | Evidence Item |
