---
type: modeling-pattern
title: "Data Migration"
description: "Moving a legacy system's records into the new model: source mapping, conversion, reconciliation and cut-over."
---

# Data Migration

## Intent

Model how existing operational data, terminology, identifiers, rules, integrations, and historical evidence are understood, mapped, migrated, reconciled, and governed when adopting an MDE application or canonical industry pattern.

This pattern supports brownfield applications, data migration, system consolidation, staged modernization, merger integration, and continuing coexistence with legacy systems.

## Business overview

**Discover → Profile → Interpret → Map → Transform → Validate → Reconcile → Cut Over → Operate/Retire**

A Source System contains Source Records that express legacy business meaning. Those records are profiled and mapped to Canonical Concepts and attributes. Transformation Rules convert values while preserving lineage. Migration Batches execute the conversion, create Target Records, and produce validation and reconciliation evidence. Exceptions are resolved explicitly. During coexistence, ownership and synchronization rules determine which system may create or change each fact. Cutover transfers operational authority, and retirement preserves required history and audit evidence.

## Pattern variants

### Simple

Use for importing one bounded dataset into a new application.

Core concepts: Source System; Source Dataset; Source Record; External Identifier; Mapping Specification; Transformation Rule; Import Batch; Import Result; Conversion Error.

### Standard

Use as the default for controlled migration or brownfield modernization.

Adds: Canonical Concept; Source Field; Target Field; Value Mapping; Record Link; Data Profile; Data Quality Rule; Data Quality Finding; Migration Plan; Migration Batch; Migration Item; Validation Result; Reconciliation; Exception; Resolution; Cutover Event; Lineage Record.

### Enterprise

Use for multiple source and target systems, continuing coexistence, master data, regulated history, mergers, or phased retirement.

Adds: System of Record Assignment; Data Ownership Rule; Golden Record; Match Candidate; Match Decision; Merge/Split History; Synchronization Contract; Change Capture; Conflict; Retention Policy; Archive Package; Legal Hold; Control Evidence; Wave; Dependency; Rollback Point; Decommission Plan.

## Core roles

| Role | Meaning |
|---|---|
| Business Owner | Accountable for the meaning and acceptable use of migrated business information. |
| Data Steward | Resolves definitions, mappings, quality issues, matches, and exceptions. |
| Source Custodian | Understands and provides the source system and its operational constraints. |
| Target Owner | Accepts converted data into the target application or canonical model. |
| Migration Operator | Executes approved migration batches and recovery actions. |
| Reviewer/Auditor | Verifies controls, reconciliation, lineage, and evidence. |

## Source landscape

### System

Canonical concept: [System](../model/subjects/information/system/system.md).

### Source Dataset

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Source Entity

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Source Field

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Source Record

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

## Canonical and target concepts

### Canonical Concept

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Canonical Attribute

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Target Store

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Target Record

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

## Identity and correspondence

### External Identifier

Canonical concept: [External Identifier](../model/subjects/information/external-identifier/external-identifier.md).

### Record Link

Canonical concept: [Record Link](../model/subjects/information/external-identifier/record-link.md).

### Match Candidate

Canonical concept: [Match Candidate](../model/subjects/information/external-identifier/match-candidate.md).

### Match Decision

Canonical concept: [Match Decision](../model/subjects/information/external-identifier/match-decision.md).

### Golden Record

Canonical concept: [Golden Record](../model/subjects/information/external-identifier/golden-record.md).

### Merge/Split History

Canonical concept: [Merge/Split History](../model/subjects/information/external-identifier/merge-split-history.md).

## Mapping and transformation

### Mapping Specification

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Field Mapping

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Value Mapping

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Transformation Rule

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Default Rule

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

## Discovery and data quality

### Data Profile

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Data Quality Rule

Canonical concept: [Data Quality Rule](../model/subjects/information/data-quality-rule/data-quality-rule.md).

### Data Quality Finding

Canonical concept: [Data Quality Finding](../model/subjects/information/data-quality-rule/data-quality-finding.md).

### Semantic Issue

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

## Migration planning and execution

### Migration Plan

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Migration Wave

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Migration Batch

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Migration Item

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Validation Result

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Conversion Error

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Exception

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Resolution

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

## Lineage, reconciliation, and evidence

### Lineage Record

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Reconciliation

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Control Evidence

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

