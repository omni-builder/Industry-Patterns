---
type: entity
title: "Referral"
---

# Referral

Subject: [Health Care](../README.md).

Specializes: [Request](../../request/request/request.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A Provider's request that another Provider or Organization evaluate, advise, or deliver care for a Patient. For some Payers (HMO and other gatekeeper plans) a referral from the primary care provider is also a condition of coverage, separate from a [Prior Authorization](../../case/decision/prior-authorization.md).

Logical attributes: Referral Identifier; Referral Type; Referral Status; Patient; Requested Date; Priority; Reason; Diagnoses; Requested Service; Referred From (Provider and NPI); Referred To; Payer Referral Number; Visit Limit; Expiration Date.

### In industries

- **Referral** (Physical Therapy): A request or recommendation for physical therapy evaluation or treatment; its type may be a physician, internal, self, employer, or insurer referral, or a post-operative protocol, and it may limit the number of visits. The referring provider is often, but not necessarily, the practitioner who later certifies the plan of care. Attributes: Referral Identifier; Referral Type; Referral Status; Referral Date; Referring Provider; Reason; Diagnosis or Concern; Requested Service; Priority; Expiration Date; Visit Limit.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#scheduling-and-access) | Referral |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#referral-intake-and-episode) | Referral |
| HL7 FHIR (standard) | ServiceRequest (category referral) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Referral | results in | [Episode of Care](../encounter/episode-of-care.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| Referral | may initiate | [Therapy Episode](../encounter/episode-of-care.md) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

- **Received → Under Review**: intake checks the Patient, the referring Provider, the requested service and the Payer's referral requirement.
- **Under Review → More Information Required** and back: a diagnosis, signature, order detail or payer referral number is missing.
- **Under Review → Accepted**: the receiving organization will provide the care; the Patient is contacted to schedule.
- **Under Review → Declined** (out of scope, no capacity, not covered) or **Redirected** (sent to another organization); terminal.
- **Accepted → Fulfilled**: the first visit takes place; the referral is linked to the Episode of Care.
- **Accepted or Fulfilled → Expired**: the expiration date or the visit limit is reached; terminal. Continued care then needs a renewed referral where the Payer or state requires one.

## Operations

- receive
- request-information
- accept
- decline
- fulfill
- expire

## Integrity rules

1. A referral cannot be accepted without the Patient, the referring Provider's identity (and NPI where it must appear on claims), a reason or diagnosis, and the requested service.
2. When the Payer requires a referral, visits are counted against its visit limit and dates; a visit after expiration or beyond the limit is refused for that Payer until the referral is renewed.
3. A referral is evaluated independently of payer authorization and of clinical need: having one does not satisfy the others.
