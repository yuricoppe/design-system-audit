import type {
  AuditItem,
  AuditResult,
  AuditStatus,
  AuditSummary,
  AuditTreeNode,
  FigmaBindableField,
  PropertyKind,
  ScanSource,
  VariableRef,
} from '../types';
import { aggregateCounts } from '../utils/tree';
import { hasValidScope } from '../utils/scopes';

// ─── Variable resolution helpers ─────────────────────────────────────────────

function resolveVariableValue(variable: Variable, depth = 0): VariableValue | null {
  if (depth > 8) return null;
  const collection = figma.variables.getVariableCollectionById(variable.variableCollectionId);
  if (!collection) return null;
  const value = variable.valuesByMode[collection.defaultModeId];
  if (value && typeof value === 'object' && 'type' in value && (value as VariableAlias).type === 'VARIABLE_ALIAS') {
    const alias = value as VariableAlias;
    const referenced = figma.variables.getVariableById(alias.id);
    if (!referenced) return null;
    return resolveVariableValue(referenced, depth + 1);
  }
  return value ?? null;
}

function colorToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.round(n * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function variableToRef(variable: Variable): VariableRef {
  const collection = figma.variables.getVariableCollectionById(variable.variableCollectionId);
  const rawValue = resolveVariableValue(variable);
  let resolvedValue = '';
  if (rawValue !== null) {
    if (typeof rawValue === 'number') {
      resolvedValue = String(rawValue);
    } else if (typeof rawValue === 'boolean') {
      resolvedValue = String(rawValue);
    } else if (typeof rawValue === 'string') {
      resolvedValue = rawValue;
    } else if (typeof rawValue === 'object' && 'r' in rawValue) {
      const c = rawValue as RGBA;
      resolvedValue = colorToHex(c.r, c.g, c.b);
    }
  }
  return {
    id: variable.id,
    name: variable.name,
    collection: collection?.name ?? '',
    resolvedType: variable.resolvedType,
    resolvedValue,
    scopes: variable.scopes as string[],
  };
}

// ─── Variable lookup maps ────────────────────────────────────────────────────

interface VariableLookup {
  byHex: Map<string, Variable[]>;   // '#rrggbb' → variables
  byNumber: Map<number, Variable[]>; // exact value → variables
}

function buildVariableLookup(allVars: Variable[]): VariableLookup {
  const byHex = new Map<string, Variable[]>();
  const byNumber = new Map<number, Variable[]>();

  for (const variable of allVars) {
    const value = resolveVariableValue(variable);
    if (value === null) continue;

    if (variable.resolvedType === 'COLOR' && typeof value === 'object' && 'r' in value) {
      const c = value as RGBA;
      const hex = colorToHex(c.r, c.g, c.b);
      const existing = byHex.get(hex) ?? [];
      existing.push(variable);
      byHex.set(hex, existing);
    } else if (variable.resolvedType === 'FLOAT' && typeof value === 'number') {
      const existing = byNumber.get(value) ?? [];
      existing.push(variable);
      byNumber.set(value, existing);
    }
  }

  return { byHex, byNumber };
}

// ─── Bound variable helpers ──────────────────────────────────────────────────

function getBoundAlias(node: SceneNode, field: string, index?: number): VariableAlias | undefined {
  const bound = (node as unknown as Record<string, unknown>).boundVariables as Record<string, unknown> | undefined;
  if (!bound) return undefined;
  const entry = bound[field];
  if (index !== undefined && Array.isArray(entry)) {
    return entry[index] as VariableAlias | undefined;
  }
  return entry as VariableAlias | undefined;
}

function resolveAlias(alias: VariableAlias | undefined): Variable | undefined {
  if (!alias || alias.type !== 'VARIABLE_ALIAS') return undefined;
  return figma.variables.getVariableById(alias.id) ?? undefined;
}

// ─── Context-aware ranking ───────────────────────────────────────────────────

// Tokenize a string into lowercase words (split on / - _ . space)
function tokenize(s: string): string[] {
  return s.toLowerCase().split(/[\s/\-_.]+/).filter((k) => k.length > 1);
}

// Sort matching variables so those whose name contains keywords from the node
// path/name appear first. Ties keep original order (stable sort via index).
function rankByNodeContext(refs: VariableRef[], nodePath: string): VariableRef[] {
  if (refs.length <= 1) return refs;
  const keywords = new Set(tokenize(nodePath));
  if (keywords.size === 0) return refs;

  const scored = refs.map((ref, i) => {
    const varTokens = tokenize(ref.name);
    const score = varTokens.filter((t) => keywords.has(t)).length;
    return { ref, score, i };
  });
  scored.sort((a, b) => b.score - a.score || a.i - b.i);
  return scored.map((s) => s.ref);
}

// ─── Item builders ───────────────────────────────────────────────────────────

function makeItemId(nodeId: string, field: FigmaBindableField, index?: number): string {
  return `${nodeId}::${field}[${index ?? 0}]`;
}

function buildItem(
  node: SceneNode,
  nodePath: string,
  property: PropertyKind,
  figmaField: FigmaBindableField,
  currentValue: string,
  boundVar: Variable | undefined,
  matches: Variable[],
  paintIndex?: number,
): AuditItem {
  let status: AuditStatus;
  let boundVariable: VariableRef | undefined;
  const matchingVariables: VariableRef[] = [];

  if (boundVar) {
    status = hasValidScope(boundVar.scopes as string[], property) ? 'token' : 'wrong-scope';
    boundVariable = variableToRef(boundVar);
  } else if (matches.length > 0) {
    status = 'replaceable';
    const refs = matches.map(variableToRef);
    matchingVariables.push(...rankByNodeContext(refs, nodePath));
  } else {
    status = 'hardcoded';
  }

  return {
    id: makeItemId(node.id, figmaField, paintIndex),
    nodeId: node.id,
    nodeName: node.name,
    nodePath,
    nodeType: node.type,
    property,
    figmaField,
    paintIndex,
    currentValue,
    status,
    boundVariable,
    matchingVariables,
  };
}

// ─── Property checkers ───────────────────────────────────────────────────────

function checkFills(node: SceneNode, nodePath: string, lookup: VariableLookup): AuditItem[] {
  if (!('fills' in node)) return [];
  const fills = node.fills;
  if (!Array.isArray(fills)) return [];

  const items: AuditItem[] = [];
  (fills as readonly Paint[]).forEach((fill, i) => {
    if (fill.type !== 'SOLID') return;
    const hex = colorToHex(fill.color.r, fill.color.g, fill.color.b);
    const alias = getBoundAlias(node, 'fills', i);
    const boundVar = resolveAlias(alias);
    const matches = boundVar ? [] : (lookup.byHex.get(hex) ?? []);
    items.push(buildItem(node, nodePath, 'fill', 'fills', hex, boundVar, matches, i));
  });
  return items;
}

function checkStrokes(node: SceneNode, nodePath: string, lookup: VariableLookup): AuditItem[] {
  if (!('strokes' in node)) return [];
  const strokes = node.strokes;
  if (!Array.isArray(strokes) || strokes.length === 0) return [];

  const items: AuditItem[] = [];
  (strokes as readonly Paint[]).forEach((stroke, i) => {
    if (stroke.type !== 'SOLID') return;
    const hex = colorToHex(stroke.color.r, stroke.color.g, stroke.color.b);
    const alias = getBoundAlias(node, 'strokes', i);
    const boundVar = resolveAlias(alias);
    const matches = boundVar ? [] : (lookup.byHex.get(hex) ?? []);
    items.push(buildItem(node, nodePath, 'stroke', 'strokes', hex, boundVar, matches, i));
  });
  return items;
}

function checkOpacity(node: SceneNode, nodePath: string, lookup: VariableLookup): AuditItem[] {
  if (!('opacity' in node)) return [];
  const opacity = (node as MinimalBlendMixin).opacity;
  if (opacity === 1) return []; // fully opaque — not interesting
  const alias = getBoundAlias(node, 'opacity');
  const boundVar = resolveAlias(alias);
  const displayValue = `${Math.round(opacity * 100)}%`;
  const matches = boundVar ? [] : (lookup.byNumber.get(opacity) ?? []).filter(
    (v) => v.scopes.some((s) => ['OPACITY', 'ALL_SCOPES'].includes(s))
  );
  return [buildItem(node, nodePath, 'opacity', 'opacity', displayValue, boundVar, matches)];
}

function checkCornerRadius(node: SceneNode, nodePath: string, lookup: VariableLookup): AuditItem[] {
  if (!('cornerRadius' in node)) return [];
  const cr = (node as CornerMixin).cornerRadius;
  if (cr === figma.mixed || cr === 0) return [];
  const alias = getBoundAlias(node, 'cornerRadius');
  const boundVar = resolveAlias(alias);
  const matches = boundVar ? [] : (lookup.byNumber.get(cr) ?? []).filter(
    (v) => v.scopes.some((s) => ['CORNER_RADIUS', 'ALL_SCOPES'].includes(s))
  );
  return [buildItem(node, nodePath, 'corner-radius', 'cornerRadius', `${cr}px`, boundVar, matches)];
}

function checkPadding(node: SceneNode, nodePath: string, lookup: VariableLookup): AuditItem[] {
  if (!('paddingTop' in node)) return [];
  const frame = node as FrameNode;
  const items: AuditItem[] = [];

  const paddingFields: Array<[PropertyKind, FigmaBindableField, number]> = [
    ['padding-top',    'paddingTop',    frame.paddingTop],
    ['padding-right',  'paddingRight',  frame.paddingRight],
    ['padding-bottom', 'paddingBottom', frame.paddingBottom],
    ['padding-left',   'paddingLeft',   frame.paddingLeft],
  ];

  for (const [kind, field, value] of paddingFields) {
    if (value === 0) continue;
    const alias = getBoundAlias(node, field);
    const boundVar = resolveAlias(alias);
    const matches = boundVar ? [] : (lookup.byNumber.get(value) ?? []).filter(
      (v) => v.scopes.some((s) => ['GAP', 'ALL_SCOPES'].includes(s))
    );
    items.push(buildItem(node, nodePath, kind, field, `${value}px`, boundVar, matches));
  }

  if ('itemSpacing' in frame && frame.layoutMode !== 'NONE') {
    const gap = frame.itemSpacing;
    if (gap > 0) {
      const alias = getBoundAlias(node, 'itemSpacing');
      const boundVar = resolveAlias(alias);
      const matches = boundVar ? [] : (lookup.byNumber.get(gap) ?? []).filter(
        (v) => v.scopes.some((s) => ['GAP', 'ALL_SCOPES'].includes(s))
      );
      items.push(buildItem(node, nodePath, 'gap', 'itemSpacing', `${gap}px`, boundVar, matches));
    }
  }

  return items;
}

function checkTypography(node: SceneNode, nodePath: string, lookup: VariableLookup): AuditItem[] {
  if (node.type !== 'TEXT') return [];
  const text = node as TextNode;
  const items: AuditItem[] = [];

  // Font size
  if (text.fontSize !== figma.mixed) {
    const size = text.fontSize as number;
    const alias = getBoundAlias(node, 'fontSize');
    const boundVar = resolveAlias(alias);
    const matches = boundVar ? [] : (lookup.byNumber.get(size) ?? []).filter(
      (v) => v.scopes.some((s) => ['FONT_SIZE', 'ALL_SCOPES'].includes(s))
    );
    items.push(buildItem(node, nodePath, 'font-size', 'fontSize', `${size}px`, boundVar, matches));
  }

  // Letter spacing
  if (text.letterSpacing !== figma.mixed) {
    const ls = text.letterSpacing as LetterSpacing;
    if (ls.value !== 0) {
      const alias = getBoundAlias(node, 'letterSpacing');
      const boundVar = resolveAlias(alias);
      const displayValue = `${ls.value}${ls.unit === 'PERCENT' ? '%' : 'px'}`;
      const matches = boundVar ? [] : (lookup.byNumber.get(ls.value) ?? []).filter(
        (v) => v.scopes.some((s) => ['FONT_LETTER_SPACING', 'ALL_SCOPES'].includes(s))
      );
      items.push(buildItem(node, nodePath, 'letter-spacing', 'letterSpacing', displayValue, boundVar, matches));
    }
  }

  // Line height
  if (text.lineHeight !== figma.mixed) {
    const lh = text.lineHeight as LineHeight;
    if (lh.unit !== 'AUTO') {
      const alias = getBoundAlias(node, 'lineHeight');
      const boundVar = resolveAlias(alias);
      const displayValue = `${lh.value}${lh.unit === 'PERCENT' ? '%' : 'px'}`;
      const matches = boundVar ? [] : (lookup.byNumber.get(lh.value) ?? []).filter(
        (v) => v.scopes.some((s) => ['FONT_LINE_HEIGHT', 'ALL_SCOPES'].includes(s))
      );
      items.push(buildItem(node, nodePath, 'line-height', 'lineHeight', displayValue, boundVar, matches));
    }
  }

  return items;
}

// ─── Tree walker ─────────────────────────────────────────────────────────────

// Builds the hierarchical audit tree. Each node carries its own audit items,
// its children, and aggregated subtree counts. Children whose entire subtree is
// clean of audited properties (counts.total === 0) are pruned so the tree stays
// focused on nodes that actually matter.
function buildTreeNode(node: SceneNode, path: string[], lookup: VariableLookup): AuditTreeNode {
  const nodePath = [...path, node.name].join(' › ');
  const items: AuditItem[] = [
    ...checkFills(node, nodePath, lookup),
    ...checkStrokes(node, nodePath, lookup),
    ...checkOpacity(node, nodePath, lookup),
    ...checkCornerRadius(node, nodePath, lookup),
    ...checkPadding(node, nodePath, lookup),
    ...checkTypography(node, nodePath, lookup),
  ];

  const children: AuditTreeNode[] = [];
  if ('children' in node) {
    for (const child of node.children) {
      const childNode = buildTreeNode(child, [...path, node.name], lookup);
      if (childNode.counts.total > 0) children.push(childNode);
    }
  }

  return {
    id: node.id,
    name: node.name,
    type: node.type,
    items,
    children,
    counts: aggregateCounts(items, children),
  };
}

// Depth-first flatten matching the original walk order (own items, then children).
function flattenTree(node: AuditTreeNode, out: AuditItem[]): void {
  out.push(...node.items);
  for (const child of node.children) flattenTree(child, out);
}

// ─── Source resolution ───────────────────────────────────────────────────────

// Returns the pool of variables to match/bind against for the given source.
// For a published library collection, every variable is imported so it has a
// real id, scopes and a resolvable value (imports run in parallel).
async function resolveSourceVariables(source: ScanSource): Promise<Variable[]> {
  if (source.kind === 'local') {
    return figma.variables.getLocalVariables();
  }

  const libVars = await figma.teamLibrary.getVariablesInLibraryCollectionAsync(source.collectionKey);
  const imported = await Promise.all(
    libVars.map((v) =>
      figma.variables.importVariableByKeyAsync(v.key).catch(() => null),
    ),
  );
  return imported.filter((v): v is Variable => v !== null);
}

// ─── Public API ──────────────────────────────────────────────────────────────

export async function scanFrame(
  frame: SceneNode,
  source: ScanSource = { kind: 'local' },
): Promise<AuditResult> {
  const sourceVars = await resolveSourceVariables(source);
  const lookup = buildVariableLookup(sourceVars);
  const catalog = sourceVars.map(variableToRef);
  const tree = buildTreeNode(frame, [], lookup);

  const items: AuditItem[] = [];
  flattenTree(tree, items);

  const summary: AuditSummary = {
    total: items.length,
    tokens: items.filter((i) => i.status === 'token').length,
    wrongScope: items.filter((i) => i.status === 'wrong-scope').length,
    replaceable: items.filter((i) => i.status === 'replaceable').length,
    hardcoded: items.filter((i) => i.status === 'hardcoded').length,
  };

  return {
    frameId: frame.id,
    frameName: frame.name,
    items,
    summary,
    tree,
    catalog,
    source,
  };
}

// Lists the available variable sources: local first, then each published
// library variable collection available to this file.
export async function listVariableSources(): Promise<import('../types').VariableSource[]> {
  const sources: import('../types').VariableSource[] = [
    { id: 'local', name: 'Local variables', kind: 'local' },
  ];
  try {
    const collections = await figma.teamLibrary.getAvailableLibraryVariableCollectionsAsync();
    for (const c of collections) {
      sources.push({ id: c.key, name: c.name, kind: 'library', libraryName: c.libraryName });
    }
  } catch (err) {
    console.warn('[Design System Audit] could not list library collections:', err);
  }
  return sources;
}
