import { h } from 'preact';
import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { emit, on } from '@create-figma-plugin/utilities';
import type {
  ReplaceCompletePayload,
  ScanCompletePayload,
  ScanSource,
  SelectionChangePayload,
  SourcesPayload,
  VariableSource,
  ViewState,
} from '../types';
import { markTreeReplaced } from '../utils/tree';
import { AuditReport } from './AuditReport';

function toScanSource(id: string): ScanSource {
  return id === 'local' ? { kind: 'local' } : { kind: 'library', collectionKey: id };
}

function SourceBar({
  sources, value, onChange,
}: { sources: VariableSource[]; value: string; onChange: (id: string) => void }): JSX.Element {
  return (
    <div class="dsa-source">
      <span class="dsa-source__label">Tokens from</span>
      <select
        class="dsa-source__select"
        value={value}
        onChange={(e) => onChange((e.target as HTMLSelectElement).value)}
        title="Choose which variable library to audit against"
      >
        {sources.map((s) => (
          <option key={s.id} value={s.id}>
            {s.kind === 'library' && s.libraryName ? `${s.libraryName} — ${s.name}` : s.name}
          </option>
        ))}
      </select>
    </div>
  );
}

function EmptyState(): JSX.Element {
  return (
    <div class="dsa-center">
      <div class="dsa-center__icon">◈</div>
      <p class="dsa-center__title">Select a frame to audit</p>
      <p class="dsa-center__hint">Select a frame, component, or instance, then run a scan.</p>
    </div>
  );
}

function ReadyState({ frameName, onScan }: { frameName: string; onScan: () => void }): JSX.Element {
  return (
    <div class="dsa-center">
      <div class="dsa-center__icon">◈</div>
      <p class="dsa-center__title">{frameName}</p>
      <p class="dsa-center__hint">Scan the frame to inspect design system token usage.</p>
      <button class="dsa-scan-btn" onClick={onScan}>Scan frame</button>
    </div>
  );
}

function ScanningState(): JSX.Element {
  return (
    <div class="dsa-center">
      <div class="dsa-spinner" />
      <p class="dsa-center__hint">Scanning…</p>
    </div>
  );
}

function ErrorState({ message }: { message: string }): JSX.Element {
  return (
    <div class="dsa-center">
      <p class="dsa-center__error">Error</p>
      <p class="dsa-center__hint">{message}</p>
    </div>
  );
}

export function App(): JSX.Element {
  const [view, setView] = useState<ViewState>({ kind: 'empty' });
  const [sources, setSources] = useState<VariableSource[]>([
    { id: 'local', name: 'Local variables', kind: 'local' },
  ]);
  const [sourceId, setSourceId] = useState('local');

  useEffect(() => {
    const offSel = on('SELECTION_CHANGE', (p: SelectionChangePayload) => {
      setView((prev) => {
        // Keep showing results even if the selection changes (e.g. the user
        // clicked a layer via the "select in canvas" button).
        if (prev.kind === 'results') return prev;
        return p.hasFrame ? { kind: 'ready', frameName: p.frameName ?? '' } : { kind: 'empty' };
      });
    });

    const offSources = on('SOURCES', (p: SourcesPayload) => {
      setSources(p.sources.length > 0 ? p.sources : [{ id: 'local', name: 'Local variables', kind: 'local' }]);
    });

    const offDone = on('SCAN_COMPLETE', ({ result }: ScanCompletePayload) => {
      setView({ kind: 'results', result });
    });

    const offErr = on('SCAN_ERROR', (msg: string) => setView({ kind: 'error', message: msg }));

    const offReplace = on('REPLACE_COMPLETE', (payload: ReplaceCompletePayload) => {
      setView((prev) => {
        if (prev.kind !== 'results') return prev;
        const replacedSet = new Set(payload.replacedIds);
        const items = prev.result.items.map((item) =>
          replacedSet.has(item.id)
            ? { ...item, status: 'token' as const, matchingVariables: [] }
            : item
        );
        const summary = {
          total: items.length,
          tokens: items.filter((i) => i.status === 'token').length,
          wrongScope: items.filter((i) => i.status === 'wrong-scope').length,
          replaceable: items.filter((i) => i.status === 'replaceable').length,
          hardcoded: items.filter((i) => i.status === 'hardcoded').length,
        };
        const tree = markTreeReplaced(prev.result.tree, replacedSet);
        return { kind: 'results', result: { ...prev.result, items, summary, tree } };
      });
    });

    return () => { offSel(); offDone(); offErr(); offReplace(); offSources(); };
  }, []);

  // Rescans stay pinned to the already-scanned frame so changing the source (or
  // hitting rescan) doesn't pick up a layer selected via the UI's select button.
  const pinnedFrameId = view.kind === 'results' ? view.result.frameId : undefined;

  function scanWith(id: string, frameId?: string): void {
    setView((prev) =>
      prev.kind === 'ready' || prev.kind === 'results' || prev.kind === 'error'
        ? { kind: 'scanning' }
        : prev
    );
    emit('SCAN', { source: toScanSource(id), frameId });
  }

  function handleScan(): void {
    scanWith(sourceId, pinnedFrameId);
  }

  // Changing the source rescans immediately when there's something to scan.
  function handleSourceChange(id: string): void {
    setSourceId(id);
    if (view.kind === 'ready' || view.kind === 'results' || view.kind === 'error') {
      scanWith(id, pinnedFrameId);
    }
  }

  const showRescan = view.kind === 'results' || view.kind === 'ready' || view.kind === 'error';
  const showSource = view.kind !== 'empty';

  return (
    <div class="dsa-root">
      <header class="dsa-header">
        <span class="dsa-header__title">Design System Audit</span>
        {showRescan && (
          <button class="dsa-header__rescan" onClick={handleScan} title="Re-scan">↺</button>
        )}
      </header>
      {showSource && (
        <SourceBar sources={sources} value={sourceId} onChange={handleSourceChange} />
      )}
      <main class="dsa-main">
        {view.kind === 'empty'    && <EmptyState />}
        {view.kind === 'ready'    && <ReadyState frameName={view.frameName} onScan={handleScan} />}
        {view.kind === 'scanning' && <ScanningState />}
        {view.kind === 'results'  && (
          <AuditReport
            result={view.result}
            onReplaceOne={(p) => emit('REPLACE_ONE', p)}
            onReplaceAll={(p) => emit('REPLACE_ALL', p)}
            onSelectNode={(nodeId) => emit('SELECT_NODE', { nodeId })}
          />
        )}
        {view.kind === 'error' && <ErrorState message={view.message} />}
      </main>
    </div>
  );
}
