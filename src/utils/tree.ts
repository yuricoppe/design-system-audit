// Pure helpers for building and updating the audit tree.
// No `figma` API usage here — safe to import from both the plugin sandbox
// (scanner) and the UI iframe (App).
import type { AuditItem, AuditTreeCounts, AuditTreeNode } from '../types';

// Aggregate counts for a node from its own items plus its children's subtotals.
export function aggregateCounts(
  items: AuditItem[],
  children: AuditTreeNode[],
): AuditTreeCounts {
  const c: AuditTreeCounts = {
    total: 0,
    tokens: 0,
    wrongScope: 0,
    replaceable: 0,
    hardcoded: 0,
    issues: 0,
  };

  for (const item of items) {
    c.total++;
    if (item.status === 'token') c.tokens++;
    else if (item.status === 'wrong-scope') c.wrongScope++;
    else if (item.status === 'replaceable') c.replaceable++;
    else c.hardcoded++;
  }

  for (const child of children) {
    c.total += child.counts.total;
    c.tokens += child.counts.tokens;
    c.wrongScope += child.counts.wrongScope;
    c.replaceable += child.counts.replaceable;
    c.hardcoded += child.counts.hardcoded;
  }

  c.issues = c.wrongScope + c.replaceable + c.hardcoded;
  return c;
}

// Returns a new tree with the given item ids marked as resolved tokens and all
// ancestor counts recomputed. Used after a replace so the tree stays in sync
// without rescanning.
export function markTreeReplaced(
  node: AuditTreeNode,
  replacedIds: Set<string>,
): AuditTreeNode {
  const items = node.items.map((item) =>
    replacedIds.has(item.id)
      ? { ...item, status: 'token' as const, matchingVariables: [] }
      : item,
  );
  const children = node.children.map((child) => markTreeReplaced(child, replacedIds));
  return { ...node, items, children, counts: aggregateCounts(items, children) };
}

// Returns a copy of the tree keeping only items that match the predicate and
// pruning branches that end up empty. Counts are recomputed for the kept items
// so node badges reflect the filtered view. The root is always returned.
export function filterTree(
  node: AuditTreeNode,
  predicate: (item: AuditItem) => boolean,
): AuditTreeNode {
  const items = node.items.filter(predicate);
  const children = node.children
    .map((child) => filterTree(child, predicate))
    .filter((child) => child.counts.total > 0);
  return { ...node, items, children, counts: aggregateCounts(items, children) };
}

// Collect every node id in the subtree that can be collapsed (has items or
// non-empty children). Used by "collapse all".
export function collectCollapsibleIds(node: AuditTreeNode): string[] {
  const ids: string[] = [];
  const visit = (n: AuditTreeNode): void => {
    const hasRenderableChildren = n.children.some((c) => c.counts.total > 0);
    if (n.items.length > 0 || hasRenderableChildren) ids.push(n.id);
    for (const child of n.children) visit(child);
  };
  visit(node);
  return ids;
}
