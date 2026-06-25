// Pure scope/type helpers shared by the scanner (plugin sandbox) and the UI
// (for building the "choose a token" picker on no-match items). No `figma` usage.
import type { PropertyKind } from '../types';

// Which variable scopes are valid for each audited property.
export const VALID_SCOPES: Record<PropertyKind, string[]> = {
  'fill':          ['ALL_FILLS', 'FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL', 'ALL_SCOPES'],
  'stroke':        ['STROKE_COLOR', 'ALL_SCOPES'],
  'opacity':       ['OPACITY', 'ALL_SCOPES'],
  'corner-radius': ['CORNER_RADIUS', 'ALL_SCOPES'],
  'padding-top':   ['GAP', 'ALL_SCOPES'],
  'padding-right': ['GAP', 'ALL_SCOPES'],
  'padding-bottom':['GAP', 'ALL_SCOPES'],
  'padding-left':  ['GAP', 'ALL_SCOPES'],
  'gap':           ['GAP', 'ALL_SCOPES'],
  'font-size':     ['FONT_SIZE', 'ALL_SCOPES'],
  'letter-spacing':['FONT_LETTER_SPACING', 'ALL_SCOPES'],
  'line-height':   ['FONT_LINE_HEIGHT', 'ALL_SCOPES'],
};

// The Figma resolvedType a variable must have to bind to a given property.
export function requiredTypeForKind(kind: PropertyKind): 'COLOR' | 'FLOAT' {
  return kind === 'fill' || kind === 'stroke' ? 'COLOR' : 'FLOAT';
}

export function hasValidScope(scopes: string[], kind: PropertyKind): boolean {
  const valid = VALID_SCOPES[kind];
  return scopes.some((s) => valid.includes(s));
}

// True if a variable (by resolved type + scopes) is a legal binding target for
// the property — regardless of whether its value matches the current value.
export function variableFitsProperty(
  v: { resolvedType: string; scopes: string[] },
  kind: PropertyKind,
): boolean {
  return v.resolvedType === requiredTypeForKind(kind) && hasValidScope(v.scopes, kind);
}
