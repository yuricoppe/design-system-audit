# Design System Audit — Planning

## Goal

A Figma plugin that audits the selected frame and reports which properties use design system variables (tokens) and which are hardcoded — then helps the user replace hardcoded values with the right tokens.

---

## User Flow

```
[User selects a frame]
        ↓
[Plugin shows frame name + "Scan" button]
        ↓
[Scan runs: walks node tree, inspects every property]
        ↓
[Results screen]
  ┌────────────────────────────────────────┐
  │ ● Frame Name              [Rescan ↺]  │
  │  13 tokens  8 replaceable  3 ⚠ scope  │
  ├────────────────────────────────────────┤
  │ [All] [Replaceable 8] [Wrong Scope 3]  │
  ├────────────────────────────────────────┤
  │ [□ Select All]  [Replace Selected →]   │
  ├────────────────────────────────────────┤
  │ □ Button/Label  fill[0]                │
  │   ■ #1A73E8  →  colors/brand/primary   │
  │                              [Apply]   │
  │                                        │
  │ □ Card         cornerRadius            │
  │   8px  →  radius/md                    │
  │                              [Apply]   │
  │                                        │
  │ ✓ Text/Body    fill[0]       [TOKEN]   │
  │   ◆ semantic/text/primary              │
  │                                        │
  │ ⚠ Icon         fill[0]  [WRONG SCOPE]  │
  │   ◆ spacing/gap-md                     │
  │   Expected: color scope                │
  └────────────────────────────────────────┘
```

---

## Audit Item Statuses

| Status | Description | Indicator |
|---|---|---|
| `token` | Property bound to a variable, scope is correct | ✓ green |
| `wrong-scope` | Bound to a variable, but variable's scopes don't cover this property | ⚠ orange |
| `replaceable` | Hardcoded value; at least one matching variable found | blue + "Apply" |
| `hardcoded` | Hardcoded value; no matching variable exists | red dim |

---

## Properties Audited

| Node Type | Properties |
|---|---|
| Any | `fills` (solid paints), `strokes` (solid paints), `opacity` |
| Frame/Component/Instance | `cornerRadius`, `paddingTop/Right/Bottom/Left`, `itemSpacing` |
| Text | `fontSize`, `letterSpacing`, `lineHeight` |

Effects (shadow color) planned for v2 — requires nested field binding.

---

## Technical Architecture

### Two-Context Model (Figma Plugin)

```
[Plugin Sandbox: code.ts]          [UI iframe: ui-entry.tsx]
  figma.* API access                  DOM/Preact rendering
  variable lookup/binding             state management
         ↕  emit/on (create-figma-plugin/utilities)
```

### Scan Pipeline (code.ts)

1. `buildVariableLookup()` — fetches all local variables, indexes by resolved hex value (COLOR) and by number value (FLOAT).
2. `walkNode(node, path)` — recursive DFS. For each node, calls property-specific checkers.
3. Each checker returns `AuditItem[]`. An item is:
   - `token` if `boundVariables[field]` is set AND variable scopes include this property kind.
   - `wrong-scope` if `boundVariables[field]` is set BUT scopes don't cover this property kind.
   - `replaceable` if not bound AND lookup finds a matching variable.
   - `hardcoded` if not bound AND no match.
4. Results → `AuditResult` with summary counts → emitted to UI as `SCAN_COMPLETE`.

### Replace Pipeline (code.ts)

- **Fill/Stroke**: `figma.variables.setBoundVariableForPaint(paint, 'color', variable)`, then reassign `node.fills`.
- **Scalar properties**: `figma.variables.setBoundVariableForProperty(node, field, variable)`.

### State Machine (App.tsx)

```
empty → (selection change) → ready → (scan) → scanning → (complete) → results
                                                          ↗ (error)   → error
results → (rescan) → scanning
results → (apply/replace all) → replace → results (updated)
```

### Variable Scope Map

```
fill                → ALL_FILLS | FRAME_FILL | SHAPE_FILL | TEXT_FILL | ALL_SCOPES
stroke              → STROKE_COLOR | ALL_SCOPES
opacity             → OPACITY | ALL_SCOPES
cornerRadius        → CORNER_RADIUS | ALL_SCOPES
padding-* / gap     → GAP | ALL_SCOPES
fontSize            → FONT_SIZE | ALL_SCOPES
letterSpacing       → FONT_LETTER_SPACING | ALL_SCOPES
lineHeight          → FONT_LINE_HEIGHT | ALL_SCOPES
```

---

## Files

```
design-system-audit/
├── PLANNING.md                         ← this file
├── package.json
├── tsconfig.json
├── build-figma-plugin.config.js
└── src/
    ├── declarations.d.ts               ← CSS module global types
    ├── types/
    │   └── index.ts                    ← All shared types
    ├── audit/
    │   ├── scanner.ts                  ← Walk tree, detect status of each property
    │   └── replacer.ts                 ← Apply variable bindings to nodes
    ├── code.ts                         ← Plugin sandbox entry
    ├── ui-entry.tsx                    ← UI iframe entry
    └── components/
        ├── App.tsx / App.module.css    ← Root; state machine
        ├── EmptyState.tsx              ← "Select a frame"
        ├── AuditReport.tsx             ← Results: tabs + list + bulk actions
        ├── AuditReport.module.css
        ├── AuditItemRow.tsx            ← Single property row
        └── AuditItemRow.module.css
```

