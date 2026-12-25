---
type: doc
title: "Industry Model Architecture"
description: "How the catalog is organized: subjects, main entities, capabilities, modules, interfaces and their ownership."
---

# Industry Model Architecture

## Purpose

This document defines how MDE should organize, select, compose, and realize reusable industry models.

The objective is to avoid two bad extremes:

- one universal application model containing every possible concept; and
- many disconnected fragments that duplicate concepts and are difficult to compose.

The preferred approach is a coherent canonical semantic model, organized into subjects that hold entities, from which application-specific models are selected and composed according to the required capabilities, the main entities they need, and the level of detail the application needs.

## Canonical repository model

The [coherent model](../model/README.md) implements the semantic organization described here. [Subjects](../model/subjects/index.md) hold entities; the entities understood and selected together are filed in a folder named after their main entity. The folder is a container only: it has no page, no definition, and no manifest entry. A [manifest](../model/model.json) connects source bindings, specialization references, pattern selections, and relationship expressions. Industry patterns now link to those canonical definitions.

Capabilities need main entities and, through them, the entities that serve them. The reusable catalog has one semantic home per concept, in one subject; an application places the entities it selects under its own capabilities. The folders preserve the cohesive concept sections already present in the patterns and can be refined as additional business relationships are reviewed.

See the [integration review](../model/integration-review.md) for current coverage and unresolved expressions. This integration changes Industry-Patterns; the separately proposed MDE meta-model changes remain documented in [Changes to MDE](changes-to-mde.md).

## Business behavior ownership

The canonical subject owns reusable roles, rules, capabilities, use cases, and workflows alongside its entities. Entity operations and states stay on the entity pages. Industry patterns guide selection and link to these definitions; no separate knowledge-base layer duplicates entities. The actual application owns architecture and implementation decisions. See the [requirements registry](../model/requirements.json).

## Core principle

**Keep one coherent semantic universe, but do not force one model depth or one implementation on every application.**

The canonical model defines meaning. Applications select only the semantic breadth and depth they require.

```text
Canonical Semantic Model
        ↓
      Subject
        ↓
   Entity / Concept
```

Inside a subject, the entities filed with a main entity sit in its folder; the folder adds no level of meaning.

Selection and realization occur through a separate chain:

```text
Business Need
    ↓
Capability
    ↓
Main Entities
    ↓
Required Detail
    ↓
Architecture Decision
    ↓
Module or Integration
    ↓
Interface
    ↓
Application Model
```

These two views complement each other:

- **Subject / Entity** structures business meaning.
- **Capability / Main Entity / Module / Interface** structures selection and realization.

## 1. Canonical semantic model

The canonical model is the broad business semantic backbone.

It provides stable definitions and relationships for concepts such as:

- Party and Role;
- Product and Service;
- Resource;
- Classification;
- Agreement;
- Request;
- Work;
- Scheduling;
- Assignment;
- Asset;
- Inventory;
- Measurement;
- Payment.

The canonical model is not copied wholesale into every application.

Its job is to answer:

> What does this business concept mean, and how does it relate to other concepts?

It should minimize semantic duplication and provide a common vocabulary across industry and application patterns.

## 2. Subject

A Subject is a broad coherent semantic area within the canonical model: an area of reusable business knowledge with one responsibility (the *subject data areas* of the Data Model Resource Book). An industry is not a subject: health care or crane rental is an industry pattern that selects and explains subjects. The model carries common models only; an application adds what only its kind of business needs.

Examples:

- Party;
- Customer Relationship;
- Resource Management;
- Scheduling;
- Inventory;
- Service Management;
- Asset Management;
- Finance.

A Subject is not necessarily an implementation boundary.

Its primary purpose is organization and semantic coherence.

## 3. Main entity and its folder

