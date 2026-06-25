import { h, Fragment } from 'preact';
import { JSX } from 'preact';
import { useState, useMemo } from 'preact/hooks';
import type {
  AuditItem,
  AuditResult,
  AuditStatus,
  FilterTab,
  PropertyKind,
  ReplaceAllPayload,
  ReplaceOnePayload,
  VariableRef,
  ViewMode,
} from '../types';
import { collectCollapsibleIds, filterTree } from '../utils/tree';
import { VALID_SCOPES, variableFitsProperty } from '../utils/scopes';
import { AuditItemRow } from './AuditItemRow';
import { AuditTree } from './AuditTree';

interface Props {
  result: AuditResult;
  onReplaceOne: (p: ReplaceOnePayload) => void;
  onReplaceAll: (p: ReplaceAllPayload) => void;
  onSelectNode: (nodeId: string) => void;
}

// FilterTab → the status it selects ('all' is the unfiltered state).
const TAB_STATUS: Record<Exclude<FilterTab, 'all'>, AuditStatus> = {
  'tokens':      'token',
  'replaceable': 'replaceable',
  'wrong-scope': 'wrong-scope',
  'hardcoded':   'hardcoded',
};

const ALL_KINDS = Object.keys(VALID_SCOPES) as PropertyKind[];

// The summary stats double as filter tabs: click one to filter both views,
// click the active one again to clear back to "all".
function SummaryBar({
  s, active, onSelect,
}: { s: AuditResult['summary']; active: FilterTab; onSelect: (t: FilterTab) => void }): JSX.Element {
  const stat = (tab: Exclude<FilterTab, 'all'>, value: number, valueCls: string, label: string): JSX.Element => (
    <button
      class={`dsa-stat${active === tab ? ' dsa-stat--active' : ''}`}
      onClick={() => onSelect(active === tab ? 'all' : tab)}
      title={`Filter: ${label}`}
    >
      <span class={`dsa-stat__value ${valueCls}`}>{value}</span>
      <span class="dsa-stat__label">{label}</span>
    </button>
  );
  return (
    <div class="dsa-summary">
      {stat('tokens',      s.tokens,     'dsa-stat__value--token', 'Tokens')}
      {stat('replaceable', s.replaceable, 'dsa-stat__value--rep',  'Replaceable')}
      {stat('wrong-scope', s.wrongScope, 'dsa-stat__value--wrong', 'Wrong scope')}
      {stat('hardcoded',   s.hardcoded,  'dsa-stat__value--hard',  'No match')}
    </div>
  );
}

function BulkActions({
  selected, replaceable, allSelected, onToggleAll, onReplace,
}: {
  selected: Set<string>; replaceable: AuditItem[];
  allSelected: boolean; onToggleAll: () => void; onReplace: () => void;
}): JSX.Element {
  return (
    <div class="dsa-bulk">
      <label class="dsa-bulk__label">
        <input type="checkbox" checked={allSelected} onChange={onToggleAll} disabled={replaceable.length === 0} />
        <span>
          {selected.size > 0
            ? `${selected.size} selected`
            : `Select all (${replaceable.length})`}
        </span>
      </label>
      <button class="dsa-bulk__btn" onClick={onReplace} disabled={selected.size === 0}>
        Replace selected
      </button>
    </div>
  );
}

function ViewToggle({ mode, onChange }: { mode: ViewMode; onChange: (m: ViewMode) => void }): JSX.Element {
  return (
    <div class="dsa-viewtoggle" role="tablist">
      <button
        class={`dsa-viewtoggle__btn${mode === 'tree' ? ' dsa-viewtoggle__btn--active' : ''}`}
        onClick={() => onChange('tree')}
        title="Layer tree"
      >
        ⊟ Tree
      </button>
      <button
        class={`dsa-viewtoggle__btn${mode === 'list' ? ' dsa-viewtoggle__btn--active' : ''}`}
        onClick={() => onChange('list')}
        title="Flat list"
      >
        ☰ List
      </button>
    </div>
  );
}