---

## Scope for v1 Prototype

- [x] Scan fills, strokes, opacity, cornerRadius, padding, gap, fontSize, letterSpacing, lineHeight
- [x] Match against LOCAL variables only (same file)
- [x] Detect token / wrong-scope / replaceable / hardcoded
- [x] Apply single variable (Apply button per row)
- [x] Bulk replace all replaceable with best match
- [x] Library variable support (v0.002 — source picker: local / published libraries)
- [ ] Effect / shadow color binding (v2)
- [ ] Variable alias resolution through multiple levels shown in UI (v2)
- [ ] Export audit report as JSON/CSV (v2)

Also shipped after v1: collapsible layer-tree view with per-node issue counts,
summary stats as filter tabs, "choose a token" picker on no-match items, and a
select-in-canvas button per node/row.

---

## Idea Backlog (curated)

Distilled from a ~90-idea brainstorm. These are the highest-value, best-fit
next steps given the current architecture (sync property checkers in
`scanner.ts`, `byHex`/`byNumber` exact-match lookups, status model, message
bus). Roughly ordered by impact ÷ effort within each group.

### A. Smarter matching (kills the "No match" count)

1. **Nearest-color suggestions (perceptual).** Today matching is exact via
   `byHex`. Add a CIEDE2000 (Delta-E) nearest-token search so a `#1A73E8` fill
   with no exact token still surfaces the closest brand color, ranked by
   distance and marked with a `≈` indicator. This is the single biggest lever
   for reducing hardcoded items — most "no match" values are *almost* a token.

2. **Numeric tolerance matching.** Same idea for floats: a configurable ±N px
   tolerance (e.g. 7px → `radius/sm` 8px) turns near-misses into one-click
   replaceables. Surface the delta so the user stays in control.

3. **Learn from past choices.** Persist accepted `value → token` decisions (via
   `figma.clientStorage`) and bias future ranking. Complements the existing
   node-context keyword ranking.

### B. Broader coverage (more properties, more scope)

4. **More audited properties.** Add checkers for effects (shadow color, blur,
   spread), stroke weight, per-fill/per-stroke opacity, gradient stops, and
   per-corner radius. Each is a new `PropertyKind` + `FigmaBindableField` +
   `VALID_SCOPES` entry + a checker — the pattern already scales.

5. **Detect Figma styles, not just variables.** Many systems still ship paint
   and text styles. Detect raw values that match a *style* (and flag
   style-vs-variable usage), so the audit reflects the whole token surface.

6. **Wider scan scope.** Audit a whole page, a multi-frame selection, or the
   entire file — with a virtualized list to stay responsive on large results.

### C. Closing the loop (fix, don't just report)

7. **Create a token from a value.** For genuine no-match items, a "Create
   token" action that mints a variable in a chosen collection with a
   context-suggested name and binds it in one step.

8. **Preview diff + session undo.** Show before/after for a replacement and
   allow reverting applied changes within the session — lowers the risk of
   bulk operations.

9. **Apply across all instances.** When fixing a main component, optionally
   propagate the binding to its instances/overrides.

### D. Reporting & governance

10. **Tokenization health score.** A headline coverage % (tokens ÷ auditable)
    per scan and per component, with a small gauge — the metric teams actually
    track. Foundation for trend history.

11. **Export the report.** JSON / CSV / Markdown, plus W3C DTCG token export,
    for design-to-dev handoff and CI pipelines.

12. **Ignore list / exceptions.** Allowlist specific values or nodes (brand
    exceptions, intentional one-offs) stored in `clientStorage` or a shared
    config node, so the audit stays signal-rich.

13. **Custom lint rules.** Configurable, team-shareable policies — required
    scopes, name regex, "all text must use a color token" — turning the audit
    into enforceable governance.

### E. Multi-theme correctness

14. **Mode/theme coverage.** Flag variables missing modes and nodes that would
    break in dark mode; let the user preview the scanned frame in another mode.

### F. Navigation & performance

15. **Canvas affordances.** Hover-to-flash a node, "jump to next issue", and
    keyboard navigation through the list/tree.

16. **Incremental, cached scanning.** Cache results by node id + a content hash
    and only re-walk changed subtrees, with a progress indicator for big
    frames (the scan path is already async).

### G. Stretch

17. **Variable hygiene.** Detect unused/duplicate variables and offer a reverse
    "where is this token used?" lookup across the scanned scope.

18. **Code handoff mapping.** Map tokens to code names (CSS custom properties /
    Tailwind / JSON) and show a per-node snippet using those names.
