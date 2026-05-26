# Trademark Fee Calculator — Refactor Exercise

## Development

Install dependencies:

```bash
npm install
```

Run the test suite:

```bash
npm test
```

Run a sample quote:

```bash
npm run example
```

Run TypeScript checks without emitting build output:

```bash
npm run typecheck
```

Build compiled JavaScript and declaration files for `src/` into `dist/`:

```bash
npm run build
```

## Context

This folder contains a small TypeScript module that calculates filing fees for
trademark applications across three jurisdictions (US, EU, IN). It works for
the obvious happy-path inputs, but the team has flagged it as hard to extend
and hard to trust.

Current files:

- [`index.ts`](index.ts) — entry point, exports, and a `quote()` convenience wrapper
- [`trademark-fee-calc.ts`](trademark-fee-calc.ts) — the fee calculation itself
- [`helpers.ts`](helpers.ts) — misc helpers (formatting, validation, FX conversion)
- [`types.ts`](types.ts) — type definitions

> **No domain knowledge required.** You do **not** need to know anything about
> trademarks, Nice classifications, VAT/GST, or how real filing fees work.
> Treat the existing fee rules as fixed business logic — you need to
> refactor the *code that implements them* . If
> something in the current logic looks ambiguous, preserve the existing
> behavior and note it in `NOTES.md` rather than changing it.

## Your task

Refactor this code with a focus on **production code quality**. Treat it as
code that will live in our codebase for years and be modified by other
engineers — not as throwaway exercise code.

This includes the **file and folder structure** — you are free to create,
rename, merge, split, move, or delete files as you see fit. The current
layout is one of the things we'd like you to improve.

**Time budget: 1–2 hours.** We care more about *where you chose to spend time*
than completeness. If you make a deliberate trade-off, note it.

## What we're looking for

- Clear naming, **file/folder organization**, and separation of concerns
- A shape that makes adding a new jurisdiction or fee type straightforward
- Type safety appropriate for TypeScript (no `any` in the public surface)
- Error handling that fails meaningfully
- Tests for any behavior you can include

## What we're not looking for

- A heavy framework or from-scratch rewrite
- Premature abstraction for hypothetical future requirements
- 100% test coverage

## Submission

1. Push your refactored code to a **GitHub repo** (public)
2. Include a short `NOTES.md` in the repo (~½ page) covering:
   - What you changed and why
   - What you found that was an actual bug vs. just ugly
   - Places where the original code's intent was unclear, where you
     deliberately preserved existing behavior rather than guessing
   - What you'd do next if you had another 2 hours
3. Share the repo link with us 