export function AuditReport({ result, onReplaceOne, onReplaceAll, onSelectNode }: Props): JSX.Element {
  const [tab, setTab] = useState<FilterTab>('all');
  const [mode, setMode] = useState<ViewMode>('tree');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

  function toggleCollapse(id: string): void {
    setCollapsed((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }
  function collapseAll(): void { setCollapsed(new Set(collectCollapsibleIds(result.tree))); }
  function expandAll(): void { setCollapsed(new Set()); }

  // Compatible (type + scope) tokens per property kind, for the no-match picker.
  const candidatesByKind = useMemo(() => {
    const map = {} as Record<PropertyKind, VariableRef[]>;
    for (const kind of ALL_KINDS) {
      map[kind] = result.catalog.filter((v) => variableFitsProperty(v, kind));
    }
    return map;
  }, [result.catalog]);

  // Flat-list rows for the active filter.
  const visible = useMemo((): AuditItem[] => {
    if (tab === 'all') return result.items;
    const status = TAB_STATUS[tab];
    return result.items.filter((i) => i.status === status);
  }, [result.items, tab]);

  // Filtered tree for the active filter.
  const treeRoot = useMemo(() => {
    if (tab === 'all') return result.tree;
    const status = TAB_STATUS[tab];
    return filterTree(result.tree, (i) => i.status === status);
  }, [result.tree, tab]);

  const replaceable = useMemo(
    () => result.items.filter((i) => i.status === 'replaceable'),
    [result.items],
  );

  const allSelected = replaceable.length > 0 && replaceable.every((i) => selected.has(i.id));

  function toggleAll(): void {
    setSelected(allSelected ? new Set() : new Set(replaceable.map((i) => i.id)));
  }

  function toggleItem(id: string, checked: boolean): void {
    setSelected((prev) => { const n = new Set(prev); checked ? n.add(id) : n.delete(id); return n; });
  }

  function replaceSelected(): void {
    const replacements: ReplaceAllPayload['replacements'] = replaceable
      .filter((i) => selected.has(i.id) && i.matchingVariables[0])
      .map((i) => ({
        item: { id: i.id, nodeId: i.nodeId, figmaField: i.figmaField, paintIndex: i.paintIndex },
        variableId: i.matchingVariables[0].id,
      }));
    if (replacements.length > 0) {
      onReplaceAll({ replacements });
      setSelected(new Set());
    }
  }

  const showBulk = replaceable.length > 0 && (tab === 'all' || tab === 'replaceable');

  function emitReplaceOne(item: Pick<AuditItem, 'id' | 'nodeId' | 'figmaField' | 'paintIndex'>, vid: string): void {
    onReplaceOne({
      item: { id: item.id, nodeId: item.nodeId, figmaField: item.figmaField, paintIndex: item.paintIndex },
      variableId: vid,
    });
  }

  function candidatesFor(item: AuditItem): VariableRef[] | undefined {
    return item.status === 'hardcoded' ? candidatesByKind[item.property] : undefined;
  }

  return (
    <div class="dsa-report">
      <SummaryBar s={result.summary} active={tab} onSelect={setTab} />

      <div class="dsa-toolbar">
        <ViewToggle mode={mode} onChange={setMode} />
        <div class="dsa-toolbar__actions">
          {tab !== 'all' && (
            <button class="dsa-toolbar__link" onClick={() => setTab('all')}>✕ Clear filter</button>
          )}
          {mode === 'tree' && (
            <Fragment>
              <button class="dsa-toolbar__link" onClick={expandAll}>Expand</button>
              <button class="dsa-toolbar__link" onClick={collapseAll}>Collapse</button>
            </Fragment>
          )}
        </div>
      </div>

      {showBulk && (
        <BulkActions
          selected={selected}
          replaceable={replaceable}
          allSelected={allSelected}
          onToggleAll={toggleAll}
          onReplace={replaceSelected}
        />
      )}

      <div class="dsa-list">
        {mode === 'tree' ? (
          treeRoot.counts.total === 0 ? (
            <p class="dsa-list__empty">Nothing here.</p>
          ) : (
            <AuditTree
              root={treeRoot}
              activeFilter={tab}
              collapsed={collapsed}
              onToggleCollapse={toggleCollapse}
              selected={selected}
              onToggleSelect={toggleItem}
              onReplaceOne={(item, vid) => emitReplaceOne(item, vid)}
              onSelectNode={onSelectNode}
              candidatesByKind={candidatesByKind}
            />
          )
        ) : visible.length === 0 ? (
          <p class="dsa-list__empty">Nothing here.</p>
        ) : (
          visible.map((item) => (
            <AuditItemRow
              key={item.id}
              item={item}
              selected={selected.has(item.id)}
              onToggleSelect={(c) => toggleItem(item.id, c)}
              onReplaceOne={(vid) => emitReplaceOne(item, vid)}
              onSelectNode={() => onSelectNode(item.nodeId)}
              candidates={candidatesFor(item)}
            />
          ))
        )}
      </div>
    </div>
  );
}
