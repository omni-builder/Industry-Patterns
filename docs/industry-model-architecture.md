---
type: doc
title: "Industry Model Architecture"
description: "How the catalog is organized and why: an agent goes from the kind of business to its capabilities to their entities; subjects are where the concepts are stored."
---

# Industry Model Architecture

## Purpose

The catalog helps an agent discover an application's business requirements from work already done. The analyst gives high-level requirements; the agent consults the catalog and comes back with a model close to what the business needs, and the questions that matter.

## What the catalog is worth

A capable model already knows what an invoice or a work order is. The catalog is not there to teach that. It gives what general knowledge does not:

| The catalog gives | Why it matters |
|---|---|
| **The same answer twice** | Two runs from the same brief get the same names, entities and scope. |
| **A source to cite** | MDE writes in nothing that does not trace to the brief or a pattern. |
| **Scope** | Simple, Standard and Enterprise say what to leave out. |
| **Decided defaults** | Work goes on without waiting for every answer. |
| **Mistakes to avoid** | Anti-patterns, and the detail of niche businesses. |

This is a judgement, not a measurement. It can be tested by running the same brief with and without the catalog. Until then, effort goes first to the patterns, not to more concept pages.

## The order

There are two orders, for two readers.

**An agent finding requirements** goes from the business to the detail:

```text
Kind of business      the industry pattern: one page
  ↓
Capability            what the business does, at the level the application needs
  ↓
Entity                what it is about, with its lifecycle, rules and questions
  ↓
Canonical concept     only when attribute-level detail is needed
```

**A maintainer storing concepts** files them once:

```text
Subject               an area of business knowledge with one responsibility
  ↓
Main entity           a folder named after it, a container only
  ↓
Entity                one page, one definition
```

The pattern comes first, then the capability, then the entity. The subject is never a step in discovery: it says where a concept's page is.

## The parts

### Industry pattern

One kind of business, on one self-contained page in `industry-patterns/`. It owns what is particular to that business: its capabilities, the level of each entity, how the business uses it, and the questions, defaults and anti-patterns. It specializes the [cross-industry concepts](../industry-patterns/cross-industry.md) and may build on another pattern, as Physical Therapy Clinic does on Health Care. What a page contains is in [Pattern anatomy](../pattern-anatomy.md).

### Capability

What the business must be able to do, such as *Scheduling and Dispatch*. It groups entities, main entities first, and becomes a capability of the application. It says nothing about implementation. Each capability names the [business functions](../business-functions/functions.md) it answers to, which is how patterns can be compared.

### Business function

One canonical list of what any organization may do. It is the fallback when no pattern matches, not a step before the pattern.

### Level

Simple, Standard or Enterprise. Every entity in a pattern has exactly one: the lowest level at which it enters. A higher level includes the lower ones, and nothing at a lower level may depend on an entity of a higher one. The validator checks that each entity has a level.

### Entity

A business concept with its attributes, relationships, operations, states and rules. A **main entity** is one the business starts from; others describe or serve it. What is part of what is said by composition, not by where a file sits.

Most entities link to a canonical concept. One marked *Not in the model* is the application's own to define, specializing the concept named.

### Subject

Where canonical concepts are stored, in `model/subjects/`. Each concept has one page in one subject. The model carries common concepts only; what a single kind of business needs stays in its pattern.

### Modeling pattern

A structure that recurs in any business (case, approval, scheduling), in `modeling-patterns/`. Its roles are bound to entities the pattern already gave; it adds no parallel ones.

## What lives where

| Area | Owns |
|---|---|
| [catalog.md](../catalog.md) | The entry point: every kind of business and its capabilities |
| `industry-patterns/` | One page per kind of business |
| `modeling-patterns/` | Structures that recur across businesses |
| `business-functions/` | The canonical functions, and the sectors that have no pattern yet |
| `model/` | Canonical concepts by subject, use cases and other reusable requirements, and the [manifest](../model/model.json) |
| The application | Its selections, its own concepts, and every decision on architecture, interfaces, UI and tests |

Modules, interfaces and the choice between building and integrating belong to the application's architecture, not to this catalog. What was considered for MDE's own meta-model is in [Changes to MDE](changes-to-mde.md).

## Rules

1. One entry point, and one page per kind of business.
2. A pattern is organized by capability, and an agent needs no second page to elicit requirements from it.
3. Every entity in a pattern has one level, and appears once.
4. One canonical definition per concept, in one subject.
5. Fragment the model for use, not for meaning: applications select different capabilities and levels, never different definitions.
6. The catalog informs the meaning; the business's own words name the result.

## Reference models

SID, BIAN and other external models can be imported and compared with the catalog by the [Reference Model Importer](reference-model-importer.md). They inform it and never change it automatically.
