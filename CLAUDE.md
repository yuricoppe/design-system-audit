# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Figma plugin that audits the selected frame and reports which properties use design system variables (tokens) versus hardcoded values, then helps replace hardcoded values with matching tokens. Built with `@create-figma-plugin` (Preact 10).

`PLANNING.md` holds the original design doc — useful for intent, but partly stale (it describes CSS modules and a file layout that were never shipped; trust the actual `src/` over it).

## Commands

```bash
npm install        # runs postinstall patch automatically (see below)
npm run watch      # dev: typecheck + rebuild on change
npm run build      # production: typecheck + minify
```

There is **no test, lint, or dev-server script** — `package.json` only defines `build`, `watch`, and `postinstall`. Typechecking happens as part of build/watch (`--typecheck`).

Output goes to `build/main.js` (plugin sandbox) and `build/ui.js` (UI iframe); `manifest.json` points at these. Load in Figma Desktop via Plugins → Development → Import plugin from manifest.

### Node.js 26 build workaround

`typed-css-modules` (pulled in by `@create-figma-plugin/build`) depends on `yargs@16`, whose broken `"type": "module"` declaration breaks `require()` under Node 26+. `scripts/patch-deps.mjs` strips that field and runs automatically via `postinstall`. If a build fails right after a fresh `npm install` with a yargs/ESM error, re-run `npm install` to re-apply the patch.

## Architecture

### Two-context model

A Figma plugin runs as two isolated sandboxes that only communicate via message passing:

- **Plugin sandbox** (`src/code.ts`) — Figma's JS engine, has the `figma` API (nodes, variables, selection), no DOM.
- **UI iframe** (`src/ui-entry.tsx` → `src/components/App.tsx`) — DOM + Preact, no `figma` API.

Messaging uses `@create-figma-plugin/utilities` (`emit`, `on`, `once`), not raw `postMessage`. Events are string-keyed:

| Event | Direction | Payload |
|---|---|---|
| `UI_READY` | UI → plugin | — (triggers initial selection emit) |
| `SELECTION_CHANGE` | plugin → UI | `SelectionChangePayload` |
| `SCAN` | UI → plugin | — |
| `SCAN_COMPLETE` | plugin → UI | `{ result: AuditResult }` |
| `SCAN_ERROR` | plugin → UI | error string |
| `REPLACE_ONE` / `REPLACE_ALL` | UI → plugin | `ReplaceOnePayload` / `ReplaceAllPayload` |
| `REPLACE_COMPLETE` | plugin → UI | `{ replacedIds, failedIds }` |

All payload types live in `src/types/index.ts` — the single source of truth shared across both contexts. Start there when changing any message shape.

### Scan pipeline (`src/audit/scanner.ts`)

1. `buildVariableLookup()` — reads **local** variables only (`figma.variables.getLocalVariables()`; library variables are explicitly out of scope for v1) and indexes them into `byHex` (COLOR) and `byNumber` (FLOAT) maps. Variable values are resolved through alias chains via `resolveVariableValue()` (depth-capped at 8).
2. `walkNode()` — recursive DFS building a ` › `-joined `nodePath`. Runs per-property checkers: `checkFills`, `checkStrokes`, `checkOpacity`, `checkCornerRadius`, `checkPadding` (incl. `itemSpacing`/gap), `checkTypography` (fontSize, letterSpacing, lineHeight).
3. `buildItem()` assigns one of four `AuditStatus` values:
   - `token` — bound to a variable **and** that variable's scopes are valid for the property.
   - `wrong-scope` — bound, but scopes don't cover this property kind.
   - `replaceable` — not bound, but a matching variable exists in the lookup.
   - `hardcoded` — not bound, no match.
4. Scope validity is checked against `VALID_SCOPES` (a `PropertyKind → string[]` map at the top of `scanner.ts`). When you add a new audited property, you must add its entry here too.
5. `rankByNodeContext()` — for `replaceable` items with multiple candidates, ranks variables whose name shares tokens with the node path first (stable sort). This drives the suggestion ordering in the UI dropdown.

Checkers skip "uninteresting" defaults (opacity === 1, cornerRadius/padding/gap === 0, lineHeight AUTO) and guard `figma.mixed` before reading values.

### Replace pipeline (`src/audit/replacer.ts`)

Two distinct binding APIs depending on the field:

- **Paint fields** (`fills`, `strokes`, in `PAINT_FIELDS`) — clone the paints array, call `figma.variables.setBoundVariableForPaint(paint, 'color', variable)` on the indexed solid paint, then reassign the whole array. You cannot mutate Figma's `readonly` arrays in place — always spread, replace, reassign.
- **Scalar fields** (everything else) — `node.setBoundVariable(field, variable)`.

`replaceAll()` is just `replaceOne()` in a loop, collecting `replacedIds`/`failedIds`. After replacement, `App.tsx` optimistically rewrites the affected items to `token` status and recomputes the summary locally (no rescan).

### UI state machine (`src/components/App.tsx`)

`ViewState` discriminated union: `empty → ready → scanning → results`, plus `error`. Component tree: `App` → `AuditReport` (SummaryBar + FilterTabs + BulkActions + list) → `AuditItemRow` (one per audited property). `FilterTab` controls which statuses show.

### Styling — important

There are **no CSS files and no CSS modules** despite leftovers suggesting otherwise. All styles are a single template-string export in `src/styles.ts`, injected at runtime by `ui-entry.tsx` into a `<style>` element. This is deliberate: it sidesteps `@create-figma-plugin/build`'s CSS-modules class-name hashing so plain `class="dsa-*"` attributes in JSX work. Class names follow `dsa-*` BEM.

To change styles, edit the `CSS` string in `src/styles.ts`. **Ignore `src/styles.d.css.ts` and `src/declarations.d.ts`** — they are dead artifacts of an abandoned CSS-modules attempt.

## Conventions

- **TypeScript strict mode.** Guard `node.type` discriminants before casting; guard `fills`/`strokes` with `Array.isArray()` (they can be `figma.mixed`); never `.push()` into Figma `readonly` arrays — spread instead.
- **Imports:** `@create-figma-plugin/*` → `../types` → `../components` → `../audit` → relative.
- **Commits:** conventional commits (`feat`, `fix`, `docs`, `style`, `refactor`, `chore`).

## Known v2 gaps (not yet implemented)

Library (non-local) variable support; effect/shadow-color binding; multi-level alias display in UI; audit export (JSON/CSV).
