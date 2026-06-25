import { h, Fragment } from 'preact';
import { JSX } from 'preact';
import { useState } from 'preact/hooks';
import type { AuditItem, VariableRef } from '../types';

export const NODE_TYPE_ICON: Record<string, { symbol: string; cls: string }> = {
  'FRAME':         { symbol: '⊞', cls: 'dsa-item__ntype dsa-item__ntype--frame' },
  'COMPONENT':     { symbol: '◈', cls: 'dsa-item__ntype dsa-item__ntype--component' },
  'COMPONENT_SET': { symbol: '◈', cls: 'dsa-item__ntype dsa-item__ntype--component' },
  'INSTANCE':      { symbol: '◇', cls: 'dsa-item__ntype dsa-item__ntype--instance' },
  'TEXT':          { symbol: 'T',  cls: 'dsa-item__ntype dsa-item__ntype--text' },
  'GROUP':         { symbol: '⊟', cls: 'dsa-item__ntype dsa-item__ntype--group' },
  'RECTANGLE':     { symbol: '▭', cls: 'dsa-item__ntype dsa-item__ntype--shape' },
  'ELLIPSE':       { symbol: '○', cls: 'dsa-item__ntype dsa-item__ntype--shape' },
  'VECTOR':        { symbol: '⟐', cls: 'dsa-item__ntype dsa-item__ntype--shape' },
};

const PROP_LABEL: Record<string, string> = {
  'fill':           'fill',
  'stroke':         'stroke',
  'opacity':        'opacity',
  'corner-radius':  'radius',
  'padding-top':    'pad-top',
  'padding-right':  'pad-right',
  'padding-bottom': 'pad-bottom',
  'padding-left':   'pad-left',
  'gap':            'gap',
  'font-size':      'font-size',
  'letter-spacing': 'letter-sp',
  'line-height':    'line-h',
};

