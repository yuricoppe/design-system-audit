// CSS is exported as a string and injected at runtime to bypass
// @create-figma-plugin/build's mandatory CSS-modules transformation.
export const CSS = `
/* ── Reset ─────────────────────────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; }
body, html {
  margin: 0; padding: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 11px; color: #1e1e1e; background: #fff; overflow: hidden; height: 100%;
}
button, input, select { font-family: inherit; font-size: inherit; }

/* ── App shell ──────────────────────────────────────────────────────────── */
.dsa-root { display: flex; flex-direction: column; height: 100vh; overflow: hidden; }

.dsa-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 10px; height: 40px;
  border-bottom: 1px solid #e5e5e5;
  background: #fafafa; flex-shrink: 0;
}
.dsa-header__title { font-weight: 600; font-size: 11px; letter-spacing: 0.01em; color: #1e1e1e; }
.dsa-header__rescan {
  background: none; border: none; cursor: pointer;
  font-size: 14px; color: #999; padding: 4px 6px; border-radius: 4px; line-height: 1;
  display: flex; align-items: center; transition: color .1s, background .1s;
}
.dsa-header__rescan:hover { background: #ebebeb; color: #1e1e1e; }

.dsa-main { flex: 1; overflow: hidden; display: flex; flex-direction: column; min-height: 0; }

/* ── Center states ──────────────────────────────────────────────────────── */
.dsa-center {
  flex: 1; display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  padding: 32px 24px; text-align: center; gap: 6px;
}
.dsa-center__icon   { font-size: 32px; opacity: 0.15; margin-bottom: 4px; }
.dsa-center__title  { font-weight: 600; font-size: 12px; color: #1e1e1e; margin: 0; }
.dsa-center__hint   { font-size: 11px; color: #888; margin: 0; max-width: 200px; line-height: 1.5; }
.dsa-center__error  { font-weight: 600; font-size: 11px; color: #f24822; margin: 0; }

.dsa-scan-btn {
  margin-top: 8px; padding: 7px 20px;
  background: #0d99ff; color: #fff; border: none; border-radius: 6px;
  font-size: 12px; font-weight: 500; cursor: pointer; letter-spacing: 0.01em;
  transition: background .1s;
}
.dsa-scan-btn:hover { background: #0080e5; }

.dsa-spinner {
  width: 18px; height: 18px;
  border: 2px solid #e5e5e5; border-top-color: #0d99ff;
  border-radius: 50%; animation: dsa-spin 0.7s linear infinite;
}
@keyframes dsa-spin { to { transform: rotate(360deg); } }

/* ── Summary bar ────────────────────────────────────────────────────────── */
.dsa-summary {
  display: flex; border-bottom: 1px solid #e5e5e5; flex-shrink: 0; background: #fff;
}
.dsa-stat {
  flex: 1; display: flex; flex-direction: column; align-items: center;
  padding: 7px 2px 5px; gap: 1px; border-right: 1px solid #e5e5e5; cursor: default;
}
.dsa-stat:last-child { border-right: none; }
.dsa-stat__value { font-size: 15px; font-weight: 700; line-height: 1; }
.dsa-stat__label { font-size: 9px; color: #999; text-transform: uppercase; letter-spacing: 0.05em; white-space: nowrap; }

.dsa-stat__value--token  { color: #1bc47d; }
.dsa-stat__value--rep    { color: #0d99ff; }
.dsa-stat__value--wrong  { color: #ff8c00; }
.dsa-stat__value--hard   { color: #bbb; }

/* ── Filter tabs ────────────────────────────────────────────────────────── */
.dsa-tabs {
  display: flex; border-bottom: 1px solid #e5e5e5;
  overflow-x: auto; flex-shrink: 0; scrollbar-width: none; background: #fff;
}
.dsa-tabs::-webkit-scrollbar { display: none; }
.dsa-tab {
  display: flex; align-items: center; gap: 3px;
  padding: 5px 9px; background: none; border: none;
  border-bottom: 2px solid transparent;
  font-size: 10px; color: #888; cursor: pointer; white-space: nowrap; flex-shrink: 0;
  transition: color .1s;
}
.dsa-tab:hover { color: #1e1e1e; }
.dsa-tab--active { color: #1e1e1e; border-bottom-color: #0d99ff; font-weight: 500; }
.dsa-tab__count {
  font-size: 9px; background: #f0f0f0; border-radius: 8px;
  padding: 1px 4px; color: #666; min-width: 14px; text-align: center;
}
.dsa-tab--active .dsa-tab__count { background: #e0f0ff; color: #0d99ff; }

/* ── Bulk actions ───────────────────────────────────────────────────────── */
.dsa-bulk {
  display: flex; align-items: center; justify-content: space-between;
  padding: 5px 10px; background: #f7f7f7; border-bottom: 1px solid #e5e5e5;
  flex-shrink: 0; gap: 8px;
}
.dsa-bulk__label {
  display: flex; align-items: center; gap: 5px;
  font-size: 10px; color: #555; cursor: pointer;
}
.dsa-bulk__label input[type="checkbox"] { cursor: pointer; accent-color: #0d99ff; }
.dsa-bulk__btn {
  padding: 4px 10px; background: #0d99ff; color: #fff;
  border: none; border-radius: 4px; font-size: 10px; font-weight: 500;
  cursor: pointer; flex-shrink: 0; transition: background .1s;
}
.dsa-bulk__btn:hover { background: #0080e5; }
.dsa-bulk__btn:disabled { background: #ccc; cursor: default; }

/* ── Item list ──────────────────────────────────────────────────────────── */
.dsa-list { flex: 1; overflow-y: auto; min-height: 0; }
.dsa-list__empty { text-align: center; color: #999; font-size: 11px; padding: 24px; margin: 0; }

/* ── Item row ───────────────────────────────────────────────────────────── */
.dsa-item {
  display: flex; align-items: flex-start; gap: 7px;
  padding: 7px 10px 6px; border-bottom: 1px solid #f2f2f2;
  border-left: 2px solid transparent; transition: background .08s;
  position: relative;
}
.dsa-item:hover { background: #fafafa; }
.dsa-item:last-child { border-bottom: none; }

.dsa-item--token    { border-left-color: #1bc47d; }
.dsa-item--wrong    { border-left-color: #ff8c00; }
.dsa-item--rep      { border-left-color: #0d99ff; }
.dsa-item--hardcode { border-left-color: #e0e0e0; }

/* Leading column */
.dsa-item__lead {
  display: flex; align-items: center; padding-top: 1px; flex-shrink: 0; width: 14px;
}
.dsa-item__lead input[type="checkbox"] { cursor: pointer; accent-color: #0d99ff; width: 12px; height: 12px; margin: 0; }

.dsa-item__dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
.dsa-item__dot--token { background: #1bc47d; }
.dsa-item__dot--wrong { background: #ff8c00; }
.dsa-item__dot--hard  { background: #d0d0d0; }

/* Body */
.dsa-item__body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }

.dsa-item__head { display: flex; align-items: center; gap: 5px; min-width: 0; }
.dsa-item__path {
  font-size: 10px; font-weight: 500; color: #444;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  flex-shrink: 1; min-width: 0;
}
.dsa-item__prop {
  font-size: 9px; color: #aaa; white-space: nowrap; flex-shrink: 0;
  background: #f2f2f2; border-radius: 3px; padding: 1px 4px;
}

/* Value line */
.dsa-item__vals { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; min-width: 0; }

.dsa-item__swatch {
  display: inline-block; width: 11px; height: 11px;
  border-radius: 2px; border: 1px solid rgba(0,0,0,0.15); flex-shrink: 0;
}
.dsa-item__raw {
  font-size: 10px; font-family: 'SF Mono', 'Fira Code', 'Menlo', monospace; color: #666;
}
.dsa-item__arrow { font-size: 10px; color: #ccc; flex-shrink: 0; }
.dsa-item__var-link {
  display: flex; align-items: center; gap: 3px;
  font-size: 10px; color: #0d99ff;
  overflow: hidden; min-width: 0;
}
.dsa-item__var-icon { flex-shrink: 0; font-size: 9px; opacity: 0.7; }
.dsa-item__var-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsa-item__var-val  { flex-shrink: 0; font-size: 9px; opacity: 0.65; font-family: 'SF Mono', 'Fira Code', monospace; }

/* Scope warning */
.dsa-item__scope {
  font-size: 9px; color: #ff8c00;
  background: #fff7ee; border-radius: 3px; padding: 1px 5px;
  display: inline-flex; align-items: center; gap: 3px; margin-top: 1px;
}

/* Apply row */
.dsa-item__apply { display: flex; align-items: center; gap: 5px; margin-top: 2px; }
.dsa-item__select {
  flex: 1; min-width: 0; font-size: 10px; padding: 3px 6px;
  border: 1px solid #e0e0e0; border-radius: 4px; background: #fff;
  cursor: pointer; color: #1e1e1e; max-width: 100%;
}
.dsa-item__select:hover, .dsa-item__select:focus { border-color: #0d99ff; outline: none; }
.dsa-item__apply-btn {
  padding: 3px 9px; background: #e8f4ff; color: #0d99ff;
  border: 1px solid #b3d9ff; border-radius: 4px;
  font-size: 10px; font-weight: 500; cursor: pointer; flex-shrink: 0;
  white-space: nowrap; transition: all .1s;
}
.dsa-item__apply-btn:hover { background: #0d99ff; color: #fff; border-color: #0d99ff; }
.dsa-item__apply-btn:disabled { opacity: 0.4; cursor: default; }

/* Badge */
.dsa-item__badge {
  font-size: 9px; font-weight: 600; letter-spacing: 0.04em;
  padding: 2px 5px; border-radius: 3px; white-space: nowrap;
  flex-shrink: 0; align-self: flex-start; margin-top: 1px; margin-left: auto;
}
.dsa-item__badge--token { background: #e8faf2; color: #0ea561; }
.dsa-item__badge--wrong { background: #fff4e5; color: #cc6e00; }
.dsa-item__badge--hard  { background: #f2f2f2; color: #999; }
`;
