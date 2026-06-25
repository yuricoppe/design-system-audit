// ─── Property kinds we audit ────────────────────────────────────────────────

export type PropertyKind =
  | 'fill'
  | 'stroke'
  | 'opacity'
  | 'corner-radius'
  | 'padding-top'
  | 'padding-right'
  | 'padding-bottom'
  | 'padding-left'
  | 'gap'
  | 'font-size'
  | 'letter-spacing'
  | 'line-height';

// Maps PropertyKind to the actual Figma node field name (for setBoundVariableForProperty)
export type FigmaBindableField =
  | 'fills'
  | 'strokes'
  | 'opacity'
  | 'cornerRadius'
  | 'paddingTop'
  | 'paddingRight'
  | 'paddingBottom'
  | 'paddingLeft'
  | 'itemSpacing'
  | 'fontSize'
  | 'letterSpacing'
  | 'lineHeight';

// ─── Audit item statuses ─────────────────────────────────────────────────────

export type AuditStatus =
  | 'token'        // bound to variable, correct scope
  | 'wrong-scope'  // bound to variable, wrong scope for this property
  | 'replaceable'  // hardcoded but matching variable(s) found
  | 'hardcoded';   // hardcoded, no match found

// ─── Variable reference ──────────────────────────────────────────────────────

export interface VariableRef {
  id: string;
  name: string;
  collection: string;
  resolvedType: 'COLOR' | 'FLOAT' | 'STRING' | 'BOOLEAN';
  resolvedValue: string;  // human-readable: '#1a73e8' or '8' or '14'
  scopes: string[];
}

// ─── Single audited property on a node ──────────────────────────────────────

export interface AuditItem {
  id: string;           // unique: `${nodeId}::${figmaField}[${paintIndex ?? 0}]`
  nodeId: string;
  nodeName: string;
  nodePath: string;     // e.g. "Frame > Card > Button"
  nodeType: string;
  property: PropertyKind;
  figmaField: FigmaBindableField;
  paintIndex?: number;  // fill/stroke index inside the array
  currentValue: string; // human-readable raw value
  status: AuditStatus;
  boundVariable?: VariableRef;       // present when status is token | wrong-scope
  matchingVariables: VariableRef[];  // present when status is replaceable
}

// ─── Full audit result ───────────────────────────────────────────────────────

export interface AuditSummary {
  total: number;
  tokens: number;
  wrongScope: number;
  replaceable: number;
  hardcoded: number;
}

// ─── Hierarchical tree of audited nodes ──────────────────────────────────────

export interface AuditTreeCounts {
  total: number;       // total audit items in this subtree (own + descendants)
  tokens: number;
  wrongScope: number;
  replaceable: number;
  hardcoded: number;
  issues: number;      // wrongScope + replaceable + hardcoded
}

export interface AuditTreeNode {
  id: string;                  // Figma node id
  name: string;
  type: string;                // node type (FRAME, TEXT, …)
  items: AuditItem[];          // audit items directly on this node
  children: AuditTreeNode[];   // child nodes (only those with audited descendants are kept)
  counts: AuditTreeCounts;     // aggregated counts for this node's whole subtree
}

export interface AuditResult {
  frameId: string;
  frameName: string;
  items: AuditItem[];
  summary: AuditSummary;
  tree: AuditTreeNode;
  // Every variable available in the scanned source, so the UI can offer a
  // "choose a token" picker on no-match items (filtered by type + scope).
  catalog: VariableRef[];
  source: ScanSource;
}

// ─── Variable source (local vs. published library) ───────────────────────────

// 'local' = variables defined in this file. Otherwise a library collection key.
export type ScanSource =
  | { kind: 'local' }
  | { kind: 'library'; collectionKey: string };

export interface VariableSource {
  id: string;          // 'local' or the library collection key
  name: string;        // collection name (or 'Local variables')
  kind: 'local' | 'library';
  libraryName?: string;
}

// ─── Plugin ↔ UI messages ────────────────────────────────────────────────────

export interface SelectionChangePayload {
  hasFrame: boolean;
  frameName?: string;
}

export interface ScanCompletePayload {
  result: AuditResult;
}

// UI → plugin: run a scan against the chosen variable source.
// `frameId` pins the scan to a specific node (used for rescans, so changing the
// source doesn't accidentally scan a layer the user selected via the UI).
export interface ScanPayload {
  source: ScanSource;
  frameId?: string;
}

// plugin → UI: the available variable sources (local + published libraries).
export interface SourcesPayload {
  sources: VariableSource[];
}

// UI → plugin: select & zoom to a node in the canvas.
export interface SelectNodePayload {
  nodeId: string;
}

export interface ReplaceOnePayload {
  item: Pick<AuditItem, 'id' | 'nodeId' | 'figmaField' | 'paintIndex'>;
  variableId: string;
}

export interface ReplaceAllPayload {
  replacements: Array<{
    item: Pick<AuditItem, 'id' | 'nodeId' | 'figmaField' | 'paintIndex'>;
    variableId: string;
  }>;
}

export interface ReplaceCompletePayload {
  replacedIds: string[];
  failedIds: string[];
}

// ─── UI view state ───────────────────────────────────────────────────────────

export type ViewState =
  | { kind: 'empty' }
  | { kind: 'ready'; frameName: string }
  | { kind: 'scanning' }
  | { kind: 'results'; result: AuditResult }
  | { kind: 'error'; message: string };

export type FilterTab = 'all' | 'replaceable' | 'wrong-scope' | 'tokens' | 'hardcoded';

// List = flat filterable rows; Tree = collapsible layer hierarchy.
export type ViewMode = 'list' | 'tree';
