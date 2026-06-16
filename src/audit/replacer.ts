import type { AuditItem, FigmaBindableField } from '../types';

const PAINT_FIELDS = new Set<FigmaBindableField>(['fills', 'strokes']);

function applyToNode(
  nodeId: string,
  figmaField: FigmaBindableField,
  paintIndex: number | undefined,
  variable: Variable,
): void {
  const node = figma.getNodeById(nodeId) as SceneNode | null;
  if (!node) throw new Error(`Node not found: ${nodeId}`);

  if (PAINT_FIELDS.has(figmaField)) {
    const idx = paintIndex ?? 0;

    if (figmaField === 'fills' && 'fills' in node && Array.isArray(node.fills)) {
      const paints = [...(node.fills as Paint[])];
      const paint = paints[idx];
      if (paint?.type !== 'SOLID') throw new Error(`Fill[${idx}] is not a solid paint`);
      paints[idx] = figma.variables.setBoundVariableForPaint(paint as SolidPaint, 'color', variable);
      node.fills = paints;
    } else if (figmaField === 'strokes' && 'strokes' in node && Array.isArray(node.strokes)) {
      const paints = [...(node.strokes as Paint[])];
      const paint = paints[idx];
      if (paint?.type !== 'SOLID') throw new Error(`Stroke[${idx}] is not a solid paint`);
      paints[idx] = figma.variables.setBoundVariableForPaint(paint as SolidPaint, 'color', variable);
      node.strokes = paints;
    }
  } else {
    // Scalar property — use the node's setBoundVariable method
    (node as unknown as { setBoundVariable(field: string, variable: Variable): void })
      .setBoundVariable(figmaField, variable);
  }
}

export function replaceOne(
  item: Pick<AuditItem, 'id' | 'nodeId' | 'figmaField' | 'paintIndex'>,
  variableId: string,
): { ok: boolean; error?: string } {
  try {
    const variable = figma.variables.getVariableById(variableId);
    if (!variable) throw new Error(`Variable not found: ${variableId}`);
    applyToNode(item.nodeId, item.figmaField, item.paintIndex, variable);
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, error: message };
  }
}

export function replaceAll(
  replacements: Array<{
    item: Pick<AuditItem, 'id' | 'nodeId' | 'figmaField' | 'paintIndex'>;
    variableId: string;
  }>,
): { replacedIds: string[]; failedIds: string[] } {
  const replacedIds: string[] = [];
  const failedIds: string[] = [];

  for (const { item, variableId } of replacements) {
    const result = replaceOne(item, variableId);
    if (result.ok) {
      replacedIds.push(item.id);
    } else {
      console.error(`Failed to replace ${item.id}: ${result.error}`);
      failedIds.push(item.id);
    }
  }

  return { replacedIds, failedIds };
}
