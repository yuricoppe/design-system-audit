import { h, Fragment } from 'preact';
import { JSX } from 'preact';
import type { AuditTreeCounts, AuditTreeNode, FilterTab, PropertyKind, VariableRef } from '../types';
import { AuditItemRow, NODE_TYPE_ICON } from './AuditItemRow';

const INDENT_STEP = 14; // px per depth level

interface Props {
  root: AuditTreeNode;
  activeFilter: FilterTab;
  collapsed: Set<string>;
  onToggleCollapse: (id: string) => void;
  selected: Set<string>;
  onToggleSelect: (id: string, checked: boolean) => void;
  onReplaceOne: (item: AuditTreeNode['items'][number], variableId: string) => void;
  onSelectNode: (nodeId: string) => void;
  candidatesByKind: Record<PropertyKind, VariableRef[]>;
}

// The badge shown on a node. When a filter is active it shows how many matching
// items are in the subtree; with no filter it shows the issue count (or ✓).
function NodeBadge({ counts, filter }: { counts: AuditTreeCounts; filter: FilterTab }): JSX.Element {
  if (filter === 'tokens') {
    return <span class="dsa-node__count dsa-node__count--ok" title="tokens">{counts.total}</span>;
  }
  if (filter === 'replaceable') {
    return <span class="dsa-node__count dsa-node__count--rep" title="replaceable">{counts.total}</span>;
  }
  if (filter === 'wrong-scope') {
    return <span class="dsa-node__count dsa-node__count--wrong" title="wrong scope">{counts.total}</span>;
  }
  if (filter === 'hardcoded') {
    return <span class="dsa-node__count dsa-node__count--hard" title="no match">{counts.total}</span>;
  }
  // 'all'
  if (counts.issues === 0) {
    return <span class="dsa-node__count dsa-node__count--ok" title="All tokens">✓</span>;
  }
  const cls = counts.wrongScope > 0
    ? 'dsa-node__count dsa-node__count--wrong'
    : counts.hardcoded > 0
      ? 'dsa-node__count dsa-node__count--hard'
      : 'dsa-node__count dsa-node__count--rep';
  return (
    <span class={cls} title={
      `${counts.replaceable} replaceable · ${counts.wrongScope} wrong scope · ${counts.hardcoded} no match`
    }>
      {counts.issues}
    </span>
  );
}

function NodeRow({
  node, depth, activeFilter, collapsed, onToggleCollapse,
  selected, onToggleSelect, onReplaceOne, onSelectNode, candidatesByKind,
}: { node: AuditTreeNode; depth: number } & Omit<Props, 'root'>): JSX.Element | null {
  if (node.counts.total === 0) return null;

  const isCollapsed = collapsed.has(node.id);
  const renderableChildren = node.children.filter((c) => c.counts.total > 0);
  const hasContent = node.items.length > 0 || renderableChildren.length > 0;

  const icon = NODE_TYPE_ICON[node.type];
  const childIndent = (depth + 1) * INDENT_STEP + 8;

  return (
    <Fragment>
      <div
        class="dsa-node"
        style={{ paddingLeft: depth * INDENT_STEP + 8 }}
        onClick={() => hasContent && onToggleCollapse(node.id)}
        title={node.name}
      >
        <span class="dsa-node__toggle">
          {hasContent ? (isCollapsed ? '▸' : '▾') : ''}
        </span>
        {icon
          ? <span class={icon.cls} title={node.type}>{icon.symbol}</span>
          : <span class="dsa-item__ntype dsa-item__ntype--shape" title={node.type}>◻</span>}
        <span class="dsa-node__name">{node.name}</span>
        <button
          class="dsa-select-btn dsa-node__select"
          onClick={(e) => { e.stopPropagation(); onSelectNode(node.id); }}
          title="Select layer in canvas"
        >
          ⊙
        </button>
        <NodeBadge counts={node.counts} filter={activeFilter} />
      </div>

      {!isCollapsed && (
        <Fragment>
          {node.items.map((item) => (
            <AuditItemRow
              key={item.id}
              item={item}
              compact
              indent={childIndent}
              selected={selected.has(item.id)}
              onToggleSelect={(c) => onToggleSelect(item.id, c)}
              onReplaceOne={(vid) => onReplaceOne(item, vid)}
              candidates={item.status === 'hardcoded' ? candidatesByKind[item.property] : undefined}
            />
          ))}
          {renderableChildren.map((child) => (
            <NodeRow
              key={child.id}
              node={child}
              depth={depth + 1}
              activeFilter={activeFilter}
              collapsed={collapsed}
              onToggleCollapse={onToggleCollapse}
              selected={selected}
              onToggleSelect={onToggleSelect}
              onReplaceOne={onReplaceOne}
              onSelectNode={onSelectNode}
              candidatesByKind={candidatesByKind}
            />
          ))}
        </Fragment>
      )}
    </Fragment>
  );
}

export function AuditTree(props: Props): JSX.Element {
  const { root, ...rest } = props;
  return (
    <div class="dsa-tree">
      <NodeRow node={root} depth={0} {...rest} />
    </div>
  );
}
