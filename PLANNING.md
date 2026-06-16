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
- [ ] Library variable support (v2)
- [ ] Effect / shadow color binding (v2)
- [ ] Variable alias resolution through multiple levels shown in UI (v2)
- [ ] Export audit report as JSON/CSV (v2)
