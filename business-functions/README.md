---
type: guide
title: "Business functions"
description: "What an organization may need to do, as one canonical list: the fallback when no industry pattern matches."
---

# Business Functions — Discovery Catalog

**Status:** draft v1. Discovery starts from an [industry pattern](../catalog.md); use this list when none matches, or to check that a pattern left nothing out. Not a prescribed enterprise model.

This catalog starts from **what an organization needs to do**, not from entity designs. Functions are canonical prompts for AI-assisted requirements discovery. No function implies a table, module, workflow, API, or mandatory feature.

## How functions relate to capabilities

- A **function** has one canonical name and applies to any organization.
- A **capability** belongs to an industry pattern or an application, in that business's words. Each capability in a pattern names the functions it answers to.

Without a pattern: review the suggested functions, select those that apply, add what is missing, and discuss the actual requirements. **Selecting a function means investigate it, not implement all possible behavior.**

## Content

- [Canonical function hierarchy](functions.md)
- [Sectors without a pattern](sectors.md): the functions to discover first in each

## Rules for evolution

1. Reuse a canonical function when purpose and essential activity are the same, even when terminology differs.
2. Introduce a specialization only for a meaningful difference in purpose or behavior, not merely a renamed role.
3. A function can apply to many kinds of business, and a kind of business can suggest many functions.
4. Sector labels and suggestions are optional, non-exclusive, and never application constraints.
5. Keep entries concise. Defer entities, cardinality, API design, inheritance, runtime logic, and detailed verification until application requirements are known.
6. The hierarchy is a **discovery aid**, not necessarily an organization's departments or software architecture.
