---
type: doc
title: "Changes to MDE"
description: "What the catalog asked of MDE's meta model, and what MDE adopted, changed or retired."
---

# Changes to MDE

## Purpose

This document records the MDE meta-model and modeling changes agreed during the Industry Patterns discussion and the comparison with TM Forum SID and BIAN.

The intent is to keep the MDE model small and clear while adopting the strongest structural ideas from those reference models.

Sections 1 to 4, 10 and 11 first proposed an Aggregate Business Entity (ABE) as a first-class concept. MDE adopted it and then retired it in Method 0.7.0: the capability groups the entities, and composition says which are parts of others. Those sections now record what replaced it. The Industry Patterns catalog followed: ABE is not a term or a concept there either, and an entity's folder survives only as a container.

## 1. No grouping concept but the capability

ABE is retired (Method 0.7.0). MDE has no grouping concept between Capability and Entity ([Entity, Location](https://github.com/AI-MDE/mde/blob/main/method/metamodel/requirements/model/entity.md#location)).

```text
Domain
  ↓
Capability
  ↓
Entity
```

The capability groups the entities whose home it is.

### Rules

- An entity's spec is under its home capability (`capabilities/<capability>/<entity>.md`).
- **Parts are compositions.** That an entity is part of another is its parent's Relationships row, Kind `composition`, with its Cascade (section 5), not where its file sits. A part has no page of its own: it is edited in its parent's profile page.
- An entity with parts may have a folder of its own, named after it, holding its spec and its parts' (`<capability>/<entity>/`, at any depth for a part with parts). The folder only keeps the files together: it has no file, type or definition of its own.
- Entity names stay unique across the application, and each entity has one home capability.
- A separate Profile concept is not required.

Why ABE was retired: it was a type with no file, defined by a folder convention, between the capability and the entity. The capability already groups entities, and composition, which the requirements state, says what is part of what. A third grouping concept was one too many.

## 2. Main entities

A **main entity** is one that no composition makes another's part: what the business is about and a user starts from. It is an ordinary Entity: no new concept type and no new syntax.

```text
Main entity: Resource

Its parts (composition rows of its Relationships):
  Availability
  Qualification

Entities it refers to:
  Resource Type
  Resource Status
```

### Rules

- A main entity is recognized by its compositions alone: no composition makes it another's part.
- Its spec is `type: entity`, like every other entity, so everything that reads entities reads it unchanged.
- The main entity is the natural entry point: the conceptual data model shows each capability's main entities and how they relate, and the UI has a profile page per main entity.
- Its parts remain normal Entity concepts.
- The spec of an entity with parts also states the rules across its parts and its `## Levels` (section 11).

Example of a main entity's spec:

```markdown
---
type: entity
title: Resource
---

# Resource

## Purpose
A person or piece of equipment that can be scheduled.

## Attributes …

## Relationships
| Related | Role | Cardinality | Kind | Cascade | Description |
|---|---|---|---|---|---|
| [Availability](availability.md) | has availability | 0..* | composition | delete: cascade | When the resource can be booked. |
| [Qualification](qualification.md) | has qualification | 0..* | composition | delete: cascade | What the resource is qualified for. |

## Operations …

## Rules
- A resource with a confirmed assignment cannot be retired.

## Levels
- Standard: Qualification
- Enterprise: Resource Type, Resource Status
```

## 3. Keep the requirements tree simple

The settled repository structure is:

```text
requirements/
  capabilities/
    scheduling/
      demand/
        demand.md
        demand-requirement.md

      resource/
        resource.md
        availability.md
        qualification.md

      assignment/
        assignment.md
        reservation.md
```

Meaning:

```text
Capability folder
  holds the specs of the entities whose home it is

Entity folder (optional)
  named after an entity with parts; holds its spec
  and its parts' specs; a container only

What is part of what
  said by composition rows, not by the folders
```

Do not add extra structural folders such as:

```text
profiles/
overview/
```

unless a future concrete requirement justifies them.

The capability's own spec is its `overview.md`, beside `use-cases/`, `workflows/`, `business-rules/` and `events/` (MDE Capability, Location).

The Workbench will make the semantic types visually clear through icons.

## 4. Add Workbench icons for semantic node types

The Workbench tree should display a distinct icon for every semantic node type, derived from the structure:

```text
Capability       a folder under capabilities/
Entity           an entity spec
```

An entity's folder is a container and has no semantic type of its own.

The filesystem remains minimal while the Workbench exposes the semantic meaning of each node.

## 5. Strengthen relationship semantics

Enhance Entity relationship definitions.

Relationships should no longer be represented only by a target and prose cardinality.

A relationship should carry explicit business semantics.

### Relationship properties

```text
Relationship
  Source
  Target
  Role
  Cardinality
  Kind
  Cascade
  Description
```

### Role

The relationship should state its business meaning.

Examples:

```text
has availability
has qualification
located at
assigned to
belongs to
```

### Cardinality

Use explicit cardinality.

Examples:

```text
1
0..1
0..*
1..*
```

### Kind

Keep the vocabulary small.

```text
association
composition
reference
```

The Kind also states the target's lifecycle, so no separate Lifecycle property is needed:

- **composition**: the target belongs to the source and has no life of its own (dependent).
- **reference** and **association**: the target has its own lifecycle (independent).

Specialization is not a relationship Kind; it is expressed on the Entity (section 6).

### Cascade

Cascade rules describe **business propagation of a change**, not database foreign-key behavior. They are relationship behavior, separate from the `hierarchy` aspect.

Cascade applies to two actions:

```text
update
delete
```

Behaviors:

```text
cascade
restrict
detach
none
```

Example:

```text
Resource → Availability

Role: has availability
Cardinality: 0..*
Kind: composition

Cascade:
  delete: cascade
```

Example of an independent reference:

```text
Resource → Location

Role: located at
Cardinality: 0..1
Kind: reference

Cascade:
  delete: restrict
```

## 6. Strengthen Entity specialization semantics

Make abstraction and specialization explicit in Entity modeling.

MDE should be able to express concepts such as:

```text
Resource
  abstract

Person Resource
  specializes Resource

Equipment Resource
  specializes Resource
```

This should be part of Entity semantics rather than a new top-level concept type.

Possible semantics:

```text
abstract: true
extends: Resource
```

Exact DSL syntax can be decided during implementation.

## 7. Module: not adopted for now

A Module, as an implementation and ownership unit, is not added to the Architecture meta-model for now. The Architecture's existing capability slices remain the ownership boundary.

## 8. Logical Interface (open)

An **Interface** as a logical contract, above its technical realization, remains under discussion now that Module is not adopted.

```text
Interface
  exposes Concept References[]
  Operations[]
  Events[]
  Contracts[]
```

It could stand between capabilities, or between the application and an external Integration that provides the same Interface. Whether to adopt it, and whether to add an Event Contract with it, is still to be decided.

## 9. Relate Interface to existing design concepts

If Interface is adopted, it does not replace API Contract or Integration:

```text
Interface
  ↓ realized by
API Contract
Event Contract
Integration
```

This separates logical dependency from technical realization.

## 10. Capability groups entities

Capability remains the expression of business ability.

A Capability holds the entities whose home it is, and uses others from other capabilities.

```text
Capability
  Entities: its own first, then those it uses
```

A capability's overview lists `## Entities`, its own first (an overview from before Method 0.7.0 has `## ABEs`, read the same way).

The Capability does not own every concept it uses.

Each entity has one home capability; other capabilities link to it where it is and never get a copy.

## 11. Allow variable detail around a main entity

Do not introduce a separate Capability Profile or Entity Profile concept.

When an entity has more parts than every application needs, its spec lists in `## Levels` which parts belong to `Standard` and to `Enterprise`; the rest is `Simple`. The levels use the Industry Patterns variants: **Simple**, **Standard**, and **Enterprise**.

Example:

```text
Main entity: Inventory Item

Simple
  Item
  Location
  Quantity

Standard / Enterprise
  Inventory Unit
  Movement
  Reservation
  Lot / Batch
  Serial Tracking
  Inspection
  Traceability
  Work Order Consumption
```

Strategy selects the amount of detail appropriate to the application.

This keeps the model simple:

```text
Capability
  ↓
Main Entity
  ↓
Required Entity Detail
```

## 12. Keep Pattern outside the core application meta-model for now

Industry Patterns remain reusable reference and composition assets.

Do not add a new application-level `Pattern` concept type yet.

Patterns may identify:

- Capabilities;
- main entities;
- Entities;
- Relationships;
- Rules;
- Interfaces.

Strategy can recognize and apply patterns without requiring Pattern to become another application modeling layer.

## 13. Use SID and BIAN as reference models, not source models

The Reference Model Importer and Analyzer should compare external model structures with MDE.

SID and BIAN are initial reference targets.

The purpose is to identify:

- missing concepts;
- richer relationship semantics;
- reusable main entities and their parts;
- interface patterns;
- useful specialization structures.

External models should inform MDE but should not automatically modify it.

## Proposed resulting MDE structure

### Requirements

```text
Domain
Capability
Entity           (main entities: those no composition makes another's part)
Use Case
Workflow
Business Rule
Role
Business Event
Glossary
```

### Architecture

```text
Architecture
Interface        (open)
```

### Design

```text
Page
API Contract
Integration
Data Model
```

## Summary of planned changes

1. No grouping concept but the capability: ABE was adopted, then retired in Method 0.7.0.
2. Main entities: those no composition makes another's part; an ordinary `type: entity`, no new type.
3. Entity specs under their home capability; an entity with parts may have a folder named after it, a container only.
4. Add distinct Workbench icons for Capability and Entity, derived from the structure.
5. Strengthen relationship semantics: Role, Cardinality, Kind, Cascade, Description.
6. Kind (association, composition, reference) also states the target's lifecycle; Cascade applies to update and delete.
7. Strengthen Entity abstraction and specialization (`abstract`, `extends`).
8. Module: not adopted for now.
9. Logical Interface: open.
10. Let Capability group its entities, listed in its overview's `## Entities`.
11. Let an entity with parts carry variable levels of detail (`## Levels`: Simple, Standard, Enterprise) without introducing Profile.
12. Keep Pattern outside the core application meta-model for now.
13. Use SID and BIAN as reference sources through the importer/analyzer.

## Still to plan

- **Migration** is settled by Method 0.7.0: none is needed. An ABE folder is read as an entity's folder, an overview's `## ABEs` as `## Entities`, and `specs/requirements/entities/<entity>.md` is still read.
- **Specialization in Design and diagrams:** how a specialization is persisted, and how the logical data model draws it.
