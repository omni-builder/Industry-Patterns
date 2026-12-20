---
type: use-case
title: "Release Equipment for Service"
description: "Decide, on current inspection and certification evidence, that a crane in its configuration may be used, and withdraw that release when a defect, incident, or change occurs."
tags: [crane-rental, canonical-model, use-case]
---

# Release Equipment for Service

## Goal

Make sure no crane is rented out, put on rent, or used unless a qualified person has released it, in the configuration in which it will work, on inspections that are current for every day of the release.

## Actors

Inspector or Competent Person (primary); Technician; Crane Operator; Fleet Manager.

## Trigger

A crane is about to leave the yard for a job; a crane has been assembled or reconfigured on site; a shift starts; a repair is complete; a defect or incident is reported.

## Preconditions

The crane's inspection program is known: shift, monthly, annual, post-assembly, and after repair (see [Release for Service](../decision/release-for-service.md)).

## Input

Crane and configuration; inspection records and their due dates; open inspection findings; certification and load-test certificates; the releaser's qualification.

## Context

Site operations and fleet control. The release is a decision with evidence, separate from delivery, setup, and the lift itself.

## Flow

1. Request a release for the crane, configuration, and scope (yard dispatch, site use for a shift, return to fleet) — [Release for Service.request](../decision/release-for-service.md#operations).
2. Perform the inspection the trigger requires (pre-dispatch, post-assembly, shift) — [Inspection.create](../../quality/quality-plan/inspection.md#operations), [Inspection.record-result](../../quality/quality-plan/inspection.md#operations).
3. Check that no blocking finding is open, every required inspection is current for the whole period, and certifications are valid ([Release for Service](../decision/release-for-service.md#integrity-rules) rules 1 and 2).
4. Check that the person releasing holds the competence or qualification the program names (Release for Service rule 3; [Decision](../decision/decision.md#integrity-rules) rule 1).
5. Grant the release with its Valid Through no later than the earliest inspection due date — [Release for Service.grant](../decision/release-for-service.md#operations).
6. The release lets the rental line go on rent and the Lift Plan be released ([Rental Agreement Line](../../agreement/agreement/rental-agreement-line.md#integrity-rules) rule 1; [Lift Plan](../../document/controlled-document/lift-plan.md#lifecycle), Approved → Released).

## Alternatives / Conditions

1. **Blocking finding or past-due inspection** (step 3): refuse with the list of what is missing — [Release for Service.refuse](../decision/release-for-service.md#operations); take the crane out of service — [Equipment.take-out-of-service](../../resource/equipment-model/equipment.md#operations) — and open a maintenance work order — [Work Order.create](../../work/work-effort/work-order.md#operations).
2. **Non-blocking defect** (step 3): release with restrictions (reduced chart, function disabled) — [Release for Service.restrict](../decision/release-for-service.md#operations).
3. **Configuration change on site** (any time): the release ends; a post-assembly inspection and a new release are required (Release for Service rule 4).
4. **Incident, overload, or reported safety defect** (any time): withdraw at once — [Release for Service.withdraw](../decision/release-for-service.md#operations) (Release for Service rule 5; [Incident](../case/incident.md#integrity-rules) rule 3); rent is suspended if the cause is not the customer's.
5. **Valid Through passes** (end of shift, inspection due): the release expires — [Release for Service.expire](../decision/release-for-service.md#operations) — and the next shift needs a new one.
6. **Repair complete** (Maintenance): after the post-repair inspection and any load test, grant a new release and return the crane to service — [Equipment.return-to-service](../../resource/equipment-model/equipment.md#operations).

## Outcome

A current release for the crane and configuration, or a refusal with the crane out of service.

## Output

Release for Service decision with the inspections it relied on and its Valid Through.

## Postconditions

Every rental line on rent and every lift in progress has a current release for its crane and configuration.

## Related Use Cases

Precedes [Record On-Rent and Off-Rent](../../agreement/use-cases/record-on-rent-and-off-rent.md); runs alongside [Approve Lift Plan](../../document/use-cases/approve-lift-plan.md).

## Invoked Entity Operations

[Release for Service.request](../decision/release-for-service.md#operations); [Inspection.create](../../quality/quality-plan/inspection.md#operations); [Inspection.record-result](../../quality/quality-plan/inspection.md#operations); [Release for Service.grant](../decision/release-for-service.md#operations); [Release for Service.refuse](../decision/release-for-service.md#operations); [Equipment.take-out-of-service](../../resource/equipment-model/equipment.md#operations); [Work Order.create](../../work/work-effort/work-order.md#operations); [Release for Service.restrict](../decision/release-for-service.md#operations); [Release for Service.withdraw](../decision/release-for-service.md#operations); [Release for Service.expire](../decision/release-for-service.md#operations); [Equipment.return-to-service](../../resource/equipment-model/equipment.md#operations)

## Role definitions

- [Inspector, Technician, Crane Operator](../../../../industry-patterns/behavior/crane-rental.md#actors-and-roles)