## Coexistence and synchronization

### System of Record Assignment

Canonical concept: [System of Record Assignment](../model/subjects/information/system/system-of-record-assignment.md).

### Data Ownership Rule

Canonical concept: [Data Ownership Rule](../model/subjects/information/system/data-ownership-rule.md).

### Synchronization Contract

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Change Capture

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Conflict

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

## Cutover, archive, and retirement

### Cutover Event

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Rollback Point

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Archive Package

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

### Retention Policy

Canonical concept: [Retention Policy](../model/subjects/information/system/retention-policy.md).

### Decommission Plan

Data migration concept: see the [Data Migration](#concepts) modeling pattern.

## Relationship model

| Source | Relationship | Target | Cardinality |
|---|---|---|---|
| System | provides | Source Dataset | 1:M |
| Source Dataset | contains | Source Entity | 1:M |
| Source Entity | defines | Source Field | 1:M |
| Source Entity | contains | Source Record | 1:M |
| Canonical Concept | defines | Canonical Attribute | 1:M |
| Target Store | contains | Target Record | 1:M |
| Source Record | corresponds through | Record Link | 1:M |
| Target Record or Golden Record | corresponds through | Record Link | 1:M |
| Mapping Specification | contains | Field Mapping | 1:M |
| Field Mapping | reads | Source Field | M:M |
| Field Mapping | writes | Canonical Attribute | M:1 |
| Field Mapping | uses | Transformation Rule or Value Mapping | M:M |
| Data Profile | describes | Dataset, Entity, or Field | M:1 |
| Data Quality Rule | produces | Data Quality Finding | 1:M |
| Migration Plan | contains | Migration Wave | 1:M |
| Migration Wave | executes through | Migration Batch | 1:M |
| Migration Batch | contains | Migration Item | 1:M |
| Migration Item | reads | Source Record | M:1 |
| Migration Item | creates or updates | Target Record | M:0..M |
| Migration Item | produces | Validation Result or Conversion Error | 1:M |
| Exception | is resolved by | Resolution | 1:0..M |
| Lineage Record | connects | Source Field and Target Attribute | M:1 each |
| Reconciliation | evaluates | Migration Batch or Wave | M:1 |
| System of Record Assignment | assigns authority to | System | M:1 |
| Synchronization Contract | connects | Publisher System and Consumer System | M:1 each |
| Change Capture | may create | Conflict | M:0..M |
| Cutover Event | activates | System of Record Assignment | 1:M |
| Decommission Plan | preserves | Archive Package | 1:M |

```mermaid
erDiagram
    SYSTEM ||--o{ SOURCE_DATASET : provides
    SOURCE_DATASET ||--o{ SOURCE_ENTITY : contains
    SOURCE_ENTITY ||--o{ SOURCE_FIELD : defines
    SOURCE_ENTITY ||--o{ SOURCE_RECORD : contains
    CANONICAL_CONCEPT ||--o{ CANONICAL_ATTRIBUTE : defines
    MAPPING_SPECIFICATION ||--o{ FIELD_MAPPING : contains
    SOURCE_FIELD }o--o{ FIELD_MAPPING : read_by
    CANONICAL_ATTRIBUTE ||--o{ FIELD_MAPPING : written_by
    MIGRATION_PLAN ||--o{ MIGRATION_WAVE : contains
    MIGRATION_WAVE ||--o{ MIGRATION_BATCH : executes
    MIGRATION_BATCH ||--o{ MIGRATION_ITEM : contains
    SOURCE_RECORD ||--o{ MIGRATION_ITEM : converted_by
    MIGRATION_ITEM }o--o{ TARGET_RECORD : produces
    SOURCE_RECORD ||--o{ LINEAGE_RECORD : sources
    TARGET_RECORD ||--o{ LINEAGE_RECORD : explained_by
    MIGRATION_BATCH ||--o{ RECONCILIATION : verified_by
    EXCEPTION ||--o{ RESOLUTION : resolved_by
```

## Lifecycle models

### Mapping specification

Draft → Reviewed → Approved → Active → Superseded → Retired

### Migration batch

Prepared → Validated → Approved → Running → Completed → Reconciled → Accepted

Exception outcomes: Partially Completed; Failed; Cancelled; Rolled Back.

### Migration item

Pending → Transformed → Validated → Applied → Verified

Exception outcomes: Rejected; Failed; Quarantined; Skipped.

### Exception

Open → Assigned → Investigating → Decision Required → Resolved → Verified → Closed

### Cutover

Planned → Ready → Started → Data Frozen → Final Sync → Verified → Activated → Stabilized → Completed

Exception outcomes: Paused; Failed; Rolled Back.

### Legacy system

Active → Read Only → Archived → Decommissioned

## Business events

- Source Dataset Registered
- Source Profile Completed
- Semantic Issue Identified
- Mapping Proposed, Approved, or Superseded
- Source Extract Frozen
- Migration Batch Started, Completed, Failed, or Rolled Back
- Record Converted, Rejected, Quarantined, or Corrected
- Match Proposed, Accepted, or Rejected
- Identity Merged or Split
- Reconciliation Passed or Failed
- Exception Opened or Resolved
- Cutover Authorized, Activated, or Rolled Back
- System of Record Changed
- Legacy System Set Read Only, Archived, or Decommissioned

## Baseline integrity and governance rules

1. Every Target Record created by conversion must trace to its Source Record, mapping version, transformation version, and batch.
2. Source data is never silently overwritten during profiling or conversion.
3. Mapping changes require a new version and do not rewrite evidence from prior batches.
4. Every ignored Source Field or excluded record population requires an explicit disposition and reason.
5. Defaulted, inferred, corrected, and manually entered values must remain distinguishable from observed source values.
6. A Migration Batch must identify immutable source scope and executable mapping versions.
7. Re-running the same approved batch input must be idempotent or declare and control its non-idempotent effects.
8. Batch acceptance requires agreed validation and reconciliation criteria to pass or documented exceptions to be approved.
9. Record-count reconciliation alone is insufficient when balances, relationships, classifications, or business meaning are material.
10. Match and merge decisions preserve candidates, evidence, decision maker, and prior identity history.
11. During coexistence, each synchronized fact must have a declared owner and conflict policy.
12. Cutover cannot proceed until rollback, access, monitoring, support, and reconciliation controls are ready.
13. Decommissioning requires verified archive, retention, legal-hold, access, and dependency disposition.
14. Sensitive source data may be copied only into authorized environments and retained only for the approved purpose and period.

## AI discovery questions

1. Which business capabilities and populations are being migrated or modernized?
2. Which systems, files, interfaces, documents, and manual processes are sources?
3. What does each source concept and code actually mean to its users?
4. Which source and target versions are in scope?
5. Which identifiers are stable, external, duplicated, reused, missing, or conflicting?
6. What is the canonical identity and how are match, merge, and split decisions made?
7. Which fields map directly, derive, split, concatenate, classify, aggregate, default, ignore, or require manual decisions?
8. Which system owns each concept and attribute before, during, and after cutover?
9. Is migration one-time, phased, bidirectional, or a continuing synchronization?
10. What volumes, time windows, dependencies, downtime limits, and performance constraints apply?
11. What data-quality thresholds and exceptions are acceptable?
12. Which counts, balances, totals, relationships, hashes, and semantic samples must reconcile?
13. What evidence is required for audit, legal, privacy, financial, clinical, or operational acceptance?
14. How will failed records be quarantined, corrected, replayed, and verified?
15. What is the rollback strategy and latest safe rollback point?
16. What history must remain accessible after the legacy system is retired?

## MDE modeling guidance

- Begin by discovering business meaning, not by copying table structures.
- Map source concepts to canonical MDE concepts before generating target schema.
- Keep source, canonical, and target representations explicitly separate.
- Treat mappings, transformations, quality rules, ownership, and reconciliation as versioned knowledge artifacts.
- Preserve External Identifiers and lineage as first-class evidence.
- Allow bounded anti-corruption mappings when a legacy meaning should not contaminate the canonical model.
- Support top-down specification and bottom-up extraction, then verify their agreement.
- Attach conversion rules to the canonical operations and constraints they must satisfy.
- Use migration scenarios to prove representative, boundary, failure, duplicate, missing-data, and recovery cases.

## Anti-patterns

### Copy the Legacy Schema

Recreating source tables in a new stack preserves accidental structure and hidden semantics rather than producing a canonical business model.

### ETL Code Is the Specification

Transformation code alone does not explain business meaning, ownership, acceptance criteria, or discarded information.

### One Identifier to Rule Them All

Assuming a single source key represents universal identity causes collisions, duplicates, and broken lineage.

### Clean Data in Place

Changing the only source evidence during migration prevents reproduction, audit, and rollback.

### Record Counts Prove Success

Equal counts do not prove correct values, relationships, balances, statuses, or business meaning.

### Big-Bang Without Coexistence Rules

Ignoring ownership and synchronization during transition creates conflicting updates and untraceable truth.

### Silent Defaults

Filling missing data without recording origin and rationale creates false confidence in inferred facts.

### Turn It Off and Hope

Decommissioning without verified archives, dependencies, retention, access, and rollback can make legally or operationally required history unavailable.

## Physical mapping examples

| Logical name | Example physical name |
|---|---|
| Source System | `source_system` |
| Source Record | `source_record` |
| External Identifier | `external_identifier` |
| Mapping Specification | `mapping_specification` |
| Field Mapping | `field_mapping` |
| Transformation Rule | `transformation_rule` |
| Migration Batch | `migration_batch` |
| Migration Item | `migration_item` |
| Lineage Record | `lineage_record` |
| Reconciliation | `reconciliation` |
| System of Record Assignment | `system_of_record_assignment` |

Logical names remain authoritative. Technology-stack rules generate physical names after the migration knowledge and canonical model are accepted.

## Future behavioral expansion

Future behavior belongs in the canonical domain and references existing entities. Application-specific UI, architecture, and executable tests belong in the consuming application.

Expand the canonical domain with capabilities and actor-goal use cases such as Register Source, Profile Dataset, Define Mapping, Approve Mapping, Execute Trial Migration, Resolve Exception, Reconcile Batch, Match Identity, Execute Cutover, Roll Back Cutover, Archive Legacy Records, and Decommission System, with reusable scenarios and business controls.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | Subject |
|---|---|---|
| System | [System](../model/subjects/information/system/system.md) | [Information Governance](../model/subjects/information/README.md) |
| Source Dataset | [Source Dataset](#) | Application |
| Source Entity | [Source Entity](#) | Application |
| Source Field | [Source Field](#) | Application |
| Source Record | [Source Record](#) | Application |
| Canonical Concept | [Canonical Concept](#) | Application |
| Canonical Attribute | [Canonical Attribute](#) | Application |
| Target Store | [Target Store](#) | Application |
| Target Record | [Target Record](#) | Application |
| External Identifier | [External Identifier](../model/subjects/information/external-identifier/external-identifier.md) | [Information Governance](../model/subjects/information/README.md) |
| Record Link | [Record Link](../model/subjects/information/external-identifier/record-link.md) | [Information Governance](../model/subjects/information/README.md) |
| Match Candidate | [Match Candidate](../model/subjects/information/external-identifier/match-candidate.md) | [Information Governance](../model/subjects/information/README.md) |
| Match Decision | [Match Decision](../model/subjects/information/external-identifier/match-decision.md) | [Information Governance](../model/subjects/information/README.md) |
| Golden Record | [Golden Record](../model/subjects/information/external-identifier/golden-record.md) | [Information Governance](../model/subjects/information/README.md) |
| Merge/Split History | [Merge/Split History](../model/subjects/information/external-identifier/merge-split-history.md) | [Information Governance](../model/subjects/information/README.md) |
| Mapping Specification | [Mapping Specification](#) | Application |
| Field Mapping | [Field Mapping](#) | Application |
| Value Mapping | [Value Mapping](#) | Application |
| Transformation Rule | [Transformation Rule](#) | Application |
| Default Rule | [Default Rule](#) | Application |
| Data Profile | [Data Profile](#) | Application |
| Data Quality Rule | [Data Quality Rule](../model/subjects/information/data-quality-rule/data-quality-rule.md) | [Information Governance](../model/subjects/information/README.md) |
| Data Quality Finding | [Data Quality Finding](../model/subjects/information/data-quality-rule/data-quality-finding.md) | [Information Governance](../model/subjects/information/README.md) |
| Semantic Issue | [Semantic Issue](#) | Application |
| Migration Plan | [Migration Plan](#) | Application |
| Migration Wave | [Migration Wave](#) | Application |
| Migration Batch | [Migration Batch](#) | Application |
| Migration Item | [Migration Item](#) | Application |
| Validation Result | [Validation Result](#) | Application |
| Conversion Error | [Conversion Error](#) | Application |
| Exception | [Exception](#) | Application |
| Resolution | [Resolution](#) | Application |
| Lineage Record | [Lineage Record](#) | Application |
| Reconciliation | [Reconciliation](#) | Application |
| Control Evidence | [Control Evidence](#) | Application |
| System of Record Assignment | [System of Record Assignment](../model/subjects/information/system/system-of-record-assignment.md) | [Information Governance](../model/subjects/information/README.md) |
| Data Ownership Rule | [Data Ownership Rule](../model/subjects/information/system/data-ownership-rule.md) | [Information Governance](../model/subjects/information/README.md) |
| Synchronization Contract | [Synchronization Contract](#) | Application |
| Change Capture | [Change Capture](#) | Application |
| Conflict | [Conflict](#) | Application |
| Cutover Event | [Cutover Event](#) | Application |
| Rollback Point | [Rollback Point](#) | Application |
| Archive Package | [Archive Package](#) | Application |
| Retention Policy | [Retention Policy](../model/subjects/information/system/retention-policy.md) | [Information Governance](../model/subjects/information/README.md) |
| Decommission Plan | [Decommission Plan](#) | Application |

## Concepts

The concepts of a data migration (formerly the Legacy Conversion domain). They describe a migration project, not the business: an application that converts legacy data defines them in its own Specs. Identity, ownership, and data quality are in the [Information Governance](../model/subjects/information/README.md) subject.

- **Source Dataset**: A defined collection of source information to be analyzed or converted.
- **Source Entity**: A structural record type in the Source Dataset, such as a table, file record, message, document type, or API resource.
- **Source Field**: A named source data element.
- **Source Record**: One observed record from a Source Entity at a particular extraction point.
- **Canonical Concept**: A technology-independent business concept accepted by the target knowledge model.
- **Canonical Attribute**: A defined fact belonging to a Canonical Concept.
- **Target Store**: The application, service, database, index, archive, or event stream that receives converted information.
- **Target Record**: A created or updated representation of a Canonical Concept in a Target Store.
- **Mapping Specification**: A versioned declaration of how source structures and meanings correspond to canonical and target concepts.
- **Field Mapping**: A mapping from one or more Source Fields to a Canonical Attribute or Target Field.
- **Value Mapping**: A governed translation from a source value or code to a canonical value or Classification.
- **Transformation Rule**: A deterministic rule that converts, normalizes, derives, validates, or suppresses data.
- **Default Rule**: A declared method for supplying a value absent from the source.
- **Data Profile**: Measured characteristics of a Dataset, Source Entity, or Source Field.
- **Semantic Issue**: An ambiguity or conflict in business meaning that cannot be resolved by structural mapping alone.
- **Migration Plan**: A governed plan defining scope, sequence, controls, acceptance criteria, cutover, recovery, and responsibilities.
- **Migration Wave**: A business-meaningful portion of migration scope released together.
- **Migration Batch**: One repeatable execution of an approved Mapping Specification against an identified source extract.
- **Migration Item**: The conversion outcome for one Source Record or logical group of records.
- **Validation Result**: Evidence that a Source Record, transformed record, Target Record, or batch satisfies a declared rule.
- **Conversion Error**: A technical or deterministic mapping failure.
- **Exception**: A business or governance decision required because automated processing cannot safely determine the result.
- **Resolution**: The approved disposition of an Exception or Finding.
- **Lineage Record**: Evidence connecting a target fact to its source records, mapping, transformation, execution, and decisions.
- **Reconciliation**: A controlled comparison between source scope and target results.
- **Control Evidence**: An immutable artifact proving that a required migration or cutover control was performed.
- **Synchronization Contract**: A versioned agreement governing data exchanged between Systems.
- **Change Capture**: Evidence of a source change offered for synchronization.
- **Conflict**: Competing changes or assertions that violate ownership, ordering, or consistency rules.
- **Cutover Event**: The controlled transfer of operational responsibility from one system configuration to another.
- **Rollback Point**: A verified state to which systems and data can be restored.
- **Archive Package**: A preserved collection of legacy records, metadata, schemas, documentation, and access instructions.
- **Decommission Plan**: A governed plan for removing a legacy System from operational use.
