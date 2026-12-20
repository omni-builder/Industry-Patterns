---
type: entity
title: "Service Activation"
---

# Service Activation

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Activation](README.md).

## Definition and detail

An authorized event making a Service available for use and, where applicable, starting its billing.

Logical attributes: Activation Identifier; Service; Activation Status; Requested At; Activated At; Activated By; Configuration Version; Test Evidence; Billing Effective Date; Customer Acceptance Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#service-activation) | Service Activation |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Service Activation | activates | [Service Instance](../service-instance/service-instance.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Service Activation | is evidenced by | [Activation Test](activation-test.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Requested → Authorized**: blocking tests passed and the configuration is approved.
- **Authorized → Activated**: the service is released for use. Terminal for this activation.
- **Requested or Authorized → Failed**: activation could not be completed; the service stays Inactive.
- **Activated → Rolled Back**: activation is reversed within the same order (for example a failed port cut-over); the billing start is withdrawn.

## Operations

- request
- authorize
- activate
- roll-back

## Integrity rules

1. Activation requires the approved Service Configuration version, all blocking provisioning tasks complete, valid resource assignments, and every blocking Activation Test passed or waived by an authorized role with a reason.
2. The Billing Effective Date is the activation date unless the agreement bills from customer acceptance, in which case it is the acceptance date and the acceptance evidence is recorded (enterprise circuits commonly allow 5 business days for acceptance before deemed acceptance).
3. A rolled-back activation withdraws the billing start; any charges already raised from it are reversed.
