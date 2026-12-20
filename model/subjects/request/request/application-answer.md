---
type: entity
title: "Application Answer"
---

# Application Answer

Subject: [Requests, Quotes, and Orders](../README.md). ABE: [Request](README.md).

Also known as: Intake Response (Physical Therapy).

## Definition and detail

A recorded response to a question or required declaration on an Application.

Logical attributes: Answer Identifier; Question Code; Answer Value; Answer Date; Answered By; Source; Verification Status.

### In industries

- **Application Answer** (Insurance): A response to an underwriting question or required declaration on an Insurance Application.

- **Intake Response** (Physical Therapy): A Patient- or representative-supplied response to a clinic question. Attributes: Response Identifier; Question Code; Response Value; Recorded Date; Respondent; Source; Verification Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#application-answer) | Application Answer |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#intake-response) | Intake Response |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Insurance Application](application.md) | contains | Application Answer | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Patient Intake](application.md) | contains | Intake Response | 1:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
