import { h, Fragment } from 'preact';
import { JSX } from 'preact';
import type { AuditTreeCounts, AuditTreeNode } from '../types';
import { AuditItemRow, NODE_TYPE_ICON } from './AuditItemRow';

const INDENT_STEP = 14; // px per depth level

interface Props {
  root: AuditTreeNode;
  collapsed: Set<string>;
  onToggleCollapse: (id: string) => void;
  selected: Set<string>;
  onToggleSelect: (id: string, checked: boolean) => void;
  onReplaceOne: (item: AuditTreeNode['items'][number], variableId: string) => void;
}

// Pick the most severe issue colour for a node's aggregated badge.
function countBadgeClass(c: AuditTreeCounts): string {
  if (c.wrongScope > 0) return 'dsa-node__count dsa-node__count--wrong';
  if (c.hardcoded > 0) return 'dsa-node__count dsa-node__count--hard';
  return 'dsa-node__count dsa-node__count--rep';
}

function NodeRow({
  node, depth, collapsed, onToggleCollapse, selected, onToggleSelect, onReplaceOne,
}: {
  node: AuditTreeNode; depth: number;
} & Omit<Props, 'root'>): JSX.Element | null {
  // Empty subtrees are pruned by the scanner, but guard anyway.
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

        {node.counts.issues > 0 ? (
          <span class={countBadgeClass(node.counts)} title={
            `${node.counts.replaceable} replaceable · ${node.counts.wrongScope} wrong scope · ${node.counts.hardcoded} no match`
          }>
            {node.counts.issues}
          </span>
        ) : (
          <span class="dsa-node__count dsa-node__count--ok" title="All tokens">✓</span>
        )}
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
            />
          ))}
          {renderableChildren.map((child) => (
            <NodeRow
              key={child.id}
              node={child}
              depth={depth + 1}
              collapsed={collapsed}
              onToggleCollapse={onToggleCollapse}
              selected={selected}
              onToggleSelect={onToggleSelect}
              onReplaceOne={onReplaceOne}
            />
          ))}
        </Fragment>
      )}
    </Fragment>
  );
}

export function AuditTree({
  root, collapsed, onToggleCollapse, selected, onToggleSelect, onReplaceOne,
}: Props): JSX.Element {
  return (
    <div class="dsa-tree">
      <NodeRow
        node={root}
        depth={0}
        collapsed={collapsed}
        onToggleCollapse={onToggleCollapse}
        selected={selected}
        onToggleSelect={onToggleSelect}
        onReplaceOne={onReplaceOne}
      />
    </div>
  );
}
