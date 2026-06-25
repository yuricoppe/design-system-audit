import { h } from 'preact';
import { JSX } from 'preact';
import { useState, useMemo } from 'preact/hooks';
import type {
  AuditItem,
  AuditResult,
  FilterTab,
  ReplaceAllPayload,
  ReplaceOnePayload,
  ViewMode,
} from '../types';
import { collectCollapsibleIds } from '../utils/tree';
import { AuditItemRow } from './AuditItemRow';
import { AuditTree } from './AuditTree';

interface Props {
  result: AuditResult;
  onReplaceOne: (p: ReplaceOnePayload) => void;
  onReplaceAll: (p: ReplaceAllPayload) => void;
}

function SummaryBar({ s }: { s: AuditResult['summary'] }): JSX.Element {
  return (
    <div class="dsa-summary">
      <div class="dsa-stat">
        <span class="dsa-stat__value dsa-stat__value--token">{s.tokens}</span>
        <span class="dsa-stat__label">Tokens</span>
      </div>
      <div class="dsa-stat">
        <span class="dsa-stat__value dsa-stat__value--rep">{s.replaceable}</span>
        <span class="dsa-stat__label">Replaceable</span>
      </div>
      <div class="dsa-stat">
        <span class="dsa-stat__value dsa-stat__value--wrong">{s.wrongScope}</span>
        <span class="dsa-stat__label">Wrong scope</span>
      </div>
      <div class="dsa-stat">
        <span class="dsa-stat__value dsa-stat__value--hard">{s.hardcoded}</span>
        <span class="dsa-stat__label">No match</span>
      </div>
    </div>
  );
}

interface TabDef { id: FilterTab; label: string; count: number; }

function Tabs({ tabs, active, onChange }: { tabs: TabDef[]; active: FilterTab; onChange: (t: FilterTab) => void }): JSX.Element {
  return (
    <div class="dsa-tabs">
      {tabs.map((t) => (
        <button
          key={t.id}
          class={`dsa-tab${active === t.id ? ' dsa-tab--active' : ''}`}
          onClick={() => onChange(t.id)}
        >
          {t.label}
          {t.count > 0 && <span class="dsa-tab__count">{t.count}</span>}
        </button>
      ))}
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

export function AuditReport({ result, onReplaceOne, onReplaceAll }: Props): JSX.Element {
  const [tab, setTab] = useState<FilterTab>('all');
  const [mode, setMode] = useState<ViewMode>('tree');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

  function toggleCollapse(id: string): void {
    setCollapsed((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }
  function collapseAll(): void { setCollapsed(new Set(collectCollapsibleIds(result.tree))); }
  function expandAll(): void { setCollapsed(new Set()); }

  const tabs: TabDef[] = [
    { id: 'all',         label: 'All',         count: result.summary.total },
    { id: 'replaceable', label: 'Replaceable', count: result.summary.replaceable },
    { id: 'wrong-scope', label: 'Wrong scope', count: result.summary.wrongScope },
    { id: 'tokens',      label: 'Tokens',      count: result.summary.tokens },
    { id: 'hardcoded',   label: 'No match',    count: result.summary.hardcoded },
  ];

  const visible = useMemo((): AuditItem[] => {
    if (tab === 'replaceable') return result.items.filter((i) => i.status === 'replaceable');
    if (tab === 'wrong-scope') return result.items.filter((i) => i.status === 'wrong-scope');
    if (tab === 'tokens')      return result.items.filter((i) => i.status === 'token');
    if (tab === 'hardcoded')   return result.items.filter((i) => i.status === 'hardcoded');
    return result.items;
  }, [result.items, tab]);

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

  const showBulk =
    (mode === 'tree' || tab === 'all' || tab === 'replaceable') && replaceable.length > 0;

  function emitReplaceOne(item: Pick<AuditItem, 'id' | 'nodeId' | 'figmaField' | 'paintIndex'>, vid: string): void {
    onReplaceOne({
      item: { id: item.id, nodeId: item.nodeId, figmaField: item.figmaField, paintIndex: item.paintIndex },
      variableId: vid,
    });
  }

  return (
    <div class="dsa-report">
      <SummaryBar s={result.summary} />

      <div class="dsa-toolbar">
        <ViewToggle mode={mode} onChange={setMode} />
        {mode === 'tree' && (
          <div class="dsa-toolbar__actions">
            <button class="dsa-toolbar__link" onClick={expandAll}>Expand all</button>
            <button class="dsa-toolbar__link" onClick={collapseAll}>Collapse all</button>
          </div>
        )}
      </div>

      {mode === 'list' && <Tabs tabs={tabs} active={tab} onChange={setTab} />}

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
          <AuditTree
            root={result.tree}
            collapsed={collapsed}
            onToggleCollapse={toggleCollapse}
            selected={selected}
            onToggleSelect={toggleItem}
            onReplaceOne={(item, vid) => emitReplaceOne(item, vid)}
          />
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
            />
          ))
        )}
      </div>
    </div>
  );
}
