import { emit, on, once, showUI } from '@create-figma-plugin/utilities';
import { listVariableSources, scanFrame } from './audit/scanner';
import { replaceAll, replaceOne } from './audit/replacer';
import type {
  ReplaceAllPayload,
  ReplaceOnePayload,
  ScanPayload,
  SelectionChangePayload,
  SelectNodePayload,
} from './types';

const UI_WIDTH = 400;
const UI_HEIGHT = 600;

function emitSelectionChange(): void {
  const selection = figma.currentPage.selection;
  const frame = selection.length === 1 ? selection[0] : null;
  const isFrameLike =
    frame?.type === 'FRAME' ||
    frame?.type === 'COMPONENT' ||
    frame?.type === 'INSTANCE' ||
    frame?.type === 'COMPONENT_SET';

  const payload: SelectionChangePayload = isFrameLike && frame
    ? { hasFrame: true, frameName: frame.name }
    : { hasFrame: false };

  emit('SELECTION_CHANGE', payload);
}

async function emitSources(): Promise<void> {
  try {
    const sources = await listVariableSources();
    emit('SOURCES', { sources });
  } catch (err) {
    console.error('[Design System Audit] could not load sources:', err);
    emit('SOURCES', { sources: [{ id: 'local', name: 'Local variables', kind: 'local' }] });
  }
}

export default function main(): void {
  showUI({ width: UI_WIDTH, height: UI_HEIGHT });

  // Send initial selection state + available sources once UI is ready
  once('UI_READY', () => {
    emitSelectionChange();
    void emitSources();
  });

  // Keep UI in sync when user changes selection
  figma.on('selectionchange', () => {
    emitSelectionChange();
  });

  // ── Sources (local + published libraries) ───────────────────────────────────
  on('GET_SOURCES', () => {
    void emitSources();
  });

  // ── Scan ──────────────────────────────────────────────────────────────────
  on('SCAN', (payload: ScanPayload | undefined) => {
    // A pinned frameId (rescan) wins over the live selection.
    let frame: SceneNode | undefined;
    if (payload?.frameId) {
      const pinned = figma.getNodeById(payload.frameId);
      if (pinned && 'visible' in pinned) frame = pinned as SceneNode;
    }
    if (!frame) {
      const selection = figma.currentPage.selection;
      frame = selection.find(
        (n) => n.type === 'FRAME' || n.type === 'COMPONENT' || n.type === 'INSTANCE' || n.type === 'COMPONENT_SET',
      ) ?? selection[0];
    }

    if (!frame) {
      emit('SCAN_ERROR', 'No frame selected.');
      return;
    }

    if (!figma.variables) {
      emit('SCAN_ERROR', 'Variables API not available. Please update Figma.');
      return;
    }

    const source = payload?.source ?? { kind: 'local' as const };
    scanFrame(frame, source)
      .then((result) => emit('SCAN_COMPLETE', { result }))
      .catch((err) => {
        const message = err instanceof Error ? err.message : 'Unknown error during scan.';
        console.error('[Design System Audit] scan error:', err);
        emit('SCAN_ERROR', message);
      });
  });

  // ── Select node in canvas ───────────────────────────────────────────────────
  on('SELECT_NODE', (payload: SelectNodePayload) => {
    const node = figma.getNodeById(payload.nodeId);
    if (node && 'visible' in node) {
      const scene = node as SceneNode;
      figma.currentPage.selection = [scene];
      figma.viewport.scrollAndZoomIntoView([scene]);
    }
  });

  // ── Replace one ───────────────────────────────────────────────────────────
  on('REPLACE_ONE', (payload: ReplaceOnePayload) => {
    const result = replaceOne(payload.item, payload.variableId);
    if (result.ok) {
      emit('REPLACE_COMPLETE', { replacedIds: [payload.item.id], failedIds: [] });
      figma.notify('Token applied.', { timeout: 1500 });
    } else {
      emit('REPLACE_COMPLETE', { replacedIds: [], failedIds: [payload.item.id] });
      figma.notify(`Failed to apply token: ${result.error}`, { error: true });
    }
  });

  // ── Replace all ───────────────────────────────────────────────────────────
  on('REPLACE_ALL', (payload: ReplaceAllPayload) => {
    const { replacedIds, failedIds } = replaceAll(payload.replacements);
    emit('REPLACE_COMPLETE', { replacedIds, failedIds });
    if (replacedIds.length > 0) {
      figma.notify(
        `${replacedIds.length} token${replacedIds.length === 1 ? '' : 's'} applied.${
          failedIds.length > 0 ? ` ${failedIds.length} failed.` : ''
        }`,
        { timeout: 2000 },
      );
    } else {
      figma.notify('Nothing replaced.', { timeout: 1500 });
    }
  });
}
