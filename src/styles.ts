// CSS injected as a string so @create-figma-plugin/build does not apply
// CSS-modules hashing, which would break plain class="..." attributes in JSX.
export const CSS = `
/* ── Reset & base ─────────────────────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; }
body, html {
  margin: 0; padding: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 12px; color: #1e1e1e; background: #fff;
  overflow: hidden; height: 100%;
}
button, input, select { font-family: inherit; font-size: inherit; }

/* ── App shell ─────────────────────────────────────────────────────────────── */
.dsa-root {
  display: flex; flex-direction: column;
  height: 100vh; overflow: hidden;
}

.dsa-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 12px; height: 41px;
  border-bottom: 1px solid #e5e5e5; background: #fafafa;
  flex-shrink: 0; /* never shrinks */
}
.dsa-header__title { font-weight: 600; font-size: 12px; letter-spacing: 0.01em; }
.dsa-header__rescan {
  background: none; border: none; cursor: pointer;
  font-size: 15px; color: #999; padding: 4px 6px; border-radius: 4px;
  line-height: 1; transition: color .1s, background .1s;
}
.dsa-header__rescan:hover { background: #ebebeb; color: #1e1e1e; }

/* main fills remaining height; children stack vertically */
.dsa-main {
  flex: 1;
  min-height: 0;        /* critical for nested flex scroll */
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* ── Center states (empty / ready / scanning / error) ─────────────────────── */
.dsa-center {
  flex: 1; display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  padding: 32px 24px; text-align: center; gap: 8px;
}
.dsa-center__icon   { font-size: 32px; opacity: 0.15; margin-bottom: 4px; }
.dsa-center__title  { font-weight: 600; font-size: 13px; margin: 0; }
.dsa-center__hint   { font-size: 12px; color: #888; margin: 0; max-width: 210px; line-height: 1.5; }
.dsa-center__error  { font-weight: 600; font-size: 12px; color: #f24822; margin: 0; }

.dsa-scan-btn {
  margin-top: 8px; padding: 8px 22px;
  background: #0d99ff; color: #fff; border: none; border-radius: 6px;
  font-size: 12px; font-weight: 500; cursor: pointer; transition: background .1s;
}
.dsa-scan-btn:hover { background: #0080e5; }

.dsa-spinner {
  width: 20px; height: 20px;
  border: 2px solid #e5e5e5; border-top-color: #0d99ff;
  border-radius: 50%; animation: dsa-spin 0.7s linear infinite;
}
@keyframes dsa-spin { to { transform: rotate(360deg); } }

/* ── Audit report (results view) ──────────────────────────────────────────── */
/* Must be a flex column that fills .dsa-main; inner .dsa-list scrolls */
.dsa-report {
  flex: 1;
  min-height: 0;        /* critical — without this height collapses in Safari */
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* ── Summary bar ───────────────────────────────────────────────────────────── */
.dsa-summary {
  display: flex; border-bottom: 1px solid #e5e5e5;
  flex-shrink: 0; background: #fff;
}
.dsa-stat {
  flex: 1; display: flex; flex-direction: column;
  align-items: center; padding: 8px 4px 6px; gap: 2px;
  border-right: 1px solid #e5e5e5; border-top: none; border-bottom: none; border-left: none;
  background: none; cursor: pointer; font-family: inherit;
  border-bottom: 2px solid transparent; transition: background .1s;
}
.dsa-stat:last-child { border-right: none; }
.dsa-stat:hover { background: #f7f9fb; }
.dsa-stat--active { background: #f0f7ff; border-bottom-color: #0d99ff; }
.dsa-stat__value { font-size: 17px; font-weight: 700; line-height: 1; }
.dsa-stat__label { font-size: 9px; color: #999; text-transform: uppercase; letter-spacing: 0.05em; white-space: nowrap; }

.dsa-stat__value--token { color: #1bc47d; }
.dsa-stat__value--rep   { color: #0d99ff; }
.dsa-stat__value--wrong { color: #ff8c00; }
.dsa-stat__value--hard  { color: #c0c0c0; }

/* ── Filter tabs ──────────────────────────────────────────────────────────── */
.dsa-tabs {
  display: flex; border-bottom: 1px solid #e5e5e5;
  overflow-x: auto; flex-shrink: 0; scrollbar-width: none;
}
.dsa-tabs::-webkit-scrollbar { display: none; }
.dsa-tab {
  display: flex; align-items: center; gap: 3px;
  padding: 6px 10px; background: none; border: none;
  border-bottom: 2px solid transparent;
  font-size: 11px; color: #888; cursor: pointer;
  white-space: nowrap; flex-shrink: 0; transition: color .1s;
}
.dsa-tab:hover { color: #333; }
.dsa-tab--active { color: #1e1e1e; border-bottom-color: #0d99ff; font-weight: 500; }
.dsa-tab__count {
  font-size: 10px; background: #f0f0f0; border-radius: 8px;
  padding: 1px 5px; color: #666; min-width: 14px; text-align: center;
}
.dsa-tab--active .dsa-tab__count { background: #e0f0ff; color: #0d99ff; }

/* ── Toolbar (view toggle + tree actions) ─────────────────────────────────── */
.dsa-toolbar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 6px 10px; border-bottom: 1px solid #e5e5e5;
  flex-shrink: 0; background: #fff; gap: 8px;
}
.dsa-viewtoggle {
  display: inline-flex; border: 1px solid #e0e0e0; border-radius: 6px; overflow: hidden;
}
.dsa-viewtoggle__btn {
  padding: 4px 10px; background: #fff; border: none; cursor: pointer;
  font-size: 11px; color: #888; transition: background .1s, color .1s;
}
.dsa-viewtoggle__btn + .dsa-viewtoggle__btn { border-left: 1px solid #e0e0e0; }
.dsa-viewtoggle__btn:hover { color: #333; }
.dsa-viewtoggle__btn--active { background: #0d99ff; color: #fff; font-weight: 500; }
.dsa-toolbar__actions { display: flex; gap: 4px; }
.dsa-toolbar__link {
  background: none; border: none; cursor: pointer;
  font-size: 11px; color: #0d99ff; padding: 4px 6px; border-radius: 4px; transition: background .1s;
}
.dsa-toolbar__link:hover { background: #f0f7ff; }

/* ── Source selector (top of hierarchy) ───────────────────────────────────── */
.dsa-source {
  display: flex; align-items: center; gap: 8px;
  padding: 7px 12px; border-bottom: 1px solid #e5e5e5;
  background: #fbfbfb; flex-shrink: 0;
}
.dsa-source__label {
  font-size: 10px; font-weight: 600; color: #888;
  text-transform: uppercase; letter-spacing: 0.05em; flex-shrink: 0;
}
.dsa-source__select {
  flex: 1; min-width: 0; font-size: 12px;
  padding: 5px 8px; border: 1px solid #d4d4d4; border-radius: 5px;
  background: #fff; cursor: pointer; color: #1e1e1e;
}
.dsa-source__select:hover, .dsa-source__select:focus { border-color: #0d99ff; outline: none; }

/* ── Select-in-canvas icon button ─────────────────────────────────────────── */
.dsa-select-btn {
  flex-shrink: 0; background: none; border: none; cursor: pointer;
  font-size: 12px; line-height: 1; color: #bbb; padding: 2px 4px;
  border-radius: 4px; transition: color .1s, background .1s;
}
.dsa-select-btn:hover { color: #0d99ff; background: #eaf4ff; }
.dsa-item__select-btn { margin-left: auto; }
.dsa-node__select { opacity: 0; }
.dsa-node:hover .dsa-node__select { opacity: 1; }

/* ── Layer tree ───────────────────────────────────────────────────────────── */
.dsa-tree { display: flex; flex-direction: column; }
.dsa-node {
  display: flex; align-items: center; gap: 5px;
  padding: 5px 10px 5px 8px; cursor: pointer;
  border-bottom: 1px solid #f2f2f2; min-width: 0;
  transition: background .08s;
}
.dsa-node:hover { background: #f7f9fb; }
.dsa-node__toggle {
  width: 12px; flex-shrink: 0; text-align: center;
  font-size: 9px; color: #999; line-height: 1;
}
.dsa-node__name {
  flex: 1; min-width: 0; font-size: 11px; font-weight: 500; color: #2c2c2c;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsa-node__count {
  flex-shrink: 0; font-size: 10px; font-weight: 700;
  min-width: 18px; text-align: center;
  padding: 1px 6px; border-radius: 9px; line-height: 1.4;
}
.dsa-node__count--rep   { background: #e8f4ff; color: #0d99ff; border: 1px solid #b3d9ff; }
.dsa-node__count--wrong { background: #fff7e6; color: #b45309; border: 1px solid #fde68a; }
.dsa-node__count--hard  { background: #f2f2f2; color: #888;    border: 1px solid #e0e0e0; }
.dsa-node__count--ok    { background: #eafaf3; color: #0ea561; border: 1px solid #bbf7d0; }

/* ── Bulk actions bar ─────────────────────────────────────────────────────── */
.dsa-bulk {
  display: flex; align-items: center; justify-content: space-between;
  padding: 6px 12px; background: #f7f7f7;
  border-bottom: 1px solid #e5e5e5; flex-shrink: 0; gap: 8px;
}
.dsa-bulk__label {
  display: flex; align-items: center; gap: 6px;
  font-size: 11px; color: #555; cursor: pointer;
}
.dsa-bulk__label input[type="checkbox"] { cursor: pointer; accent-color: #0d99ff; }
.dsa-bulk__btn {
  padding: 5px 11px; background: #0d99ff; color: #fff;
  border: none; border-radius: 5px;
  font-size: 11px; font-weight: 500; cursor: pointer; flex-shrink: 0; transition: background .1s;
}
.dsa-bulk__btn:hover    { background: #0080e5; }
.dsa-bulk__btn:disabled { background: #ccc; cursor: default; }

/* ── Scrollable item list ─────────────────────────────────────────────────── */
.dsa-list {
  flex: 1;
  min-height: 0;        /* required so flex child can actually scroll */
  overflow-y: auto;
}
.dsa-list__empty { text-align: center; color: #999; font-size: 12px; padding: 28px; margin: 0; }

/* ── Item row ─────────────────────────────────────────────────────────────── */
.dsa-item {
  display: flex; align-items: flex-start; gap: 8px;
  padding: 8px 12px 7px; border-bottom: 1px solid #f0f0f0;
  border-left: 3px solid transparent; transition: background .08s;
}
.dsa-item:hover { background: #fafafa; }
.dsa-item:last-child { border-bottom: none; }

.dsa-item--token    { border-left-color: #1bc47d; }
.dsa-item--wrong    { border-left-color: #ff8c00; }
.dsa-item--rep      { border-left-color: #0d99ff; }
.dsa-item--hardcode { border-left-color: #ddd; }

/* Leading column: dot or checkbox */
.dsa-item__lead {
  display: flex; align-items: center; padding-top: 2px;
  flex-shrink: 0; width: 16px; justify-content: center;
}
.dsa-item__lead input[type="checkbox"] { cursor: pointer; accent-color: #0d99ff; width: 13px; height: 13px; margin: 0; }
.dsa-item__dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
.dsa-item__dot--token { background: #1bc47d; }
.dsa-item__dot--wrong { background: #ff8c00; }
.dsa-item__dot--hard  { background: #d4d4d4; }

/* Body */
.dsa-item__body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }

/* Top line: node-type icon + path + property tag */
.dsa-item__head { display: flex; align-items: center; gap: 5px; min-width: 0; }

/* Node type icon */
.dsa-item__ntype {
  font-size: 10px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  width: 14px; height: 14px;
  border-radius: 2px;
  font-weight: 600;
  line-height: 1;
}
.dsa-item__ntype--frame     { color: #6366f1; }
.dsa-item__ntype--component { color: #a855f7; }
.dsa-item__ntype--instance  { color: #a855f7; opacity: 0.7; }
.dsa-item__ntype--text      { color: #3b82f6; font-style: italic; }
.dsa-item__ntype--group     { color: #9ca3af; }
.dsa-item__ntype--shape     { color: #9ca3af; }

.dsa-item__path {
  font-size: 11px; font-weight: 500; color: #2c2c2c;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  flex-shrink: 1; min-width: 0;
}

/* Property tag — high contrast pill */
.dsa-item__prop {
  font-size: 10px; font-weight: 600; color: #444;
  background: #e2e2e2; border-radius: 3px; padding: 1px 6px;
  white-space: nowrap; flex-shrink: 0; letter-spacing: 0.01em;
}

/* Value row */
.dsa-item__vals { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; min-width: 0; }
.dsa-item__swatch {
  display: inline-block; width: 12px; height: 12px;
  border-radius: 2px; border: 1px solid rgba(0,0,0,0.15); flex-shrink: 0;
  vertical-align: middle;
}
.dsa-item__raw {
  font-size: 11px; font-family: 'SF Mono', 'Fira Code', 'Menlo', monospace; color: #555;
}
.dsa-item__arrow { font-size: 10px; color: #ccc; flex-shrink: 0; }

/* Bound / suggested variable link */
.dsa-item__var-link {
  display: flex; align-items: center; gap: 3px;
  font-size: 11px; color: #0d99ff; min-width: 0; overflow: hidden;
}
.dsa-item__var-icon { flex-shrink: 0; font-size: 9px; opacity: 0.8; }
.dsa-item__var-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsa-item__var-val  {
  flex-shrink: 0; font-size: 9px; color: #888;
  font-family: 'SF Mono', 'Fira Code', monospace;
  display: flex; align-items: center; gap: 3px;
}

/* Wrong-scope warning pill */
.dsa-item__scope {
  display: inline-flex; align-items: center; gap: 4px;
  font-size: 10px; color: #b45309;
  background: #fff7e6; border: 1px solid #fde68a;
  border-radius: 4px; padding: 2px 6px; margin-top: 1px;
}

/* Apply row (replaceable) */
.dsa-item__apply { display: flex; align-items: center; gap: 6px; margin-top: 3px; }
.dsa-item__select {
  flex: 1; min-width: 0; font-size: 11px;
  padding: 4px 7px; border: 1px solid #d4d4d4; border-radius: 4px;
  background: #fff; cursor: pointer; color: #1e1e1e;
}
.dsa-item__select:hover, .dsa-item__select:focus { border-color: #0d99ff; outline: none; }
.dsa-item__apply-btn {
  padding: 4px 10px; background: #e8f4ff; color: #0d99ff;
  border: 1px solid #b3d9ff; border-radius: 4px;
  font-size: 11px; font-weight: 500; cursor: pointer; flex-shrink: 0; transition: all .1s;
}
.dsa-item__apply-btn:hover { background: #0d99ff; color: #fff; border-color: #0d99ff; }
.dsa-item__apply-btn:disabled { opacity: 0.4; cursor: default; }

/* Right badge */
.dsa-item__badge {
  font-size: 10px; font-weight: 600; letter-spacing: 0.03em;
  padding: 2px 6px; border-radius: 4px; white-space: nowrap;
  flex-shrink: 0; align-self: flex-start; margin-top: 1px;
}
.dsa-item__badge--token { background: #eafaf3; color: #0ea561; border: 1px solid #bbf7d0; }
.dsa-item__badge--wrong { background: #fff7e6; color: #b45309; border: 1px solid #fde68a; }
.dsa-item__badge--hard  { background: #f2f2f2; color: #888;    border: 1px solid #e0e0e0; }
`;