A subject holds its entities. Some of them are **main entities**: the things the business is about and a user starts from (a Resource, an Inventory Item, a Service Request). Others exist to describe or serve one of them (a Resource's Availability and Resource Capability).

The entities that are understood and selected together are filed in a **folder named after their main entity**: `model/subjects/<subject>/<main-entity>/`. The folder is a container only. It has no page, no type, no definition, and no manifest entry; it keeps the files together. What is *part of* what is said by **composition**: a row of the parent entity's Relationships table with Kind `composition`, not where a file sits.

Example:

```text
Subject: Resources and Assets

Resource                  (folder resource/)
  Availability
  Resource Capability

Equipment Model           (folder equipment-model/)
  Equipment
  Equipment Compatibility
  Equipment Component
  Equipment Configuration
  Equipment Meter
  Maintenance Requirement

Inventory Item            (folder inventory-item/)
  Inventory Transaction
  Material Lot
  Serialized Unit
```

The [Resources and Assets](../model/subjects/resource/README.md) subject lists its entities this way.

Main entities are useful because AI and human modelers should not have to reason at the level of hundreds of individual entities when selecting an application model. They start from the main entities and how they connect, before going inside one.

This follows the MDE meta-model, which since Method 0.7.0 has no grouping concept between the capability and the entity: the capability groups the entities, and composition says which are parts of others. The catalog's folders read the same way as an MDE entity's folder.

### Levels of detail

A main entity may need more detail in one application than in another. The levels of detail belong to the main entity, stated on its page (in an MDE application, its spec's `## Levels`), and to the pattern's Simple, Standard, and Enterprise variants. No separate Profile concept is introduced.

For example:

```text
Main entity: Inventory Item

Simple
  Item
  Location
  Quantity

Standard
  + Inventory Unit
  + Movement
  + Reservation
  + Assignment

Enterprise
  + Lot / Batch
  + Serial Tracking
  + Warehouse / Bin
  + Inspection
  + Traceability
  + Work Order Consumption
```

A simple consulting application may use only the Simple level. A manufacturing or regulated application may use much more of the detail around the same main entity.

The selected level of detail is an application-selection decision, not a separate first-class modeling concept. Levels may be cumulative or specialized branches when the business semantics require it.

### Main-entity principle

> **Reasoning, selection, and navigation start at the main entities and how they connect; each main entity carries the levels of detail around it.**

A main entity is not automatically a capability and is not automatically an implementation module. Its folder is not a modeling concept at all.

## 4. Entity / Concept

An Entity or Concept is the detailed business concept, held by one subject: a main entity or one of the entities that serve it.

Examples:

- Resource;
- Capability;
- Certification;
- Availability;
- Demand;
- Assignment;
- Service Request;
- Maintenance Plan.

Entities own the detailed attributes, relationships, operations, states, and rules required by the application model.

Every concept should have one clear semantic definition in the canonical model, even when different applications select different subsets or extensions.

## 5. Capability

A Capability describes **what the business or application must be able to do**.

Examples:

- Manage Customer Relationships;
- Schedule Services;
- Manage Inventory;
- Maintain Equipment;
- Process Payments;
- Manage Recurring Services.

Capability is intentionally independent of implementation.

A capability may be realized by:

- an internal application module;
- an external third-party system;
- an enterprise platform;
- an integration;
- or, in some cases, a manual process.

### Capability principle

> **Capability expresses required business ability, not model structure or implementation ownership.**

## 6. Capability and main-entity selection

A Capability describes what the business or application must be able to do. It needs one or several main entities and, through them, the entities that serve them.

The capability does not introduce another modeling layer between itself and the entities: it is what groups them.

```text
Capability
    ↓ needs
Main Entity[]
    ↓ selects required detail
Entity[] + Rules + Relationships
```

Different applications may use different amounts of detail around the same main entity.

### Inventory example

```text
Capability: Manage Inventory
    ↓
Main entity: Inventory Item
```

A consulting company may select only:

```text
Item
Inventory Unit
Location
Status
Assignment
```

An aircraft manufacturer may select additional detail around the same main entity:

```text
Part
Revision
Lot / Batch
Serial Number
Warehouse / Bin
Reservation
Allocation
Material Requirement
Inspection
Quarantine
Traceability
Certificate
Work Order Consumption
Substitution
```

### CRM example

```text
Capability: Manage Customer Relationships
    ↓
Main entities: Party, Interaction
```

A simple service application may require:

```text
Party
Organization
Contact
Interaction
Preference
Follow-up
```

A sales-oriented application may additionally require:

```text
Lead
Opportunity
Sales Stage
Activity
Quote
Forecast
```

The main entities remain the stable reusable starting points; Strategy selects the amount of detail needed by the application.

### Selection principle

> **Capability tells us which business ability is needed. Its main entities tell us where the reusable meaning is. Strategy selects the required detail around each main entity.**

## 7. Module

A Module is an implementation and ownership boundary.

It is not the same thing as a Capability or a subject.

A Module may own concepts from one or several subjects and may realize one or several capabilities.

```text
Module
  owns Concept[]
  provides Interface[]
  requires Interface[]
```

Example:

```text
Scheduling Module

owns:
  Demand
  Assignment
  Schedule

requires:
  Resource Availability Interface
  Client Reference Interface

provides:
  Scheduling Interface
```

### Module principle

> **Module explains who owns and realizes part of the application model.**

Modules may depend on other modules, but dependencies should be explicit and interface-based.

## 8. Interface

Modules should not directly depend on the internal model of another module.

They depend on published interfaces.

```text
Module A
    ↓ requires
Interface
    ↑ provides
Module B or External Integration
```

An interface may expose:

```text
Interface
  Concept References[]
  Operations[]
  Events[]
  Contracts[]
```

Example:

```text
Interface: Resource Availability

Concept References:
  ResourceRef
  CapabilityRef
  LocationRef
  AvailabilityWindow

Operations:
  findEligibleResources(requirements)
  getAvailability(resourceRef, period)
  reserveCapacity(...)
  releaseCapacity(...)

Contracts:
  returned resources satisfy declared hard requirements
  reservations are bounded by available capacity
```

The consuming module should not care whether the provider is:

- an internal Resource Management module;
- an external workforce system;
- an ERP;
- a third-party scheduling service.

### Interface principle

> **Modules depend on interfaces, not on each other's internal entities.**

## 9. Concept ownership

Every detailed concept should have one primary owning module when implemented.

Other modules may reference that concept through a published interface.

For example:

```text
Resource Management Module
  owns:
    Resource
    Capability
    Availability

Scheduling Module
  owns:
    Demand
    Assignment
    Schedule
```

Scheduling may logically relate Assignment to Resource, but it should consume a Resource reference through the Resource interface rather than own or duplicate the Resource model.

### Ownership rule

> **An entity has one primary implementation owner. Cross-module relationships use published references and contracts.**

## 10. Internal module versus external integration

A required capability does not imply that the application should implement that capability internally.

Architecture chooses how each capability is realized.

```text
Capability
    ↓
Implementation Decision
    ├── Internal Module
    ├── External Integration
    ├── Existing Enterprise Service
    └── Manual / External Process
```

Example:

```text
Capability: Schedule Service
  → Internal Scheduling Module

Capability: Payments
  → External Payment Provider

Capability: Accounting
  → External Accounting Platform

Capability: Messaging
  → External Messaging Service
```

When a capability is external, the application usually needs only the boundary model and integration contract, not the provider's full internal domain model.

### Architecture principle

> **A capability required by the application does not imply that its full domain model belongs in the application.**

## 11. Strategy versus Architecture

Strategy and Architecture have different responsibilities.

### Strategy

Strategy identifies:

- the business goal;
- required capabilities;
- the main entities and patterns that apply;
- the required level of semantic and verification rigor.

```text
Business Goal
    ↓
Required Capabilities
    ↓
Main Entities / Patterns
    ↓
Required Detail
```

Strategy should not select individual entities prematurely.

### Architecture

Architecture determines how required capabilities are realized:

- internal module;
- external integration;
- existing platform;
- provider/interface binding;
- technology and deployment decisions.

```text
Required Capability
    ↓
Architecture
    ↓
Module or Integration
    ↓
Interface Binding
```

### Separation principle

> **Strategy decides what capabilities, main entities, and detail are needed. Architecture decides how those capabilities are realized and connected.**

## 12. Composition model

The preferred MDE composition model is neither:

```text
One giant model
  → delete everything not needed
```

nor:

```text
Independent mini-models
  → glue them together afterward
```

Instead:

```text
Canonical Semantic Model
        ↓
Subjects
        ↓
Main Entities
        ↓
Capability-Based Selection
        ↓
Required Detail
        ↓
Application Semantic Projection
        ↓
Architecture Realization
        ↓
Modules + Integrations
        ↓
Interfaces
```

### Composition principle

> **Fragment the model for use, not for meaning.**

There should be one canonical meaning for a concept, while different applications select different main entities, different levels of detail, and different implementations.

## 13. Pattern packages

Reusable modeling patterns may package related main entities, their entities, and rules for recognition and composition.

Examples:

- Recurring Service;
- Constraint-Based Scheduling;
- Case Management;
- Approval;
- Inventory;
- Customer Relationship;
- Maintenance;
- Assignment.

Pattern packages are semantic composition aids. They do not necessarily become implementation modules one-for-one.

A Scheduling pattern may select Demand, Availability, Requirement, Resource Reference, Constraint, and Assignment concepts. A Scheduling Module may then implement some of those concepts and consume others through interfaces.

## 14. AI role

This architecture is designed for AI-assisted model composition.

AI should reason progressively:

```text
Understand business description
        ↓
Recognize business goals
        ↓
Identify required capabilities
        ↓
Select relevant subjects / main entities / patterns
        ↓
Bind to existing business concepts
        ↓
Identify missing semantics
        ↓
Propose architecture realization
        ↓
Bind required interfaces to providers
        ↓
Produce application-specific model
```

AI should avoid:

- copying an entire canonical model into every application;
- inventing duplicate concepts when an existing canonical concept already fits;
- assuming every capability must be implemented internally;
- selecting unnecessary detail for simple businesses;
- selecting insufficient detail for regulated or complex businesses;
- coupling modules through each other's internal entities.

## 15. Why main entities matter

Main entities give model composition a useful granularity.

Reasoning from:

```text
Subject
  ↓
hundreds of Entities
```

is too coarse at the top and too detailed at the bottom.

Starting from the main entities:

```text
Subject
  ↓
Main Entity (and how main entities connect)
  ↓
the entities that serve it
```

AI can reason about what the business is about before expanding into detailed entities. This needs no grouping concept of its own: the main entity is an entity, its folder is a container, and composition says what is part of it.

This allows Strategy to work at the level of main entities before expanding into detailed entities:

```text
Capability
      ↓ needs
Main Entity[]
      ↓ chooses required detail
Entity[] + Rules + Relationships
```

## 16. Summary

The recommended MDE industry-model architecture is:

```text
SUBJECT
  broad semantic area

    ↓

ENTITY / CONCEPT
  detailed business meaning
  (main entities first; the entities filed
   with each sit in its folder, a container)


CAPABILITY
  required business ability

    ↓ uses

MAIN ENTITY[]
  where reasoning starts,
  with application-selected detail

    ↓ realized through

MODULE or INTEGRATION
  bounded realization / ownership

    ↓

INTERFACE
  explicit contract between realizations
```

The central rules are:

1. Maintain one coherent canonical semantic model.
2. Organize it into Subjects that hold Entities; file the entities understood together in a folder named after their main entity, a container only.
3. Say what is part of what by composition, not by folder.
4. Use capabilities to express what the application needs and which main entities it starts from.
5. Let Strategy select only the required detail around each main entity, from its levels and the pattern's variants, rather than introducing a separate Profile layer.
6. Treat modules as bounded implementation and ownership units.
7. Allow capabilities to be realized internally or externally.
8. Make dependencies explicit through provided and required interfaces.
9. Give every implemented entity one primary owner.
10. Let Strategy determine capabilities, main entities, required detail, and semantic rigor.
11. Let Architecture determine realization and interface bindings.
12. Use AI to recognize, select, compose, specialize, and validate the application model.

The result is a system that preserves the consistency of a canonical model while producing application models that remain small, relevant, modular, replaceable, and appropriate to the actual business.


## Reference-model analysis

MDE may learn from mature external reference models without adopting their industry scope or copying their source artifacts.

The [Reference Model Importer and Analyzer](reference-model-importer.md) provides a source-neutral pipeline for:

- importing authorized reference-model files through adapters;
- normalizing Subjects, Entities, Capabilities, and Interfaces;
- comparing them with existing MDE Industry Patterns;
- identifying matches, specializations, extensions, candidate main entities, and gaps;
- preserving source provenance for review.

SID and BIAN are the initial reference targets. The same mechanism can later support FHIR, ACORD, GS1, and other models.

The analyzer informs the canonical model; it does not automatically modify it.