function isHex(v: string): boolean { return /^#[0-9a-fA-F]{6}$/.test(v); }

// Shows resolved value in a concise format for dropdown options
function formatVarOption(v: VariableRef): string {
  const val = v.resolvedValue ? ` — ${v.resolvedValue}` : '';
  return `${v.name}${val}`;
}

// Single-variable apply row
function SingleApply({ v, onApply }: { v: VariableRef; onApply: () => void }): JSX.Element {
  return (
    <div class="dsa-item__apply">
      <div class="dsa-item__var-link" style={{ flex: 1, minWidth: 0 }}>
        <span class="dsa-item__var-icon">◆</span>
        <span class="dsa-item__var-name" title={`${v.collection} / ${v.name}`}>{v.name}</span>
        {v.resolvedValue && (
          <span class="dsa-item__var-val">
            {isHex(v.resolvedValue)
              ? <span class="dsa-item__swatch" style={{ background: v.resolvedValue }} />
              : v.resolvedValue}
          </span>
        )}
      </div>
      <button class="dsa-item__apply-btn" onClick={onApply}>Apply</button>
    </div>
  );
}

// Multi-variable selector. When `placeholder` is set the dropdown starts on an
// unselected option (used for no-match items, where there is no obvious default).
function MultiApply({
  variables, onApply, placeholder,
}: { variables: VariableRef[]; onApply: (id: string) => void; placeholder?: string }): JSX.Element {
  const [chosen, setChosen] = useState(placeholder ? '' : (variables[0]?.id ?? ''));
  return (
    <div class="dsa-item__apply">
      <select
        class="dsa-item__select"
        value={chosen}
        onChange={(e) => setChosen((e.target as HTMLSelectElement).value)}
        title="Choose a variable to apply"
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {variables.map((v) => (
          <option key={v.id} value={v.id}>{formatVarOption(v)}</option>
        ))}
      </select>
      <button class="dsa-item__apply-btn" onClick={() => onApply(chosen)} disabled={!chosen}>
        Apply
      </button>
    </div>
  );
}

// Bound variable display (token / wrong-scope)
function BoundVarLine({ v }: { v: VariableRef }): JSX.Element {
  return (
    <div class="dsa-item__var-link" title={`${v.collection} / ${v.name}\nScopes: ${v.scopes.join(', ')}`}>
      <span class="dsa-item__var-icon">◆</span>
      <span class="dsa-item__var-name">{v.name}</span>
      {v.resolvedValue && (
        <span class="dsa-item__var-val">
          {isHex(v.resolvedValue)
            ? <span class="dsa-item__swatch" style={{ background: v.resolvedValue }} />
            : v.resolvedValue}
        </span>
      )}
    </div>
  );
}

interface Props {
  item: AuditItem;
  selected: boolean;
  onToggleSelect: (checked: boolean) => void;
  onReplaceOne: (variableId: string) => void;
  // Select & zoom to this item's node in the canvas.
  onSelectNode?: () => void;
  // Compatible tokens (type + scope) for no-match items, so the user can still
  // pick one manually even though no value matched.
  candidates?: VariableRef[];
  // Tree view: hide the redundant node path/icon (the parent node row shows it)
  // and indent the row to align under its node.
  compact?: boolean;
  indent?: number;
}

export function AuditItemRow({
  item, selected, onToggleSelect, onReplaceOne, onSelectNode, candidates,
  compact = false, indent = 0,
}: Props): JSX.Element {
  const propLabel = PROP_LABEL[item.property] ?? item.property;
  const isReplace = item.status === 'replaceable';

  const rowClass = {
    'token':       'dsa-item dsa-item--token',
    'wrong-scope': 'dsa-item dsa-item--wrong',
    'replaceable': 'dsa-item dsa-item--rep',
    'hardcoded':   'dsa-item dsa-item--hardcode',
  }[item.status];

  // Shorten path: keep last 2 segments
  const parts = item.nodePath.split(' › ');
  const displayPath = parts.length > 2 ? `… › ${parts.slice(-2).join(' › ')}` : item.nodePath;

  const badge: { label: string; cls: string } | null = {
    'token':       { label: 'Token',       cls: 'dsa-item__badge dsa-item__badge--token' },
    'wrong-scope': { label: 'Wrong scope', cls: 'dsa-item__badge dsa-item__badge--wrong' },
    'hardcoded':   { label: 'No match',    cls: 'dsa-item__badge dsa-item__badge--hard' },
    'replaceable': null,
  }[item.status];

  return (
    <div class={rowClass} style={indent ? { paddingLeft: indent } : undefined}>
      {/* Leading indicator */}
      <div class="dsa-item__lead">
        {isReplace ? (
          <input
            type="checkbox"
            checked={selected}
            onChange={(e) => onToggleSelect((e.target as HTMLInputElement).checked)}
          />
        ) : (
          <span class={{
            'token':       'dsa-item__dot dsa-item__dot--token',
            'wrong-scope': 'dsa-item__dot dsa-item__dot--wrong',
            'hardcoded':   'dsa-item__dot dsa-item__dot--hard',
            'replaceable': '',
          }[item.status]} />
        )}
      </div>

      {/* Body */}
      <div class="dsa-item__body">
        {/* Top row: node-type icon + path + property tag.
            In compact (tree) mode the node is already shown by the tree row,
            so only the property tag is rendered. */}
        <div class="dsa-item__head">
          {!compact && (
            <Fragment>
              {(() => {
                const icon = NODE_TYPE_ICON[item.nodeType];
                return icon
                  ? <span class={icon.cls} title={item.nodeType}>{icon.symbol}</span>
                  : <span class="dsa-item__ntype dsa-item__ntype--shape" title={item.nodeType}>◻</span>;
              })()}
              <span class="dsa-item__path" title={item.nodePath}>{displayPath}</span>
            </Fragment>
          )}
          <span class="dsa-item__prop">{propLabel}</span>
          {onSelectNode && !compact && (
            <button
              class="dsa-select-btn dsa-item__select-btn"
              onClick={(e) => { e.stopPropagation(); onSelectNode(); }}
              title="Select layer in canvas"
            >
              ⊙
            </button>
          )}
        </div>

        {/* Value row */}
        <div class="dsa-item__vals">
          {isHex(item.currentValue) && (
            <span class="dsa-item__swatch" style={{ background: item.currentValue }} />
          )}
          <span class="dsa-item__raw">{item.currentValue}</span>

          {item.boundVariable && (
            <Fragment>
              <span class="dsa-item__arrow">→</span>
              <BoundVarLine v={item.boundVariable} />
            </Fragment>
          )}
        </div>

        {/* Wrong scope explanation */}
        {item.status === 'wrong-scope' && item.boundVariable && (
          <div class="dsa-item__scope">
            <span>⚠</span>
            <span>Scope: {item.boundVariable.scopes.join(', ') || 'none'}</span>
          </div>
        )}

        {/* Replaceable: variable picker */}
        {isReplace && item.matchingVariables.length === 1 && (
          <SingleApply
            v={item.matchingVariables[0]}
            onApply={() => onReplaceOne(item.matchingVariables[0].id)}
          />
        )}
        {isReplace && item.matchingVariables.length > 1 && (
          <MultiApply variables={item.matchingVariables} onApply={onReplaceOne} />
        )}

        {/* No match: let the user pick a compatible token (by type + scope) */}
        {item.status === 'hardcoded' && candidates && candidates.length > 0 && (
          <MultiApply
            variables={candidates}
            onApply={onReplaceOne}
            placeholder={`Choose a token (${candidates.length})…`}
          />
        )}
      </div>

      {/* Right badge */}
      {badge && <span class={badge.cls}>{badge.label}</span>}
    </div>
  );
}
