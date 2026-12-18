// Holo (Spice and Wolf) theme — browser half.
//
// Two palettes: 「麦秋晨光」 parchment + wheat gold for the light GUI, and
// 「星夜麦田」 warm ink + wheat gold for the dark one. Component rules below
// stay scoped to `html body:not([data-ds-dark-theme])`; the dark GUI keeps the
// factory component styling and only takes the alias tokens emitted under
// `html body[data-ds-dark-theme]`.
//
// Alias tokens are emitted as CSS custom properties in the same scope, and
// the artwork lives in ./assets served by the host half (index.js) instead
// of being inlined as base64.

window.__ModuleLoader__.load({
  id: 'dsh-theme-holo',
  factory(require) {
    /** Alias tokens of the light palette, as CSS custom properties. */
    const PALETTE = {
      '--dsw-alias-bg-base': '#FBF7EF',
      '--dsw-alias-bg-layer-1': '#FBF7EF',
      '--dsw-alias-bg-layer-2': '#FFFCF5',
      '--dsw-alias-bg-layer-3': '#FFFDF9',
      '--dsw-alias-bg-overlay': '#F6EEDF',
      '--dsw-alias-bg-module-platform': '#F4EBDC',
      '--dsw-alias-bg-multi-select': '#F4EBDC',
      '--dsw-alias-bg-skeleton': '#3A261212',
      '--dsw-alias-bg-document-preview': '#F4EBDC',
      '--dsw-alias-label-document-preview': '#6E5D46',
      '--dsw-alias-bg-document-selection': '#C99A3559',
      '--dsw-alias-bg-mask-1': '#2A1B0E4D',
      '--dsw-alias-bg-mask-2': '#2A1B0E24',
      '--dsw-alias-bg-mask-3': '#2A1B0E7A',
      '--dsw-alias-bg-mask-photo': '#1A1208E0',
      '--dsw-alias-bg-mask-drop': '#FFFAF0B3',
      '--dsw-alias-label-primary': '#33291C',
      '--dsw-alias-label-primary-bluish': '#3A2C1A',
      '--dsw-alias-label-primary-dimmed': '#33291C',
      '--dsw-alias-label-primary-foreground': '#FFFCF5',
      '--dsw-alias-label-primary-inverted': '#FFFCF5',
      '--dsw-alias-label-secondary': '#6E5D46',
      '--dsw-alias-label-tertiary': '#8C7A61',
      '--dsw-alias-label-caption': '#A5947C',
      '--dsw-alias-label-dimmed': '#D2C4AF',
      '--dsw-alias-label-deep-diving': '#A2701F',
      '--dsw-alias-menu-icon': '#4A3823',
      '--dsw-alias-markdown-placeholder': '#E9DCC6',
      '--dsw-alias-border-l1': '#3A26120F',
      '--dsw-alias-border-l2': '#3A26121A',
      '--dsw-alias-border-l2-darkmode-thin': '#3A26121A',
      '--dsw-alias-border-l3': '#3A261224',
      '--dsw-alias-border-l4': '#3A261230',
      '--dsw-alias-border-inverted': '#00000000',
      '--dsw-alias-border-inverted2': '#00000000',
      '--dsw-alias-brand-primary': '#3A2C1A',
      '--dsw-alias-brand-primary-invert': '#F6ECD9',
      '--dsw-alias-brand-primary-new-colorprimary-new-color': '#B8822B',
      '--dsw-alias-brand-text': '#3A2C1A',
      '--dsw-alias-link': '#A2701F',
      '--dsw-alias-state-business-primary': '#A2701F',
      '--dsw-alias-state-business-tertiary': '#F6E8CD',
      '--dsw-alias-interactive-bg-hover': '#3A261210',
      '--dsw-alias-interactive-bg-active': '#3A26121F',
      '--dsw-alias-interactive-bg-hover-solid': '#F3E7D3',
      '--dsw-alias-interactive-bg-hover-accent': '#A2701F26',
      '--dsw-alias-interactive-bg-hover-danger': '#B4432F12',
      '--dsw-alias-button-contrast-fill': '#3A2C1A',
      '--dsw-alias-button-elevated-fill': '#FFFCF5',
      '--dsw-alias-button-floating-fill': '#FFFCF5',
      '--dsw-alias-button-floating-hover': '#F6EBD9',
      '--dsw-alias-button-ghost-active-border': '#C9B893',
      '--dsw-alias-button-ghost-active-fill': '#F4E8D5',
      '--dsw-alias-button-ghost-active-hover': '#EFE0C9',
      '--dsw-alias-button-info-fill': '#B8822B',
      '--dsw-alias-button-info-hover': '#CE9940',
      '--dsw-alias-button-primary-dimmed': '#F2E4C9',
      '--dsw-alias-button-primary-fill': '#3A2C1A',
      '--dsw-alias-button-primary-hover': '#57421F',
      '--dsw-alias-button-tool-bar-fill-invisible': '#3A26125C',
      '--dsw-alias-button-tool-bar-fill': '#6B563B80',
      '--dsw-alias-button-tool-bar-hover': '#6B563B99',
      '--dsw-alias-markdown-citation': '#F4EBDC',
      '--dsw-alias-markdown-code-block': '#F6EDDE',
      '--dsw-alias-markdown-code-block-banner': '#F9F1E4',
      '--dsw-alias-markdown-code-segment-selected': '#FFFBF3',
      '--dsw-alias-markdown-code-segment-unselected': '#F2E6D2',
      '--dsw-alias-markdown-inline-code': '#F4EADA',
      '--dsw-alias-markdown-tag': '#F2E7D5',
      '--dsw-alias-turn-trigger-bg': '#F6EDDE',
      '--dsw-alias-turn-trigger-bg-hover': '#3A261210',
      '--dsw-alias-scrollbar-bg-l1': '#E7D8BF',
      '--dsw-alias-scrollbar-bg-l2': '#E7D8BF',
      '--dsw-alias-scrollbar-hover-l1': '#D4C0A0',
      '--dsw-alias-scrollbar-hover-l2': '#D4C0A0',
      '--dsw-alias-state-error-primary': '#B4432F',
      '--dsw-alias-state-error-secondary': '#D0705C',
      '--dsw-alias-state-idle-primary': '#C9BAA3',
      '--dsw-alias-state-success-primary': '#6E8B4E',
      '--dsw-alias-state-success-secondary': '#8FA86F',
      '--dsw-alias-state-success-tertiary': '#EBF1DE',
      '--dsw-alias-state-warn-label': '#8A5B12',
      '--dsw-alias-state-warn-primary': '#D99A2B',
      '--dsw-alias-state-warn-secondary': '#E5B75A',
      '--dsw-alias-state-warn-tertiary': '#F8EDD6',
      '--dsw-alias-code-diff-added': '#6E8B4E14',
      '--dsw-alias-code-diff-deleted': '#B4432F12',
      '--dsw-alias-file-diff-added-bg': '#EAF0DD',
      '--dsw-alias-file-diff-added-gutter': '#F0F5E7',
      '--dsw-alias-file-diff-added-marker': '#5E8B3E',
      '--dsw-alias-file-diff-deleted-bg': '#F8E6E1',
      '--dsw-alias-file-diff-deleted-gutter': '#FBEFEB',
      '--dsw-alias-file-diff-deleted-marker': '#B5482F',
      '--dsw-alias-switch-thumb': '#FFFCF5',
      '--dsw-alias-toast-bg': '#3A2C1A',
      '--dsw-alias-toast-label': '#FFF9EE',
      '--dsw-alias-tooltip-bg': '#332617',
      '--dsw-menu-surface-fill': '#FBF5E9C7',
      '--dsw-alias-menu-group-header-fill': '#FAF3E6F0',
      '--dsw-specific-menu': '#FBF5E9C7',
      '--dsw-specific-selector': '#F2E6D2',
      '--dsw-specific-sidebar-fill': '#F6EFE0',
      '--dsw-specific-sidebar-nav-item-active': '#F0E2C9',
      '--dsw-specific-sidebar-nav-item-active-accent': '#F3E2BF',
      '--dsw-alias-interactive-bg-hover': '#F4E9D7',
      '--dsw-specific-tip': '#F2E6D2',
      '--dsw-specific-bubble': '#F8EDD8',
      '--dsw-specific-bubble-highlight': '#F1DFBE',
      '--dsw-specific-input-major': '#FFFCF5',
      '--dsw-specific-login-input': '#F6EBD9',
    }

    /** Alias tokens of the dark palette 「星夜麦田」: warm ink + wheat gold. */
    const PALETTE_DARK = {
      '--dsw-alias-bg-base': 'rgba(21,17,12,.945)',
      '--dsw-alias-bg-layer-1': '#211A12',
      '--dsw-alias-bg-layer-2': '#281F16',
      '--dsw-alias-bg-layer-3': '#31271B',
      '--dsw-alias-bg-overlay': '#281F16',
      '--dsw-alias-bg-module-platform': '#2A2118',
      '--dsw-alias-bg-multi-select': '#2A2118',
      '--dsw-alias-bg-skeleton': '#F3E3C714',
      '--dsw-alias-bg-document-preview': '#15110C',
      '--dsw-alias-label-document-preview': '#C3B094',
      '--dsw-alias-bg-document-selection': '#E0AE5C4D',
      '--dsw-alias-bg-mask-1': '#0A070480',
      '--dsw-alias-bg-mask-2': '#00000033',
      '--dsw-alias-bg-mask-3': '#0000007A',
      '--dsw-alias-bg-mask-photo': '#000000E0',
      '--dsw-alias-bg-mask-drop': '#241C0FB3',
      '--dsw-alias-label-primary': '#F1E5D0',
      '--dsw-alias-label-primary-bluish': '#F7EEDD',
      '--dsw-alias-label-primary-dimmed': '#E7D9C0',
      '--dsw-alias-label-primary-foreground': '#241B11',
      '--dsw-alias-label-primary-inverted': '#C9B79A',
      '--dsw-alias-label-secondary': '#C3B094',
      '--dsw-alias-label-tertiary': '#9E8B6F',
      '--dsw-alias-label-caption': '#86765E',
      '--dsw-alias-label-dimmed': '#4C4030',
      '--dsw-alias-label-deep-diving': '#E3B86A',
      '--dsw-alias-menu-icon': '#E7D9C0',
      '--dsw-alias-markdown-placeholder': '#2A2118',
      '--dsw-alias-border-l1': '#F3E3C714',
      '--dsw-alias-border-l2': '#F3E3C71F',
      '--dsw-alias-border-l2-darkmode-thin': '#F3E3C714',
      '--dsw-alias-border-l3': '#F3E3C729',
      '--dsw-alias-border-l4': '#F3E3C733',
      '--dsw-alias-border-inverted': '#FFF0E00F',
      '--dsw-alias-border-inverted2': '#FFF0E014',
      '--dsw-alias-brand-primary': '#F5E6C9',
      '--dsw-alias-brand-primary-invert': '#2B2015',
      '--dsw-alias-brand-primary-new-colorprimary-new-color': '#E0AE5C',
      '--dsw-alias-brand-text': '#F5E6C9',
      '--dsw-alias-link': '#E0AE5C',
      '--dsw-alias-state-business-primary': '#E0AE5C',
      '--dsw-alias-state-business-tertiary': '#3A2D1B',
      '--dsw-alias-interactive-bg-hover': '#F3E3C714',
      '--dsw-alias-interactive-bg-active': '#F3E3C726',
      '--dsw-alias-interactive-bg-hover-solid': '#2A2118',
      '--dsw-alias-interactive-bg-hover-accent': '#E0AE5C3A',
      '--dsw-alias-interactive-bg-hover-danger': '#E2856E26',
      '--dsw-alias-button-contrast-fill': '#F1E5D0',
      '--dsw-alias-button-elevated-fill': '#2A2118',
      '--dsw-alias-button-floating-fill': '#241C14',
      '--dsw-alias-button-floating-hover': '#2F251A',
      '--dsw-alias-button-ghost-active-border': '#6B5A43',
      '--dsw-alias-button-ghost-active-fill': '#2F251A',
      '--dsw-alias-button-ghost-active-hover': '#3A2D1F',
      '--dsw-alias-button-info-fill': '#D9A34B',
      '--dsw-alias-button-info-hover': '#E7B463',
      '--dsw-alias-button-primary-dimmed': '#33281B',
      '--dsw-alias-button-primary-fill': '#F5E6C9',
      '--dsw-alias-button-primary-hover': '#E4CFA8',
      '--dsw-alias-button-tool-bar-fill-invisible': '#1F1A1480',
      '--dsw-alias-button-tool-bar-fill': '#3A2F2380',
      '--dsw-alias-button-tool-bar-hover': '#473A2C99',
      '--dsw-alias-markdown-citation': '#2A2118',
      '--dsw-alias-markdown-code-block': '#1D1710',
      '--dsw-alias-markdown-code-block-banner': '#241C14',
      '--dsw-alias-markdown-code-segment-selected': '#31271B',
      '--dsw-alias-markdown-code-segment-unselected': '#1D1710',
      '--dsw-alias-markdown-inline-code': '#2A2117',
      '--dsw-alias-markdown-tag': '#2A2118',
      '--dsw-alias-turn-trigger-bg': '#F3E3C714',
      '--dsw-alias-turn-trigger-bg-hover': '#F3E3C726',
      '--dsw-alias-scrollbar-bg-l1': '#463A29',
      '--dsw-alias-scrollbar-bg-l2': '#463A29',
      '--dsw-alias-scrollbar-hover-l1': '#5A4A35',
      '--dsw-alias-scrollbar-hover-l2': '#5A4A35',
      '--dsw-alias-state-error-primary': '#E2856E',
      '--dsw-alias-state-error-secondary': '#E2856E',
      '--dsw-alias-state-idle-primary': '#6A5A44',
      '--dsw-alias-state-success-primary': '#9CBB74',
      '--dsw-alias-state-success-secondary': '#B4CE8F',
      '--dsw-alias-state-success-tertiary': '#2C3524',
      '--dsw-alias-state-warn-label': '#E3B36A',
      '--dsw-alias-state-warn-primary': '#E0AE5C',
      '--dsw-alias-state-warn-secondary': '#EBC682',
      '--dsw-alias-state-warn-tertiary': '#3A2D1A',
      '--dsw-alias-code-diff-added': '#9CBB7414',
      '--dsw-alias-code-diff-deleted': '#E2856E14',
      '--dsw-alias-file-diff-added-bg': '#24301C',
      '--dsw-alias-file-diff-added-gutter': '#1A2413',
      '--dsw-alias-file-diff-added-marker': '#86B25E',
      '--dsw-alias-file-diff-deleted-bg': '#3A211B',
      '--dsw-alias-file-diff-deleted-gutter': '#281610',
      '--dsw-alias-file-diff-deleted-marker': '#E2775C',
      '--dsw-alias-switch-thumb': '#C3B094',
      '--dsw-alias-toast-bg': '#3A2D1F',
      '--dsw-alias-toast-label': '#FFF6E6',
      '--dsw-alias-tooltip-bg': '#33291B',
      '--dsw-menu-surface-fill': '#32271ABA',
      '--dsw-alias-menu-group-header-fill': '#281F16F2',
      '--dsw-specific-menu': '#32271ABA',
      '--dsw-specific-selector': '#2A2118',
      '--dsw-specific-sidebar-fill': 'rgba(14,11,7,.16)',
      '--dsw-specific-sidebar-nav-item-active': '#2A2118',
      '--dsw-specific-sidebar-nav-item-active-accent': '#3A2D1D',
      '--dsw-alias-interactive-bg-hover': '#241C14',
      '--dsw-specific-tip': '#2A2118',
      '--dsw-specific-bubble': '#2A2118',
      '--dsw-specific-bubble-highlight': '#392C1D',
      '--dsw-specific-input-major': '#241C14',
      '--dsw-specific-login-input': '#1D1710',
    }

    /** One `--token: value !important;` line per palette entry. */
    const tokenCss = (table) => Object.entries(table)
      .map(([name, value]) => `  ${name}: ${value} !important;`)
      .join('\n')

    const TOKEN_CSS = tokenCss(PALETTE)
    const TOKEN_CSS_DARK = tokenCss(PALETTE_DARK)

    const GRAIN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)'/%3E%3C/svg%3E\")"

    /** Artwork served by the host half from ./assets (route: /holo-theme/assets/).
        Declared before STYLE because the stylesheet embeds one of these URLs. */
    const ASSET_BASE = '/holo-theme/assets/'

    const STYLE = `

/* ---- secondary surfaces: menus, popovers, dialogs, code ------------- */
/* One warm panel language for everything that floats above the page.        */
html body:not([data-ds-dark-theme]) [role="menu"],
html body:not([data-ds-dark-theme]) [role="listbox"],
html body:not([data-ds-dark-theme]) [role="dialog"] > div:first-child {
  background: rgba(255, 252, 245, .985) !important;
  border: .5px solid rgba(58, 38, 18, .14);
  border-radius: 14px !important;
  box-shadow:
    0 18px 44px rgba(58, 38, 18, .16),
    0 1px 0 rgba(255, 255, 255, .55) inset;
}
html body:not([data-ds-dark-theme]) [role="menu"] [role="separator"],
html body:not([data-ds-dark-theme]) [role="listbox"] [role="separator"] {
  background: linear-gradient(90deg, transparent, rgba(224, 174, 92, .28), transparent);
  height: 1px;
}
html body:not([data-ds-dark-theme]) [role="menuitem"],
html body:not([data-ds-dark-theme]) [role="menuitemradio"],
html body:not([data-ds-dark-theme]) [role="option"] {
  border-radius: 9px;
  transition: background-color .15s ease, color .15s ease;
}
html body:not([data-ds-dark-theme]) [role="menuitem"]:hover,
html body:not([data-ds-dark-theme]) [role="menuitem"][data-highlighted],
html body:not([data-ds-dark-theme]) [role="menuitemradio"][data-highlighted],
html body:not([data-ds-dark-theme]) [role="option"]:hover {
  background: rgba(224, 174, 92, .13) !important;
}
/* the "rein" motif from the intro: a gold hairline that ends in a red dot    */
html body:not([data-ds-dark-theme]) [role="tab"] {
  position: relative;
}
html body:not([data-ds-dark-theme]) [role="tab"][aria-selected="true"] {
  border-bottom-color: transparent !important;
}
html body:not([data-ds-dark-theme]) [role="tab"][aria-selected="true"]::after {
  content: "";
  position: absolute;
  left: 14%;
  right: 14%;
  bottom: -1px;
  height: 1.5px;
  border-radius: 2px;
  background: linear-gradient(90deg,
    rgba(224, 174, 92, 0) 0%,
    rgba(224, 174, 92, .55) 40%,
    #E0AE5C 88%,
    #D6402C 100%);
  pointer-events: none;
}
html body:not([data-ds-dark-theme]) [role="tab"][aria-selected="true"]::before {
  content: "";
  position: absolute;
  right: calc(14% - 2px);
  bottom: -3.5px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #D6402C;
  box-shadow: 0 0 7px 1px rgba(214, 64, 44, .7);
  pointer-events: none;
}
html body:not([data-ds-dark-theme]) [role="dialog"] {
  background: rgba(255, 252, 245, .99) !important;
  border: .5px solid rgba(58, 38, 18, .16);
  border-radius: 18px !important;
  box-shadow:
    0 40px 90px rgba(58, 38, 18, .26),
    0 0 0 .5px rgba(255, 255, 255, .5) inset;
  background-image: radial-gradient(120% 90% at 12% 0%, rgba(162, 112, 31, .06), transparent 60%);
}

/* ---- code, tables, quotes: painted like the page -------------------- */
html body:not([data-ds-dark-theme]) pre {
  background: #F4EBD9 !important;
  border: .5px solid rgba(58, 38, 18, .12);
  border-radius: 12px;
}
html body:not([data-ds-dark-theme]) :not(pre) > code {
  background: rgba(162, 112, 31, .10);
  border: .5px solid rgba(162, 112, 31, .22);
  border-radius: 6px;
  padding: .5px 5px;
  color: #7A4E12;
}
html body:not([data-ds-dark-theme]) table th {
  background: rgba(224, 174, 92, .07);
}
html body:not([data-ds-dark-theme]) th,
html body:not([data-ds-dark-theme]) td {
  border-color: rgba(224, 174, 92, .13) !important;
}
html body:not([data-ds-dark-theme]) blockquote {
  border-left: 2px solid rgba(224, 174, 92, .45) !important;
}
html body:not([data-ds-dark-theme]) hr {
  border: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(224, 174, 92, .30), transparent);
}


/* ---- transcript labels: a quiet colour code ---------------------- */
html body:not([data-ds-dark-theme]) [data-holo-kind] {
  transition: color .18s ease;
}
html body:not([data-ds-dark-theme]) [data-holo-kind="think"] {
  color: #7C6C4F !important;
}
html body:not([data-ds-dark-theme]) [data-holo-kind="read"] {
  color: #8A6428 !important;
}
html body:not([data-ds-dark-theme]) [data-holo-kind="run"] {
  color: #A9661F !important;
}
html body:not([data-ds-dark-theme]) [data-holo-kind="tool"] {
  color: #8E4A40 !important;
}
html body:not([data-ds-dark-theme]) [data-holo-kind="write"] {
  color: #7C6248 !important;
}
/* the label gets a hairline that grows on hover, like the rein */
html body:not([data-ds-dark-theme]) [data-holo-kind]::after {
  content: "";
  display: block;
  height: 1px;
  width: 0;
  margin-top: 1px;
  border-radius: 1px;
  background: currentColor;
  opacity: .55;
  transition: width .22s ease;
}
html body:not([data-ds-dark-theme]) [data-holo-kind]:hover::after {
  width: 100%;
}

/* ---- session rows, composer, send -------------------------------- */
/* the active conversation gets the rein's left edge                         */
html body:not([data-ds-dark-theme]) [role="treeitem"] {
  position: relative;
  transition: background-color .16s ease;
}
html body:not([data-ds-dark-theme]) [role="treeitem"]:hover {
  background: rgba(224, 174, 92, .07) !important;
}
html body:not([data-ds-dark-theme]) [role="treeitem"][aria-selected="true"]::before {
  content: "";
  position: absolute;
  left: 1px;
  top: 16%;
  bottom: 16%;
  width: 2px;
  border-radius: 2px;
  background: linear-gradient(180deg,
    rgba(224, 174, 92, .15),
    #E0AE5C 45%,
    rgba(214, 64, 44, .85));
  pointer-events: none;
}
html body:not([data-ds-dark-theme]) [role="textbox"] {
  caret-color: #E0AE5C;
}
html body:not([data-ds-dark-theme]) button[aria-label*="发送"]:not([disabled]) {
  transition: transform .12s ease, box-shadow .22s ease, filter .2s ease;
}
html body:not([data-ds-dark-theme]) button[aria-label*="发送"]:not([disabled]):hover {
  box-shadow: 0 0 20px rgba(224, 174, 92, .34);
}
html body:not([data-ds-dark-theme]) button[aria-label*="新建会话"]:hover {
  background: rgba(224, 174, 92, .08) !important;
}

/* ---- dialogs get a soft top-left light, like a lantern over paper ---- */
html body:not([data-ds-dark-theme]) [role="dialog"] {
  background-image:
    radial-gradient(120% 80% at 8% 0%, rgba(224, 174, 92, .07) 0%, rgba(224, 174, 92, 0) 55%) !important;
}

/* ---- toasts, status strips --------------------------------------- */
html body:not([data-ds-dark-theme]) [role="status"],
html body:not([data-ds-dark-theme]) [role="alert"] {
  background: rgba(255, 252, 245, .985) !important;
  border: .5px solid rgba(58, 38, 18, .14);
  border-radius: 12px !important;
  box-shadow: 0 14px 34px rgba(58, 38, 18, .18);
  color: #33291C;
  backdrop-filter: blur(12px) saturate(1.04);
}

/* the profile card is inline-styled for dark; give it a parchment twin */
html body:not([data-ds-dark-theme]) #holo-profile-card {
  background: rgba(255, 252, 245, .97) !important;
  border: .5px solid rgba(58, 38, 18, .16) !important;
  box-shadow: 0 18px 44px rgba(58, 38, 18, .18) !important;
  color: #33291C !important;
}
html body:not([data-ds-dark-theme]) #holo-profile-card > div:last-of-type > div:first-child {
  color: #A2701F !important;
}
html body:not([data-ds-dark-theme]) #holo-profile-card > div:last-of-type > div:last-child {
  color: #7A6A52 !important;
}
html body:not([data-ds-dark-theme]) #holo-profile-card img {
  border: 1px solid rgba(162, 112, 31, .35);
}





/* ---- the agent browser button wears an apple ----------------------- */
html body:not([data-ds-dark-theme]) #dsh-ego-fab svg {
  display: none !important;
}
html body:not([data-ds-dark-theme]) #dsh-ego-fab {
  background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2036%2036%22%3E%3Cpath%20fill%3D%22%23dd2e44%22%20d%3D%22M24%207c-3%200-3%201-6%201s-3-1-6-1c-4%200-9%202-9%209c0%2011%206%2020%2010%2020c3%200%203-1%205-1s2%201%205%201c4%200%2010-9%2010-20c0-7.001-5-9-9-9%22%2F%3E%3Cpath%20fill%3D%22%2377b255%22%20d%3D%22M19%207s3-4%208-4c4%200%206%202%206%202s-4%203-7%203s-7-1-7-1%22%2F%3E%3Cpath%20fill%3D%22%23662113%22%20d%3D%22M18%2010a1%201%200%200%201-1-1c0-3.441%201.2-6.615%203.293-8.707a.999.999%200%201%201%201.414%201.414C19.986%203.427%2019%206.085%2019%209a1%201%200%200%201-1%201%22%2F%3E%3C%2Fsvg%3E") !important;
  background-repeat: no-repeat !important;
  background-position: center center !important;
  background-size: 24px 24px !important;
}
html body:not([data-ds-dark-theme]) #dsh-ego-fab:hover {
  filter: drop-shadow(0 0 8px rgba(214, 64, 44, .45));
}

/* ---- scrollbars, selection, focus, tooltips -------------------------- */
html body:not([data-ds-dark-theme]) ::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}
html body:not([data-ds-dark-theme]) ::-webkit-scrollbar-track {
  background: transparent;
}
html body:not([data-ds-dark-theme]) ::-webkit-scrollbar-thumb {
  background: rgba(224,174,92,.16);
  border: 2px solid transparent;
  border-radius: 999px;
  background-clip: content-box;
}
html body:not([data-ds-dark-theme]) ::-webkit-scrollbar-thumb:hover {
  background: rgba(224,174,92,.32);
  background-clip: content-box;
}
html body:not([data-ds-dark-theme]) ::-webkit-scrollbar-corner {
  background: transparent;
}
html body:not([data-ds-dark-theme]) ::selection {
  background: rgba(224,174,92,.30);
}
html body:not([data-ds-dark-theme]) :focus-visible {
  outline: 1.5px solid rgba(224,174,92,.52);
  outline-offset: 2px;
}

/* ---- boot scene: the intro reel, drawn live on a canvas ---------------- */
html body:not([data-ds-dark-theme]) #holo-boot {
  position: fixed;
  inset: 0;
  z-index: 2147483003;
  overflow: hidden;
  pointer-events: none;
  background: #000 url("${ASSET_BASE}intro.jpg") center / cover no-repeat;
  opacity: 1;
  transition: opacity .55s ease;
}
html body:not([data-ds-dark-theme]) #holo-boot.is-leaving {
  opacity: 0;
}
html body:not([data-ds-dark-theme]) #holo-boot .boot-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
html body:not([data-ds-dark-theme]) #holo-boot .boot-sound {
  position: absolute;
  right: 22px;
  bottom: 42px;
  pointer-events: auto;
  background: rgba(22, 15, 10, .34);
  border: 0.5px solid rgba(224, 190, 140, .18);
  border-radius: 999px;
  padding: 6px 12px;
  font: 400 12px/1 "Segoe UI", "Microsoft YaHei", sans-serif;
  letter-spacing: .16em;
  color: rgba(238, 212, 172, .72);
  cursor: pointer;
  transition: color .2s ease, background .2s ease, border-color .2s ease;
  backdrop-filter: blur(3px);
}
html body:not([data-ds-dark-theme]) #holo-boot .boot-sound:hover {
  color: rgba(255, 232, 196, .98);
  background: rgba(30, 21, 14, .55);
  border-color: rgba(224, 174, 92, .45);
}
html body:not([data-ds-dark-theme]) #holo-boot .boot-sound[data-on="1"] {
  color: rgba(240, 196, 122, .98);
  border-color: rgba(224, 174, 92, .5);
}
html body:not([data-ds-dark-theme]) #holo-boot .boot-skip {
  position: absolute;
  right: 22px;
  bottom: 14px;
  pointer-events: auto;
  background: rgba(22, 15, 10, .34);
  border: 0.5px solid rgba(224, 190, 140, .18);
  border-radius: 999px;
  padding: 6px 14px;
  font: 400 12px/1 "Segoe UI", "Microsoft YaHei", sans-serif;
  letter-spacing: .12em;
  color: rgba(238, 212, 172, .72);
  cursor: pointer;
  transition: color .2s ease, background .2s ease, border-color .2s ease;
  backdrop-filter: blur(3px);
  opacity: 0;
  animation: bootHint .8s ease 1.2s forwards;
}
html body:not([data-ds-dark-theme]) #holo-boot .boot-skip:hover {
  color: rgba(255, 232, 196, .98);
  background: rgba(30, 21, 14, .55);
  border-color: rgba(224, 174, 92, .45);
}
@keyframes bootHint { to { opacity: 1 } }

/* Structure is not a light-mode nicety: the reel covers the whole viewport in
   either palette, and its two buttons have to sit above the canvas and stay
   clickable. These rules carry no colour, so they apply unscoped. */
#holo-boot {
  position: fixed;
  inset: 0;
  z-index: 2147483003;
  overflow: hidden;
  pointer-events: none;
  background: #000 url("${ASSET_BASE}intro.jpg") center / cover no-repeat;
  opacity: 1;
  transition: opacity .55s ease;
}
#holo-boot.is-leaving { opacity: 0; }
#holo-boot .boot-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  z-index: 0;
}
#holo-boot .boot-sound,
#holo-boot .boot-skip {
  position: absolute;
  z-index: 2;
  pointer-events: auto;
  cursor: pointer;
}
#holo-boot .boot-sound { right: 22px; bottom: 42px; }
#holo-boot .boot-skip { right: 22px; bottom: 14px; }

/* ---- the peeking companion ------------------------------------------- */
html body:not([data-ds-dark-theme]) #holo-peek {
  position: fixed;
  z-index: 2147482997;
  display: none;
  overflow: hidden;
  cursor: grab;
  touch-action: none;
  height: var(--peek-h, 0px);
  /* 这里原本是 will-change: height。height 是布局属性，列进 will-change 没有
     合成层收益（Chrome 对非合成属性的 will-change 基本忽略），属于无效声明；
     真正需要提升的是 transform，已经由下面那张 img 的 will-change 覆盖。 */
  -webkit-tap-highlight-color: transparent;
}
html body:not([data-ds-dark-theme]) #holo-peek.is-dragging { cursor: grabbing; }
html body:not([data-ds-dark-theme]) #holo-peek img {
  position: absolute;
  top: 0;
  left: 50%;
  width: 100%;
  transform: translate(-50%, 0);
  transform-origin: 50% 15%;
  user-select: none;
  -webkit-user-drag: none;
  pointer-events: none;
  will-change: transform;
}

/* the rein between her hand and the composer */
html body:not([data-ds-dark-theme]) #holo-thread {
  position: fixed;
  inset: 0;
  z-index: 2147482996;
  pointer-events: none;
  opacity: 0;
  transition: opacity .5s ease;
}
html body:not([data-ds-dark-theme]) #holo-thread path {
  fill: none;
  stroke: rgba(224, 174, 92, .62);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-dasharray: 5 7;
  animation: threadFlow 2.6s linear infinite;
}
html body:not([data-ds-dark-theme]) #holo-thread.is-on {
  opacity: 1;
}
@keyframes threadFlow {
  to { stroke-dashoffset: -24; }
}

/* wheat grains and the apple */
html body:not([data-ds-dark-theme]) #holo-peek-fx {
  position: fixed;
  inset: 0;
  z-index: 2147482999;
  pointer-events: none;
  overflow: visible;
}
html body:not([data-ds-dark-theme]) .holo-grain {
  position: absolute;
  width: 3px;
  height: 7px;
  border-radius: 50% 50% 42% 42%;
  background: linear-gradient(180deg, #F3D6A0, #C89A5E);
  opacity: 0;
  animation: grainUp 1.15s ease-out forwards;
}
@keyframes grainUp {
  0%   { opacity: 0; transform: translate(0, 0) rotate(0deg) scale(.6); }
  18%  { opacity: .95; }
  100% { opacity: 0; transform: translate(var(--gx, 0px), -46px) rotate(var(--gr, 40deg)) scale(1); }
}
html body:not([data-ds-dark-theme]) .holo-apple {
  position: absolute;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: radial-gradient(circle at 34% 28%, #F5887A, #B82F26 62%, #7C1915);
  box-shadow: 0 2px 7px rgba(0,0,0,.45), 0 0 10px rgba(214, 64, 44, .45);
  opacity: 0;
  animation: appleRoll 3.4s cubic-bezier(.2,.8,.3,1) forwards;
}
html body:not([data-ds-dark-theme]) .holo-apple::after {
  content: "";
  position: absolute;
  left: 8px;
  top: -4px;
  width: 6px;
  height: 4px;
  border-radius: 60% 20% 60% 20%;
  background: #6E8A3E;
  transform: rotate(-24deg);
}
@keyframes appleRoll {
  0%   { opacity: 0; transform: translate(-10px, 4px) rotate(-40deg) scale(.7); }
  16%  { opacity: 1; transform: translate(2px, 0) rotate(0deg) scale(1); }
  22%  { transform: translate(4px, -1px) rotate(4deg); }
  80%  { opacity: 1; transform: translate(6px, 0) rotate(2deg) scale(1); }
  100% { opacity: 0; transform: translate(8px, 6px) rotate(0deg) scale(.9); }
}

@media (prefers-reduced-motion: reduce) {
  html body:not([data-ds-dark-theme]) #holo-peek,
html body:not([data-ds-dark-theme]) #holo-peek img { transition: none; }
  html body:not([data-ds-dark-theme]) .holo-grain,
html body:not([data-ds-dark-theme]) .holo-apple { animation: none; opacity: 0; }
  html body:not([data-ds-dark-theme]) #holo-thread path { animation: none; }
}

/* ---- syntax colors: warm sepia code blocks --------------------------- */
html body:not([data-ds-dark-theme]) {
  --shiki-foreground: var(--dsw-alias-label-primary);
  --shiki-background: var(--dsw-alias-markdown-code-block);
  --shiki-token-constant: #1F6F8B;
  --shiki-token-string: #4A7A3B;
  --shiki-token-comment: #9A8A72;
  --shiki-token-keyword: #B04A2F;
  --shiki-token-parameter: #A15A1E;
  --shiki-token-function: #7B4E86;
  --shiki-token-string-expression: #3D6B34;
  --shiki-token-punctuation: #6B5A45;
  --shiki-token-link: #8A5D12;
}



/* ---- stream fades and shadows follow the warm paper ------------------ */
html body:not([data-ds-dark-theme]) {
  --dsw-linear-gradient-think: linear-gradient(180deg, #FBF7EF 20.19%, #FBF7EF00 100%);
  --dsw-linear-think-select: linear-gradient(180deg, #F6EFE0 20.19%, #F6EFE000 100%);
  --dsw-shadow-lv1: 0 2px 4px 0 #3A26120D;
  --dsw-shadow-lv1-blur: 0 4px 12px 0 #3A261205;
  --dsw-shadow-lv2: 0 4px 12px 0 #3A261208, 0 2px 8px 0 #3A26120F;
  --dsw-shadow-lv3: 0 0 1px 0 #3A261233, 0 0 4px 0 #3A261208, 0 12px 32px 0 #3A261218;
}



/* ---- selection ------------------------------------------------------- */
html body:not([data-ds-dark-theme]) ::selection {
  background: #E7C27A;
  color: #33291C;
}


/* ---- atmosphere: light from the wheat field, paper grain ------------- */
html body:not([data-ds-dark-theme])::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 2147482999;
  pointer-events: none;
  background-image: radial-gradient(115% 60% at 50% -12%, #FFE7B83D 0%, #FFE7B800 62%);
}



html body:not([data-ds-dark-theme])::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  pointer-events: none;
  background-image:
    radial-gradient(140% 100% at 50% 35%, #00000000 55%, #6B48140F 100%),
    ${GRAIN};
  background-size: auto, 160px 160px;
  opacity: 0.09;
  mix-blend-mode: multiply;
}

/* ---- decorations retire with the skin -------------------------------- */
html body[data-ds-dark-theme] [id^="holo-"]:not(#holo-boot),
html body[data-ds-dark-theme] .holo-grain,
html body[data-ds-dark-theme] .holo-apple { display: none !important; }

/* The peeking companion is opt-out from the plugin's own settings row; the
   latch lives on <html> so it applies to both palettes. */
html[data-holo-peek="off"] #holo-peek,
html[data-holo-peek="off"] #holo-peek-fx { display: none !important; }

/* ---- the floating wordmark -------------------------------------------- */
/* A free-floating picture: one fixed layer on <body>, nothing appended to a
   host element, and the person decides where it goes. Positioning by viewport
   fractions keeps the artwork's place and proportion when the window is
   resized or maximised, with no resize handler, and keeps it clear of the
   host's flex boxes, container units and overflow rules, which all belong to
   the host.
   Idle the layer is inert (pointer-events: none), so it can never swallow a
   click meant for the GUI underneath — it only accepts input while the
   settings page has the edit mode on.
   The cost of floating above the GUI is that the mark can be parked on top of
   something. That is deliberate: it is a picture to place, not a watermark, so
   the way out of it is to drag the picture elsewhere (or turn it off in the
   settings row), not to sink it below a panel. */

[data-holo-logo] {
  position: fixed;
  /* 2, which is the whole trick for a floating layer.
     The mark is a child of <body>, a sibling of the shell's own frame. That
     frame sets no z-index (auto), so any positive index here paints the mark
     above the entire GUI — including the header and its buttons. That is the
     intent: it is a picture you park where you want it, so it does have to sit
     on top of what is behind it.
     The number stays small on purpose. 2 is above the frame but below every
     control the host floats on its own: the window resize handles (11), the
     leading seat (15) and the overlay layer (20). Zero or auto would not do —
     those are painted in document order, and the plugin mounts before the
     shell renders the frame, so the mark would end up under it instead.
     pointer-events: none is what keeps the idle mark from swallowing clicks —
     the index has nothing to do with that. */
  z-index: 2;
  pointer-events: none;
  user-select: none;
  line-height: 0;
}
[data-holo-logo] img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  /* No opacity here: paint() writes it on this element from logoState.alpha, so
     the slider and the first frame can never disagree. A value declared here
     would be a second source of truth for the same number. */
  -webkit-user-drag: none;
}

/* Editing is the only state that accepts input — and the only one that climbs to
   the very top of the page, so the grip can never be covered by a dialog while
   it is being dragged.
   The hairline ring is inset so it survives even if something else on the page
   clips its own overflow; it is painted on this element rather than the image,
   which keeps the mark findable while it is dragged. */
[data-holo-logo][data-holo-logo-edit="on"] {
  z-index: 2147482800;
  pointer-events: auto;
  cursor: grab;
  touch-action: none;
  box-shadow: inset 0 0 0 1px rgba(190, 124, 52, .95);
  border-radius: 3px;
}
[data-holo-logo][data-holo-logo-edit="on"]:active { cursor: grabbing; }

/* The grip and the readout exist in the DOM at all times but are painted only
   while editing, so entering the mode never rebuilds the layer. */
[data-holo-logo-grip] { display: none; }
[data-holo-logo][data-holo-logo-edit="on"] [data-holo-logo-grip] {
  display: block;
  position: absolute;
  right: -2px;
  bottom: -2px;
  width: 14px;
  height: 14px;
  border-radius: 3px;
  border: 1.5px solid #FFFCF5;
  background: #C98A3E;
  box-shadow: 0 1px 3px rgba(0, 0, 0, .3);
  cursor: nwse-resize;
  pointer-events: auto;
}
[data-holo-logo-readout] { display: none; }
/* The badge hangs under the mark and is nudged back inside the window by
   paint(); the left/top here are only its preferred corner. */
[data-holo-logo][data-holo-logo-edit="on"] [data-holo-logo-readout] {
  display: block;
  position: absolute;
  left: 0;
  top: calc(100% + 6px);
  padding: 1px 7px;
  border-radius: 9px;
  white-space: nowrap;
  font: 500 11px/1.6 "Microsoft YaHei", system-ui, sans-serif;
  font-variant-numeric: tabular-nums;
  color: #FFFCF5;
  background: rgba(72, 52, 32, .88);
  box-shadow: 0 1px 4px rgba(0, 0, 0, .28);
  pointer-events: none;
}

/* ---- the wheat strip along the foot of the sidebar -------------------- */
/* A free-floating layer, exactly like the wordmark: appended to <body> and
   positioned in viewport pixels, so it no longer depends on which element the
   host happens to paint its sidebar fill on.
   That dependency was the bug. While the strip was a child of the sidebar it
   had to climb out from under an opaque background painted by the host, and
   that background is applied by an element the plugin does not own — a stacking
   context bolted onto the inner root was not enough, and tampering with host
   elements was the wrong lever to begin with.
   position: fixed with a small positive z-index is what this shell needs: a
   negative index is painted under .BynINW_frame and vanishes, and zero only
   wins a tree-order race against whatever React appends later. 1 sits well
   under the shell's own overlays (boot screen, edit ring, dialogs, all in the
   2147482xxx range) and above the frame's in-flow content, which is what makes
   the field visible at all.
   The price of being above the frame: the strip paints over the lower part of
   the account row instead of behind it. That is tolerable only because of the
   artwork — the top of wheat.png is 93.8% fully transparent, so the band that
   crosses the name carries a few stalk tips, already faded to 40% by the mask.
   pointer-events: none keeps the row clickable.
   left, width and bottom are written by the layer (see createWheatLayer) from
   the sidebar column's own rect — measured in viewport coordinates, which is
   what fixed positioning consumes. The artwork is tiled along x at a height
   that does not depend on the width, so a wider column lengthens the field
   without distorting a single stalk.
   Opacity and the edge falloff are two independent knobs: 75% for the field
   and 30% at the two sides and at the top edge. The edge value is not written
   directly — each mask fades to 0.4, and 0.4 of the 75% field is 30%. Raise or
   lower the field with opacity alone; the edges follow in proportion. The masks
   are split across two elements on purpose — one gradient each, so no
   mask-composite support is needed anywhere. */
#holo-wheat {
  position: fixed;
  /* Zero until the first measure lands: a zero-width fixed box paints nothing,
     so a frame that arrives before the sidebar exists cannot flash a mislocated
     field across the window. */
  left: 0;
  width: 0;
  bottom: 0;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
  opacity: .75;
  -webkit-mask-image: linear-gradient(to right, rgba(0, 0, 0, .4) 0%, #000 16%, #000 84%, rgba(0, 0, 0, .4) 100%);
  mask-image: linear-gradient(to right, rgba(0, 0, 0, .4) 0%, #000 16%, #000 84%, rgba(0, 0, 0, .4) 100%);
}
#holo-wheat i {
  display: block;
  width: 100%;
  height: 100%;
  background-image: url("${ASSET_BASE}wheat.png");
  background-repeat: repeat-x;
  background-position: left bottom;
  background-size: auto 100%;
  -webkit-mask-image: linear-gradient(to top, #000 55%, rgba(0, 0, 0, .4) 100%);
  mask-image: linear-gradient(to top, #000 55%, rgba(0, 0, 0, .4) 100%);
}

/* ---- banner on this plugin's own detail page -------------------------- */
/* The artwork is a block at the head of the detail column, not a floating
   layer. That column lives inside the plugin manager's scroller (class suffix
   "_page", overflow:auto), so a block child travels with the content — the
   request was explicit that the picture must follow the scrollbar instead of
   staying pinned. A ::before keeps the banner out of every existing child's
   way: nothing overlaps the title, the icon or the controls, and no extra DOM
   node has to be inserted into a page the plugin does not own.

   Scoping uses the "data-plugin-detail" attribute, the name the plugin manager
   stamps on this column. No hashed class name is involved, so the rule cannot
   break when the host rebuilds, and it cannot leak onto another plugin's page.
   The column is already display:flex / flex-direction:column, which is what
   makes the aspect-ratio box work as a plain flex child.

   NB: this comment sits inside the STYLE template literal — never use a
   backtick here, it would end the string (that is exactly how the 19:15 boot
   failure happened). The 75% field and 50% edges are baked into the WebP's
   alpha channel: a CSS opacity fades the entire element, and a background
   image carries no opacity knob of its own. */
[data-plugin-detail="dsh-theme-holo"]::before {
  content: "";
  display: block;
  flex: none;
  width: 100%;
  aspect-ratio: 1920 / 620;
  background-image: url("${ASSET_BASE}cover.webp");
  background-repeat: no-repeat;
  background-position: center;
  background-size: 100% 100%;
  border-radius: 12px;
  margin-bottom: 8px;
}

/* ---- the idle plate: her, looping behind the right column -------------- */
/* Reference: the first theme pack pinned a looping webm of her behind the
   left sidebar (id horo-scene-layer, fixed, z-index -4). Same mechanism, two
   differences: the plate stands behind the RIGHT column, and it is only up
   while that column shows its own start page, so a working page never gets a
   moving background.

   Two facts shape the layer.

   One: it has to sit UNDER the column's own text but OVER the opaque fills
   the shell paints. A child with a negative index is painted behind every
   in-flow background, so the only way through is to make those fills
   transparent while the plate is up -- html, body, the frame, the column and
   anything full-bleed inside it. That is exactly what the source package did,
   and it is why every rule below is gated on html[data-holo-scene="on"]:
   outside the start page nothing is cleared and the app keeps its own
   parchment. The frame and the column fills are cleared in JS (createScene),
   because they are the shell's elements and their inline values have to come
   back untouched.

   Two: the webm is a portrait crop (608x1080) taken from the right-hand
   figure of a 1920x1080 source. The plate is meant to be a full-height slice,
   not a shrunken thumbnail, so the video is laid out at 1:1 -- a 608x1080 box,
   never scaled -- centred in the clip, and the clip does the cropping.
   Nothing scales with the window: her size and position stay put at any
   window size, and a column narrowing only narrows the slice.

   The background gradient on the root is not decoration: while the shell is
   transparent, whatever paints the rest of the window is this gradient, so it
   carries the active palette (#14100B dark, #FBF7EF light) and no raw canvas
   can show through. The video is cropped into the clip, so the gradient only
   ever shows outside the column -- where the conversation's own opaque root
   covers it anyway. */

/* Clicking her on the standby plate -- 没有遮罩层了。
   原先这里是一个 fixed + pointer-events:auto 的透明块，铺在内容之上：矩形
   内的每一次点击都被它吃掉，右栏自己的标签栏与分屏 / 全屏 / 关闭按钮都在
   它下面，按不动。当时靠「顶部内缩 70px」避开顶栏 —— 那是回避症状，右栏
   出现任何新控件照样会被吃。
   现在改由 createScene 的 document 点击监听做坐标判定，并且忽略任何交互元素
   （见那里的 plainTarget），宿主的控件永远赢。下面这条只负责换光标。 */
html[data-holo-scene-hover="on"] [data-sidebar-right-panel],
html[data-holo-scene-hover="on"] [data-sidebar-right-panel] * {
  cursor: pointer !important;
}

#holo-scene {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  overflow: hidden;
  background: linear-gradient(180deg, #14100B 0%, #100D09 100%);
  /* A negative-z layer is invisible only as long as something opaque sits
     above it. Anything the host (or another plugin) leaves transparent would
     let this plate bleed through, so it is switched off entirely off the
     start page instead of merely being covered up. */
  display: none;
}
html[data-holo-scene="on"] #holo-scene {
  display: block;
}
#holo-scene .holo-scene-clip {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 0;
  overflow: hidden;
  /* keeps the light mode multiply blend inside the slice */
  isolation: isolate;
  /* Both vertical edges sink to 50% opacity, so the plate never ends on a hard
     seam where it meets the column's own border. The mask sits on the slice, not
     on the video: the slice IS the visible window, while the 608px plate is
     wider than the column and gets cropped by overflow: hidden -- a mask on the
     video would be cut away with the part that is hidden. The slice is capped at
     the plate's width in place() for the same reason: the band is a percentage
     of the slice, so a wider slice would push it off the artwork entirely.
     10% a side, matching the blurred band below so the two effects share one
     boundary. */
  -webkit-mask-image: linear-gradient(90deg, rgba(0,0,0,.5) 0, #000 10%, #000 90%, rgba(0,0,0,.5) 100%);
  mask-image: linear-gradient(90deg, rgba(0,0,0,.5) 0, #000 10%, #000 90%, rgba(0,0,0,.5) 100%);
}
/* The soft edge the request asked to try: the outer 10% a side is blurred, the
   middle stays sharp. A filter: blur() on the video would blur the whole
   plate -- there is no per-position strength in filter functions -- so the blur
   is painted by a cover layer whose backdrop is the video itself, and a mask
   keeps that layer to the outer tenth. The 4%->10% leg of the mask ramps the
   blur in, so the seam between blurred and sharp never shows as a step.
   It must sit directly above the video for the backdrop to be the plate and not
   the shell's own background. */
#holo-scene .holo-scene-blur {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 10%;
  pointer-events: none;
  /* 半径 14px → 8px：模糊成本随半径超线性增长，而底下是逐帧变的视频，每帧都要重采样。 */
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}
/* 左右各一条窄带，而不是一整片再拿 mask 遮掉中间 80%。
   backdrop-filter 的采样面积按元素的 border-box 算，mask 只影响画出来的结果、不会
   缩小采样范围 —— 所以原先那条 inset:0 + 中间透明的写法，等于对整片区域做模糊再丢掉
   五分之四，尺寸一变（最大化 / 拖窗口）还要整层重建。窄带的采样面积只有原来的两成，
   视觉上与原写法等价：原本可见的也只有两侧各 10%。 */
#holo-scene .holo-scene-blur.left {
  left: 0;
  -webkit-mask-image: linear-gradient(90deg, #000 0 40%, transparent 100%);
  mask-image: linear-gradient(90deg, #000 0 40%, transparent 100%);
}
#holo-scene .holo-scene-blur.right {
  right: 0;
  -webkit-mask-image: linear-gradient(90deg, transparent 0 60%, #000 100%);
  mask-image: linear-gradient(90deg, transparent 0 60%, #000 100%);
}
/* 拖窗口期间临时摘掉模糊：模糊核要按新尺寸重算采样范围，和视频解码撞在一起最贵。
   class 切换而不是内联样式，省得每次 resize 都写四个属性。 */
#holo-scene .holo-scene-blur.is-soft {
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
#holo-scene .holo-scene-img {
  position: absolute;
  /* The plate is a portrait crop (608x1080) shown at 1:1 -- no scaling, so the
     vertical edge really is 1080px. It is centred in the slice: the visible
     window has to be the middle of it, not its left edge. Half of 608px. */
  left: calc(50% - 304px);
  top: 0;
  width: 608px;
  height: 1080px;
  object-fit: contain;
  opacity: .94;
  transform-origin: 50% 50%;
  /* fade the clip out before its own bottom edge, so a taller window never
     shows a hard line where the video ends */
  -webkit-mask-image: linear-gradient(180deg, #000 0 58%, rgba(0,0,0,.55) 78%, transparent 100%);
  mask-image: linear-gradient(180deg, #000 0 58%, rgba(0,0,0,.55) 78%, transparent 100%);
}
/* Only the clips that were authored before the cutter learned to bake the
   mirror in need flipping here. The newer ones are already mirrored on disk
   (the split script runs hflip on the left crop), so flipping them again would
   put them back the way they started. The list lives in SCENE_CSS_MIRRORED. */
#holo-scene .holo-scene-img.is-mirrored {
  transform: scaleX(-1);
}
#holo-scene .holo-scene-scrim {
  position: absolute;
  inset: 0;
  /* The original ran 90deg behind the left column. Moved to the right one the
     axis is mirrored, so the strong stop (100%) still lands on the edge that
     meets the conversation and the plate sinks into the content there instead
     of ending in a seam. */
  background:
    linear-gradient(270deg, rgba(12,9,6,.26) 0%, rgba(12,9,6,.08) 58%, rgba(12,9,6,.58) 100%),
    linear-gradient(180deg, rgba(16,12,8,.36) 0%, rgba(16,12,8,.10) 26%, rgba(16,12,8,.24) 74%, rgba(16,12,8,.66) 100%),
    rgba(12, 9, 6, .14);
}
#holo-scene .holo-scene-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg,
    rgba(10,7,5,.30) 0%,
    rgba(10,7,5,.08) 20%,
    rgba(10,7,5,.16) 52%,
    rgba(10,7,5,.44) 80%,
    rgba(10,7,5,.72) 100%);
}

/* The shell turns to glass so the plate shows through. Scoped to the start
   page: the attribute is set and removed by createScene. */
html[data-holo-scene="on"],
html[data-holo-scene="on"] body {
  background: transparent !important;
}

/* ---- the same plate in the light palette 「麦秋晨光」 ------------------ */
/* Not a tinted copy: the light plate is printed on paper. The video gets a
   warm duotone and multiplies into the parchment instead of covering it. */
html body:not([data-ds-dark-theme]) #holo-scene {
  background: linear-gradient(180deg, #FBF7EF 0%, #F6EEDF 100%);
}
html body:not([data-ds-dark-theme]) #holo-scene .holo-scene-img {
  opacity: .82;
  filter: saturate(.78) sepia(.16) contrast(.96) brightness(1.02);
  mix-blend-mode: multiply;
}
html body:not([data-ds-dark-theme]) #holo-scene .holo-scene-scrim {
  background:
    linear-gradient(270deg, rgba(251,247,239,.20) 0%, rgba(251,247,239,.04) 55%, rgba(251,247,239,.42) 100%),
    linear-gradient(180deg, rgba(251,247,239,.22) 0%, rgba(251,247,239,.04) 30%, rgba(251,247,239,.26) 100%);
}
html body:not([data-ds-dark-theme]) #holo-scene .holo-scene-veil {
  background: linear-gradient(180deg,
    rgba(251,247,239,.10) 0%,
    rgba(251,247,239,.02) 26%,
    rgba(251,247,239,.16) 62%,
    rgba(251,247,239,.46) 100%);
}

/* ---- alias tokens: the light palette as custom properties ------------- */
html body:not([data-ds-dark-theme]) {
${TOKEN_CSS}
}

/* ---- alias tokens: the dark palette 「星夜麦田」 ---------------------- */
html body[data-ds-dark-theme] {
${TOKEN_CSS_DARK}
}


/* ---- planner: the parchment pad and its wheat-ringed badge ---------------
   Both carry data- attributes rather than ids: the dark-palette rule hides
   every [id^="holo-"] decoration, and this is a tool, not decoration. */
[data-holo-planner] { position: fixed; inset: 0; z-index: 2147482998; pointer-events: none; }

[data-holo-planner-badge] {
  position: fixed;
  display: none;
  place-items: center;
  border-radius: 50%;
  cursor: pointer;
  pointer-events: auto;
  filter: drop-shadow(0 5px 16px rgba(58, 38, 18, 0.22));
  transition: transform 0.16s ease, filter 0.16s ease;
}

[data-holo-planner][data-holo-planner-open="off"] [data-holo-planner-badge] { display: grid; }

[data-holo-planner-badge]:hover {
  transform: scale(1.04);
  filter: drop-shadow(0 7px 20px rgba(58, 38, 18, 0.3));
}

[data-holo-planner-badge]:active { transform: scale(0.985); }

/* The badge is a stack of two layers, and their order matters: the ring sits
   behind, the photo on top of it. The artwork already carries its own breathing
   room (its opaque body fills only ~66% x 88% of the canvas), so the photo is
   inset here to sit inside the ring's clear centre rather than under its
   spikes. No border-radius: her tail and hand reach past a circle, and clipping
   them read as damage rather than as a badge. */
/* The ring's clear centre is ~51% of the badge, so she is scaled to fill it:
   at 70% x 76% her silhouette nearly touches the wheat while still leaving the
   spikes clear of her ears and tail. The offsets centre her inside that circle,
   not inside the square. */
[data-holo-planner-photo] {
  position: absolute;
  left: 15%;
  top: 12%;
  width: 70%;
  height: 76%;
  object-fit: contain;
  pointer-events: none;
  z-index: 1;
  filter: drop-shadow(0 2px 5px rgba(58, 38, 18, 0.18));
}

/* The ring is the wheat from assets/wheat.png, wound into a circle once at
   build time (assets/planner-ring.png) instead of being redrawn per badge: the
   source is a real strand of wheat, and no amount of CSS bends a horizontal
   strip into a believable ring. */
[data-holo-planner-ring] {
  position: absolute;
  left: -6%;
  top: -6%;
  width: 112%;
  height: 112%;
  display: block;
  pointer-events: none;
  background-image: url("${ASSET_BASE}planner-ring.png");
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0.96;
  z-index: 0;
}

html body[data-ds-dark-theme] [data-holo-planner-ring] {
  filter: brightness(1.34) saturate(1.08);
  opacity: 0.9;
}

[data-holo-planner-panel] {
  position: fixed;
  display: none;
  flex-direction: column;
  width: 432px;
  max-width: calc(100vw - 20px);
  min-height: 292px;
  max-height: min(640px, calc(100vh - 20px));
  border-radius: 9px;
  pointer-events: auto;
  color: #33291B;
  background:
    radial-gradient(circle at 16% 10%, rgba(255, 255, 255, 0.62), transparent 44%),
    radial-gradient(circle at 84% 92%, rgba(233, 212, 178, 0.42), transparent 52%),
    linear-gradient(158deg, #FFFCF5 0%, #FBF3E2 48%, #F7EBD6 100%);
  border: 1px solid rgba(184, 130, 43, 0.52);
  box-shadow:
    0 0 0 3px rgba(251, 247, 239, 0.92),
    0 0 0 4px rgba(184, 130, 43, 0.26),
    0 20px 48px rgba(58, 38, 18, 0.28);
  overflow: hidden;
}

[data-holo-planner][data-holo-planner-open="on"] [data-holo-planner-panel] { display: flex; }

[data-holo-planner-head] {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 13px 10px;
  cursor: grab;
  user-select: none;
  border-bottom: 1px solid rgba(184, 130, 43, 0.24);
  background: linear-gradient(180deg, rgba(255, 252, 245, 0.7), rgba(246, 233, 208, 0.34));
}

[data-holo-planner-head]:active { cursor: grabbing; }

[data-holo-planner-title] {
  flex: 1 1 auto;
  font: 600 13.5px/1.3 Georgia, "Songti SC", "Microsoft YaHei", serif;
  letter-spacing: 0.06em;
  color: #7A5B22;
}

[data-holo-planner-count] {
  font: 500 11.5px/1 "Microsoft YaHei", system-ui, sans-serif;
  color: #8C7A61;
  font-variant-numeric: tabular-nums;
}

[data-holo-planner-btn] {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 1px solid rgba(184, 130, 43, 0.4);
  border-radius: 6px;
  background: rgba(255, 252, 245, 0.72);
  color: #7A5B22;
  font: 500 13px/1 "Microsoft YaHei", system-ui, sans-serif;
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease;
}

[data-holo-planner-btn]:hover {
  background: rgba(240, 224, 190, 0.9);
  border-color: rgba(162, 112, 31, 0.62);
}

[data-holo-planner-body] {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding: 10px 13px 12px;
  gap: 9px;
  overflow-y: auto;
}

[data-holo-planner-input] {
  flex: 1 1 auto;
  width: 100%;
  min-height: 146px;
  resize: none;
  padding: 0 2px;
  border: 0;
  outline: none;
  background-color: transparent;
  background-image: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 26px,
    rgba(184, 130, 43, 0.15) 26px,
    rgba(184, 130, 43, 0.15) 27px
  );
  color: #33291B;
  font: 400 13.5px/27px Georgia, "Songti SC", "Microsoft YaHei", serif;
  caret-color: #A2701F;
  overflow-y: auto;
}

[data-holo-planner-input]::placeholder {
  color: #A9967A;
  font-style: italic;
}

[data-holo-planner-gallery] {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));
  gap: 7px;
}

[data-holo-planner-gallery]:empty { display: none; }

[data-holo-planner-shot] {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: 5px;
  overflow: hidden;
  border: 1px solid rgba(184, 130, 43, 0.4);
  background: rgba(255, 253, 247, 0.8);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.55);
}

[data-holo-planner-shot] img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

[data-holo-planner-del] {
  position: absolute;
  right: 2px;
  top: 2px;
  display: grid;
  place-items: center;
  width: 17px;
  height: 17px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(58, 38, 18, 0.62);
  color: #FFFCF5;
  font: 600 11px/1 "Microsoft YaHei", system-ui, sans-serif;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.14s ease;
}

[data-holo-planner-shot]:hover [data-holo-planner-del] { opacity: 1; }

[data-holo-planner-foot] {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 13px 10px;
  border-top: 1px solid rgba(184, 130, 43, 0.22);
  background: linear-gradient(0deg, rgba(246, 233, 208, 0.34), rgba(255, 252, 245, 0.6));
}

[data-holo-planner-hint] {
  flex: 1 1 auto;
  font: 400 11px/1.4 "Microsoft YaHei", system-ui, sans-serif;
  color: #8C7A61;
}

[data-holo-planner-hint][data-holo-planner-warn="on"] { color: #B4432F; }

html body[data-ds-dark-theme] [data-holo-planner-panel] {
  color: #F1E5D0;
  background:
    radial-gradient(circle at 16% 10%, rgba(104, 84, 56, 0.42), transparent 46%),
    radial-gradient(circle at 84% 92%, rgba(58, 44, 26, 0.5), transparent 54%),
    linear-gradient(158deg, #262019 0%, #1E1813 52%, #17120D 100%);
  border-color: rgba(224, 174, 92, 0.46);
  box-shadow:
    0 0 0 3px rgba(22, 18, 13, 0.9),
    0 0 0 4px rgba(224, 174, 92, 0.22),
    0 20px 48px rgba(0, 0, 0, 0.55);
}

html body[data-ds-dark-theme] [data-holo-planner-head] {
  border-bottom-color: rgba(224, 174, 92, 0.24);
  background: linear-gradient(180deg, rgba(44, 36, 26, 0.66), rgba(30, 24, 18, 0.4));
}

html body[data-ds-dark-theme] [data-holo-planner-title] { color: #E0AE5C; }
html body[data-ds-dark-theme] [data-holo-planner-count] { color: #A2917A; }

html body[data-ds-dark-theme] [data-holo-planner-input] {
  color: #F1E5D0;
  background-image: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 26px,
    rgba(224, 174, 92, 0.13) 26px,
    rgba(224, 174, 92, 0.13) 27px
  );
  caret-color: #E0AE5C;
}

html body[data-ds-dark-theme] [data-holo-planner-input]::placeholder { color: #8A7A64; }

html body[data-ds-dark-theme] [data-holo-planner-btn] {
  border-color: rgba(224, 174, 92, 0.36);
  background: rgba(44, 36, 26, 0.7);
  color: #E0AE5C;
}

html body[data-ds-dark-theme] [data-holo-planner-btn]:hover {
  background: rgba(72, 58, 38, 0.9);
  border-color: rgba(224, 174, 92, 0.6);
}

html body[data-ds-dark-theme] [data-holo-planner-shot] {
  border-color: rgba(224, 174, 92, 0.34);
  background: rgba(30, 24, 18, 0.8);
}

html body[data-ds-dark-theme] [data-holo-planner-foot] {
  border-top-color: rgba(224, 174, 92, 0.2);
  background: linear-gradient(0deg, rgba(30, 24, 18, 0.44), rgba(44, 36, 26, 0.6));
}

html body[data-ds-dark-theme] [data-holo-planner-hint] { color: #A2917A; }

html[data-holo-planner-off="on"] [data-holo-planner] { display: none !important; }
/* ---- the planner's header button (simplified mode) --------------------
   Matches the neighbouring header utilities button: 24px tall, 6px radius,
   hairline border. Themed with alias tokens so both palettes follow. */
.holo-planner-btn {
  height: 24px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.28));
  background: transparent;
  color: var(--dsw-alias-label-secondary, #6E5D46);
  font: 500 12.5px/1 "Microsoft YaHei", system-ui, sans-serif;
  cursor: pointer;
  transition: border-color 0.14s ease, color 0.14s ease, background 0.14s ease;
}

.holo-planner-btn:hover {
  border-color: var(--dsw-alias-border-l1, rgba(128, 128, 128, 0.4));
  color: var(--dsw-alias-label-primary, #33291B);
}

html body:not([data-ds-dark-theme]) .holo-planner-btn:hover {
  background: rgba(184, 130, 43, 0.08);
  border-color: rgba(184, 130, 43, 0.52);
  color: #7A5B22;
}

/* ---- voice bubble: the translation above her right shoulder -------------
   Same parchment recipe as the note pad (see [data-holo-planner-panel]):
   warm paper gradient, gold hairline, serif text. It is a data- attribute
   rather than an id, so the dark-palette [id^="holo-"] rule leaves it alone. */
/* ---- the voice bubble: the same parchment plate the promo film uses -----
   Fill, shadow, 6px radius, hairline deckled edge, and a wheat sprig at each
   end. No tail and no double ring: those made it read as a chat popup, while
   the film's captions are flat torn paper. */
[data-holo-voice-bubble] {
  position: fixed;
  z-index: 2147482999;
  display: none;
  max-width: 320px;
  padding: 11px 26px 12px;
  border-radius: 6px;
  pointer-events: auto;
  cursor: pointer;
  color: #6E5D46;
  background-color: rgba(251, 247, 239, 0.95);
  /* the deckled edges, drawn as two thin torn lines instead of a clean stroke */
  background-image:
    linear-gradient(90deg, transparent 0, rgba(220, 201, 168, 0.9) 3%, rgba(220, 201, 168, 0.9) 97%, transparent 100%),
    linear-gradient(90deg, transparent 0, rgba(220, 201, 168, 0.9) 3%, rgba(220, 201, 168, 0.9) 97%, transparent 100%);
  background-size: 100% 1px, 100% 1px;
  background-position: 0 0, 0 100%;
  background-repeat: no-repeat;
  border: 0;
  box-shadow: 0 6px 24px rgba(110, 93, 70, 0.18);
  font: 500 14px/1.72 "Songti SC", Georgia, "Microsoft YaHei", serif;
  letter-spacing: 0.012em;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 260ms ease, transform 260ms ease;
}

/* a wheat sprig at each end, three short strokes each */
[data-holo-voice-bubble]::before,
[data-holo-voice-bubble]::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 9px;
  height: 26px;
  margin-top: -13px;
  background-image:
    linear-gradient(24deg, transparent 44%, rgba(162, 112, 31, 0.52) 44%, rgba(162, 112, 31, 0.52) 52%, transparent 52%),
    linear-gradient(24deg, transparent 44%, rgba(162, 112, 31, 0.52) 44%, rgba(162, 112, 31, 0.52) 52%, transparent 52%),
    linear-gradient(24deg, transparent 44%, rgba(162, 112, 31, 0.52) 44%, rgba(162, 112, 31, 0.52) 52%, transparent 52%);
  background-size: 100% 7px, 100% 7px, 100% 7px;
  background-position: 0 0, 0 10px, 0 20px;
  background-repeat: no-repeat;
}

[data-holo-voice-bubble]::before {
  left: 9px;
  transform: scaleX(-1);
}

[data-holo-voice-bubble]::after {
  right: 9px;
}

[data-holo-voice-bubble][data-holo-voice-state="shown"] {
  display: block;
  opacity: 1;
  transform: translateY(0);
}

[data-holo-voice-bubble][data-holo-voice-state="fading"] {
  display: block;
  opacity: 0;
  transform: translateY(6px);
}

[data-holo-voice-text] { display: block; }

/* dark mode keeps the same geometry, only the paper turns to warm ink */
html body[data-ds-dark-theme] [data-holo-voice-bubble] {
  color: #F1E5D0;
  background-color: rgba(30, 24, 19, 0.96);
  background-image:
    linear-gradient(90deg, transparent 0, rgba(224, 174, 92, 0.55) 3%, rgba(224, 174, 92, 0.55) 97%, transparent 100%),
    linear-gradient(90deg, transparent 0, rgba(224, 174, 92, 0.55) 3%, rgba(224, 174, 92, 0.55) 97%, transparent 100%);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5);
}

html body[data-ds-dark-theme] [data-holo-voice-bubble]::before,
html body[data-ds-dark-theme] [data-holo-voice-bubble]::after {
  background-image:
    linear-gradient(24deg, transparent 44%, rgba(224, 174, 92, 0.55) 44%, rgba(224, 174, 92, 0.55) 52%, transparent 52%),
    linear-gradient(24deg, transparent 44%, rgba(224, 174, 92, 0.55) 44%, rgba(224, 174, 92, 0.55) 52%, transparent 52%),
    linear-gradient(24deg, transparent 44%, rgba(224, 174, 92, 0.55) 44%, rgba(224, 174, 92, 0.55) 52%, transparent 52%);
}

/* ---- 会话头像 -------------------------------------------------------
   这一层是宿主会话 DOM 的补丁：给三类消息行（data-chat-flow-kind =
   user / steering / assistant-step）补一张头像，并把行改成两列 grid ——
   一列头像、一列内容。助手行头像在第 1 列（左），用户行在第 2 列（右）
   ⇒「你的消息在右、她在左」，像好友之间互相发消息。

   关掉开关时 html 上没有 data-holo-avatar 属性，下面每一条规则都不匹配；
   装饰层同时把注入的节点与行标记全撤掉 ⇒ 屏上一点痕迹都没有。

   尺寸与圆角来自 html 上的两个变量（装饰层按设置写）⇒ 拖滑块只是变量
   替换，不重建任何节点。

   ⚠ 内容那一格必须**穿透槽出口锚点**：宿主把节点渲染包在
   div[data-slot="conversation.chat.node"] 里，并给它写死内联
   display: contents —— 那层没有盒子，既不是 grid item 也不接受 grid 属性。
   所以两条选择器都写：直挂内容 + 锚点后面那一层，否则规则打在空气上，
   真正成为 grid item 的是锚点的孩子。grid 的 minmax(0, 1fr) 列宽是要害
   （固有宽为 0 的内容靠列宽撑住，不会像 flex-grow 那样被压成 0）。 */

html[data-holo-avatar="on"] [data-holo-avatar-row] {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: 8px;
  align-items: start;
}

html[data-holo-avatar="on"] [data-holo-avatar-row="user"] {
  grid-template-columns: minmax(0, 1fr) auto;
}

html[data-holo-avatar="on"] [data-holo-avatar-row] > :not(.holo-avatar):not([data-slot]),
html[data-holo-avatar="on"] [data-holo-avatar-row] > [data-slot] > :not(.holo-avatar) {
  grid-column: 2;
  min-width: 0;
}

html[data-holo-avatar="on"] [data-holo-avatar-row="user"] > :not(.holo-avatar):not([data-slot]),
html[data-holo-avatar="on"] [data-holo-avatar-row="user"] > [data-slot] > :not(.holo-avatar) {
  grid-column: 1;
}

/* 头像本体：一个圆脸。宽度固定为边长 ⇒ 长消息不会被空列挤窄。 */
.holo-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  overflow: hidden;
  width: var(--holo-avatar-size, 40px);
  height: var(--holo-avatar-size, 40px);
  border-radius: calc(var(--holo-avatar-round, 100) * 0.5%);
  margin-top: 2px;
  background: rgba(58, 38, 18, 0.06);
  border: .5px solid rgba(58, 38, 18, 0.12);
}

html body[data-ds-dark-theme] .holo-avatar {
  background: rgba(255, 250, 240, 0.07);
  border-color: rgba(255, 250, 240, 0.14);
}

html[data-holo-avatar="on"] [data-holo-avatar-row="ai"] > .holo-avatar { grid-column: 1; }
html[data-holo-avatar="on"] [data-holo-avatar-row="user"] > .holo-avatar { grid-column: 2; }

.holo-avatar__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}

.holo-avatar__glyph {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 内置默认头像的占比。
   原版（wallpaper-engine）是 62% —— 那边的头像框是**圆角方块**，四角留白不显眼；
   赫萝这里是正圆，62% 撑不出轮廓，看着像框里空了一半。82% 是实测下来
   「填满但不顶到圆弧」的那一档：人像最宽处（x 3.4..12.6 / 16）在圆形容器里
   仍留 6px 余量，不会被圆角切。 */
.holo-avatar__glyph svg {
  width: 82%;
  height: 82%;
}

/* 连续同侧的续行：头像只做 visibility: hidden，节点始终留在 DOM 里
   （摘掉节点会让锚点下的内容塌宽，见上面那条注释）。 */
.holo-avatar--cont { visibility: hidden; }

/* 助手侧的续行同时把**行**退化成单列、列间距归零：脸不露，但正文也不再
   被 40px 的空列加上 8px 间距整体右移（思考链「层次不齐」的根因）。 */
html[data-holo-avatar="on"] [data-holo-avatar-row="ai"][data-holo-avatar-cont] {
  grid-template-columns: minmax(0, 1fr);
  column-gap: 0;
}

html[data-holo-avatar="on"] [data-holo-avatar-row="ai"][data-holo-avatar-cont] > .holo-avatar {
  display: none;
}

/* ---- 裁切取景弹窗（口径照 wallpaper-engine 那份：居中模态 + 方形取景框）----
   取景框 overflow: hidden 是「框外不显示」的唯一手段；框里那张图由
   avatarCropGeometry 现算的几何定位（left/top 偏移），**不用 transform** ——
   transform 会建合成层，而这里每拖一下都改它的值。

   z-index 取到极高层：这个弹窗从设置页里画出来，而设置页自身可能落在宿主的
   层叠上下文里。宁可盖住一切，也不要出现「半透明遮罩下面还能点会话」。 */

html body .holo-crop {
  position: fixed;
  inset: 0;
  z-index: 2147483600;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, .45);
}

html body .holo-crop__card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 16px;
  border-radius: 16px;
  background: var(--dsw-alias-bg-layer-1, #FFFCF5);
  border: 1px solid var(--dsw-alias-border-l2, rgba(58, 38, 18, .2));
  box-shadow: 0 24px 60px rgba(58, 38, 18, .28);
  max-width: min(92vw, 364px);
}

html body[data-ds-dark-theme] .holo-crop__card {
  background: var(--dsw-alias-bg-layer-1, #241C14);
  border-color: var(--dsw-alias-border-l2, rgba(255, 250, 240, .18));
  box-shadow: 0 24px 60px rgba(0, 0, 0, .55);
}

html body .holo-crop__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}

html body .holo-crop__hint {
  font-size: 13px;
  line-height: 1.6;
  color: var(--dsw-alias-label-secondary);
  text-align: center;
}

html body .holo-crop__view {
  position: relative;
  overflow: hidden;
  flex: 0 0 auto;
  border-radius: 10px;
  background: rgba(58, 38, 18, .08);
  cursor: grab;
  touch-action: none;
}

html body .holo-crop__view:active { cursor: grabbing; }

html body .holo-crop__img {
  position: absolute;
  display: block;
  pointer-events: none;
  user-select: none;
}

/* 框线：纯装饰（拖拽由整格接管），压在图上但吃不到指针。 */
html body .holo-crop__frame {
  position: absolute;
  inset: 0;
  pointer-events: none;
  border: 2px solid rgba(255, 255, 255, .9);
  border-radius: 10px;
  box-shadow: 0 0 0 9999px rgba(0, 0, 0, .35);
}

html body .holo-crop__zoom {
  display: flex;
  align-items: center;
  gap: 8px;
  align-self: stretch;
}

html body .holo-crop__zoom > span {
  flex: 0 0 auto;
  font-size: 13px;
  color: var(--dsw-alias-label-secondary);
}

html body .holo-crop__zoom > input {
  flex: 1 1 auto;
  min-width: 0;
  cursor: pointer;
  accent-color: var(--dsw-alias-label-primary, #3A2C1A);
}

html body .holo-crop__zoom > output {
  flex: 0 0 46px;
  text-align: right;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
  font-family: ui-monospace, Consolas, monospace;
}

html body .holo-crop__actions {
  display: flex;
  gap: 8px;
  align-self: stretch;
  justify-content: flex-end;
}


`



    /** Artwork served by the host half from ./assets (route: /holo-theme/assets/).
        ASSET_BASE itself is declared above STYLE, which embeds one of its URLs. */
    const AVATAR_SRC = ASSET_BASE + 'avatar.jpg'
    const INTRO_SRC = ASSET_BASE + 'intro.jpg'
    const INTRO_AUDIO_SRC = ASSET_BASE + 'intro.mp3'
    const PEEK_SRC = ASSET_BASE + 'peek.png'
    const PEEK_VOICE_SRC = ASSET_BASE + 'peek-voice.wav'
    const LOGO_SRC = ASSET_BASE + 'logo.png'
    /** The folded note pad's badge: her, cut out, inside a wheat ring. */
    const PLANNER_SRC = ASSET_BASE + 'planner.png'
    /** 点记录板徽章时的应答（H182「ぬしの頼みならば喜んで」/「你开口，咱乐意。」）。 */
    const PLANNER_VOICE_SRC = ASSET_BASE + 'voice-H182.wav'
    /** 点右栏待机画面（Holo 立绘）时的应答：H013。 */
    const SCENE_VOICE_SRC = ASSET_BASE + 'voice-H013.wav'
    /** Click cue for the account page's 「查询用量」 button. H015 from the
     *  voice table: 「人の世では何事にも金がかかるからな」. */
    const USAGE_VOICE_SRC = ASSET_BASE + 'voice-H015.wav'
    /** The idle plate behind the right column. Six clips are staged in
        ./素材/动画 and served from there by the host half (route:
        /holo-theme/anime/), so replacing a file on disk is enough -- nothing is
        copied into ./assets. The settings page picks which one shows. */
    const ANIME_BASE = '/holo-theme/anime/'
    /** localStorage: the chosen clip's file name, extension dropped. */
    const SCENE_NAME_KEY = 'dsh-theme-holo.scene-name'
    /** Selector order. Each entry is exactly a file name in ./素材/动画. */
    const SCENE_NAMES = ['赫萝抱臂', '赫萝开心', '缪莉开心1', '缪莉开心2', '赫萝叉腰', '缪莉挥手']
    /** Shipped default: the clip the plate's geometry was tuned against. */
    const SCENE_NAME_DEFAULT = '赫萝开心'
    /* Not a clip: the sentinel that turns the plate off entirely. It is kept out
       of SCENE_NAMES on purpose -- that list is also the file-name source (see
       sceneSrcFor) and the mirror lookup, and a seventh entry there would build a
       URL for a .webm that does not exist. The selector offers SCENE_OPTIONS
       instead, and every consumer tests `=== SCENE_OFF` before touching the
       video. */
    const SCENE_OFF = '关闭动画'
    /** What the <select> renders: the six clips, then the off switch. */
    const SCENE_OPTIONS = SCENE_NAMES.concat([SCENE_OFF])
    /** Fired on `window` when the settings page switches the clip. */
    const SCENE_CHANGE_EVENT = 'dsh-theme-holo:scene-change'
    /* Two clips predate the split script that bakes the mirror into the file:
       they are stored facing the wrong way, so the CSS has to flip them. The
       four newer ones already carry the mirror (the cutter runs hflip on the
       left crop) and must NOT be flipped again. Keep this list in step with
       what is actually on disk -- a clip moved between the two conventions
       looks mirrored backwards. */
    const SCENE_CSS_MIRRORED = ['赫萝抱臂', '赫萝开心']
    /* The plate is a 608x1080 portrait crop laid out at 1:1. The slice is capped
       at this width (see place()) so the mask's fade band always lands on the
       artwork's own edge: a slice wider than the plate left the band sitting in
       the empty margin beside it, which is what made the edge read as a hard
       step instead of a fade. */
    const SCENE_PLATE_WIDTH = 608
    const sceneSrcFor = (name) => ANIME_BASE + encodeURIComponent(name) + '.webm'
    /* Hover preview: one still per clip, taken from the middle of the clip and
       downscaled to 304x540 so the browser holds it in memory cheaply. They live
       in ./assets rather than next to the webm files because they are build
       output -- regenerating them is a script, not an edit. */
    /** Stored name, falling back to the shipped default when absent or unknown. */
    function readSceneName() {
      try {
        const saved = localStorage.getItem(SCENE_NAME_KEY)
        if (saved === SCENE_OFF) return SCENE_OFF
        if (saved !== null && SCENE_NAMES.indexOf(saved) >= 0) return saved
      } catch (error) { /* storage may be unavailable in a headless harness */ }
      return SCENE_NAME_DEFAULT
    }

    /** Boot layers: paper + wolf silhouette, and her with the wolf cut out. */
    const WHEAT_TILE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='200' viewBox='0 0 160 200'%3E%3Cdefs%3E%3Cg id='s'%3E%3Cpath d='M0 0c-2-30-3-54-5-76' stroke='%23000' stroke-width='3.2' fill='none'/%3E%3Cg transform='translate(0 -78)'%3E%3Cg transform='rotate(-17)'%3E%3Cellipse rx='5' ry='11.5' cy='-10'/%3E%3Cellipse rx='5' ry='11.5' cy='-26'/%3E%3Cellipse rx='5' ry='11.5' cy='-42'/%3E%3C/g%3E%3Cg transform='rotate(17)'%3E%3Cellipse rx='5' ry='11.5' cy='-10'/%3E%3Cellipse rx='5' ry='11.5' cy='-26'/%3E%3Cellipse rx='5' ry='11.5' cy='-42'/%3E%3C/g%3E%3Cellipse rx='4.8' ry='11' cy='-58'/%3E%3C/g%3E%3C/g%3E%3C/defs%3E%3Cg fill='%23000'%3E%3Cg transform='translate(28 200) scale(1.05)'%3E%3Cuse href='%23s'/%3E%3C/g%3E%3Cg transform='translate(76 200) scale(.82)'%3E%3Cuse href='%23s'/%3E%3C/g%3E%3Cg transform='translate(122 200) scale(.95)'%3E%3Cuse href='%23s'/%3E%3C/g%3E%3Cg transform='translate(154 200) scale(.7)'%3E%3Cuse href='%23s'/%3E%3C/g%3E%3Cg transform='translate(2 200) scale(.74)'%3E%3Cuse href='%23s'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"


    async function createIntroScene(canvas, HOLO_SRC) {

// 画面与声音共用的时间点（秒）。改这里，两边同步变化。
const FPS = 30;
// capture-only tail: the shipped launch animation stays exactly 12 s,
// the extra seconds exist purely for footage in the trailer.
const CAPTURE_TAIL = (typeof location !== 'undefined' && location.hash.indexOf('videocap=tail') !== -1) ? 5.0 : 0;
const DURATION = 12 + CAPTURE_TAIL;

const CUES = {
  ignite: 0.8,            // 黑暗中，闭着的眼睑先透出红光
  open: [1.15, 1.95],     // 缓缓睁眼（先半睁，再完全睁开）
  blinks: CAPTURE_TAIL > 0 ? [2.45, 2.92, 12.5, 13.9, 15.2, 16.4] : [2.45, 2.92],   // 两次眨眼
  blinkDur: 0.2,
  glance: [3.25, 3.6],    // 视线移向左边——那里有什么东西
  pullback: [3.4, 6.1],   // 镜头在黑暗中后拉
  wolfRim: [3.75, 5.15],  // 狼影的轮廓从背脊到吻部被红光描出
  wolfEye: 4.85,          // 狼影的眼睛亮起
  howl: [5.2, 7.0],       // 狼嚎
  glanceBack: [5.7, 6.05],
  wink: 6.35,             // 赫萝眨一只眼（与原图一致）
  reveal: [6.55, 7.95],   // 光从双眸处炸开，照亮整张画
  settle: [6.55, 8.9],    // 镜头回到全景
  title: 7.9,             // DEEPSEEK 解码出现
  harness: 8.45,
  rein: [8.55, 9.25],     // 一根“缰绳”线拉出来
  boot: [9.05, 9.45, 9.85],
  progress: [9.9, 10.45],
  ready: 10.5,            // 就绪：眼中闪光、狼影眼睛一闪
  tagline: 10.75,
  fadeOut: [11.3 + CAPTURE_TAIL, 12 + CAPTURE_TAIL],    // 只淡出声音，画面停住
};

// 眨眼曲线：0=睁开，1=闭合；闭得快、睁得慢
function blink(t, t0, dur) {
  const u = (t - t0) / dur;
  if (u <= 0 || u >= 1) return 0;
  return u < 0.38 ? Math.sin((u / 0.38) * Math.PI / 2) : Math.cos(((u - 0.38) / 0.62) * Math.PI / 2) ** 2;
}

const BOOT_LINES = [
  { text: 'wolf.awaken()', ok: 'ok' },
  { text: "harness.bind('deepseek')", ok: 'ok' },
  { text: 'context', ok: 'ready' },
];


const C = CUES;
  const W = 1920, H = 1080;
const main = canvas;
const ctx = main.getContext('2d');
const mk = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// ───────── 工具 ─────────
const clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const lerp = (a, b, u) => a + (b - a) * u;
const smooth = (a, b, t) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); };
const ease = (u) => (u = clamp(u), u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const easeOut = (u) => 1 - Math.pow(1 - clamp(u), 3);
const bump = (t, t0, rise, fall) => t < t0 ? 0 : t < t0 + rise ? smooth(t0, t0 + rise, t) : 1 - smooth(t0 + rise, t0 + rise + fall, t);
const hash = (a, b = 0) => { let h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
// 平滑噪声（用于火光闪烁）
const vnoise = (x, s = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i, s), hash(i + 1, s), u); };

// ───────── 素材 ─────────
const img = new Image();
img.src = HOLO_SRC;
await img.decode();

// 狼影遮罩：原图中暗红色（与狼影同色）的像素
const wolfMask = mk(), wolfRim = mk(), wolfFill = mk();
{
  const raw = mk(), rc = raw.getContext('2d', { willReadFrequently: true });
  rc.drawImage(img, 0, 0);
  const d = rc.getImageData(0, 0, W, H), p = d.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4, r = p[i], g = p[i + 1], b = p[i + 2];
    const on = x < 1500 && r > 95 && r < 200 && g < 125 && b < 125 && r - g > 35 && Math.abs(g - b) < 32;
    p[i] = p[i + 1] = p[i + 2] = 255; p[i + 3] = on ? 255 : 0;
  }
  rc.putImageData(d, 0, 0);
  // 去掉 JPEG 噪点：模糊后再二值化
  const mc = wolfMask.getContext('2d', { willReadFrequently: true });
  mc.filter = 'blur(1.5px)'; mc.drawImage(raw, 0, 0); mc.filter = 'none';
  const m = mc.getImageData(0, 0, W, H), q = m.data;
  for (let i = 3; i < q.length; i += 4) q[i] = q[i] > 120 ? 255 : 0;
  mc.putImageData(m, 0, 0);

  const tint = (blur, color) => {
    const t = mk(), tc = t.getContext('2d');
    tc.filter = `blur(${blur}px)`; tc.drawImage(wolfMask, 0, 0); tc.filter = 'none';
    tc.globalCompositeOperation = 'source-in'; tc.fillStyle = color; tc.fillRect(0, 0, W, H);
    return t;
  };
  const rc2 = wolfRim.getContext('2d');
  rc2.globalCompositeOperation = 'lighter';
  rc2.drawImage(tint(18, 'rgb(150,10,18)'), 0, 0);
  rc2.drawImage(tint(5, 'rgb(255,60,36)'), 0, 0);
  rc2.drawImage(tint(1.2, 'rgb(255,150,90)'), 0, 0);
  rc2.globalCompositeOperation = 'destination-out';
  rc2.globalAlpha = .88; rc2.drawImage(wolfMask, 0, 0); rc2.globalAlpha = 1;
  // 狼影被赫萝挡住的那一侧，轮廓慢慢隐去
  const fade = rc2.createLinearGradient(1370, 0, 1490, 0);
  fade.addColorStop(0, 'rgba(0,0,0,0)'); fade.addColorStop(1, 'rgba(0,0,0,1)');
  rc2.fillStyle = fade; rc2.fillRect(1370, 0, W - 1370, H);

  const fc = wolfFill.getContext('2d');
  fc.drawImage(wolfMask, 0, 0);
  fc.globalCompositeOperation = 'source-in'; fc.fillStyle = 'rgb(34,6,8)'; fc.fillRect(0, 0, W, H);
  fc.globalCompositeOperation = 'destination-out'; fc.fillStyle = fade; fc.fillRect(1370, 0, W - 1370, H);
}

// 胶片颗粒
const grains = [0, 1, 2, 3].map((k) => {
  const g = mk(960, 540), gc = g.getContext('2d'), d = gc.createImageData(960, 540);
  for (let i = 0; i < d.data.length; i += 4) { const v = hash(i, k + 7) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  gc.putImageData(d, 0, 0); return g;
});

const eyeC = mk(), tmp = mk(), tmp2 = mk();
const ec = eyeC.getContext('2d'), tc = tmp.getContext('2d'), t2 = tmp2.getContext('2d');

// ───────── 场景几何（原图坐标）─────────
const EYE_L = { cx: 1534, cy: 555, w: 30, hu: 24, hl: 22, rot: -0.10, ix: 10, iy: 1, rx: 18.5, ry: 23 };
const EYE_R = { cx: 1655, cy: 536, w: 30, hu: 23, hl: 21, rot: -0.16, ix: 6, iy: 2, rx: 18, ry: 22 };
const EYES_MID = { x: 1595, y: 546 };
const WOLF_EYE = { cx: 1020, cy: 362.5, w: 38.4, hu: 22.4, hl: 19.2, rot: 0.35, ix: -7.2, iy: 0.8, rx: 6, ry: 21, wolf: true };
const MUZZLE = { x: 628, y: 432, dir: -2.78 };
const GLINT = { x: 1546, y: 546 };

// ───────── 镜头 ─────────
function camera(t) {
  const A = { z: 2.75, x: 1596, y: 548 }, B = { z: 1.2, x: 1010, y: 500 }, F = { z: 1, x: 960, y: 540 };
  let z, x, y;
  if (t < C.pullback[0]) { z = A.z + .15 * t / C.pullback[0]; x = A.x; y = A.y; }
  else if (t < C.settle[0]) {
    const u = ease((t - C.pullback[0]) / (C.pullback[1] - C.pullback[0]));
    z = Math.exp(lerp(Math.log(A.z + .15), Math.log(B.z), u)); x = lerp(A.x, B.x, u); y = lerp(A.y, B.y, u);
  } else if (t < C.settle[1]) {
    const u = ease((t - C.settle[0]) / (C.settle[1] - C.settle[0]));
    z = lerp(B.z, F.z, u); x = lerp(B.x, F.x, u); y = lerp(B.y, F.y, u);
  } else { z = F.z + .014 * (t - C.settle[1]) / (DURATION - C.settle[1]); x = F.x; y = F.y; }
  // 狼嚎时轻微震颤
  const sh = bump(t, C.howl[0], .25, 1.4) * 1.6;
  x += (vnoise(t * 22, 1) - .5) * sh; y += (vnoise(t * 22, 2) - .5) * sh;
  return { z, x, y };
}
const applyCam = (c, cam) => c.setTransform(cam.z, 0, 0, cam.z, W / 2 - cam.x * cam.z, H / 2 - cam.y * cam.z);
const toScreen = (cam, p) => ({ x: (p.x - cam.x) * cam.z + W / 2, y: (p.y - cam.y) * cam.z + H / 2 });

// ───────── 眼睛 ─────────
function almond(c, e, o) {
  const uy = lerp(-e.hu * .35, -e.hu * 1.36, o), ly = lerp(-e.hu * .3, e.hl * 1.32, o);
  c.beginPath();
  c.moveTo(-e.w, 0);
  c.bezierCurveTo(-e.w * .5, uy, e.w * .45, uy, e.w, -e.hu * .08);
  c.bezierCurveTo(e.w * .45, ly, -e.w * .5, ly, -e.w, 0);
  c.closePath();
}
function upperLid(c, e, o) {
  const uy = lerp(-e.hu * .35, -e.hu * 1.36, o);
  c.beginPath(); c.moveTo(-e.w * 1.05, .5); c.bezierCurveTo(-e.w * .5, uy, e.w * .45, uy, e.w * 1.05, -e.hu * .1);
}
// 狼眼专用：全侧视下前端收成内眼角、后端收成尖眼尾的楔形——
// 上眼睑从眼尾上升，到瞳孔前方（留出半个瞳孔宽）后，用一条缓弧、切线顺滑地
// 落到前端下缘（内眼角）；下眼睑从内眼角顺接，不切到虹膜/瞳孔，也不留尖角。
function wolfAlmond(c, e, o) {
  const top = lerp(-e.hu * .5, -e.hu * 1.0, o);
  const low = lerp(e.hl * .35, e.hl * 1.0, o);
  const startX = e.ix - 8;
  const startY = top * .95;
  const frontX = -e.w * .92;
  const frontY = low * .62;
  c.beginPath();
  c.moveTo(e.w, 0);
  c.bezierCurveTo(e.w * .5, top * .42, e.w * .12, top * .9, startX, startY);
  c.bezierCurveTo(startX - e.w * .2, startY - e.w * .011, frontX - e.w * .032, frontY - e.w * .105, frontX, frontY);
  c.bezierCurveTo(frontX + e.w * .06, low * 1.02, e.w * .45, low * .38, e.w, 0);
  c.closePath();
}
function wolfUpperLid(c, e, o) {
  const top = lerp(-e.hu * .5, -e.hu * 1.0, o);
  const low = lerp(e.hl * .35, e.hl * 1.0, o);
  const startX = e.ix - 8;
  const startY = top * .95;
  const frontX = -e.w * .92;
  const frontY = low * .62;
  c.beginPath();
  c.moveTo(e.w, 0);
  c.bezierCurveTo(e.w * .5, top * .42, e.w * .12, top * .9, startX, startY);
  c.bezierCurveTo(startX - e.w * .2, startY - e.w * .011, frontX - e.w * .032, frontY - e.w * .105, frontX, frontY);
}
function drawEye(c, e, o, I, gx, dil = 0) {
  if (I <= 0.001) return;
  c.save(); c.translate(e.cx, e.cy); c.rotate(e.rot);
  if (o > .02) {
    c.save(); (e.wolf ? wolfAlmond : almond)(c, e, o); c.clip();
    c.fillStyle = `rgba(255,50,35,${.09 * I})`; c.fillRect(-e.w * 1.2, -e.hu * 2, e.w * 2.4, e.hu * 4);
    const x = e.ix + gx, y = e.iy;
    const g = c.createRadialGradient(x, y + e.ry * .12, 0, x, y, e.ry);
    if (e.wolf) {
      g.addColorStop(0, `rgba(255,242,200,${I})`); g.addColorStop(.35, `rgba(255,196,110,${I})`);
      g.addColorStop(.62, `rgba(255,110,44,${I})`); g.addColorStop(.9, `rgba(170,18,6,${.9 * I})`);
      g.addColorStop(1, `rgba(80,0,0,0)`);
    } else {
      g.addColorStop(0, `rgba(255,150,110,${I})`); g.addColorStop(.3, `rgba(250,64,48,${I})`);
      g.addColorStop(.62, `rgba(224,22,32,${I})`); g.addColorStop(.9, `rgba(110,0,10,${.9 * I})`);
      g.addColorStop(1, `rgba(40,0,0,0)`);
    }
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y, e.rx, e.ry, 0, 0, Math.PI * 2); c.fill();
    if (!e.wolf) {
      c.strokeStyle = `rgba(255,170,110,${.35 * I})`; c.lineWidth = 1.6;
      c.beginPath(); c.ellipse(x, y + 1, e.rx * .62, e.ry * .62, 0, 0, Math.PI * 2); c.stroke();
    } else {
      // 狼眼：深色角膜缘 + 一圈暖金虹膜，让眼神更立体
      c.strokeStyle = `rgba(90,26,4,${.8 * I})`; c.lineWidth = 2.4;
      c.beginPath(); c.ellipse(x, y + 1, e.rx * .94, e.ry * .94, 0, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = `rgba(255,196,124,${.5 * I})`; c.lineWidth = 1.6;
      c.beginPath(); c.ellipse(x, y + 1, e.rx * .6, e.ry * .66, 0, 0, Math.PI * 2); c.stroke();
    }
    // 瞳孔：狼是圆瞳（侧视略成竖椭圆）；竖线竖瞳是猫/狐狸
    c.fillStyle = `rgba(22,0,0,${(e.wolf ? .95 : .88) * Math.min(1, I * 1.4)})`;
    c.beginPath();
    if (e.wolf) c.ellipse(x, y + 1, (9.6 + dil * 0.9) * .38, 9.6 + dil * 0.9, 0, 0, Math.PI * 2);
    else c.ellipse(x, y + 1, 3.4 + dil, 14, 0, 0, Math.PI * 2);
    c.fill();
    // 上眼睑投下的阴影
    const sg = c.createLinearGradient(0, -e.hu * 1.1, 0, -e.hu * .1);
    sg.addColorStop(0, `rgba(20,0,0,${.5 * I})`); sg.addColorStop(1, 'rgba(20,0,0,0)');
    c.fillStyle = sg; c.fillRect(-e.w * 1.2, -e.hu * 1.5, e.w * 2.4, e.hu * 1.4);
    if (!e.wolf) {
      c.fillStyle = `rgba(255,250,240,${.95 * I})`;
      c.beginPath(); c.arc(x + 2, y - 10, 3.3, 0, Math.PI * 2); c.fill();
      c.fillStyle = `rgba(255,220,200,${.6 * I})`;
      c.beginPath(); c.arc(x - 6, y + 12, 1.7, 0, Math.PI * 2); c.fill();
    } else {
      // 狼眼的高光：上方偏左一颗暖白亮点，眼神更「有神」
      c.fillStyle = `rgba(255,248,225,${.95 * I})`;
      c.beginPath(); c.arc(x - e.rx * .32, y - e.ry * .42, 3.0, 0, Math.PI * 2); c.fill();
      c.fillStyle = `rgba(255,205,140,${.55 * I})`;
      c.beginPath(); c.arc(x + e.rx * .28, y + e.ry * .35, 1.7, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }
  // 眼睑线：闭眼时像一道余烬
  (e.wolf ? wolfUpperLid : upperLid)(c, e, o);
  c.lineCap = 'round';
  c.strokeStyle = e.wolf ? `rgba(255,150,70,${(.35 + .55 * (1 - o)) * I})` : `rgba(255,64,44,${(.3 + .55 * (1 - o)) * I})`;
  c.lineWidth = e.wolf ? 2.9 : 2.8; c.stroke();
  c.restore();
}

function eyeState(t) {
  const ign = smooth(C.ignite, C.ignite + .6, t);
  const flick = .88 + .24 * vnoise(t * 9, 3) * (1 - smooth(C.open[1], C.open[1] + .6, t));
  const howlBoost = 1 + .22 * bump(t, C.howl[0], .3, 1.2);
  const I = ign * flick * howlBoost;
  let o = .5 * smooth(C.open[0], C.open[0] + .4, t) + .5 * smooth(C.open[1] - .3, C.open[1], t);
  for (const b of C.blinks) o *= 1 - blink(t, b, C.blinkDur);
  const wink = smooth(C.wink, C.wink + .11, t);
  const oL = o * (1 - .1 * bump(t, C.wink, .11, .5));
  const oR = o * (1 - wink);
  const gx = -9 * ease((t - C.glance[0]) / (C.glance[1] - C.glance[0])) + 9 * ease((t - C.glanceBack[0]) / (C.glanceBack[1] - C.glanceBack[0]));
  return { I, oL, oR, gx, dil: 1.4 * bump(t, C.howl[0], .4, 1.2) };
}

// ───────── 粒子 ─────────
const EMBERS = Array.from({ length: 70 }, (_, i) => ({ x: hash(i, 11) * W, y: hash(i, 12) * H, v: 30 + hash(i, 13) * 70,
  s: .8 + hash(i, 14) * 2.4, ph: hash(i, 15) * 6.28, f: .4 + hash(i, 16), a: .3 + .7 * hash(i, 17) }));
const MOTES = Array.from({ length: 110 }, (_, i) => ({ x: hash(i, 21) * W, y: hash(i, 22) * H, v: 8 + hash(i, 23) * 26,
  s: .8 + hash(i, 24) * 2.6, ph: hash(i, 25) * 6.28, f: .2 + hash(i, 26) * .6, a: .25 + .75 * hash(i, 27) }));
function particles(c, list, t, alpha, color, drift) {
  if (alpha <= .002) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  for (const p of list) {
    const y = ((p.y - p.v * t) % (H + 80) + H + 80) % (H + 80) - 40;
    const x = p.x + Math.sin(t * p.f + p.ph) * drift + t * 6;
    const tw = .55 + .45 * Math.sin(t * (2 + p.f * 3) + p.ph * 3);
    const a = alpha * p.a * tw;
    const g = c.createRadialGradient(x, y, 0, x, y, p.s * 4);
    g.addColorStop(0, color(a)); g.addColorStop(.25, color(a * .5)); g.addColorStop(1, color(0));
    c.fillStyle = g; c.fillRect(x - p.s * 4, y - p.s * 4, p.s * 8, p.s * 8);
  }
  c.restore();
}

// ───────── 标题 ─────────
const SCRAMBLE = '#%&$@01<>/\\ΛΞΣ▚▞░▒';
function title(c, t) {
  if (t < C.title) return;
  const X = 146;
  c.save();
  c.textBaseline = 'alphabetic';
  // DEEPSEEK：逐字解码
  c.font = '600 108px Bahnschrift';
  const word = 'DEEPSEEK', sp = 7;
  let x = X - 4;
  for (let i = 0; i < word.length; i++) {
    const tr = C.title + .065 * i, a = smooth(tr, tr + .12, t);
    const resolved = t > tr + .3;
    const ch = resolved ? word[i] : SCRAMBLE[Math.floor(hash(i, Math.floor(t * FPS)) * SCRAMBLE.length)];
    const wch = c.measureText(word[i]).width;
    if (a > 0) {
      c.globalAlpha = a * (resolved ? 1 : .55 + .45 * hash(i, Math.floor(t * FPS) + 99));
      c.fillStyle = resolved ? '#5a2425' : '#c4352c';
      const cw = c.measureText(ch).width;
      c.fillText(ch, x + (wch - cw) / 2, 770 + (1 - a) * 16);
    }
    x += wch + sp;
  }
  // HARNESS：字距收拢
  const u = smooth(C.harness, C.harness + .7, t);
  if (u > 0) {
    c.font = '300 40px Bahnschrift'; c.fillStyle = '#8f4c4c'; c.globalAlpha = u;
    let hx = X; const hs = lerp(52, 25.5, easeOut(u));
    for (const ch of 'HARNESS') { c.fillText(ch, hx, 826); hx += c.measureText(ch).width + hs; }
  }
  // 缰绳：一根线拉出来，线头是一颗红点
  const r = easeOut((t - C.rein[0]) / (C.rein[1] - C.rein[0]));
  const LEN = 476;
  if (t > C.rein[0]) {
    c.globalAlpha = 1;
    c.strokeStyle = 'rgba(143,76,76,.75)'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(X, 852); c.lineTo(X + LEN * r, 852); c.stroke();
    const pulse = .75 + .25 * Math.sin((t - C.rein[1]) * 4.2) * smooth(C.rein[1], C.rein[1] + .3, t);
    const glow = 1 + 1.8 * bump(t, C.ready, .06, .6);
    c.shadowColor = 'rgba(230,40,30,.9)'; c.shadowBlur = 14 * glow;
    c.fillStyle = `rgba(214,44,34,${pulse})`;
    c.beginPath(); c.arc(X + LEN * r, 852, 4.5, 0, Math.PI * 2); c.fill();
    c.shadowBlur = 0;
  }
  // 启动日志
  c.font = '19px Consolas';
  BOOT_LINES.forEach((ln, k) => {
    const t0 = C.boot[k]; if (t < t0) return;
    const y = 900 + k * 32, full = '› ' + ln.text;
    const n = Math.min(full.length, Math.floor((t - t0) * 48));
    c.globalAlpha = .9; c.fillStyle = '#8f4c4c';
    c.fillText(full.slice(0, n), X, y);
    const typed = n >= full.length, tEnd = t0 + full.length / 48;
    const active = !typed || (k === BOOT_LINES.length - 1 && t < C.ready);
    if (!typed || (active && k < BOOT_LINES.length - 1)) {
      if (Math.floor(t * 4) % 2 === 0 || !typed) { c.fillStyle = '#c4352c'; c.fillRect(X + c.measureText(full.slice(0, n)).width + 3, y - 15, 10, 18); }
    }
    if (k < BOOT_LINES.length - 1) {
      if (t > tEnd + .08) {
        const tw = c.measureText(full).width, okw = c.measureText(ln.ok).width;
        const dots = Math.max(0, Math.floor((LEN - tw - okw - 24) / c.measureText('·').width));
        const shown = Math.min(dots, Math.floor((t - tEnd - .08) * 160));
        c.fillStyle = 'rgba(143,76,76,.45)'; c.fillText(' ' + '·'.repeat(shown), X + tw, y);
        if (shown >= dots) { c.fillStyle = '#b3302a'; c.font = 'bold 19px Consolas'; c.fillText(ln.ok, X + LEN - okw, y); c.font = '19px Consolas'; }
      }
    } else if (typed) {
      const bx = X + 120, bw = 250, p = ease((t - C.progress[0]) / (C.progress[1] - C.progress[0]));
      c.strokeStyle = 'rgba(143,76,76,.6)'; c.lineWidth = 1; c.strokeRect(bx + .5, y - 13.5, bw, 13);
      const segs = 20, seg = (bw - 4) / segs;
      for (let s = 0; s < segs * p; s++) {
        c.fillStyle = s < Math.floor(segs * p) ? '#a63a33' : 'rgba(166,58,51,.5)';
        c.fillRect(bx + 3 + s * seg, y - 11, seg - 2, 9);
      }
      if (t > C.ready) {
        const okw = (c.font = 'bold 19px Consolas', c.measureText(ln.ok).width);
        c.globalAlpha = .9 * smooth(C.ready, C.ready + .1, t);
        c.fillStyle = '#c4352c'; c.fillText(ln.ok, X + LEN - okw, y);
      }
    }
  });
  // 标语已按要求移除（tagline 时间点保留，不影响其它节拍）
  c.restore();
}

function star(c, x, y, s, rot, a) {
  c.save(); c.translate(x, y); c.rotate(rot); c.globalCompositeOperation = 'lighter';
  const halo = c.createRadialGradient(0, 0, 0, 0, 0, s * 1.1);
  halo.addColorStop(0, `rgba(255,255,255,${a * .8})`); halo.addColorStop(.25, `rgba(255,200,180,${a * .25})`); halo.addColorStop(1, 'rgba(255,160,140,0)');
  c.fillStyle = halo; c.fillRect(-s * 1.2, -s * 1.2, s * 2.4, s * 2.4);
  c.fillStyle = `rgba(255,255,255,${a})`;
  for (let k = 0; k < 2; k++) {
    c.beginPath(); c.moveTo(0, -s); c.lineTo(s * .07, 0); c.lineTo(0, s); c.lineTo(-s * .07, 0); c.closePath(); c.fill();
    c.rotate(Math.PI / 2);
  }
  c.restore();
}

// ───────── 一帧 ─────────
function render(t) {
  t = Number.isFinite(t) ? Math.max(0, t) : 0
  const cam = camera(t), es = eyeState(t);
  const mid = toScreen(cam, EYES_MID);
  const rv = clamp((t - C.reveal[0]) / (C.reveal[1] - C.reveal[0]));
  const dark = t < C.reveal[1] + .1;   // 是否还需要画黑暗中的东西
  const eyeFade = 1 - smooth(C.reveal[0] + .1, C.reveal[0] + 1.2, t);

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);

  if (dark) {
    // 眸光映在脸上的一点微光
    const spill = .26 * es.I * Math.max(es.oL, es.oR * .8) * eyeFade;
    if (spill > .003) {
      tc.setTransform(1, 0, 0, 1, 0, 0); tc.globalCompositeOperation = 'source-over'; tc.clearRect(0, 0, W, H);
      applyCam(tc, cam); tc.drawImage(img, 0, 0); tc.setTransform(1, 0, 0, 1, 0, 0);
      tc.globalCompositeOperation = 'multiply'; tc.fillStyle = 'rgb(255,60,48)'; tc.fillRect(0, 0, W, H);
      tc.globalCompositeOperation = 'destination-in';
      const R = 150 * cam.z, g = tc.createRadialGradient(mid.x, mid.y + 10 * cam.z, 0, mid.x, mid.y + 10 * cam.z, R);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.5, 'rgba(0,0,0,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      tc.fillStyle = g; tc.fillRect(0, 0, W, H);
      tc.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = spill; ctx.drawImage(tmp, 0, 0); ctx.globalAlpha = 1;
    }

    // 狼影：红色轮廓从背脊一路描到吻部
    if (t > C.wolfRim[0]) {
      const front = lerp(1520, 520, easeOut((t - C.wolfRim[0]) / (C.wolfRim[1] - C.wolfRim[0])));
      const fl = .82 + .18 * vnoise(t * 7, 5) + .35 * bump(t, C.howl[0], .2, 1.3);
      t2.setTransform(1, 0, 0, 1, 0, 0); t2.globalCompositeOperation = 'source-over'; t2.clearRect(0, 0, W, H);
      t2.drawImage(wolfFill, 0, 0);
      t2.globalCompositeOperation = 'lighter'; t2.globalAlpha = clamp(fl); t2.drawImage(wolfRim, 0, 0);
      t2.globalAlpha = 1;
      // 描边的“火线”前沿更亮
      t2.globalCompositeOperation = 'source-over';
      const band = t2.createLinearGradient(front - 70, 0, front + 120, 0);
      band.addColorStop(0, 'rgba(0,0,0,0)'); band.addColorStop(.35, 'rgba(0,0,0,1)'); band.addColorStop(1, 'rgba(0,0,0,1)');
      t2.globalCompositeOperation = 'destination-in'; t2.fillStyle = band; t2.fillRect(0, 0, W, H);
      t2.globalCompositeOperation = 'source-over';
      applyCam(ctx, cam); ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(tmp2, 0, 0);
      const hot = 1 - smooth(C.wolfRim[1] - .1, C.wolfRim[1] + .3, t);
      if (hot > 0) {
        const hg = ctx.createRadialGradient(front, 300, 0, front, 300, 420);
        hg.addColorStop(0, `rgba(255,120,60,${.10 * hot})`); hg.addColorStop(1, 'rgba(255,60,30,0)');
        ctx.fillStyle = hg; ctx.fillRect(front - 420, -120, 840, 840);
      }
      // 狼嚎的声波
      ctx.lineCap = 'round';
      for (let k = 0; k < 6; k++) {
        const age = t - (C.howl[0] + k * .3); if (age <= 0 || age > 1.7) continue;
        const r = 40 + age * 300, a = Math.pow(1 - age / 1.7, 1.6) * .8 * (1 - rv);
        ctx.strokeStyle = `rgba(255,70,45,${a})`; ctx.lineWidth = 3.2 - age;
        ctx.shadowColor = 'rgba(255,40,30,.8)'; ctx.shadowBlur = 12 * cam.z;
        ctx.beginPath(); ctx.arc(MUZZLE.x, MUZZLE.y, r, MUZZLE.dir - .42, MUZZLE.dir + .42); ctx.stroke();
      }
      ctx.shadowBlur = 0;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over';
    }
  }

  // 揭幕：光从双眸处向外漫开
  if (t > C.reveal[0]) {
    const R = 2700 * Math.pow(ease(rv), 1.15), edge = 90 + 560 * rv;
    tc.setTransform(1, 0, 0, 1, 0, 0); tc.globalCompositeOperation = 'source-over'; tc.clearRect(0, 0, W, H);
    applyCam(tc, cam); tc.drawImage(img, 0, 0); tc.setTransform(1, 0, 0, 1, 0, 0);
    if (rv < 1) {
      tc.globalCompositeOperation = 'destination-in';
      const g = tc.createRadialGradient(mid.x, mid.y, 0, mid.x, mid.y, R + edge);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(R / (R + edge), 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      tc.fillStyle = g; tc.fillRect(0, 0, W, H);
      tc.globalCompositeOperation = 'source-over';
    }
    ctx.drawImage(tmp, 0, 0);
    if (rv < 1) {
      // 光的前沿：一圈暖金色
      ctx.globalCompositeOperation = 'screen';
      const r0 = Math.max(0, R - 60), g = ctx.createRadialGradient(mid.x, mid.y, r0, mid.x, mid.y, R + edge * 1.1);
      g.addColorStop(0, 'rgba(255,190,120,0)'); g.addColorStop(.55, `rgba(255,176,100,${.55 * (1 - rv)})`); g.addColorStop(1, 'rgba(255,120,60,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
    }
    // 闪光与曝光回落
    const flash = bump(t, C.reveal[0], .06, .7);
    const expo = .28 * Math.pow(rv, 2) * (1 - smooth(C.reveal[1] - .3, C.settle[1], t));
    ctx.globalCompositeOperation = 'screen';
    if (flash > 0) {
      const g = ctx.createRadialGradient(mid.x, mid.y, 0, mid.x, mid.y, 700);
      g.addColorStop(0, `rgba(255,240,220,${.85 * flash})`); g.addColorStop(.3, `rgba(255,170,110,${.35 * flash})`); g.addColorStop(1, 'rgba(255,120,60,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    if (expo > 0) { ctx.fillStyle = `rgba(255,214,170,${expo})`; ctx.fillRect(0, 0, W, H); }
    ctx.globalCompositeOperation = 'source-over';
  }

  // 双眸（以及狼影的眼睛），带辉光
  if (eyeFade > 0) {
    ec.setTransform(1, 0, 0, 1, 0, 0); ec.clearRect(0, 0, W, H);
    applyCam(ec, cam);
    drawEye(ec, EYE_L, es.oL, es.I, es.gx, es.dil);
    drawEye(ec, EYE_R, es.oR, es.I, es.gx, es.dil);
    const wI = smooth(C.wolfEye, C.wolfEye + .25, t) * (.85 + .15 * vnoise(t * 8, 9)) * (1 + .3 * bump(t, C.howl[0], .2, 1));
    const wO = smooth(C.wolfEye, C.wolfEye + .2, t) * (1 - blink(t, 6.05, .2));
    drawEye(ec, WOLF_EYE, wO, wI, 0);
    ec.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'lighter';
    const s = cam.z / 2.75 * .6 + .4;
    ctx.globalAlpha = eyeFade; ctx.drawImage(eyeC, 0, 0);
    ctx.filter = `blur(${7 * s}px)`; ctx.globalAlpha = .9 * eyeFade; ctx.drawImage(eyeC, 0, 0);
    ctx.filter = `blur(${26 * s}px)`; ctx.globalAlpha = .75 * eyeFade; ctx.drawImage(eyeC, 0, 0);
    ctx.filter = `blur(${70 * s}px)`; ctx.globalAlpha = .55 * eyeFade; ctx.drawImage(eyeC, 0, 0);
    ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }

  // 黑暗中飘起的火星，亮起来后是麦田的金色微尘
  particles(ctx, EMBERS, t, .8 * smooth(1.2, 2.6, t) * (1 - smooth(C.reveal[0], C.reveal[0] + .8, t)),
    (a) => `rgba(255,${80 + 40 * a | 0},40,${a})`, 30);
  particles(ctx, MOTES, t, .5 * smooth(C.reveal[0] + .3, C.reveal[1] + .6, t), (a) => `rgba(255,236,190,${a})`, 40);

  // 就绪：眼中一闪，狼影的眼睛也回应一下
  const rd = bump(t, C.ready, .1, 1.0);
  if (rd > 0) {
    const gp = toScreen(cam, GLINT);
    star(ctx, gp.x, gp.y, 64 * rd * cam.z, .3 + (t - C.ready) * 1.2, rd);
    const wp = toScreen(cam, { x: WOLF_EYE.cx, y: WOLF_EYE.cy });
    ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(wp.x, wp.y, 0, wp.x, wp.y, 60 * cam.z);
    g.addColorStop(0, `rgba(255,120,80,${.75 * rd})`); g.addColorStop(.2, `rgba(230,50,40,${.35 * rd})`); g.addColorStop(1, 'rgba(200,30,30,0)');
    ctx.fillStyle = g; ctx.fillRect(wp.x - 70, wp.y - 70, 140, 140);
    ctx.globalCompositeOperation = 'source-over';
  }

  title(ctx, t);

  // 暗角
  const lit = smooth(C.reveal[0], C.reveal[1], t);
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * 1.05);
  const vr = lerp(0, 60, lit) | 0, vgc = lerp(0, 18, lit) | 0, vb = lerp(0, 14, lit) | 0;
  vg.addColorStop(0, `rgba(${vr},${vgc},${vb},0)`); vg.addColorStop(1, `rgba(${vr},${vgc},${vb},${lerp(.85, .16, lit)})`);
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);

  // 颗粒
  const gi = ((Math.floor(t * FPS) % 4) + 4) % 4;
  ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .07;
  ctx.drawImage(grains[gi], (gi * 37) % 50 - 50, (gi * 53) % 50 - 50, W + 100, H + 100);
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .022 * (1 - lit);
  ctx.drawImage(grains[(gi + 1) % 4], 0, 0, W, H);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';

  // 开头从全黑淡入（颗粒也是）
  const fin = smooth(0, .5, t);
  if (fin < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - fin})`; ctx.fillRect(0, 0, W, H); }
}

      await document.fonts.load('600 108px Bahnschrift');
      await document.fonts.load('19px Consolas');
      await document.fonts.load('300 22px "Microsoft YaHei"');
      render(0);
      if (typeof window !== 'undefined' && location.hash.indexOf('videocap') !== -1) {
        window.__holoCapture = { seek: (t) => render(t), duration: DURATION };
      }
      return { seek: render, duration: DURATION };

    }

    /**
     * The boot scene: the intro reel from the source package, drawn live on a
     * canvas (same code as scene.html, no pre-rendered video). Any click or key
     * cuts it short; `#boot-hold` parks a frame for design review.
     */
    function createBoot(onFinish) {
      const captureMode = typeof location !== 'undefined' && location.hash.indexOf('videocap') !== -1
      const holdMode = typeof location !== 'undefined' && location.hash.indexOf('boot-hold') !== -1

      // Turned off from the plugin's own row page: no canvas, no audio, no
      // listener. Hand the screen straight back on the next frame so whatever
      // the caller offers on top of it still has somewhere to land.
      const SKIP_KEY = 'dsh-theme-holo.skip-boot'
      let skipBoot = false
      try { skipBoot = localStorage.getItem(SKIP_KEY) === '1' } catch (error) { skipBoot = false }
      if (skipBoot && !captureMode && !holdMode) {
        let disposed = false
        const timer = window.setTimeout(() => {
          if (disposed || typeof onFinish !== 'function') return
          try { onFinish() } catch (error) { /* an offer must never break boot */ }
        }, 0)
        return {
          dispose() {
            disposed = true
            window.clearTimeout(timer)
          },
        }
      }

      const reduced = typeof matchMedia === 'function'
        && matchMedia('(prefers-reduced-motion: reduce)').matches

      const root = document.createElement('div')
      root.id = 'holo-boot'
      root.setAttribute('aria-hidden', 'true')
      root.innerHTML = `
        <canvas class="boot-canvas" width="1920" height="1080"></canvas>
        <button class="boot-sound" type="button"></button>
        <button class="boot-skip" type="button">跳过动画</button>
      `
      const canvas = root.querySelector('.boot-canvas')
      const soundBtn = root.querySelector('.boot-sound')
      const skipBtn = root.querySelector('.boot-skip')

      // Optional score: default off, remembered per machine.
      const SOUND_KEY = 'dsh-theme-holo.intro-sound'
      let soundOn = false
      try { soundOn = localStorage.getItem(SOUND_KEY) === '1' } catch (error) { soundOn = false }

      const audio = document.createElement('audio')
      audio.src = INTRO_AUDIO_SRC
      audio.preload = 'auto'
      root.appendChild(audio)

      const paintSound = () => {
        soundBtn.dataset.on = soundOn ? '1' : '0'
        soundBtn.textContent = soundOn ? '\u266a \u97f3\u6548 \u5f00' : '\u266a \u97f3\u6548 \u5173'
      }
      paintSound()

      document.body.appendChild(root)

      let scene = null
      let raf = 0
      let start = 0
      let done = false
      let timer = 0
      let fallback = 0
      let lastStep = 0

      const finish = () => {
        if (done) return
        done = true
        cancelAnimationFrame(raf)
        window.clearInterval(fallback)
        fallback = 0
        audio.pause()
        root.classList.add('is-leaving')
        // Stop swallowing clicks the moment the reel is over: the fade takes
        // 620ms, and a pointer-events-free overlay cannot eat a real click.
        root.style.pointerEvents = 'none'
        window.setTimeout(() => root.remove(), 620)
        // Hand the screen back first, then let the caller offer something on top
        // of it — a dialog raised while the reel still covers the viewport is a
        // dialog nobody sees.
        if (typeof onFinish === 'function') window.setTimeout(() => {
          try { onFinish() } catch (error) { /* an offer must never break boot */ }
        }, 660)
      }

      // One clock step shared by rAF and the timer fallback. rAF alone can be
      // throttled or paused by the host (hidden/occluded window, background
      // throttling): the score would keep playing while the canvas stays on
      // frame 0 (pure black). The interval below keeps the reel moving then.
      const advance = () => {
        if (done || scene === null) return false
        const elapsed = (performance.now() - start) / 1000
        const t = Number.isFinite(elapsed) ? Math.max(0, elapsed) : 0
        try {
          scene.seek(Math.min(t, scene.duration - 0.001))
        } catch (error) {
          if (typeof window !== 'undefined') window.__holoIntroTickError = String(error && error.stack || error)
          finish()
          return false
        }
        if (t >= scene.duration) {
          finish()
          return false
        }
        lastStep = performance.now()
        return true
      }
      const tick = () => {
        if (!advance()) return
        raf = requestAnimationFrame(tick)
      }

      // `#boot-hold` parks the reel for design review; `#boot-hold=11.4` picks the second
      const holdMatch = typeof location !== 'undefined'
        ? /boot-hold(?:=([\d.]+))?/.exec(location.hash)
        : null
      const hold = holdMatch !== null
      const parsedHold = holdMatch !== null && holdMatch[1] !== undefined ? Number(holdMatch[1]) : 10.2
      const holdAt = Number.isFinite(parsedHold) ? Math.min(Math.max(parsedHold, 0), 11.9) : 10.2

      createIntroScene(canvas, INTRO_SRC).then((created) => {
        scene = created
        if (typeof location !== 'undefined' && location.hash.indexOf('videocap') !== -1) {
          return
        }
        if (done) return
        if (hold) {
          scene.seek(holdAt)
          return
        }
        if (reduced) {
          scene.seek(scene.duration - 0.2)
          timer = window.setTimeout(finish, 900)
          return
        }
        start = performance.now()
        lastStep = performance.now()
        raf = requestAnimationFrame(tick)
        // Fallback driver: only steps when rAF has not stepped for 150ms.
        fallback = window.setInterval(() => {
          if (done || scene === null) {
            window.clearInterval(fallback)
            fallback = 0
            return
          }
          if (performance.now() - lastStep > 150) advance()
        }, 100)
        if (soundOn) {
          audio.currentTime = 0
          audio.play().catch(() => {
            // autoplay policy: fall back to off, the switch is one click away
            soundOn = false
            paintSound()
          })
        }
      }).catch((error) => {
        // if the canvas path fails for any reason, hand the screen back at once
        if (typeof window !== 'undefined') window.__holoIntroError = String(error && error.stack || error)
        finish()
      })

      const skip = (event) => {
        const target = event.target
        // The score switch is the only control that must not end the reel.
        // The skip button used to be exempted here as well, which left it
        // depending on its own `click` listener alone: a shell that stops
        // propagation during the capture phase never delivers that click, so
        // the button looked dead while clicking anywhere else still skipped.
        // Routing the button through this same listener makes both paths end
        // the reel, and `finish` is idempotent.
        if (target instanceof Element && target.closest('.boot-sound') !== null) return
        finish()
      }
      if (!captureMode) {
        document.addEventListener('pointerdown', skip, true)
        document.addEventListener('keydown', skip, true)
      }

      skipBtn.addEventListener('pointerdown', (event) => event.stopPropagation())
      skipBtn.addEventListener('click', (event) => {
        event.preventDefault()
        event.stopPropagation()
        finish()
      })

      soundBtn.addEventListener('pointerdown', (event) => event.stopPropagation())
      soundBtn.addEventListener('click', (event) => {
        event.preventDefault()
        event.stopPropagation()
        soundOn = !soundOn
        paintSound()
        try { localStorage.setItem(SOUND_KEY, soundOn ? '1' : '0') } catch (error) { /* ignore */ }
        if (!soundOn) {
          audio.pause()
          return
        }
        // stay in sync with the reel: start where the picture is
        const offset = done || start === 0 ? 0 : (performance.now() - start) / 1000
        if (offset < (scene === null ? 12 : scene.duration)) audio.currentTime = Math.max(0, offset)
        audio.play().catch(() => {
          soundOn = false
          paintSound()
        })
      })

      return {
        dispose() {
          done = true
          cancelAnimationFrame(raf)
          window.clearInterval(fallback)
          fallback = 0
          window.clearTimeout(timer)
          audio.pause()
          document.removeEventListener('pointerdown', skip, true)
          document.removeEventListener('keydown', skip, true)
          root.remove()
        },
      }
    }

    /**
     * Tags the small role labels in the transcript ("思考", "读取", "运行命令",
     * "工具调用") so the stylesheet can tint them. The labels carry shared
     * hashed classes, so the only stable handle is their own text.
     */
    function createLogTags() {
      const KINDS = [
        ['思考', 'think'],
        ['读取', 'read'],
        ['图片', 'read'],
        ['搜索', 'read'],
        ['运行命令', 'run'],
        ['工具调用', 'tool'],
        ['写入', 'write'],
        ['编辑', 'write'],
      ]

      const classify = (text) => {
        for (const [prefix, kind] of KINDS) {
          if (text.startsWith(prefix)) return kind
        }
        return null
      }

      const scan = (root) => {
        // 角色标签由 TextShimmer 渲染成带 CSS-module `title` 类的 <span>。
        // DSH 0.2 的类名是 `_title_<hash>`；0.2.2-rc.2 起（含 0.3）是
        // `<hash>_title`。两种后缀/前缀都认，升级后标签分类不再失配。
        for (const el of root.querySelectorAll('span[class]')) {
          let titled = false
          for (const cls of el.classList) {
            if (cls.endsWith('_title') || cls.startsWith('_title_')) { titled = true; break }
          }
          if (!titled) continue
          if (el.dataset.holoKind) continue
          const text = (el.textContent || '').trim()
          if (text.length === 0 || text.length > 8) continue
          const kind = classify(text)
          if (kind !== null) el.dataset.holoKind = kind
        }
      }

      let timer = 0
      const sweep = () => {
        timer = 0
        scan(document)
      }
      const observer = new MutationObserver(() => {
        if (timer !== 0) return
        timer = window.setTimeout(sweep, 180)
      })
      observer.observe(document.body, { childList: true, subtree: true })
      scan(document)

      return {
        dispose() {
          observer.disconnect()
          window.clearTimeout(timer)
          for (const el of document.querySelectorAll('[data-holo-kind]')) delete el.dataset.holoKind
        },
      }
    }

    /**
     * The companion on the composer's edge.
     *
     * One state machine drives everything: a reveal amount (how much of her is
     * above the card), a lean, a step-aside shift and a transient nod. Behaviours
     * only write targets; the loop below eases towards them, so the character
     * never snaps.
     */
    /**
     * 浏览器半的构建锚点。改了 client.js 就换这一串。
     *
     * 为什么非要它：宿主给客户端模块发的是 `immutable`（一年）缓存头，靠 URL 里的
     * revision 换新。revision 没变、或者页面没刷新，浏览器跑的就还是旧字节——
     * 这时「现象还在」会被误判成「修了没用」，白折腾一轮。刷新后在 Console 查
     * `document.documentElement.dataset.holoClient`，先确认拿到的是新串。
     */
    const CLIENT_REV = '2026-12-18-rc3-compat'

    /* ── 轻量性能探针，默认关闭 ────────────────────────────────────────────
       在 Console 里跑 __holoPerf(true)（或把 localStorage 的
       'dsh-theme-holo.perf-log' 设成 '1' 再刷新），之后任何一次超过 8ms 的
       布局工作都会打一行 `[holo perf] <名字> <耗时>ms`。

       为什么留这个：窗口卡顿这类问题不给数据就只能猜，前一轮已经猜偏过一次
       （判据修对了、但触发链断了）。关着的时候开销只是一次函数调用 —— 开关
       状态缓存在 perfFlag 里，不会每次去读 localStorage。 */
    const PERF_LOG_KEY = 'dsh-theme-holo.perf-log'
    let perfFlag = null
    const perfOn = () => {
      if (perfFlag !== null) return perfFlag
      try { perfFlag = localStorage.getItem(PERF_LOG_KEY) === '1' } catch (error) { perfFlag = false }
      return perfFlag
    }
    if (typeof window !== 'undefined') {
      try { window.__holoPerf = (on) => { perfFlag = on === true } } catch (error) { /* ignore */ }
    }
    const perfWatch = (label, fn) => {
      if (!perfOn()) return fn()
      const t0 = performance.now()
      try {
        return fn()
      } finally {
        const dt = performance.now() - t0
        if (dt >= 8) {
          try { console.warn('[holo perf] ' + label + ' ' + dt.toFixed(1) + 'ms') } catch (error) { /* ignore */ }
        }
      }
    }

    function createPeeker(announce) {
      const reduced = typeof matchMedia === 'function'
        && matchMedia('(prefers-reduced-motion: reduce)').matches

      const root = document.createElement('div')
      root.id = 'holo-peek'
      root.setAttribute('role', 'presentation')

      const pic = document.createElement('img')
      pic.src = PEEK_SRC
      pic.alt = ''
      pic.draggable = false
      root.appendChild(pic)

      const thread = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      thread.id = 'holo-thread'
      const threadPath = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      thread.appendChild(threadPath)
      document.body.appendChild(thread)

      const fx = document.createElement('div')
      fx.id = 'holo-peek-fx'
      document.body.appendChild(fx)

      // fractions of the artwork height, i.e. how much of her shows
      const SLEEP = 0.18
      const REST = 0.32            // eyes only, no bread (was 0.40; 20% lower)
      const OPEN = 0.62            // hover: chin + bread
      const FULL = 0.58            // typing: a little closer, still under the text
      const SINK = 10              // how far she sits into the card edge

      // Where along the composer she sits, as a fraction of its width. This is
      // the centre of the artwork, not its left edge, so the same fraction
      // places her identically whatever size the artwork resolves to. She is
      // draggable left and right, but the fraction is clamped so the artwork
      // can never leave the composer's horizontal span.
      const PEEK_X_KEY = 'dsh-theme-holo.peek-x'
      const PEEK_X_DEFAULT = 0.72
      let peekXFrac = PEEK_X_DEFAULT
      try {
        const saved = Number.parseFloat(localStorage.getItem(PEEK_X_KEY) || '')
        if (Number.isFinite(saved) && saved > 0 && saved < 1) peekXFrac = saved
      } catch (error) { /* a locked storage just means the default stands */ }

      const clock = () => performance.now()

      let artH = 0
      let card = null
      let cardRect = null
      /** Last place() verdict: the composer card is genuinely on screen and the
       *  sidebar is not showing one of its panels. Gates both her visibility and
       *  the voice bubble (through peekBox.composerVisible). */
      let cardOn = false
      let geo = { left: 0, width: 0, edge: 0, top: 0, herLeft: 0, fracMin: 0, fracMax: 1 }
      /** Her on-screen box, published to whoever needs to anchor against her
       *  (the voice bubble). Local rather than module-level so createPeeker
       *  stays self-contained — the tests slice this function out and evaluate
       *  it on its own, and a free variable would break that. */
      const peekBox = { left: 0, top: 0, width: 0, height: 0, visible: false, composerVisible: false }
      let hovering = false
      let hoverSince = 0
      let appleDone = false
      let lastMove = clock()
      let lastRead = 0
      let nodUntil = 0
      let flinchUntil = 0
      let raf = 0
      let disposed = false

      // Her voice. One detached element for the whole lifetime of the peeker:
      // every click rewinds it to zero and plays again, so a rapid second click
      // restarts the line instead of stacking a second copy. The latch is read
      // at click time, not here, so the settings switch takes effect at once
      // without remounting the companion.
      const voice = document.createElement('audio')
      voice.src = PEEK_VOICE_SRC
      voice.preload = 'auto'

      // eased state
      let reveal = REST
      let leanX = 0
      let leanY = 0
      let tilt = 0
      let shift = 0
      let alpha = 1
      let threadOn = false

      /**
       * Is this card actually on screen right now?
       *
       * Measuring `getBoundingClientRect()` alone is not enough. The shell hides
       * things in four ways and only the first collapses the rect:
       *
       *   display:none                  -> rect collapses, measurable
       *   [hidden]                      -> display:none, measurable
       *   visibility:hidden             -> rect UNCHANGED, not measurable
       *   transform: translateX(-100vw) -> rect UNCHANGED, just off-viewport
       *
       * The last two are why she kept peeking through on pages that are not the
       * conversation: the composer was still mounted and still measured, it just
       * was not being looked at.
       *
       * Kept local rather than module-level: the tests slice createPeeker out of
       * the source and evaluate it alone, so a free variable would break them.
       */
      const cardOnScreen = (el, knownRect) => {
        if (el === null || el === undefined) return false
        // 已经量过的调用方（place()）把 rect 传进来，一帧就只读一次布局，
        // 而不是「函数内一次 + 调用方再一次」。
        let rect = knownRect === undefined ? null : knownRect
        if (rect === null) {
          try { rect = el.getBoundingClientRect() } catch (error) { return false }
        }
        if (rect === null) return false
        // Express "has area" through the edge coordinates rather than the
        // width/height fields: a zero-height box still has bottom === top, and
        // the tests' composer rect carries edges only.
        if (!(rect.width > 0) || !(rect.bottom > rect.top)) return false
        // Off-viewport check. An unknown viewport size (0) means "cannot tell",
        // so it does not reject here; the ancestor chain below still runs.
        const vw = window.innerWidth || 0
        const vh = window.innerHeight || 0
        if (vw > 0 && (rect.right <= 0 || rect.left >= vw)) return false
        if (vh > 0 && (rect.bottom <= 0 || rect.top >= vh)) return false
        // Ancestor chain: visibility inherits and display does not, so both are
        // walked. The loop tolerates undefined (test mocks stop at null/undefined).
        let node = el
        for (let i = 0; node !== null && node !== undefined && i < 40; i += 1) {
          let style = null
          try { style = getComputedStyle(node) } catch (error) { style = null }
          if (style !== null && (style.display === 'none' || style.visibility === 'hidden')) return false
          node = node.parentElement
        }
        return true
      }

      /**
       * Did the sidebar switch to one of its panels (plugins / skills / jobs ...)?
       *
       * The shell swaps the main column by panel id, so the conversation is no
       * longer the page on screen. The conversation itself is not a panel -- the
       * shell models it as `activePanelId === null` -- and it marks the selected
       * panel button with `aria-current="page"`. That attribute is therefore a
       * clean "we are not on the conversation" signal.
       *
       * Duplicated in createVoiceBubble on purpose (it also has to be reachable
       * from a sliced-out function); the integrity guard pins both copies to the
       * same selector so they cannot drift.
       */
      const sidePanelActive = () => {
        try { return document.querySelector('[aria-current="page"]') !== null } catch (error) { return false }
      }

      const findComposer = () => {
        // The shell paints this card with `background: linear-gradient(...)`,
        // and a background shorthand only sets background-image -- the
        // computed background-color stays rgba(0,0,0,0). Testing the colour
        // alone therefore never matched, findComposer() returned null and the
        // companion sat at display:none. Accept either kind of paint.
        const painted = (el) => {
          const style = getComputedStyle(el)
          if (style.backgroundColor !== 'rgba(0, 0, 0, 0)') return true
          const image = style.backgroundImage
          return typeof image === 'string' && image !== '' && image !== 'none'
        }
        // Preferred anchor: the shell tags the editable surface itself.
        const tagged = document.querySelector('[data-composer-input]')
        if (tagged !== null) {
          let el = tagged.parentElement
          for (let i = 0; i < 6 && el !== null; i += 1) {
            if (painted(el) && el.getBoundingClientRect().width > 320) return el
            el = el.parentElement
          }
        }
        const textbox = document.querySelector('[role="textbox"]')
        let el = textbox
        for (let i = 0; i < 6 && el !== null; i += 1) {
          el = el.parentElement
          if (el === null) break
          if (painted(el) && el.getBoundingClientRect().width > 320) return el
        }
        return null
      }

      /** The reach of the artwork's centre, in composer-width fractions, such
       *  that the artwork itself never pokes past either end of the composer. */
      const fracBounds = (width, rectWidth) => {
        if (!(rectWidth > 0)) return { min: 0.5, max: 0.5 }
        const half = Math.min(0.5, (width / 2) / rectWidth)
        return { min: half, max: 1 - half }
      }

      /** Current rendered height of her artwork, in px, for the bubble anchor. */
      const heightForBox = () => Math.max(1, artH * reveal + SINK)

      /** Publish her live on-screen box. Called from place(), paint() and
       *  onDragMove(), because all three move her: place() on layout changes,
       *  paint() on the eased lean/nod/squash, onDragMove() while the user is
       *  dragging. The voice bubble reads this every frame. */
      const syncPeekBox = () => {
        if (cardRect === null || artH <= 0 || !cardOn) {
          peekBox.visible = false
          peekBox.composerVisible = cardOn
          return
        }
        const h = heightForBox()
        // root.style.left already carries herLeft; shift is the eased offset
        // applied through transform, so it belongs in the box too.
        peekBox.left = geo.herLeft + shift
        peekBox.width = geo.width
        peekBox.height = h
        peekBox.top = cardRect.top - h + SINK
        peekBox.visible = true
        peekBox.composerVisible = true
      }

      const place = () => {
        const box = findComposer()
        if (box !== card) {
          card = box
        }
        if (card === null) {
          cardOn = false
          root.style.display = 'none'
          peekBox.visible = false
          peekBox.composerVisible = false
          return
        }
        // Two independent reasons she has to leave the screen (see the helpers
        // above): the composer card is not really visible, or the sidebar is
        // showing one of its panels instead of the conversation. Either one also
        // stops the voice bubble, because it reads composerVisible, not visible.
        let rect = null
        try { rect = card.getBoundingClientRect() } catch (error) { rect = null }
        if (rect === null || !cardOnScreen(card, rect) || sidePanelActive()) {
          cardOn = false
          root.style.display = 'none'
          peekBox.visible = false
          peekBox.composerVisible = false
          return
        }
        if (rect.width < 200) {
          cardOn = false
          root.style.display = 'none'
          peekBox.visible = false
          peekBox.composerVisible = false
          return
        }
        cardOn = true
        cardRect = rect
        const width = Math.min(196, Math.max(138, rect.width * 0.185))
        artH = width * (560 / 575)
        const bounds = fracBounds(width, rect.width)
        peekXFrac = Math.max(bounds.min, Math.min(bounds.max, peekXFrac))
        const herLeft = rect.left + rect.width * peekXFrac - width / 2
        geo = {
          left: rect.left,
          top: rect.top,
          width,
          edge: rect.top,
          herLeft,
          fracMin: bounds.min,
          fracMax: bounds.max,
        }
        root.style.display = 'block'
        root.style.width = `${width.toFixed(1)}px`
        root.style.left = `${herLeft.toFixed(1)}px`
        root.style.bottom = `${(window.innerHeight - rect.top - SINK).toFixed(1)}px`
        root.style.clipPath = `inset(0 0 ${SINK}px 0)`
        // Publish the box so the voice bubble can sit above her right shoulder.
        syncPeekBox()
      }

      /**
       * 只在结论变了的时候才重排。
       *
       * 面板观察器与兜底心跳都会高频问「现在该不该显示她」，而 place() 会连着写
       * 一串内联样式。结论没变就一次样式都不写 —— 这两条才敢高频跑，而不是像
       * 以前那样为了省一次 getBoundingClientRect 就整段早退。
       */
      const settle = () => {
        if (disposed) return
        const box = findComposer()
        // 卡片还是同一张、也还连着文档时，跳过祖先链那遍可见性判断（≤40 层
        // getComputedStyle）—— 只复核侧栏，一次 querySelector 就够。心跳与
        // aria-current 观察器都走这里，它们本该是便宜的。
        const sameCard = box !== null && box === card && box.isConnected
        const nextOn = sameCard
          ? !sidePanelActive()
          : (box !== null && cardOnScreen(box) && !sidePanelActive())
        if (box === card && nextOn === cardOn) return
        place()
      }

      const paint = () => {
        if (artH <= 0) return
        const height = Math.max(1, artH * reveal + SINK)
        root.style.height = `${height.toFixed(1)}px`
        root.style.transform = `translateX(${shift.toFixed(1)}px)`
        root.style.opacity = alpha.toFixed(2)
        // A fully faded character must not eat clicks meant for the dialog.
        root.style.pointerEvents = alpha < 0.05 ? 'none' : ''

        const nodding = clock() < nodUntil
        const flinching = clock() < flinchUntil
        const nodOffset = nodding ? 6 : 0
        const squash = flinching ? 0.9 : 1
        pic.style.transform =
          `translate(calc(-50% + ${leanX.toFixed(2)}px), ${(leanY + nodOffset).toFixed(2)}px) ` +
          `rotate(${tilt.toFixed(2)}deg) scale(1, ${squash})`

        // She just moved (height / shift / lean), so republish the box.
        syncPeekBox()
      }

      const drawThread = () => {
        if (!threadOn || cardRect === null || artH <= 0) {
          thread.classList.remove('is-on')
          return
        }
        const rect = root.getBoundingClientRect()
        if (rect.width <= 0) {
          thread.classList.remove('is-on')
          return
        }
        const sx = rect.left + rect.width * 0.34
        const sy = rect.top + rect.height * 0.62
        const ex = cardRect.left + cardRect.width * 0.7
        const ey = cardRect.top + 7
        const cx = (sx + ex) / 2 - 14
        const cy = (sy + ey) / 2 + 16
        threadPath.setAttribute('d', `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`)
        thread.classList.add('is-on')
      }

      const burst = () => {
        const x = geo.left + geo.width * 0.5
        const y = window.innerHeight - Number.parseFloat(root.style.bottom || '0')
        for (let i = 0; i < 6; i += 1) {
          const grain = document.createElement('div')
          grain.className = 'holo-grain'
          grain.style.left = `${(x + (Math.random() - 0.5) * 34).toFixed(0)}px`
          grain.style.top = `${(y - 6).toFixed(0)}px`
          grain.style.setProperty('--gx', `${((Math.random() - 0.5) * 28).toFixed(0)}px`)
          grain.style.setProperty('--gr', `${((Math.random() - 0.5) * 140).toFixed(0)}deg`)
          grain.style.animationDelay = `${(Math.random() * 0.16).toFixed(2)}s`
          fx.appendChild(grain)
          window.setTimeout(() => grain.remove(), 1700)
        }
      }

      const dropApple = () => {
        if (appleDone || artH <= 0) return
        appleDone = true
        const top = window.innerHeight - Number.parseFloat(root.style.bottom || '0') - artH * reveal
        const apple = document.createElement('div')
        apple.className = 'holo-apple'
        apple.style.left = `${(geo.left + geo.width * 0.62).toFixed(0)}px`
        apple.style.top = `${(top + 10).toFixed(0)}px`
        fx.appendChild(apple)
        window.setTimeout(() => {
          apple.remove()
          appleDone = false
          hoverSince = clock()
        }, 3600)
      }

      const read = () => {
        const t = clock()
        const textbox = document.querySelector('[role="textbox"]')
        // textContent 而不是 innerText：innerText 要先算出渲染后的文本，等于每
        // 110ms 轮询强制一次布局。这里只拿长度跟 420 这个粗阈值比，textContent 够。
        const text = textbox === null ? '' : (textbox.textContent || '').trim()
        const focused = textbox !== null && document.activeElement !== null
          && (document.activeElement === textbox || textbox.contains(document.activeElement))
        const busy = document.querySelector('[role="dialog"], [aria-modal="true"], [role="menu"], [role="listbox"]') !== null
        const stopButton = document.querySelector('button[aria-label*="\u505c\u6b62"]')
        const streaming = stopButton !== null && stopButton.getBoundingClientRect().width > 0
        const idle = (t - lastMove) / 1000
        const hour = new Date().getHours()
        const night = hour >= 23 || hour < 5
        const dozeAfter = night ? 75 : 170

        let target = REST
        let tx = 0
        let ty = 0
        let tt = 0
        let ta = 1
        let tshift = 0

        if (text.length > 420) {
          target = 0.10
          ta = 0.55
          tt = 1.8
        } else if (idle > dozeAfter) {
          target = SLEEP
          ty = 2
        } else if (focused && text.length > 0) {
          target = FULL
          tx = -2.5
          ty = -1.5
          tt = -0.9
        } else if (focused) {
          target = REST
          tx = -0.6
        } else if (streaming) {
          target = OPEN
          tx = -4
          tt = -1.4
        } else if (hovering) {
          target = OPEN
        }

        // shy: the pointer comes close without landing on her
        if (!hovering && !focused && geo.width > 0) {
          const px = lastPointer.x
          const py = lastPointer.y
          const cx = geo.left + geo.width / 2
          const cy = geo.edge - (artH * reveal) / 2
          const near = Math.hypot(px - cx, py - cy) < 96
          if (near) {
            ty += 5
            tt += 1
          }
        }

        if (busy) {
          tshift = Math.round(geo.width * 0.55)
          ta = 0
        }

        st.target = target
        st.tx = tx
        st.ty = ty
        st.tt = tt
        st.ta = ta
        st.tshift = tshift

        st.mood = text.length > 420 ? 'bored'
          : idle > dozeAfter ? 'doze'
            : focused && text.length > 0 ? 'typing'
              : streaming ? 'watch'
                : hovering ? 'hover' : 'rest'

        threadOn = !busy && focused && text.length > 0
        if (hovering && !appleDone && t - hoverSince > 5000) dropApple()
      }

      // eased copies that the loop lerps toward
      const st = { target: REST, tx: 0, ty: 0, tt: 0, ta: 1, tshift: 0, mood: 'rest' }
      const lastPointer = { x: -999, y: -999 }

      const loop = () => {
        if (disposed) return
        const t = clock()
        if (t - lastRead > 110) {
          lastRead = t
          read()
        }
        const k = reduced ? 1 : 0.14

        // she leans towards the pointer; asleep or sulking she barely stirs
        let leanFromPointerX = 0
        let leanFromPointerY = 0
        let leanFromPointerTilt = 0
        if (geo.width > 0 && lastPointer.x > -900) {
          const centreX = geo.herLeft + geo.width / 2
          const centreY = geo.edge - (artH * reveal) / 2
          const dx = lastPointer.x - centreX
          const dy = lastPointer.y - centreY
          const scale = st.mood === 'doze' || st.mood === 'bored' ? 0.2 : 1
          leanFromPointerX = Math.max(-10, Math.min(10, dx * 0.035)) * scale
          leanFromPointerY = Math.max(-3, Math.min(3, dy * 0.014)) * scale
          leanFromPointerTilt = Math.max(-2.2, Math.min(2.2, dx * 0.006)) * scale
        }

        const clampTo = (value, limit) => Math.max(-limit, Math.min(limit, value))

        reveal += (st.target - reveal) * k
        leanX += (clampTo(st.tx + leanFromPointerX, 9) - leanX) * (reduced ? 1 : 0.2)
        leanY += (clampTo(st.ty + leanFromPointerY, 4) - leanY) * (reduced ? 1 : 0.2)
        tilt += (clampTo(st.tt + leanFromPointerTilt, 2.4) - tilt) * (reduced ? 1 : 0.2)
        shift += (st.tshift - shift) * (reduced ? 1 : 0.2)
        alpha += (st.ta - alpha) * (reduced ? 1 : 0.2)
        paint()
        drawThread()
        raf = requestAnimationFrame(loop)
      }

      const onEnter = () => {
        hovering = true
        hoverSince = clock()
      }
      const onLeave = () => {
        hovering = false
        hoverSince = 0
        appleDone = false
      }
      const onClick = () => {
        // 拖动侧栏 / 输入框时，指针抬起的地方可能正好落在她身上，浏览器接着
        // 派发一次 click —— 那一下并不是「在按她」。pressedHere 由她自己的
        // pointerdown 置位，被任何别处的 pointerdown 清零（document 捕获阶段
        // 先于她的监听跑），所以只有真正按在她身上开始的点击才会走到下面。
        if (!pressedHere) return
        pressedHere = false
        // A drag that ends on her must not also fire the voice: the pointerup
        // that finishes a drag is followed by a click event.
        if (suppressClick) {
          suppressClick = false
          return
        }
        flinchUntil = clock() + 150
        burst()
        try {
          // 总开关优先：它关着时连单项开关都不看。
          if (!readVoiceOff() && localStorage.getItem(PEEK_VOICE_OFF_KEY) !== '1') {
            voice.pause()
            voice.currentTime = 0
            const started = voice.play()
            if (started !== undefined && typeof started.catch === 'function') started.catch(() => {})
            // Caption the line. Passed in rather than reached for directly, so
            // this function stays self-contained (the tests slice it out).
            if (typeof announce === 'function') announce('peeker')
          }
        } catch (error) { /* a blocked or not-yet-loaded clip must not break the click */ }
      }
      const onPointerMove = (event) => {
        lastPointer.x = event.clientX
        lastPointer.y = event.clientY
        lastMove = clock()
      }

      /** 任何一处按下都先取消「按在她身上」的记录；她自己的 onDown 会重新置位。 */
      const onAnyDown = () => { pressedHere = false }

      /* ---- dragging her along the composer --------------------------- */

      // She can be slid left and right; the fraction is clamped to the span of
      // the composer, so she can never be pushed out of view. Vertical travel is
      // ignored on purpose: the edge she hangs from belongs to the composer.
      const DRAG_SLOP = 4
      let drag = null
      let suppressClick = false
      /** 这一下点击是不是「按在她身上」开始的（见 onClick 的注释）。 */
      let pressedHere = false
      /** 换页后等她归位的那次 rAF（0 = 没有挂起的一次）。 */
      let seekRaf = 0

      const onDown = (event) => {
        if (event.button !== undefined && event.button !== 0) return
        // document 捕获阶段的 onAnyDown 已经先一步把它清零了，这里再置位。
        pressedHere = true
        drag = {
          pointerId: event.pointerId,
          startX: event.clientX,
          origin: peekXFrac,
          moved: false,
          rectWidth: geo.width > 0 ? (cardRect === null ? 0 : cardRect.width) : 0,
        }
        try { root.setPointerCapture(event.pointerId) } catch (error) { /* ignore */ }
      }

      const onDragMove = (event) => {
        if (drag === null || drag.pointerId !== event.pointerId) return
        const dx = event.clientX - drag.startX
        if (!drag.moved && Math.abs(dx) < DRAG_SLOP) return
        drag.moved = true
        root.classList.add('is-dragging')
        if (!(drag.rectWidth > 0)) return
        const next = drag.origin + dx / drag.rectWidth
        const min = Number.isFinite(geo.fracMin) ? geo.fracMin : 0
        const max = Number.isFinite(geo.fracMax) ? geo.fracMax : 1
        peekXFrac = Math.max(min, Math.min(max, next))
        if (cardRect !== null) {
          geo.herLeft = cardRect.left + cardRect.width * peekXFrac - geo.width / 2
          root.style.left = `${geo.herLeft.toFixed(1)}px`
          // Dragging moves her horizontally: keep the published box in step so
          // the voice bubble travels with her.
          syncPeekBox()
        }
      }

      const onDragUp = (event) => {
        if (drag === null || drag.pointerId !== event.pointerId) return
        const moved = drag.moved
        drag = null
        root.classList.remove('is-dragging')
        try { root.releasePointerCapture(event.pointerId) } catch (error) { /* ignore */ }
        if (!moved) return
        suppressClick = true
        try { localStorage.setItem(PEEK_X_KEY, peekXFrac.toFixed(4)) } catch (error) { /* ignore */ }
        place()
      }
      const onKey = (event) => {
        lastMove = clock()
        const target = event.target
        if (event.key !== 'Enter' || event.shiftKey) return
        if (target instanceof Element && target.closest('[role="textbox"]') !== null) nodUntil = clock() + 340
      }
      const onClickDoc = (event) => {
        const target = event.target
        if (target instanceof Element && target.closest('button[aria-label*="\u53d1\u9001"]') !== null) {
          nodUntil = clock() + 340
        }
      }

      place()
      // 换页后她留在旧位置：以前靠 0.9 秒的 setInterval 慢慢纠正，短会话里
      // 肉眼就是一整秒的错位。改成「找不到输入框时盯住 DOM」，输入框一出现
      // 就在下一帧归位。
      // ⚠ 回调第一句就早退（card !== null）：有输入框时它什么都不做，所以流式
      // 输出期间每帧的 mutation 只是一次布尔判断，不会退化成每帧扫描。
      // 「有输入框就早退」原本只管「等输入框出现」，漏了反向：宿主把会话换走时
      // composer 会被卸载，可 `card` 这个变量仍然指着那个旧元素（非 null），于是
      // 这个观察器永远早退，place() 再也不会重跑，她就留在屏上 —— 切到「积分」
      // 那类侧栏面板页时看到的就是这个。判据从「card 非 null」改成「card 还连着文档」。
      let seek = typeof MutationObserver === 'function'
        ? new MutationObserver(() => {
          if (disposed || seekRaf !== 0) return
          if (card !== null && card.isConnected) return
          seekRaf = requestAnimationFrame(() => {
            seekRaf = 0
            if (!disposed) place()
          })
        })
        : null
      if (seek !== null) {
        try { seek.observe(document.body, { childList: true, subtree: true }) } catch (error) { seek = null }
      }

      // 侧栏选中态一变就重算。宿主换主区时不一定会卸载 composer（有时只是把它
      // 藏起来 / 让位），单靠 childList 抓不到「节点没换、只是换了谁在前台」。
      // 只盯 aria-current 这一个属性，开销是每次切换一次回调。
      let panelWatch = typeof MutationObserver === 'function'
        ? new MutationObserver(() => { if (!disposed) settle() })
        : null
      if (panelWatch !== null) {
        try {
          panelWatch.observe(document.documentElement, {
            subtree: true,
            attributes: true,
            attributeFilter: ['aria-current'],
          })
        } catch (error) { panelWatch = null }
      }

      // 兜底心跳：上面两条都吃 DOM 事件，宿主若把整块区域换成 observer 抓不到的
      // 位置，这里再对一次账。放到 2 秒一次 —— 它每次都开 findComposer（一次
      // querySelector + ≤6 层 getComputedStyle），400ms 那档等于白白多出一串
      // 强制样式计算，而「兜底」本来不需要那么灵敏。
      const heartbeat = typeof setInterval === 'function'
        ? setInterval(() => { if (!disposed) settle() }, 2000)
        : 0

      // resize 与 scroll 都是洪流：拖窗口时每帧一跳，滚消息列表时更密。以前两者都
      // 直接绑 place() —— 而 place() 每次都要强制一次同步布局（祖先链 getComputedStyle
      // + getBoundingClientRect）再写 5 个内联样式，事件到达速度一旦超过处理速度就会
      // 积压成卡死。这里合并到「一帧一次」，与 5515 那套 schedule 同一个思路。
      // scroll 那条是捕获阶段，内层容器（消息列表）滚动同样会触发，比 resize 更日常。
      let placeRaf = 0
      const schedulePlace = () => {
        if (placeRaf !== 0) return
        if (typeof requestAnimationFrame !== 'function') { place(); return }
        placeRaf = requestAnimationFrame(() => { placeRaf = 0; if (!disposed) place() })
      }
      window.addEventListener('resize', schedulePlace)
      window.addEventListener('scroll', schedulePlace, true)
      document.addEventListener('pointermove', onPointerMove, true)
      document.addEventListener('keydown', onKey, true)
      document.addEventListener('click', onClickDoc, true)
      // 捕获阶段：这一条先于她自己的 pointerdown 跑，把「这一下不是按她」
      // 记录下来；只有她自己的 onDown 会把它重新置位。
      document.addEventListener('pointerdown', onAnyDown, true)
      root.addEventListener('pointerenter', onEnter)
      root.addEventListener('pointerleave', onLeave)
      root.addEventListener('click', onClick)
      root.addEventListener('pointerdown', onDown)
      root.addEventListener('pointermove', onDragMove)
      root.addEventListener('pointerup', onDragUp)
      root.addEventListener('pointercancel', onDragUp)
      raf = requestAnimationFrame(loop)

      return {
        root,
        peekBox,
        dispose() {
          peekBox.visible = false
          disposed = true
          cancelAnimationFrame(raf)
          if (seek !== null) { try { seek.disconnect() } catch (error) { /* ignore */ } }
          if (panelWatch !== null) { try { panelWatch.disconnect() } catch (error) { /* ignore */ } }
          if (heartbeat !== 0 && typeof clearInterval === 'function') clearInterval(heartbeat)
          if (seekRaf !== 0 && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(seekRaf)
          window.removeEventListener('resize', schedulePlace)
          window.removeEventListener('scroll', schedulePlace, true)
          if (placeRaf !== 0 && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(placeRaf)
          document.removeEventListener('pointermove', onPointerMove, true)
          document.removeEventListener('keydown', onKey, true)
          document.removeEventListener('click', onClickDoc, true)
          document.removeEventListener('pointerdown', onAnyDown, true)
          root.removeEventListener('pointerenter', onEnter)
          root.removeEventListener('pointerleave', onLeave)
          root.removeEventListener('click', onClick)
          root.removeEventListener('pointerdown', onDown)
          root.removeEventListener('pointermove', onDragMove)
          root.removeEventListener('pointerup', onDragUp)
          root.removeEventListener('pointercancel', onDragUp)
          try { voice.pause() } catch (error) { /* ignore */ }
          thread.remove()
          fx.remove()
          root.remove()
        },
      }
    }

    /**
     * The living profile card: her banner still, an avatar ring straddling the
     * edge, and the account label read off the row that summoned it.
     *
     * It is a plain absolutely-positioned box, never a `[role=dialog]`, so it
     * cannot steal focus or trap the pointer. The account menu it previews is
     * left completely untouched.
     */
    /** 账号那一行。中英两套 aria-label 都认 —— 宿主切语言时这一行不会消失。 */
    const ACCOUNT_ROW = '[aria-label="账号菜单"], [aria-label="Account menu"]'

    function createProfileCard() {
      const root = document.createElement('div')
      root.id = 'holo-profile-card'
      root.setAttribute('aria-hidden', 'true')
      Object.assign(root.style, {
        position: 'fixed',
        left: '10px',
        bottom: '74px',
        width: '272px',
        zIndex: '2147482998',
        borderRadius: '16px',
        overflow: 'hidden',
        pointerEvents: 'none',
        background: 'linear-gradient(180deg, #221A12 0%, #1B1510 100%)',
        boxShadow: '0 0 0 .5px rgba(243,227,199,.18), 0 22px 50px rgba(0,0,0,.6)',
        opacity: '0',
        transform: 'translateY(8px)',
        transition: 'opacity .18s ease, transform .18s ease',
      })

      const banner = document.createElement('div')
      Object.assign(banner.style, {
        position: 'relative',
        height: '153px',
        overflow: 'hidden',
        background: 'radial-gradient(120% 90% at 40% 20%, #3A2A19 0%, #20180F 70%)',
      })

      // A still of her, not the scene clip: the scene carries the source's
      // transparency checkerboard, which turns into obvious plaid at this scale.
      const portrait = document.createElement('img')
      portrait.src = INTRO_SRC
      portrait.alt = ''
      portrait.draggable = false
      Object.assign(portrait.style, {
        position: 'absolute',
        inset: '0',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: '86% 28%',
        transform: 'scale(1.7)',
        transformOrigin: '86% 28%',
        filter: 'saturate(.92) sepia(.08) brightness(.96) contrast(1.02)',
      })
      banner.appendChild(portrait)

      const shade = document.createElement('div')
      Object.assign(shade.style, {
        position: 'absolute',
        inset: '0',
        background: 'radial-gradient(120% 100% at 50% 30%, rgba(22,16,10,0) 38%, rgba(22,16,10,.5) 100%), linear-gradient(180deg, rgba(22,16,10,.1) 0%, rgba(34,26,18,.5) 72%, #1B1510 100%)',
      })
      banner.appendChild(shade)

      const avatar = document.createElement('img')
      avatar.src = AVATAR_SRC
      avatar.alt = ''
      // Positioned against the card (not the banner): the banner clips its own
      // picture with overflow:hidden, which would cut the bottom off this ring.
      // 115 = banner height 153 - 38, so the circle still straddles that edge.
      Object.assign(avatar.style, {
        position: 'absolute',
        left: '14px',
        top: '115px',
        width: '62px',
        height: '62px',
        borderRadius: '50%',
        objectFit: 'cover',
        zIndex: '2',
        boxShadow: '0 0 0 2.5px #1B1510, 0 0 0 3.5px rgba(243,227,199,.28), 0 10px 24px rgba(0,0,0,.5)',
      })

      const body = document.createElement('div')
      body.style.cssText = 'padding:28px 14px 12px'
      const name = document.createElement('div')
      name.style.cssText = 'font:600 13.5px/1.35 var(--dsw-font-family, "Microsoft YaHei", sans-serif);color:#F1E5D0'
      const sub = document.createElement('div')
      sub.textContent = '赫萝的苹果'
      sub.style.cssText = 'margin-top:2px;font:400 11px/1.4 var(--dsw-font-family, "Microsoft YaHei", sans-serif);color:#A38F70'
      body.appendChild(name)
      body.appendChild(sub)

      root.appendChild(banner)
      root.appendChild(body)
      root.appendChild(avatar)

      /**
       * 卡片的尺寸与位置**量自账号那一行**，不是写死的常量。
       *
       * 写死 272x153 / left 10 / bottom 74 的时候，在宽一点的窗口或英文界面下，
       * 卡片与账号按钮的左右缘、宽度、以及它与菜单之间的间距都对不上 —— 看起来
       * 像两件不相干的东西叠在一起。这里每次显示时现量：
       *   宽 = 行宽（不小于 208）／ 高 = 宽 * 9:16（封面比例）／ 底边 = 行顶 + gap。
       * 头像压住封面下沿 38px，跟着高度一起走。
       */
      const layout = (row, gap) => {
        if (row === null || row === undefined) return
        let at = null
        try { at = row.getBoundingClientRect() } catch (error) { return }
        if (at === null || at.width <= 0 || at.height <= 0) return
        const width = Math.max(208, Math.round(at.width))
        const bannerH = Math.round(width * 0.5625)
        const vh = window.innerHeight > 0 ? window.innerHeight : at.bottom
        root.style.left = Math.round(at.left) + 'px'
        root.style.width = width + 'px'
        root.style.bottom = Math.max(4, Math.round(vh - at.top + gap)) + 'px'
        banner.style.height = bannerH + 'px'
        avatar.style.top = (bannerH - 38) + 'px'
      }

      let visible = false
      return {
        enter(label, row, gap) {
          if (label) name.textContent = label
          layout(row, gap)
          if (visible) return
          visible = true
          root.style.opacity = '1'
          root.style.transform = 'translateY(0)'
        },
        leave() {
          if (!visible) return
          visible = false
          root.style.opacity = '0'
          root.style.transform = 'translateY(8px)'
        },
        dispose() {
          root.remove()
        },
        root,
      }
    }


    // ── whale-widget integration ─────────────────────────────────────────────
    // `dsh-whale-widget` keeps replaceable roles in `$DSH_HOME/whale-roles` and
    // sound groups in `$DSH_HOME/whale-audio`, both fronted by its own
    // same-origin routes. This half POSTs through the very API the widget's own
    // upload UI uses instead of writing those files behind its back, so id
    // allocation, index maintenance and validation stay the widget's business.
    //
    // Two entry points share one idempotent installer:
    //   - a one-shot offer after the boot reel on first run;
    //   - a button on the plugin's own row page (插件 → 已安装 → 赫萝主题), for
    //     anyone who dismissed the offer or installed the theme before the
    //     widget.
    const LINK_BASE = '/holo-theme/link/'
    const WHALE_ROLES_API = '/dsh-whale/roles.json'
    const WHALE_AUDIO_API = '/dsh-whale/audio.json'
    const LINK_ROLES = [
      { file: 'holo-clean.png', name: '赫萝' },
      { file: 'holo-Q-clean.png', name: '赫萝Q版' },
    ]
    const LINK_VOICE = { file: '赫萝语音.WAV', name: '赫萝震惊' }
    const LINK_PROMPT_KEY = 'dsh-theme-holo.whale-link-prompted'

    /** One JSON round-trip that treats a non-`{ok:true}` body as a failure. */
    async function linkJson(url, init) {
      const res = await fetch(url, init)
      const text = await res.text()
      let body = null
      try {
        body = JSON.parse(text)
      } catch (error) {
        body = null
      }
      if (body === null) throw new Error('返回内容不是 JSON（HTTP ' + res.status + '）')
      if (!res.ok || body.ok !== true) throw new Error(String(body.error || ('HTTP ' + res.status)))
      return body
    }

    /** Read one file from the host's `/holo-theme/link/` route as a data URL. */
    async function linkDataUrl(file, mime) {
      const res = await fetch(LINK_BASE + encodeURIComponent(file), { cache: 'no-store' })
      if (!res.ok) throw new Error('取不到 ' + file + '（HTTP ' + res.status + '）')
      const bytes = new Uint8Array(await res.arrayBuffer())
      let binary = ''
      for (let i = 0; i < bytes.length; i += 0x8000) {
        binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000))
      }
      return 'data:' + mime + ';base64,' + btoa(binary)
    }

    /**
     * What the widget currently holds. `present` stays false when the widget is
     * not installed at all: its routes do not exist, so the fetch rejects.
     */
    async function linkState() {
      const state = {
        present: false,
        missingRoles: [],
        missingVoice: false,
        missingGroup: false,
        installed: false,
      }
      let roles = null
      try {
        roles = await linkJson(WHALE_ROLES_API)
      } catch (error) {
        return state
      }
      state.present = true
      const names = (roles.roles || []).map((role) => String(role.name || ''))
      state.missingRoles = LINK_ROLES.filter((role) => !names.includes(role.name)).map((role) => role.name)
      let audio = null
      try {
        audio = await linkJson(WHALE_AUDIO_API)
      } catch (error) {
        audio = null
      }
      if (audio === null) {
        state.missingVoice = true
        state.missingGroup = true
      } else {
        const fragments = (audio.fragments || []).filter((item) => item.preset !== true)
        const groups = (audio.groups || []).filter((item) => item.preset !== true)
        state.missingVoice = !fragments.some((item) => String(item.name || '') === LINK_VOICE.name)
        state.missingGroup = !groups.some((item) => String(item.name || '') === LINK_VOICE.name)
      }
      state.installed = state.missingRoles.length === 0 && !state.missingVoice && !state.missingGroup
      return state
    }

    /** Add whatever is missing; never touches anything already there. */
    async function linkInstall(report) {
      const say = (text) => {
        if (typeof report === 'function') report(text)
      }
      const state = await linkState()
      if (!state.present) throw new Error('没有检测到小鲸鱼挂件（dsh-whale-widget）')
      const added = []
      for (const role of LINK_ROLES) {
        if (!state.missingRoles.includes(role.name)) continue
        say('正在添加角色「' + role.name + '」…')
        const image = await linkDataUrl(role.file, 'image/png')
        await linkJson(WHALE_ROLES_API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: role.name, image, format: 'png' }),
        })
        added.push('角色「' + role.name + '」')
      }
      if (state.missingVoice || state.missingGroup) {
        let fragmentId = null
        if (state.missingVoice) {
          say('正在添加语音「' + LINK_VOICE.name + '」…')
          const audio = await linkDataUrl(LINK_VOICE.file, 'audio/wav')
          const uploaded = await linkJson(WHALE_AUDIO_API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'upload-fragment', name: LINK_VOICE.name, audio }),
          })
          fragmentId = uploaded.id
          added.push('语音片段「' + LINK_VOICE.name + '」')
        } else {
          const audio = await linkJson(WHALE_AUDIO_API)
          const hit = (audio.fragments || []).find((item) =>
            item.preset !== true && String(item.name || '') === LINK_VOICE.name)
          fragmentId = hit === undefined ? null : hit.id
        }
        if (state.missingGroup && fragmentId !== null) {
          say('正在创建音效组「' + LINK_VOICE.name + '」…')
          await linkJson(WHALE_AUDIO_API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'save-group', name: LINK_VOICE.name, press: fragmentId, release: '' }),
          })
          added.push('音效组「' + LINK_VOICE.name + '」')
        }
      }
      return added
    }

    /** Parchment dialog, inline-styled so it survives a dark scheme too. */
    function createLinkDialog() {
      const FONT = '"Microsoft YaHei",system-ui,sans-serif'
      const overlay = document.createElement('div')
      overlay.className = 'holo-link-overlay'
      overlay.setAttribute('role', 'dialog')
      overlay.setAttribute('aria-modal', 'true')
      overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:flex;'
        + 'align-items:center;justify-content:center;padding:24px;background:rgba(42,27,14,.38)'

      const panel = document.createElement('div')
      panel.style.cssText = 'width:min(430px,100%);box-sizing:border-box;padding:22px 22px 16px;'
        + 'border-radius:14px;background:#FBF7EF;color:#33291C;border:1px solid #C9B893;'
        + 'box-shadow:0 18px 48px rgba(42,27,14,.32);font:400 14px/1.65 ' + FONT

      const title = document.createElement('div')
      title.textContent = '赫萝 × 小鲸鱼挂件'
      title.style.cssText = 'font:600 16px/1.4 ' + FONT + ';letter-spacing:.02em;color:#33291C'

      const body = document.createElement('p')
      body.textContent = '检测到「小鲸鱼挂件」。可以把赫萝装进去：两个可替换角色（赫萝、赫萝Q版）'
        + '和一条语音（赫萝震惊）。'
      body.style.cssText = 'margin:10px 0 0;color:#4A3823'

      const note = document.createElement('p')
      note.textContent = '只添加缺少的部分，不会动你已有的角色和音效。'
      note.style.cssText = 'margin:8px 0 0;color:#A5947C;font-size:12px'

      const actions = document.createElement('div')
      actions.style.cssText = 'display:flex;gap:10px;justify-content:flex-end;margin-top:18px'

      const makeButton = (label, primary) => {
        const el = document.createElement('button')
        el.type = 'button'
        el.textContent = label
        el.style.cssText = 'cursor:pointer;border-radius:9px;padding:7px 15px;'
          + 'font:500 13px/1.2 ' + FONT + ';'
          + (primary
            ? 'border:1px solid #3A2C1A;background:#3A2C1A;color:#FFFCF5;'
            : 'border:1px solid #C9B893;background:#FFFCF5;color:#4A3823;')
        return el
      }

      const close = () => {
        overlay.remove()
      }

      const setActions = (nodes) => {
        actions.replaceChildren(...nodes)
      }

      const decline = makeButton('暂不安装', false)
      decline.addEventListener('click', close)
      const accept = makeButton('立即安装', true)
      accept.addEventListener('click', () => {
        setActions([])
        body.textContent = '正在安装…'
        note.textContent = '请稍候，完成后这里会显示结果。'
        linkInstall((text) => {
          body.textContent = text
        }).then((added) => {
          body.textContent = added.length === 0
            ? '联动内容已经是最新的了。'
            : '安装完成：' + added.join('、') + '。'
          note.textContent = '随时可以在「插件 → 已安装 → 赫萝主题」里重新运行。'
          const done = makeButton('完成', true)
          done.addEventListener('click', close)
          setActions([done])
        }).catch((error) => {
          body.textContent = '安装失败：' + String((error && error.message) || error)
          note.textContent = '可以稍后从「插件 → 已安装 → 赫萝主题」重试。'
          const later = makeButton('关闭', false)
          later.addEventListener('click', close)
          setActions([later])
        })
      })
      setActions([decline, accept])

      panel.append(title, body, note, actions)
      overlay.appendChild(panel)
      return {
        root: overlay,
        dispose() {
          overlay.remove()
        },
      }
    }

    /** Show the first-install offer at most once per machine. */
    async function maybeOfferLink() {
      let asked = false
      try {
        asked = localStorage.getItem(LINK_PROMPT_KEY) === '1'
      } catch (error) {
        asked = false
      }
      if (asked) return null
      const state = await linkState()
      if (!state.present || state.installed) return null
      try {
        localStorage.setItem(LINK_PROMPT_KEY, '1')
      } catch (error) { /* private mode: ask again next launch, harmless */ }
      const dialog = createLinkDialog()
      document.body.appendChild(dialog.root)
      return dialog
    }

    /**
     * The plugin-row settings page. Needs the shell's React; when it is absent
     * (headless harness) the row simply has no page and the offer still works.
     */
    /** The theme service, captured once the host exposes it (see `apply`). */
    let themeService = null

    /** localStorage latch: `1` switches the peeking companion off. */
    const PEEK_OFF_KEY = 'dsh-theme-holo.peek-off'
    /** localStorage latch: `1` mutes her voice. Absent means sound is on. */
    const PEEK_VOICE_OFF_KEY = 'dsh-theme-holo.peek-voice-off'

    /**
     * 字幕气泡的总开关。`1` = 关闭。
     *
     * 与 PEEK_VOICE_OFF_KEY 是两件事：那一个管**声音**（点她不出声），
     * 这一个管**视觉**（AV 场景里的台词、点她时的应答、点便笺/鲸鱼时的字幕）——
     * 声音照旧，只是屏幕上不再浮那一行。
     */
    const BUBBLE_OFF_KEY = 'dsh-theme-holo.bubble-off'
    /** 面板改了开关就喊一声；气泡自己听着，正在显示的那条立刻收。 */
    const BUBBLE_CHANGE_EVENT = 'dsh-theme-holo:bubble-change'

    /** 读一次字幕开关（缺 / 坏一律当「开」，与默认值一致）。 */
    function readBubbleOff() {
      try { return localStorage.getItem(BUBBLE_OFF_KEY) === '1' } catch (error) { return false }
    }

    /**
     * **全部语音**的总开关。`1` = 全静音。
     *
     * 插件自己会出声的地方有三处：点探头（peeker）、点便笺徽章（planner）、
     * 点待机画面里的她（scene）。原先只有探头那一处有单项开关（PEEK_VOICE_OFF_KEY），
     * 另外两处没有 —— 这个总开关在三个播放点前面统一挡一道。
     *
     * 层级：**总开关优先于单项开关**。总开关关着时，单项开关置不置位都不出声；
     * 总开关开着时，各项仍按自己的开关走。
     *
     * 已知边界：只作用于**后续**播放。点下去之后 0.9~3.6 秒的那一声会播完 ——
     * 三个播放器各自活在自己的闭包里，要「立刻掐断」得给它们各加一条事件监听，
     * 这一版没做。
     */
    const VOICE_OFF_KEY = 'dsh-theme-holo.voice-off'

    /** 读一次语音总开关（缺 / 坏一律当「开」）。 */
    function readVoiceOff() {
      try { return localStorage.getItem(VOICE_OFF_KEY) === '1' } catch (error) { return false }
    }

    /**
     * localStorage latch: `1` once the first-run light default has run.
     *
     * The host's appearance preference ships as "system", so a machine whose OS
     * is in dark mode lands on the dark GUI — and this theme's 「星夜麦田」
     * palette with it — on the very first load, which reads as "installing the
     * plugin switched me to night mode". New installs therefore start light
     * once. The switch in the settings card is the only thing allowed to turn
     * dark back on, and this latch keeps that first run from ever fighting a
     * choice made later.
     */
    const DARK_DEFAULTED_KEY = 'dsh-theme-holo.dark-defaulted'

    /**
     * First run only: put the host back on its light appearance when it
     * resolved to dark. The preference is written through the theme service so
     * it survives a reload; a shell without that service has nothing persistent
     * to write, so the body attribute is cleared for this session instead.
     */
    const applyFirstRunLight = () => {
      if (typeof document === 'undefined' || !document.body) return
      try {
        if (localStorage.getItem(DARK_DEFAULTED_KEY) === '1') return
      } catch (error) { return }
      let isDark = false
      try { isDark = document.body.hasAttribute('data-ds-dark-theme') } catch (error) { isDark = false }
      if (!isDark) {
        // Already light: nothing to correct, just stop looking.
        try { localStorage.setItem(DARK_DEFAULTED_KEY, '1') } catch (error) { /* ignore */ }
        return
      }
      let done = false
      try {
        if (themeService && typeof themeService.setTheme === 'function') {
          themeService.setTheme('light')
          done = true
        } else {
          document.body.removeAttribute('data-ds-dark-theme')
          done = true
        }
      } catch (error) { done = false }
      if (done) {
        try { localStorage.setItem(DARK_DEFAULTED_KEY, '1') } catch (error) { /* ignore */ }
      }
    }

    /* ---- the floating wordmark ------------------------------------------ */
    // The mark is its own fixed layer over the GUI, not a child of the
    // conversation header: the header's flex box, its container units and its
    // overflow rules all belong to the host, and this plugin has no way to
    // verify how they behave on a machine it cannot drive. A layer of its own
    // sidesteps all of that.
    //
    // Placement is stored as fractions of the viewport rather than pixels, so
    // the mark keeps its corner and its proportion through any resize or
    // maximise with no resize handler at all — the fractions are re-resolved by
    // the layout engine every frame. Idle the layer is inert
    // (pointer-events: none), so it can never swallow a click meant for the GUI
    // underneath; it accepts input only while the settings page has the edit
    // mode on.
    const LOGO_PLACE_KEY = 'dsh-theme-holo.logo-place'
    /** Source artwork aspect ratio: assets/logo.png is 591 x 125. */
    const LOGO_ASPECT = 591 / 125
    /** The shipped default below was measured on this viewport: 2560 x 1440
     *  maximised at 125% display scaling leaves 2048 x 1152 CSS pixels. */
    const LOGO_REF = { w: 2048, h: 1152 }
    /** Shipped default: the placement the mark is actually parked at, read back
     *  out of the app's own storage record instead of guessed. On the reference
     *  viewport that is (867.2, 33.66) with a 75px-tall mark, i.e. 0.4234375 /
     *  0.0292195 / 0.1731445 of the viewport. Kept as raw fractions so the
     *  default needs no reference window to be exact. Change these three numbers
     *  to move the shipped default; 「恢复默认位置」 returns to them. */
    const LOGO_DEFAULT = {
      xPct: 0.4234375,
      yPct: 0.029219507595191253,
      wPct: 0.17314453125,
    }
    /** Width as a fraction of the viewport. At the 2048px-wide reference window
     *  this spans a rendered height of roughly 22px to 238px; the low end keeps
     *  the mark legible, the high end stops a stray drag from filling the
     *  window. */
    const LOGO_W_RANGE = [0.05, 0.55]
    /** Opacity of the mark, and the range the settings slider may reach. Half is
     *  the shipped value: the mark floats over the GUI, so it stays translucent
     *  enough for whatever it covers to stay readable. The floor is well above
     *  zero — an almost invisible mark is one nobody can find again. */
    const LOGO_ALPHA_DEFAULT = 0.5
    const LOGO_ALPHA_RANGE = [0.1, 1]

    const logoState = {
      xPct: LOGO_DEFAULT.xPct,
      yPct: LOGO_DEFAULT.yPct,
      wPct: LOGO_DEFAULT.wPct,
      alpha: LOGO_ALPHA_DEFAULT,
      hidden: false,
      edit: false,
      loaded: false,
    }
    /** The layer paints from this state and the settings card writes it. */
    const logoWatchers = new Set()

    const viewportSize = () => {
      const w = typeof window === 'undefined' ? 0 : Number(window.innerWidth)
      const h = typeof window === 'undefined' ? 0 : Number(window.innerHeight)
      return {
        w: Number.isFinite(w) && w > 0 ? w : 0,
        h: Number.isFinite(h) && h > 0 ? h : 0,
      }
    }

    const clampLogoWidth = (value) => {
      const pct = Number(value)
      if (!Number.isFinite(pct)) return LOGO_DEFAULT.wPct
      return Math.min(Math.max(pct, LOGO_W_RANGE[0]), LOGO_W_RANGE[1])
    }

    const clampLogoAlpha = (value) => {
      const num = Number(value)
      if (!Number.isFinite(num)) return LOGO_ALPHA_DEFAULT
      return Math.min(Math.max(num, LOGO_ALPHA_RANGE[0]), LOGO_ALPHA_RANGE[1])
    }

    /** Rendered height of the mark as a fraction of the viewport, derived from
     *  its width. Only used to keep the whole mark inside the window. */
    const logoHeightPct = (wPct) => {
      const size = viewportSize()
      if (size.w === 0 || size.h === 0) return 0
      return (wPct * size.w / LOGO_ASPECT) / size.h
    }

    const clampLogoX = (value, wPct) => {
      const pct = Number(value)
      if (!Number.isFinite(pct)) return LOGO_DEFAULT.xPct
      return Math.min(Math.max(pct, 0), Math.max(0, 1 - wPct))
    }

    const clampLogoY = (value, wPct) => {
      const pct = Number(value)
      if (!Number.isFinite(pct)) return LOGO_DEFAULT.yPct
      return Math.min(Math.max(pct, 0), Math.max(0, 1 - logoHeightPct(wPct)))
    }

    /** The stored placement resolved to CSS pixels, for the settings readout. */
    const logoMetrics = () => {
      const size = viewportSize()
      const width = logoState.wPct * size.w
      return {
        left: Math.round(logoState.xPct * size.w),
        top: Math.round(logoState.yPct * size.h),
        width: Math.round(width),
        height: Math.round(width / LOGO_ASPECT),
      }
    }

    const loadLogoPlace = () => {
      if (logoState.loaded) return
      logoState.loaded = true
      let raw = null
      try { raw = localStorage.getItem(LOGO_PLACE_KEY) } catch (error) { raw = null }
      if (raw === null) return
      let parsed = null
      try { parsed = JSON.parse(raw) } catch (error) { return }
      if (parsed === null || typeof parsed !== 'object') return
      const wPct = clampLogoWidth(parsed.wPct)
      logoState.wPct = wPct
      logoState.xPct = clampLogoX(parsed.xPct, wPct)
      logoState.yPct = clampLogoY(parsed.yPct, wPct)
      logoState.alpha = clampLogoAlpha(parsed.alpha)
      logoState.hidden = parsed.hidden === true
    }

    const saveLogoPlace = () => {
      try {
        localStorage.setItem(LOGO_PLACE_KEY, JSON.stringify({
          xPct: logoState.xPct,
          yPct: logoState.yPct,
          wPct: logoState.wPct,
          alpha: logoState.alpha,
          hidden: logoState.hidden,
        }))
      } catch (error) { /* private mode: the placement lasts the session */ }
    }

    const notifyLogo = () => {
      for (const watcher of logoWatchers) {
        try { watcher() } catch (error) { /* a dead subscriber must not stop the rest */ }
      }
    }

    const setLogoEdit = (on) => {
      loadLogoPlace()
      const next = on === true
      if (logoState.edit === next) return
      logoState.edit = next
      if (!logoState.edit) saveLogoPlace()
      notifyLogo()
    }

    const resetLogoPlace = () => {
      logoState.wPct = LOGO_DEFAULT.wPct
      logoState.xPct = LOGO_DEFAULT.xPct
      logoState.yPct = LOGO_DEFAULT.yPct
      logoState.alpha = LOGO_ALPHA_DEFAULT
      logoState.hidden = false
      saveLogoPlace()
      notifyLogo()
    }

    /** Set how opaque the mark is. Written on the img rather than the layer, so
     *  the edit ring, the grip and the readout stay fully opaque while the
     *  artwork behind them fades. */
    const setLogoAlpha = (value) => {
      loadLogoPlace()
      const next = clampLogoAlpha(value)
      if (logoState.alpha === next) return
      logoState.alpha = next
      saveLogoPlace()
      notifyLogo()
    }

    /** Show or hide the mark. Hiding leaves the placement untouched, so turning
     *  the mark back on puts it exactly where it was parked — the toggle never
     *  costs someone their careful positioning. */
    const setLogoHidden = (on) => {
      loadLogoPlace()
      const next = on === true
      if (logoState.hidden === next) return
      logoState.hidden = next
      // Hiding must also leave the edit mode: the mark is gone, so there is
      // nothing left to drag, and the settings card would otherwise keep its
      // "编辑中" readout while the layer shows nothing.
      if (logoState.edit) logoState.edit = false
      saveLogoPlace()
      notifyLogo()
    }


    /**
     * Play a line when the account page's 「查询用量」 button is clicked.
     *
     * The button is an <a> whose class comes from a CSS module
     * (AccountSection_module_css_default.linkButton), so the class is hashed and
     * not safe to match. Its text is the stable handle, the same way
     * createLogTags() keys off the label text rather than a class name.
     *
     * Listening in the capture phase means the cue fires even if the shell
     * stops propagation; nothing is preventDefault()ed, so the link still opens
     * the usage page as usual.
     */
    /** The voice-cues handle, or null. Set by the voice-cues effect so the
     *  peeker effect (which mounts earlier) can captions its line at click time
     *  without the two effects depending on each other's lifetime. */
    let holoVoiceAnnounce = null

    /** 当前挂着的记录板实例，供头部按钮调用其 toggle/open。 */
    let holoPlannerHandle = null

    /** The live peeker instance, or null. Registered by the peeking-companion
     *  effect so the voice bubble can anchor above her shoulder without the
     *  two effects depending on each other's lifetime. */
    let holoPeekerHandle = null

    /**
     * Spoken cues attached to shell buttons, plus the bubble that shows the
     * translation while the line plays.
     *
     * Adding a cue is one row in this table — the wiring below is generic, so a
     * new button needs no new code. `label` is the button's exact text (the
     * shell's classes are CSS-module hashed and not safe to match); `zh` is what
     * the bubble shows.
     *
     * Every line here comes from 赫萝语音对照表 (231 clips, see
     * 记录板与语音接入-开发规范.md). Do not re-verify the wording — the table is
     * the source of truth, `zh` is copied from its `zh` field verbatim.
     */
    const VOICE_CUES = [
      /* ---- 按钮类：label 是按钮文本，我们自己播音频 ---- */
      {
        label: '查询用量',
        src: ASSET_BASE + 'voice-H015.wav',
        zh: '人世间，什么都要钱嘛。',
        jp: '人の世では何事にも金がかかるからな',
        id: 'H015',
      },

      /* ---- 触发类：音频由别处播放，我们只补字幕 ----
         这两条的音源是插件自带素材，不在赫萝语音对照表里（已用波形比对
         确认：与 8 条源音轨的最高相关仅 0.2，属噪声水平，也不是漏选的切片）。

         【台词已确认】这两句 zh 由用户给出：
             点探头 -> 「汝怎么了」
             挂件   -> 「怎么会」
         （注：我无法听音频，此前的自动比对只能证明这两段不来自对照表与
         那 8 条源音轨，给不出原文，所以台词一律以用户口述为准。） */
      {
        trigger: 'peeker',
        id: 'PEEK',
        dur: 1.35,
        zh: '汝怎么了',
        jp: '',
      },
      {
        trigger: 'whale',
        id: 'WHALE',
        dur: 0.84,
        zh: '怎么会',
        jp: '',
      },
      {
        // 点记录板徽章。音频由记录板自己播（PLANNER_VOICE_SRC），这里只管字幕。
        trigger: 'planner',
        id: 'H182',
        dur: 2.37,
        zh: '你开口，咱乐意。',
        jp: 'ぬしの頼みならば喜んで',
      },
      {
        label: '充值',
        src: ASSET_BASE + 'voice-H053.wav',
        zh: '总之，咱俩的相遇就是这样。咱一句话就把人给迷住了。',
        jp: 'とまぁ、わっちらが出会うたのはこんな感じじゃ。わっちの一言で惚れさせたんじゃ',
        id: 'H053',
      },
      {
        // 侧栏「新会话」。展开态有可见文字「新会话」，折叠态只有图标，
        // 此时只能靠 aria-label「新建会话」命中，所以两个都登记。
        label: '新会话',
        ariaLabels: ['新建会话'],
        src: ASSET_BASE + 'voice-H203.wav',
        zh: '嗯，肯定在打主意。',
        jp: 'うん、間違いなく考えるの',
        id: 'H203',
      },
      {
        // 侧栏「插件」导航项（sidebar.panellist slot，aria-label 就是「插件」）。
        label: '插件',
        ariaLabels: ['插件'],
        src: ASSET_BASE + 'voice-H193.wav',
        zh: '你要是敢花心，咱就从脑袋开始嘎吱嘎吱把你嚼了。',
        jp: '浮気などしたら頭からバリバリ食べてやるからのー',
        id: 'H193',
      },
      {
        // 点右栏待机画面里的 Holo 立绘。音频由 createScene 自己播。
        trigger: 'scene',
        id: 'H013',
        dur: 5.51,
        zh: '大概到你非抱着咱的尾巴就睡不着、还要撒娇耍赖那么长吧。',
        jp: 'ぬしがわっちの尻尾がないと眠れぬとダダをこねるようになるあたりまでかなぁ',
      },
      {
        // 右栏的展开按钮。注意：它的 aria-label 是「打开右侧边栏」
        // （chrome.expandAria），而 tooltip 文案是「打开侧边栏」（chrome.expand），
        // 两个都登记，保证悬停提示与 aria 都能命中。
        label: '打开侧边栏',
        ariaLabels: ['打开右侧边栏', '打开侧边栏'],
        src: ASSET_BASE + 'voice-H112.wav',
        zh: '哈哈哈，厉害吧，爬得真高。',
        jp: 'くっはっはっは、すごいじゃろ、よく超えておる',
        id: 'H112',
      },
    ]

    /** How long the bubble stays after the line ends, before fading out.
     *  3s: the caption is meant to linger just long enough to read, then go. */
    const VOICE_BUBBLE_HOLD_MS = 3000
    /** Fade duration, kept in step with the CSS transition below. */
    const VOICE_BUBBLE_FADE_MS = 260

    /**
     * The bubble itself. One node for the whole plugin: only one line can be
     * playing at a time, so a second cue reuses the same element rather than
     * stacking bubbles.
     *
     * Placement follows the peeker: it sits above her right shoulder. The
     * peeker publishes its box as `peekBox` on its return value; apply()
     * hands this function a getter for it, and this reads it on every show.
     * A null box (she is hidden or not mounted) falls back to a fixed corner.
     */
    function createVoiceBubble(getPeekBox) {
      const root = document.createElement('div')
      root.setAttribute('data-holo-voice-bubble', '')
      root.setAttribute('data-holo-voice-state', 'hidden')
      root.setAttribute('role', 'status')
      root.setAttribute('aria-live', 'polite')

      const line = document.createElement('div')
      line.setAttribute('data-holo-voice-text', '')
      root.appendChild(line)

      let hideTimer = 0
      let fadeTimer = 0
      let disposed = false
      /** Follow loop: while the bubble is visible it re-anchors every frame,
       *  because she moves (dragging, leaning toward the pointer, nodding, and
       *  the composer itself can shift). A one-shot placement would leave the
       *  bubble behind her. */
      let followRaf = 0
      /** 上一次写进 style 的四个定位值（拼成 key，变了才写）。 */
      let lastPos = ''
      /** 这一次是哪个控件触发的（元素或 rect）。null = 没有，走兜底位置。 */
      let anchor = null

      const clearTimers = () => {
        if (hideTimer !== 0) { clearTimeout(hideTimer); hideTimer = 0 }
        if (fadeTimer !== 0) { clearTimeout(fadeTimer); fadeTimer = 0 }
      }

      /** True while the bubble is on screen (shown or fading out). */
      const isUp = () => {
        const state = root.getAttribute('data-holo-voice-state')
        return state === 'shown' || state === 'fading'
      }

      const stopFollow = () => {
        if (followRaf !== 0) {
          if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(followRaf)
          followRaf = 0
        }
      }

      const follow = () => {
        followRaf = 0
        if (disposed || !isUp()) return
        // 逐帧复核这一屏还该不该有字幕。show() 的判定只在被调用那一刻有效，
        // 而气泡一挂就是两三秒 —— 中途切页时若不在这里收，那条会一直挂到超时。
        // 这个循环本来就在显示期间跑，复核不额外增加开销。
        if (!onChatPage()) { hideNow(); return }
        place()
        followRaf = requestAnimationFrame(follow)
      }

      const startFollow = () => {
        if (followRaf !== 0) return
        if (typeof requestAnimationFrame !== 'function') return
        followRaf = requestAnimationFrame(follow)
      }

      /**
       * 侧栏是不是切到了某个面板（插件 / 技能 / 任务 …）。
       *
       * 宿主按 panel id 换掉主区，会话已经不是屏上那一页了。会话本身不是面板
       * （宿主把它建模成 `activePanelId === null`），被选中的面板按钮会带
       * `aria-current="page"`。所以这个属性就是「不在会话页」的干净信号。
       *
       * 与 createPeeker 里那份同源（那边因为测试要单独切片求值，只能写在函数内），
       * 护栏把两处钉在同一个选择器上，防漂。
       */
      const sidePanelActive = () => {
        try { return document.querySelector('[aria-current="page"]') !== null } catch (error) { return false }
      }

      /**
       * 这一屏还该不该有字幕。
       *
       * 四种情况一律不出现：右栏全屏（它盖住了整个会话，输入框在后面）、
       * 侧栏切到了别的面板（主区已经不是会话）、有可见的 dialog（设置页等，
       * 输入框和探头仍在后面排队，气泡会浮在它上面）、以及她开着但当前不可见。
       */
      const onChatPage = () => {
        if (document.documentElement.getAttribute('data-holo-right-full') === 'on') return false
        if (sidePanelActive()) return false
        try {
          const dialogs = document.querySelectorAll('[role="dialog"], [aria-modal="true"]')
          for (const d of dialogs) {
            if (d.offsetWidth > 0 && d.offsetHeight > 0) return false
          }
        } catch (error) { /* ignore */ }
        const box = typeof getPeekBox === 'function' ? getPeekBox() : null
        // 只认 composerVisible（「她在会话页上确实站得住」），不再认 visible
        // （「她探出来了」）。旧写法是自证：她想探出来又得先认为这里是会话页，
        // 于是只要她出现在非会话页，气泡就跟着一起出。
        if (box !== null && box !== undefined) return box.composerVisible === true
        // 探头被她自己关掉了：只剩「这一页有没有输入框」这条。
        let input = null
        try {
          input = document.querySelector('[data-composer-input]') || document.querySelector('[role="textbox"]')
        } catch (error) { input = null }
        if (input === null || !input.isConnected) return false
        // 尺寸不是可见性：`visibility:hidden` 的元素 offsetWidth 照样有值。
        let inputStyle = null
        try { inputStyle = getComputedStyle(input) } catch (error) { inputStyle = null }
        if (inputStyle !== null && (inputStyle.display === 'none' || inputStyle.visibility === 'hidden')) return false
        return input.offsetWidth > 0 && input.offsetHeight > 0
      }

      /** 把 anchor（元素或 rect）解析成一个 rect；不可用就返回 null。 */
      const anchorRect = () => {
        if (anchor === null || anchor === undefined) return null
        if (typeof Element !== 'undefined' && anchor instanceof Element) {
          if (!anchor.isConnected) return null
          let r = null
          try { r = anchor.getBoundingClientRect() } catch (error) { return null }
          return r !== null && (r.width > 0 || r.height > 0) ? r : null
        }
        if (Number.isFinite(anchor.left) && Number.isFinite(anchor.top)) {
          const w = anchor.width || 0
          const h = anchor.height || 0
          return { left: anchor.left, top: anchor.top, right: anchor.left + w, bottom: anchor.top + h, width: w, height: h }
        }
        return null
      }

      /** 四个定位值成对写：没用到的那一对必须显式清成 auto，否则会打架。 */
      const put = (pos) => {
        const key = pos.left + '|' + pos.right + '|' + pos.top + '|' + pos.bottom
        if (key === lastPos) return
        lastPos = key
        root.style.left = pos.left
        root.style.right = pos.right
        root.style.top = pos.top
        root.style.bottom = pos.bottom
      }

      /**
       * 字幕放在哪儿，按优先级：
       *  1. 她在屏幕上 ⇒ 她右肩上方（说话的是她）；
       *  2. 她不在 / 被她关掉 ⇒ 贴着**触发这一句的那个控件**：控件在左半边就放右边，
       *     否则放它下面（下面装不下就放上面）；
       *  3. 两样都没有 ⇒ 窗口顶部中央的一条。
       */
      const place = () => {
        const box = typeof getPeekBox === 'function' ? getPeekBox() : null
        const vw = window.innerWidth
        const vh = window.innerHeight
        const maxW = Math.max(160, Math.min(320, vw - 80))
        root.style.maxWidth = maxW + 'px'
        const px = (n) => Math.round(n) + 'px'
        if (box !== null && box.visible) {
          put({
            left: 'auto',
            right: px(Math.max(12, vw - (box.left + box.width))),
            top: 'auto',
            bottom: px(Math.max(12, vh - box.top + 10)),
          })
          return
        }
        const at = anchorRect()
        if (at !== null) {
          const h = root.offsetHeight || 48
          const w = root.offsetWidth || maxW
          // 控件在左半边、右边又装得下 ⇒ 放它右侧（侧栏项、便笺徽章都走这条）。
          if (at.left < vw / 2 && at.right + 12 + w <= vw - 12) {
            const top = Math.min(Math.max(16, at.top + at.height / 2 - h / 2), vh - h - 12)
            put({ left: px(at.right + 12), right: 'auto', top: px(top), bottom: 'auto' })
            return
          }
          const right = Math.max(12, vw - at.right)
          if (at.bottom + 10 + h <= vh - 12) {
            put({ left: 'auto', right: px(right), top: px(at.bottom + 10), bottom: 'auto' })
          } else {
            put({ left: 'auto', right: px(right), top: 'auto', bottom: px(Math.max(12, vh - at.top + 10)) })
          }
          return
        }
        const w = root.offsetWidth || maxW
        put({ left: px(Math.max(12, (vw - w) / 2)), right: 'auto', top: '64px', bottom: 'auto' })
      }

      const hideNow = () => {
        clearTimers()
        stopFollow()
        root.setAttribute('data-holo-voice-state', 'hidden')
      }

      /** Show a line, then hold, then fade. Returns immediately. */
      const show = (zh, holdMs, from) => {
        if (disposed) return
        // 总开关关着就整条不出。已经挂着的那条也要收掉 —— 切换开关的那一刻
        // 屏幕上不该还留着上一句（见 onSettingChange）。
        if (readBubbleOff()) {
          if (isUp()) hideNow()
          return
        }
        // 不在「对话页」就整条不出：对话框 / 全屏右栏 / 她不可见三种情况。
        // 已经有一条挂着的那就让它下去 —— 切页时字幕要跟着收，而不是留在屏上。
        if (!onChatPage()) {
          if (isUp()) hideNow()
          return
        }
        clearTimers()
        line.textContent = zh
        anchor = from === undefined ? null : from
        lastPos = ''
        // 先把文字放上去再量位置：贴着控件放需要气泡自己的尺寸，
        // 而 display:none 的盒子量出来是 0（见 CSS 里 [data-holo-voice-state] 那段）。
        root.setAttribute('data-holo-voice-state', 'shown')
        place()
        root.setAttribute('data-holo-voice-state', 'shown')
        startFollow()
        const hold = Number.isFinite(holdMs) && holdMs >= 0 ? holdMs : VOICE_BUBBLE_HOLD_MS
        hideTimer = window.setTimeout(() => {
          hideTimer = 0
          if (disposed) return
          root.setAttribute('data-holo-voice-state', 'fading')
          fadeTimer = window.setTimeout(() => {
            fadeTimer = 0
            if (disposed) return
            stopFollow()
            root.setAttribute('data-holo-voice-state', 'hidden')
          }, VOICE_BUBBLE_FADE_MS)
        }, hold)
      }

      // Clicking the bubble dismisses it at once — no waiting out the hold.
      const onClick = (event) => {
        event.stopPropagation()
        hideNow()
      }
      root.addEventListener('click', onClick)

      /** 面板把开关关上时，正在显示的那一条立刻收 —— 不等它自然淡出。 */
      const onSettingChange = () => {
        if (readBubbleOff() && isUp()) hideNow()
      }
      try { window.addEventListener(BUBBLE_CHANGE_EVENT, onSettingChange) } catch (error) { /* ignore */ }

      const onResize = () => {
        if (root.getAttribute('data-holo-voice-state') !== 'hidden') place()
      }
      window.addEventListener('resize', onResize)

      return {
        root,
        show,
        hide: hideNow,
        dispose() {
          disposed = true
          clearTimers()
          stopFollow()
          root.removeEventListener('click', onClick)
          try { window.removeEventListener(BUBBLE_CHANGE_EVENT, onSettingChange) } catch (error) { /* ignore */ }
          window.removeEventListener('resize', onResize)
          try { root.remove() } catch (error) { /* already gone */ }
        },
      }
    }

    /**
     * The cue dispatcher: one capture-phase click listener for every row in
     * VOICE_CUES. Kept as a single listener on purpose — a per-button listener
     * would have to be re-attached whenever the shell re-renders the settings
     * page, and the capture phase means it still fires if the shell stops
     * propagation.
     */
    function createVoiceCues(bubble) {
      const byLabel = new Map()
      const byTrigger = new Map()
      for (const cue of VOICE_CUES) {
        if (typeof cue.label === 'string') byLabel.set(cue.label, cue)
        if (typeof cue.trigger === 'string') byTrigger.set(cue.trigger, cue)
      }

      const players = new Map()
      let disposed = false

      /** How long the bubble should stay for a cue, in ms.
       *  Button cues read the decoded audio's own length; trigger cues carry an
       *  explicit `dur` because somebody else owns the audio element. */
      const holdFor = (cue, audio) => {
        if (Number.isFinite(cue.dur) && cue.dur > 0) {
          return Math.round(cue.dur * 1000) + VOICE_BUBBLE_HOLD_MS
        }
        try {
          if (audio !== null && audio !== undefined
            && Number.isFinite(audio.duration) && audio.duration > 0) {
            return Math.round(audio.duration * 1000) + VOICE_BUBBLE_HOLD_MS
          }
        } catch (error) { /* duration not ready yet: fall back */ }
        return VOICE_BUBBLE_HOLD_MS
      }

      /**
       * Caption a line whose audio is played by someone else.
       * `from` 是触发这一句的控件（元素或 rect）—— 她不在屏上时，气泡贴着它放。
       */
      const announce = (trigger, from) => {
        if (disposed) return
        const cue = byTrigger.get(trigger)
        if (cue === undefined) return
        bubble.show(cue.zh, holdFor(cue, null), from)
      }

      const playerFor = (cue) => {
        let audio = players.get(cue.label)
        if (audio === undefined) {
          try {
            audio = new Audio(cue.src)
            audio.preload = 'auto'
            players.set(cue.label, audio)
          } catch (error) {
            return null
          }
        }
        return audio
      }

      /** aria-label → cue。侧栏「新会话」折叠时只有图标、可见文字为空，
       *  必须靠 aria-label（「新建会话」）才能命中。 */
      const byAria = new Map()
      for (const cue of VOICE_CUES) {
        if (Array.isArray(cue.ariaLabels)) {
          for (const aria of cue.ariaLabels) byAria.set(aria, cue)
        }
      }

      /** Walk up from the event target looking for a labelled control. */
      const cueFor = (node) => {
        let el = node
        for (let i = 0; i < 4 && el !== null && el !== undefined; i += 1) {
          if (el.tagName === 'A' || el.tagName === 'BUTTON') {
            const label = (el.textContent || '').trim()
            if (byLabel.has(label)) return byLabel.get(label)
            // 折叠态没有可见文字，退到 aria-label
            const aria = typeof el.getAttribute === 'function'
              ? (el.getAttribute('aria-label') || '').trim()
              : ''
            if (aria !== '' && byAria.has(aria)) return byAria.get(aria)
          }
          el = el.parentElement
        }
        return null
      }

      const play = (cue) => {
        if (disposed) return
        // 语音总开关关着：**字幕照旧**（它由「台词字幕」那个开关单独管），
        // 但不建播放器、不出声 —— 连音频解码器都不实例化。
        if (readVoiceOff()) {
          bubble.show(cue.zh, holdFor(cue, null))
          return
        }
        const audio = playerFor(cue)
        if (audio === null) return

        // Restart rather than stack: rapid clicks re-trigger the line.
        try {
          audio.pause()
          audio.currentTime = 0
        } catch (error) { /* ignore */ }

        // The bubble holds for the clip's length plus the fixed tail, so the
        // translation stays up exactly as long as the line is audible.
        bubble.show(cue.zh, holdFor(cue, audio))

        const played = audio.play()
        if (played !== undefined && played !== null && typeof played.catch === 'function') {
          played.catch(() => { /* autoplay blocked: the bubble still showed */ })
        }
      }

      const onClick = (event) => {
        const target = event.target
        if (!(target instanceof Element)) return
        // Never let a click on the bubble itself fire a cue.
        if (typeof target.closest === 'function' && target.closest('[data-holo-voice-bubble]') !== null) return
        const cue = cueFor(target)
        if (cue !== null) play(cue)
      }

      document.addEventListener('click', onClick, true)

      // The whale widget plays its own press sound on pointerdown. We only add
      // the caption, so we watch the element the press lands on. `.dshwv-body`
      // is that plugin's own literal class name (hand-written, not a CSS-module
      // hash), and it is the whale silhouette itself -- so pressing the panels
      // or the editor does not trigger the caption.
      const onWhalePress = (event) => {
        const target = event.target
        if (!(target instanceof Element)) return
        if (typeof target.closest !== 'function') return
        const whale = target.closest('.dshwv-body')
        if (whale === null) return
        // 锚在她自己身上：探头关掉时气泡贴着这只鲸鱼，而不是飘到窗口中央。
        announce('whale', whale)
      }
      document.addEventListener('pointerdown', onWhalePress, true)

      return {
        announce,
        dispose() {
          disposed = true
          document.removeEventListener('click', onClick, true)
          document.removeEventListener('pointerdown', onWhalePress, true)
          for (const audio of players.values()) {
            try { audio.pause() } catch (error) { /* ignore */ }
          }
          players.clear()
        },
      }
    }


    /**
     * The parchment note pad.
     *
     * Two faces: a wheat-ringed badge that sits where the settings left it, and
     * a parchment panel that opens on click. Text lives in localStorage (it is
     * small and wants to be synchronous on every keystroke); pasted images go
     * to IndexedDB, because a couple of screenshots would blow the ~5 MB string
     * quota that one localStorage key shares with everything else on the origin.
     *
     * Both the badge and the panel carry data- attributes instead of ids on
     * purpose: the dark-palette rule `[id^="holo-"] { display: none }` collects
     * every ornament by id, and a note pad is a tool — the user needs it to
     * stay put whatever palette is on.
     */
    const PLANNER_OFF_KEY = 'dsh-theme-holo.planner-off'
    /** 「简化写字板按钮」：开启后不显示徽章，改为头部工具条里的一个按钮。 */
    const PLANNER_SIMPLE_KEY = 'dsh-theme-holo.planner-simple'
    const PLANNER_PLACE_KEY = 'dsh-theme-holo.planner-place'
    const PLANNER_TEXT_KEY = 'dsh-theme-holo.planner-text'
    /** Badge edge length in px. Same band as the peeker (138–196 at
     *  client.js:2115) so the two read as one family of floating props.
     *  151 = 168 minus 10%, after the wheat ring was tightened to hug her. */
    const PLANNER_BADGE_SIZE = 151
    const PLANNER_PANEL_W = 432
    const PLANNER_DB = 'dsh-theme-holo'
    const PLANNER_DB_VERSION = 1
    const PLANNER_STORE = 'planner-images'
    /** Keep the gallery from growing without bound: every image is a real
     *  paste, but nobody needs fifty screenshots in a scratch pad. */
    const PLANNER_MAX_IMAGES = 24

    /** Badge placement defaults to just above the composer's right shoulder,
     *  clear of the peeker (which sits on the composer edge itself). */
    const PLANNER_DEFAULT = { xPct: 0.82, yPct: 0.55 }

    const plannerState = {
      xPct: PLANNER_DEFAULT.xPct,
      yPct: PLANNER_DEFAULT.yPct,
      /** true = 按钮模式（隐藏徽章，用头部按钮打开）；false = 徽章模式。 */
      simple: false,
      /** Panel position in viewport px. Null = never dragged, so paint()
       *  derives it from the badge instead. */
      panelLeft: null,
      panelTop: null,
      open: false,
      off: false,
      loaded: false,
    }
    const plannerWatchers = new Set()

    const clamp01 = (value, fallback) => {
      const num = Number(value)
      if (!Number.isFinite(num)) return fallback
      return Math.min(Math.max(num, 0), 1)
    }

    const loadPlanner = () => {
      if (plannerState.loaded) return
      plannerState.loaded = true
      let raw = null
      try { raw = localStorage.getItem(PLANNER_PLACE_KEY) } catch (error) { raw = null }
      if (raw !== null) {
        let parsed = null
        try { parsed = JSON.parse(raw) } catch (error) { parsed = null }
        if (parsed !== null && typeof parsed === 'object') {
          plannerState.xPct = clamp01(parsed.xPct, PLANNER_DEFAULT.xPct)
          plannerState.yPct = clamp01(parsed.yPct, PLANNER_DEFAULT.yPct)
          const pl = Number(parsed.panelLeft)
          const pt = Number(parsed.panelTop)
          if (Number.isFinite(pl) && Number.isFinite(pt)) {
            plannerState.panelLeft = pl
            plannerState.panelTop = pt
          }
        }
      }
      try { plannerState.off = localStorage.getItem(PLANNER_OFF_KEY) === '1' } catch (error) { /* ignore */ }
      try { plannerState.simple = localStorage.getItem(PLANNER_SIMPLE_KEY) === '1' } catch (error) { /* ignore */ }
    }

    const savePlannerPlace = () => {
      try {
        localStorage.setItem(PLANNER_PLACE_KEY, JSON.stringify({
          xPct: plannerState.xPct,
          yPct: plannerState.yPct,
          panelLeft: plannerState.panelLeft,
          panelTop: plannerState.panelTop,
        }))
      } catch (error) { /* private mode: placement lasts the session */ }
    }

    const notifyPlanner = () => {
      for (const watcher of plannerWatchers) {
        try { watcher() } catch (error) { /* a dead subscriber must not stop the rest */ }
      }
    }

    /** 切换「简化写字板按钮」模式。徽章与按钮互斥，由 notifyPlanner 驱动重绘。 */
    const setPlannerSimple = (on) => {
      loadPlanner()
      const next = on === true
      if (plannerState.simple === next) return
      plannerState.simple = next
      try { localStorage.setItem(PLANNER_SIMPLE_KEY, next ? '1' : '0') } catch (error) { /* ignore */ }
      notifyPlanner()
    }

    /** Reflect the opt-out on <html>. Same mechanism as the peeker's latch
     *  (client.js:4645 writes data-holo-peek): the CSS rule keys off an
     *  attribute, so writing the attribute IS the switch — without this the
     *  settings button would flip state and change nothing on screen. */
    const applyPlannerOff = () => {
      if (typeof document === 'undefined') return
      try {
        document.documentElement.setAttribute('data-holo-planner-off', plannerState.off ? 'on' : 'off')
      } catch (error) { /* no documentElement: nothing to gate */ }
    }

    const setPlannerOff = (on) => {
      loadPlanner()
      const next = on === true
      if (plannerState.off === next) return
      plannerState.off = next
      try { localStorage.setItem(PLANNER_OFF_KEY, next ? '1' : '0') } catch (error) { /* ignore */ }
      applyPlannerOff()
      notifyPlanner()
    }

    /** Open/close the panel. Kept in module state so the settings card and the
     *  layer agree, and so a reload remembers where the user left it. */
    const setPlannerOpen = (on) => {
      loadPlanner()
      const next = on === true
      if (plannerState.open === next) return
      plannerState.open = next
      notifyPlanner()
    }

    // ---------------------------------------------------------------- storage

    /** IndexedDB wrapper. Every failure path returns a usable empty result: a
     *  browser that refuses the database (private mode, disabled storage) still
     *  gets a working note pad, it just cannot keep pictures past a reload. */
    const openPlannerDb = () => new Promise((resolve) => {
      if (typeof indexedDB === 'undefined') { resolve(null); return }
      let request = null
      try { request = indexedDB.open(PLANNER_DB, PLANNER_DB_VERSION) } catch (error) { resolve(null); return }
      request.onupgradeneeded = () => {
        const db = request.result
        if (!db.objectStoreNames.contains(PLANNER_STORE)) {
          db.createObjectStore(PLANNER_STORE, { keyPath: 'id', autoIncrement: true })
        }
      }
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => resolve(null)
      request.onblocked = () => resolve(null)
    })

    const plannerListImages = async () => {
      const db = await openPlannerDb()
      if (db === null) return []
      const rows = await new Promise((resolve) => {
        let tx = null
        try { tx = db.transaction(PLANNER_STORE, 'readonly') } catch (error) { resolve([]); return }
        const request = tx.objectStore(PLANNER_STORE).getAll()
        request.onsuccess = () => resolve(Array.isArray(request.result) ? request.result : [])
        request.onerror = () => resolve([])
      })
      try { db.close() } catch (error) { /* ignore */ }
      rows.sort((a, b) => (a.id || 0) - (b.id || 0))
      return rows
    }

    const plannerAddImage = async (blob) => {
      const db = await openPlannerDb()
      if (db === null) return null
      const row = { blob, addedAt: Date.now() }
      const id = await new Promise((resolve) => {
        let tx = null
        try { tx = db.transaction(PLANNER_STORE, 'readwrite') } catch (error) { resolve(null); return }
        const request = tx.objectStore(PLANNER_STORE).add(row)
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => resolve(null)
        tx.onabort = () => resolve(null)
      })
      try { db.close() } catch (error) { /* ignore */ }
      return id === null ? null : id
    }

    const plannerDeleteImage = async (id) => {
      const db = await openPlannerDb()
      if (db === null) return false
      const ok = await new Promise((resolve) => {
        let tx = null
        try { tx = db.transaction(PLANNER_STORE, 'readwrite') } catch (error) { resolve(false); return }
        tx.objectStore(PLANNER_STORE).delete(id)
        tx.oncomplete = () => resolve(true)
        tx.onerror = () => resolve(false)
        tx.onabort = () => resolve(false)
      })
      try { db.close() } catch (error) { /* ignore */ }
      return ok
    }

    /**
     * Build the pad. Everything is plain DOM outside the React tree for the
     * same reason the wordmark is: the settings card re-renders constantly and
     * a textarea that lives in it would lose its caret.
     */
    function createPlanner(announce) {
      loadPlanner()

      const root = document.createElement('div')
      root.setAttribute('data-holo-planner', '')
      root.setAttribute('data-holo-planner-open', 'off')

      // ---- badge (the folded form) ----
      const badge = document.createElement('div')
      badge.setAttribute('data-holo-planner-badge', '')
      badge.setAttribute('role', 'button')
      badge.setAttribute('tabindex', '0')
      badge.setAttribute('title', '羊皮纸便笺')
      badge.setAttribute('aria-label', '打开羊皮纸便笺')

      const ring = document.createElement('span')
      ring.setAttribute('data-holo-planner-ring', '')
      badge.appendChild(ring)

      const photo = document.createElement('img')
      photo.setAttribute('data-holo-planner-photo', '')
      photo.src = PLANNER_SRC
      photo.alt = ''
      photo.draggable = false
      badge.appendChild(photo)

      // ---- panel (the unfolded form) ----
      const panel = document.createElement('div')
      panel.setAttribute('data-holo-planner-panel', '')
      // NOT role="dialog": the peeking companion treats any [role=dialog] in
      // the document as "a modal is open" and fades itself out
      // (client.js:2534). This panel is display:none most of the time, but the
      // attribute would still sit in the DOM and keep her at opacity 0 for
      // good. `region` is the honest role for a section of the page.
      panel.setAttribute('role', 'region')
      panel.setAttribute('aria-label', '羊皮纸便笺')

      const head = document.createElement('div')
      head.setAttribute('data-holo-planner-head', '')

      const title = document.createElement('span')
      title.setAttribute('data-holo-planner-title', '')
      title.textContent = '羊皮纸便笺'

      const count = document.createElement('span')
      count.setAttribute('data-holo-planner-count', '')
      count.textContent = '0 字'

      const foldBtn = document.createElement('button')
      foldBtn.setAttribute('data-holo-planner-btn', '')
      foldBtn.type = 'button'
      foldBtn.title = '收起到图标'
      foldBtn.setAttribute('aria-label', '收起到图标')
      foldBtn.textContent = '—'

      const closeBtn = document.createElement('button')
      closeBtn.setAttribute('data-holo-planner-btn', '')
      closeBtn.type = 'button'
      closeBtn.title = '关闭便笺'
      closeBtn.setAttribute('aria-label', '关闭便笺')
      closeBtn.textContent = '×'

      head.appendChild(title)
      head.appendChild(count)
      head.appendChild(foldBtn)
      head.appendChild(closeBtn)

      const body = document.createElement('div')
      body.setAttribute('data-holo-planner-body', '')

      const input = document.createElement('textarea')
      input.setAttribute('data-holo-planner-input', '')
      input.placeholder = '随手记点什么，也可以直接粘贴图片…'
      input.spellcheck = false

      const gallery = document.createElement('div')
      gallery.setAttribute('data-holo-planner-gallery', '')

      body.appendChild(input)
      body.appendChild(gallery)

      const foot = document.createElement('div')
      foot.setAttribute('data-holo-planner-foot', '')

      const hint = document.createElement('span')
      hint.setAttribute('data-holo-planner-hint', '')
      hint.textContent = '文字自动保存'

      foot.appendChild(hint)

      panel.appendChild(head)
      panel.appendChild(body)
      panel.appendChild(foot)

      root.appendChild(badge)
      root.appendChild(panel)

      // ---- text ----
      let saveTimer = 0
      const saveText = () => {
        try { localStorage.setItem(PLANNER_TEXT_KEY, input.value) } catch (error) { /* ignore */ }
      }
      const scheduleSave = () => {
        if (saveTimer !== 0) clearTimeout(saveTimer)
        saveTimer = setTimeout(() => { saveTimer = 0; saveText() }, 320)
      }
      const updateCount = () => {
        const n = input.value.length
        count.textContent = n + ' 字'
      }

      try {
        const saved = localStorage.getItem(PLANNER_TEXT_KEY)
        if (typeof saved === 'string') input.value = saved
      } catch (error) { /* ignore */ }
      updateCount()

      input.addEventListener('input', () => {
        updateCount()
        scheduleSave()
      })

      // ---- images ----
      let imageIds = []

      const renderGallery = (rows) => {
        gallery.textContent = ''
        imageIds = []
        for (const row of rows) {
          if (row === null || row.blob === undefined) continue
          const cell = document.createElement('div')
          cell.setAttribute('data-holo-planner-shot', '')

          const img = document.createElement('img')
          const url = URL.createObjectURL(row.blob)
          img.src = url
          img.alt = ''
          img.loading = 'lazy'
          img.addEventListener('load', () => URL.revokeObjectURL(url), { once: true })

          const del = document.createElement('button')
          del.setAttribute('data-holo-planner-del', '')
          del.type = 'button'
          del.title = '删除这张图'
          del.setAttribute('aria-label', '删除这张图')
          del.textContent = '×'
          del.addEventListener('click', async (event) => {
            event.stopPropagation()
            await plannerDeleteImage(row.id)
            const next = await plannerListImages()
            renderGallery(next)
          })

          cell.appendChild(img)
          cell.appendChild(del)
          gallery.appendChild(cell)
          imageIds.push(row.id)
        }
      }

      const refreshImages = async () => {
        renderGallery(await plannerListImages())
      }
      refreshImages()

      const pasteImages = async (event) => {
        const data = event.clipboardData
        if (data === null || data === undefined) return
        const files = []
        const items = data.items
        if (items !== undefined && items !== null) {
          for (const item of items) {
            if (item.kind === 'file' && item.type.startsWith('image/')) {
              const file = item.getAsFile()
              if (file !== null) files.push(file)
            }
          }
        }
        if (files.length === 0) {
          const plain = data.files
          if (plain !== undefined && plain !== null) {
            for (const file of plain) {
              if (file.type.startsWith('image/')) files.push(file)
            }
          }
        }
        if (files.length === 0) return
        event.preventDefault()

        let overflow = false
        for (const file of files) {
          if (imageIds.length >= PLANNER_MAX_IMAGES) { overflow = true; break }
          const id = await plannerAddImage(file)
          if (id === null) {
            hint.setAttribute('data-holo-planner-warn', 'on')
            hint.textContent = '这张图没能存下来（浏览器拒绝写入本地存储）'
            setTimeout(() => {
              hint.removeAttribute('data-holo-planner-warn')
              hint.textContent = '文字自动保存'
            }, 3600)
            continue
          }
          imageIds.push(id)
        }
        if (overflow) {
          hint.setAttribute('data-holo-planner-warn', 'on')
          hint.textContent = '最多放 ' + PLANNER_MAX_IMAGES + ' 张图，先删几张吧'
          setTimeout(() => {
            hint.removeAttribute('data-holo-planner-warn')
            hint.textContent = '文字自动保存'
          }, 3600)
        }
        await refreshImages()
      }

      input.addEventListener('paste', (event) => { pasteImages(event) })
      panel.addEventListener('paste', (event) => { pasteImages(event) })

      // ---- placement ----
      const clampBadge = () => {
        const half = (PLANNER_BADGE_SIZE / 2) / Math.max(1, window.innerWidth)
        const halfY = (PLANNER_BADGE_SIZE / 2) / Math.max(1, window.innerHeight)
        plannerState.xPct = Math.min(Math.max(plannerState.xPct, half), 1 - half)
        plannerState.yPct = Math.min(Math.max(plannerState.yPct, halfY), 1 - halfY)
      }

      const paint = () => {
        clampBadge()
        const vw = window.innerWidth
        const vh = window.innerHeight

        const left = Math.round(plannerState.xPct * vw - PLANNER_BADGE_SIZE / 2)
        const top = Math.round(plannerState.yPct * vh - PLANNER_BADGE_SIZE / 2)
        badge.style.width = PLANNER_BADGE_SIZE + 'px'
        badge.style.height = PLANNER_BADGE_SIZE + 'px'
        badge.style.left = left + 'px'
        badge.style.top = top + 'px'

        // The panel opens beside the badge, flipped when there is no room —
        // unless it has been dragged, in which case that spot wins and is only
        // clamped to stay on screen.
        const gap = 14
        const panelW = Math.min(PLANNER_PANEL_W, vw - 20)
        const panelH = Math.min(panel.offsetHeight || 360, vh - 20)
        let panelLeft
        let panelTop
        if (plannerState.panelLeft !== null && plannerState.panelTop !== null) {
          panelLeft = plannerState.panelLeft
          panelTop = plannerState.panelTop
        } else {
          panelLeft = left + PLANNER_BADGE_SIZE + gap
          if (panelLeft + panelW > vw - 10) panelLeft = left - panelW - gap
          if (panelLeft < 10) panelLeft = Math.max(10, Math.min(vw - panelW - 10, left))
          panelTop = top + PLANNER_BADGE_SIZE / 2 - panelH / 2
        }
        panelLeft = Math.max(8, Math.min(vw - panelW - 8, panelLeft))
        panelTop = Math.max(8, Math.min(vh - panelH - 8, panelTop))
        plannerState.panelLeft = panelLeft
        plannerState.panelTop = panelTop
        panel.style.width = panelW + 'px'
        panel.style.left = Math.round(panelLeft) + 'px'
        panel.style.top = Math.round(panelTop) + 'px'

        // 按钮模式（simple）下徽章不出现：入口换成头部工具条里的按钮。
        badge.style.display = plannerState.simple ? 'none' : ''
        root.setAttribute('data-holo-planner-open', plannerState.open ? 'on' : 'off')
      }

      const seen = () => { paint() }
      plannerWatchers.add(seen)

      // ---- drag the badge ----
      /** 徽章应答语音：全程复用同一个 Audio，连点重播不叠音。 */
      let plannerVoice = null

      let drag = null
      const onDown = (event) => {
        if (event.button !== undefined && event.button !== 0) return
        drag = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          originX: plannerState.xPct,
          originY: plannerState.yPct,
          moved: false,
        }
        try { badge.setPointerCapture(event.pointerId) } catch (error) { /* ignore */ }
        event.preventDefault()
      }
      const onMove = (event) => {
        if (drag === null || event.pointerId !== drag.pointerId) return
        const dx = event.clientX - drag.startX
        const dy = event.clientY - drag.startY
        if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 5) return
        drag.moved = true
        plannerState.xPct = drag.originX + dx / Math.max(1, window.innerWidth)
        plannerState.yPct = drag.originY + dy / Math.max(1, window.innerHeight)
        paint()
      }
      const onUp = (event) => {
        if (drag === null) return
        if (event !== undefined && event.pointerId !== undefined && event.pointerId !== drag.pointerId) return
        const moved = drag.moved
        drag = null
        try { badge.releasePointerCapture(event.pointerId) } catch (error) { /* ignore */ }
        if (moved) {
          savePlannerPlace()
          return
        }
        // 点一下徽章：播一句应答，并把译文显示在气泡里（与探头同一套机制）。
        // 总开关关着就只开面板、不出声（音频对象也懒创建，省一个解码器）。
        try {
          if (!readVoiceOff()) {
            if (plannerVoice === null) {
              plannerVoice = new Audio(PLANNER_VOICE_SRC)
              plannerVoice.preload = 'auto'
            }
            plannerVoice.pause()
            plannerVoice.currentTime = 0
            const started = plannerVoice.play()
            if (started !== undefined && typeof started.catch === 'function') started.catch(() => {})
          }
        } catch (error) { /* 音频不可用也不能影响打开面板 */ }
        // 先开面板、再报台词：徽章在面板打开时会隐藏，气泡要锚在接替它位置的
        // 那个面板上 —— 锚一个正在隐藏的节点，下一帧就量不到尺寸、气泡会掉回
        // 窗口中央。
        setPlannerOpen(true)
        if (typeof announce === 'function') announce('planner', panel)
      }

      badge.addEventListener('pointerdown', onDown)
      badge.addEventListener('pointermove', onMove)
      badge.addEventListener('pointerup', onUp)
      badge.addEventListener('pointercancel', onUp)

      // ---- open / close ----
      const closePanel = () => { setPlannerOpen(false); paint() }
      const foldPanel = () => { setPlannerOpen(false); paint() }
      foldBtn.addEventListener('click', foldPanel)
      closeBtn.addEventListener('click', closePanel)

      // ---- drag the panel by its title bar ----
      // Offset from the badge, in viewport px, kept in module state so the
      // panel stays where it was put across open/close and reloads. Null means
      // "not moved yet", and then paint() derives the spot beside the badge.
      let panelDrag = null
      const onHeadDown = (event) => {
        if (event.target === foldBtn || event.target === closeBtn) return
        if (event.button !== undefined && event.button !== 0) return
        const rect = panel.getBoundingClientRect()
        panelDrag = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          originLeft: rect.left,
          originTop: rect.top,
        }
        try { head.setPointerCapture(event.pointerId) } catch (error) { /* ignore */ }
        event.preventDefault()
      }
      const onHeadMove = (event) => {
        if (panelDrag === null || event.pointerId !== panelDrag.pointerId) return
        const dx = event.clientX - panelDrag.startX
        const dy = event.clientY - panelDrag.startY
        plannerState.panelLeft = panelDrag.originLeft + dx
        plannerState.panelTop = panelDrag.originTop + dy
        paint()
      }
      const onHeadUp = (event) => {
        if (panelDrag === null) return
        panelDrag = null
        try { head.releasePointerCapture(event.pointerId) } catch (error) { /* ignore */ }
        savePlannerPlace()
      }
      head.addEventListener('pointerdown', onHeadDown)
      head.addEventListener('pointermove', onHeadMove)
      head.addEventListener('pointerup', onHeadUp)
      head.addEventListener('pointercancel', onHeadUp)

      const onKey = (event) => {
        if (event.key !== 'Escape') return
        if (!plannerState.open) return
        closePanel()
      }
      document.addEventListener('keydown', onKey, true)

      const onResize = () => { paint() }
      window.addEventListener('resize', onResize)

      paint()

      return {
        root,
        /** 供头部按钮打开面板（按钮模式下唯一的入口）。 */
        open: () => { setPlannerOpen(true); paint() },
        toggle: () => { setPlannerOpen(!plannerState.open); paint() },
        dispose: () => {
          if (saveTimer !== 0) { clearTimeout(saveTimer); saveTimer = 0; saveText() }
          plannerWatchers.delete(seen)
          badge.removeEventListener('pointerdown', onDown)
          badge.removeEventListener('pointermove', onMove)
          badge.removeEventListener('pointerup', onUp)
          badge.removeEventListener('pointercancel', onUp)
          head.removeEventListener('pointerdown', onHeadDown)
          head.removeEventListener('pointermove', onHeadMove)
          head.removeEventListener('pointerup', onHeadUp)
          head.removeEventListener('pointercancel', onHeadUp)
          document.removeEventListener('keydown', onKey, true)
          window.removeEventListener('resize', onResize)
          if (plannerVoice !== null) {
            try { plannerVoice.pause() } catch (error) { /* ignore */ }
            plannerVoice = null
          }
          try { root.remove() } catch (error) { /* already gone */ }
        },
      }
    }

    /**
     * 头部工具条里的「写字板」按钮（简化模式专用）。
     *
     * 挂在 conversation.session.header.utilities 这个 slot 上——和
     * dsh-prompt-ErrorNotes-desk 的「提示词 / 错误库」是同一个 slot。
     * 它的 order 是 30，我们用 20，于是排在「提示词」左边。
     *
     * 只有在「简化写字板按钮」开启时才渲染；关闭时返回 null，不占位。
     * 样式刻意跟随该工具条的按钮（24px 高、6px 圆角、细边框），
     * 颜色用主题 token，深浅两套自动跟随。
     */
    function createHeaderButton(React) {
      const h = React.createElement
      return function HoloPlannerButton() {
        const [simple, setSimple] = React.useState(() => {
          loadPlanner()
          return plannerState.simple
        })
        const [off, setOff] = React.useState(() => {
          loadPlanner()
          return plannerState.off
        })

        React.useEffect(() => {
          const seen = () => {
            setSimple(plannerState.simple)
            setOff(plannerState.off)
          }
          plannerWatchers.add(seen)
          return () => { plannerWatchers.delete(seen) }
        }, [])

        if (!simple || off) return null

        const onOpen = () => {
          if (holoPlannerHandle !== null && typeof holoPlannerHandle.toggle === 'function') {
            holoPlannerHandle.toggle()
          }
        }

        return h('button', {
          type: 'button',
          onClick: onOpen,
          title: '打开羊皮纸便笺',
          'aria-label': '打开羊皮纸便笺',
          className: 'holo-planner-btn',
        }, '写字板')
      }
    }

    /**
     * The wordmark as a fixed layer. Everything is written straight to the DOM
     * rather than through React: this element lives outside the React tree, so
     * a re-render of the settings card cannot remount it, and a drag costs one
     * style write per pointer move instead of a component pass.
     */
    function createLogoLayer() {
      loadLogoPlace()

      const root = document.createElement('div')
      root.setAttribute('data-holo-logo', '')
      root.setAttribute('data-holo-logo-edit', 'off')
      root.setAttribute('aria-hidden', 'true')

      const img = document.createElement('img')
      img.src = LOGO_SRC
      img.alt = ''
      img.draggable = false
      root.appendChild(img)

      const grip = document.createElement('span')
      grip.setAttribute('data-holo-logo-grip', '')
      grip.title = '拖动改变大小'
      root.appendChild(grip)

      const readout = document.createElement('span')
      readout.setAttribute('data-holo-logo-readout', '')
      root.appendChild(readout)

      let drag = null

      const paint = () => {
        // Hidden takes precedence over everything else: display:none drops the
        // layer out of layout entirely, so it cannot swallow a click or keep
        // the edit mode alive with nothing visible to grab.
        if (logoState.hidden) {
          root.style.display = 'none'
          root.setAttribute('data-holo-logo-edit', 'off')
          root.setAttribute('aria-hidden', 'true')
          return
        }
        root.style.display = ''
        const size = viewportSize()
        // Viewport units, so the mark follows any resize on its own.
        root.style.left = (logoState.xPct * 100) + 'vw'
        root.style.top = (logoState.yPct * 100) + 'vh'
        root.style.width = (logoState.wPct * 100) + 'vw'
        // On the image, not on the layer: the ring, the grip and the readout are
        // siblings of the image, so this leaves them fully opaque.
        img.style.opacity = String(logoState.alpha)
        if (logoState.edit) {
          root.setAttribute('data-holo-logo-edit', 'on')
          root.removeAttribute('aria-hidden')
          const heightPx = size.w === 0 ? 0 : Math.round(logoState.wPct * size.w / LOGO_ASPECT)
          readout.textContent = Math.round(logoState.xPct * size.w) + ', ' +
            Math.round(logoState.yPct * size.h) + ' · 高 ' + heightPx + 'px'
          // The badge hangs below the mark, centred. Two corrections keep it on
          // screen: it flips above when the bottom strip has no room, and it
          // slides sideways so a mark parked against an edge does not push its
          // own label out of the window. offsetWidth is 0 before the first
          // layout, in which case the CSS preferred corner stands.
          const markW = logoState.wPct * size.w
          const markLeft = logoState.xPct * size.w
          const badgeW = readout.offsetWidth || 0
          const want = markLeft + markW / 2 - badgeW / 2
          const span = Math.max(0, size.w - badgeW - 4)
          readout.style.left = (badgeW === 0 ? 0 : Math.min(Math.max(want, 4), span) - markLeft) + 'px'
          const belowRoom = size.h - (logoState.yPct * size.h) - heightPx
          const flip = belowRoom < 26
          readout.style.top = flip ? 'auto' : 'calc(100% + 6px)'
          readout.style.bottom = flip ? 'calc(100% + 6px)' : 'auto'
        } else {
          root.setAttribute('data-holo-logo-edit', 'off')
          root.setAttribute('aria-hidden', 'true')
        }
      }

      const onDown = (event) => {
        // The idle layer never registers here because it is pointer-events:
        // none; the guard is for the frame between a mode switch and a paint.
        if (!logoState.edit) return
        if (event.button !== 0) return
        event.preventDefault()
        event.stopPropagation()
        drag = {
          mode: event.target === grip ? 'size' : 'move',
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          originX: logoState.xPct,
          originY: logoState.yPct,
          originW: logoState.wPct,
        }
        try { root.setPointerCapture(event.pointerId) } catch (error) { /* ignore */ }
      }

      const onMove = (event) => {
        if (drag === null || drag.pointerId !== event.pointerId) return
        event.preventDefault()
        const size = viewportSize()
        if (size.w === 0 || size.h === 0) return
        if (drag.mode === 'move') {
          logoState.xPct = clampLogoX(drag.originX + (event.clientX - drag.startX) / size.w, logoState.wPct)
          logoState.yPct = clampLogoY(drag.originY + (event.clientY - drag.startY) / size.h, logoState.wPct)
        } else {
          // Resizing from the bottom-right grip follows the pointer diagonally.
          // A wider mark may no longer fit where it sat, so the placement is
          // re-clamped after the width changes.
          const grow = ((event.clientX - drag.startX) + (event.clientY - drag.startY)) / 2
          logoState.wPct = clampLogoWidth(drag.originW + (grow * 2) / size.w)
          logoState.xPct = clampLogoX(logoState.xPct, logoState.wPct)
          logoState.yPct = clampLogoY(logoState.yPct, logoState.wPct)
        }
        paint()
        notifyLogo()
      }

      const onUp = (event) => {
        if (drag === null || drag.pointerId !== event.pointerId) return
        drag = null
        try { root.releasePointerCapture(event.pointerId) } catch (error) { /* ignore */ }
        saveLogoPlace()
        paint()
        notifyLogo()
      }

      // Escape leaves the edit mode without hunting for the settings page.
      const onKey = (event) => {
        if (event.key === 'Escape' && logoState.edit) setLogoEdit(false)
      }

      const seen = () => { paint() }
      logoWatchers.add(seen)
      document.addEventListener('keydown', onKey, true)
      root.addEventListener('pointerdown', onDown)
      root.addEventListener('pointermove', onMove)
      root.addEventListener('pointerup', onUp)
      root.addEventListener('pointercancel', onUp)

      paint()

      return {
        root,
        dispose: () => {
          logoWatchers.delete(seen)
          document.removeEventListener('keydown', onKey, true)
          root.removeEventListener('pointerdown', onDown)
          root.removeEventListener('pointermove', onMove)
          root.removeEventListener('pointerup', onUp)
          root.removeEventListener('pointercancel', onUp)
          setLogoEdit(false)
          const host = root.parentNode
          if (host !== null) host.removeChild(root)
        },
      }
    }

    /** The wheat field that rises from the foot of the sidebar.
     *
     *  A fixed layer on <body>, the same shape the wordmark uses — it only
     *  *measures* the host's sidebar column and copies that rectangle into
     *  viewport pixels. Nothing is appended to a host element any more.
     *
     *  That change is the whole fix. As a child of the column the field had to
     *  win a paint order against an opaque fill the host writes on a descendant
     *  the plugin does not own; a stacking context bolted onto that descendant
     *  did not hold, and writing layout properties onto host elements was the
     *  wrong lever anyway. A fixed box is painted in the root stacking context,
     *  so the only thing it has to beat is the frame — which a z-index of 1
     *  settles. The field is still clipped to the column's width and still
     *  rides along on resize, because both are re-measured rather than inherited.
     *
     *  Height alone is measured, never derived from the width — that is what
     *  keeps the stalks from stretching when the column grows. The top of the
     *  field is pinned to the vertical middle of the account row, so it reads as
     *  growing up to the person's own name rather than to an arbitrary line. */
    function createWheatLayer() {
      if (typeof document === 'undefined') return null
      // The column identifies itself by class suffix, which survives a rebuild
      // of the host's hashed stylesheet; the attribute would too, but the
      // column has no stable one.
      const findColumn = () => document.querySelector('[class*="sidebarCol"]')
      if (findColumn() === null) return null

      const root = document.createElement('div')
      root.id = 'holo-wheat'
      root.setAttribute('aria-hidden', 'true')
      const field = document.createElement('i')
      root.appendChild(field)
      document.body.appendChild(root)

      /** The account row is the one anchor in the column with a stable label;
       *  the fallback keeps the strip visible should the label ever change. */
      const accountRow = () => {
        const column = findColumn()
        if (column !== null) {
          const inside = column.querySelector(ACCOUNT_ROW)
          if (inside !== null) return inside
        }
        return document.querySelector(ACCOUNT_ROW)
      }

      const place = () => perfWatch('meadow.place', () => {
        // Re-queried every measure: a rail collapse replaces the column node,
        // and a cached reference would then report a stale rectangle forever.
        const column = findColumn()
        if (column === null) {
          root.style.width = '0px'
          return
        }
        const box = column.getBoundingClientRect()
        if (box.height <= 0 || box.width <= 0) {
          root.style.width = '0px'
          return
        }
        const row = accountRow()
        let height
        if (row !== null) {
          const at = row.getBoundingClientRect()
          // Middle of the row, measured against the column foot. Rounding keeps
          // the value off the sub-pixel grid so a repeated layout cannot walk.
          height = Math.round(box.bottom - (at.top + at.height / 2))
        } else {
          height = Math.round(box.height * 0.18)
        }
        // Guard rails: a hidden or scrolled-away row can produce nonsense, and
        // a field taller than its column would be drawn under the whole GUI.
        const max = Math.round(box.height)
        if (!Number.isFinite(height)) height = max * 0.18
        height = Math.min(Math.max(height, 24), max)
        // Viewport pixels, because the box is fixed. `bottom` is the distance
        // from the window's foot to the column's foot, so the field stays glued
        // to the sidebar's bottom edge instead of the window's.
        const viewportH = typeof window !== 'undefined' && window.innerHeight > 0
          ? window.innerHeight
          : box.bottom
        root.style.left = Math.round(box.left) + 'px'
        root.style.width = Math.round(box.width) + 'px'
        root.style.bottom = Math.round(Math.max(0, viewportH - box.bottom)) + 'px'
        root.style.height = height + 'px'
      })

      let queued = 0
      const schedule = () => {
        if (queued !== 0) return
        const raf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : null
        if (raf === null) {
          place()
          return
        }
        queued = raf(() => {
          queued = 0
          place()
        })
      }

      // The column changes size when the window resizes, when the rail is
      // collapsed, and when the account row is pushed around by a long session
      // list — a ResizeObserver covers all three without polling. It is attached
      // to whichever node is the column right now and re-attached if that node
      // is swapped out, since fixed positioning needs a fresh rectangle.
      let observer = null
      const Observer = typeof ResizeObserver === 'function' ? ResizeObserver : null
      let watched = null
      const watch = () => {
        if (Observer === null) return
        const column = findColumn()
        if (column === null || column === watched) return
        if (observer !== null) {
          try { observer.disconnect() } catch (error) { /* ignore */ }
        }
        watched = column
        observer = new Observer(schedule)
        try { observer.observe(column) } catch (error) { observer = null; watched = null }
      }
      watch()
      window.addEventListener('resize', schedule)
      // Capture phase: the shell scrolls its own panes, and the column's viewport
      // rectangle moves with them.
      window.addEventListener('scroll', schedule, true)

      place()
      // First paint lands before the shell has settled its layout, so one more
      // measure on the next frame and one after a beat picks up the final row.
      schedule()
      let settle = 0
      try { settle = window.setTimeout(schedule, 400) } catch (error) { settle = 0 }
      // The observer above only fires on size changes; a rail that is swapped
      // for a different node changes identity without changing size, so the
      // placement re-checks the node on the same slow beat.
      let rebind = 0
      try {
        rebind = window.setInterval(() => { watch(); schedule() }, 2000)
      } catch (error) { rebind = 0 }

      return {
        root,
        dispose: () => {
          window.removeEventListener('resize', schedule)
          window.removeEventListener('scroll', schedule, true)
          if (settle !== 0) window.clearTimeout(settle)
          if (rebind !== 0) window.clearInterval(rebind)
          if (queued !== 0 && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(queued)
          if (observer !== null) observer.disconnect()
          if (root.parentNode !== null) root.parentNode.removeChild(root)
        },
      }
    }

    /** Her, looping behind the right column -- on that column's start page and
     *  nowhere else.
     *
     *  The request was explicit: the plate must not follow anyone into a working
     *  page. So this layer is not permanent -- entering the start page builds
     *  the <video>, leaving it takes the element out of the document and drops
     *  its source. A decoder is the expensive part of a layer like this, and an
     *  idle decoder behind a page nobody is reading buys nothing.
     *
     *  Which page is the start page is the shell's answer, not a guess: the
     *  right column marks its panel with `data-sidebar-right-panel`, its
     *  expanded state with `data-sidebar-right-open`, and its own start page is
     *  the guide element carrying `data-sidebar-right-guide`. Watching those
     *  three means no session-id heuristics and no polling for the tab.
     *
     *  `clearFills` exists because a negative-index layer is painted behind
     *  in-flow backgrounds. The fills that matter (the frame, the column, the
     *  column's panel, and any full-bleed child of it) belong to the shell, so
     *  their inline values are remembered and put back exactly as they were --
     *  the plugin never leaves a host element permanently transparent. This is
     *  the source package's own rule, only retargeted: it cleared the left
     *  column and its ancestors, this clears the right one.
     *
     *  See the STYLE comment on #holo-scene for why the video is oversized and
     *  cropped rather than scaled to the column. */
    function createScene(announce) {
      if (typeof document === 'undefined' || document.body === null) return null
      const root = document.createElement('div')
      root.id = 'holo-scene'
      root.setAttribute('aria-hidden', 'true')
      const clip = document.createElement('div')
      clip.className = 'holo-scene-clip'
      // Painted directly above the video (enter() inserts the <video> before
      // scrim, which puts it above this layer) so its backdrop-filter samples
      // the plate itself. Two narrow bands, one per edge -- see the CSS note on
      // why a single full-bleed element wastes four fifths of the blur work.
      const blurL = document.createElement('div')
      blurL.className = 'holo-scene-blur left'
      const blurR = document.createElement('div')
      blurR.className = 'holo-scene-blur right'
      const scrim = document.createElement('div')
      scrim.className = 'holo-scene-scrim'
      const veil = document.createElement('div')
      veil.className = 'holo-scene-veil'
      clip.appendChild(blurL)
      clip.appendChild(blurR)
      clip.appendChild(scrim)
      clip.appendChild(veil)
      root.appendChild(clip)
      // Start collapsed: the plate only takes up the column's width once the
      // column's own start page is actually on screen, so an idle plugin owns
      // no space.
      clip.style.width = '0px'
      document.body.appendChild(root)

      // ---- click target for her line -------------------------------------
      // **没有元素了。** 命中区现在只是一个矩形（band）+ 一次坐标比较。
      // 为什么不再用透明层：那一层会连同宿主控件一起吃掉点击 —— 右栏的标签栏
      // 与分屏 / 全屏 / 关闭按钮都在它下面。靠「内缩一点」只能躲开按下时知道的
      // 那几颗按钮，右栏一换内容就复发。改成坐标判定后，命中的是自己的控件就
      // 直接放行（INTERACTIVE），宿主的按钮永远不会输。
      //
      // Shape: a fixed proportion of the plate (top 62%), NOT traced around
      // her — the six standby clips are swappable and she stands differently in
      // each, so a silhouette would miss on most of them.
      const band = { left: 0, top: 0, width: 0, height: 0, live: false }
      /** 点在这些上一律不算「点她」：宿主的控件，以及本插件自己的浮层。 */
      const INTERACTIVE = 'button, a[href], input, textarea, select, label, summary, '
        + '[role="button"], [role="tab"], [role="menuitem"], [role="option"], [role="link"], '
        + '[contenteditable=""], [contenteditable="true"], [data-sidebar-right-guide-entry], '
        + '[data-holo-planner], [data-holo-voice-bubble], #holo-peek'
      const inBand = (x, y) => band.live
        && x >= band.left && x <= band.left + band.width
        && y >= band.top && y <= band.top + band.height
      const plainTarget = (target) => {
        if (typeof Element === 'undefined' || !(target instanceof Element)) return true
        try { return target.closest(INTERACTIVE) === null } catch (error) { return true }
      }
      let hovering = false
      const setHover = (on) => {
        if (on === hovering) return
        hovering = on
        const html = document.documentElement
        try {
          if (on) html.setAttribute('data-holo-scene-hover', 'on')
          else html.removeAttribute('data-holo-scene-hover')
        } catch (error) { /* ignore */ }
      }
      /** 旧调用点的兼容壳：place() 只往 band 里写数，sync / enter / leave 只翻 live。 */
      const hit = {
        show(on) {
          band.live = Boolean(on) && band.width > 0 && band.height > 0
          if (!band.live) setHover(false)
        },
      }

      /** Her line for this plate. One element, rewound per tap. */
      let sceneVoice = null

      const speak = (at) => {
        // 总开关关着就只留字幕（字幕归「台词字幕」那个开关管，与这里无关）。
        try {
          if (!readVoiceOff()) {
            if (sceneVoice === null) {
              sceneVoice = new Audio(SCENE_VOICE_SRC)
              sceneVoice.preload = 'auto'
            }
            sceneVoice.pause()
            sceneVoice.currentTime = 0
            const started = sceneVoice.play()
            if (started !== undefined && started.catch === 'function') started.catch(() => {})
          }
        } catch (error) { /* audio unavailable: the caption still shows */ }
        // 锚在点击位置（一个 2x2 的小方块）：她站在画面里时气泡仍在她肩上，
        // 探头关掉时贴着点下去的那一处。
        if (typeof announce === 'function') announce('scene', at)
      }

      /**
       * Is a document-level modal open?
       *
       * The image lightbox is portalled to <body> as
       *   <div role="dialog" aria-modal="true" class="backdrop">
       * with its own close button in the top-right corner. Because it does NOT
       * replace the right column's start page, gateOpen() stays true while it is
       * up -- which is why the hit band kept covering it and swallowing the ✕.
       *
       * Only role="dialog" / aria-modal are consulted. Deliberately NOT
       * role="menu" or role="listbox": those are dropdowns that open while the
       * plate is legitimately in use, and yielding to them would make her
       * unclickable for no reason.
       */
      const modalOpen = () => {
        try {
          return document.querySelector('[role="dialog"], [aria-modal="true"]') !== null
        } catch (error) {
          return false
        }
      }

      const onHit = (event) => {
        if (event.button !== undefined && event.button !== 0) return
        if (!inBand(event.clientX, event.clientY)) return
        // 命中的是控件 ⇒ 这一下不是点她（宿主的标签栏 / 分屏 / 全屏 / 关闭都在这里赢）。
        if (!plainTarget(event.target)) return
        // 拖选文字结束时也会派发 click，那一下同样不是点她。
        try {
          const sel = typeof window.getSelection === 'function' ? window.getSelection() : null
          if (sel !== null && !sel.isCollapsed && String(sel).trim() !== '') return
        } catch (error) { /* ignore */ }
        // Belt and braces: sync() already drops the band while a modal is up, but
        // a click landing in the same frame would otherwise still get through.
        if (modalOpen()) return
        let stillOpen = false
        try {
          stillOpen = gateOpen()
        } catch (error) {
          stillOpen = false
        }
        if (stillOpen) speak({ left: event.clientX - 1, top: event.clientY - 1, width: 2, height: 2 })
      }
      // Capture phase: the right column's own handlers may stop a click before it
      // bubbles up to the document, and a bubbling listener would then never hear
      // the tap. Nothing is stopped or prevented here, so the host still gets every
      // click it was going to get.
      document.addEventListener('click', onHit, true)
      const onHover = (event) => {
        setHover(inBand(event.clientX, event.clientY) && plainTarget(event.target))
      }
      document.addEventListener('pointermove', onHover, { passive: true })

      let video = null
      let on = false
      let watched = null
      let raf = 0
      const cleared = []

      // The right column's panel. It is the one stable handle this shell offers:
      // the class names are build hashes, the attributes are not.
      //
      // One panel exists per session and parked sessions stay in the document
      // with a `hidden` attribute, so the first match is not necessarily the one
      // on screen. The visible one is the column that is actually standing
      // there.
      const visible = (el) => {
        if (el === null || el === undefined) return false
        if (el.hasAttribute('hidden')) return false
        if (el.getAttribute('aria-hidden') === 'true') return false
        if (typeof el.getClientRects === 'function' && el.getClientRects().length === 0) return false
        return true
      }
      const findColumn = () => {
        const all = document.querySelectorAll('[data-sidebar-right-panel]')
        if (all !== null && all !== undefined && typeof all.length === 'number') {
          for (let i = 0; i < all.length; i += 1) {
            if (visible(all[i])) return all[i]
          }
        }
        const one = document.querySelector('[data-sidebar-right-panel]')
        return one === null || one === undefined ? null : one
      }

      // The right column's start page -- the guide tab the shell ships. Its
      // presence is the whole on/off rule: it is rendered only while that column
      // shows its own start page, so opening a file, a terminal or the browser
      // there removes it, and the plate goes with it.
      //
      // Scoped to the visible column on purpose: a parked session keeps its own
      // panel in the document, and the guide of a hidden one is not the surface
      // on screen.
      const findGate = () => {
        const col = findColumn()
        const scope = col === null ? document : col
        const all = scope.querySelectorAll('[data-sidebar-right-guide]')
        if (all !== null && all !== undefined && typeof all.length === 'number') {
          for (let i = 0; i < all.length; i += 1) {
            if (visible(all[i])) return all[i]
          }
          return null
        }
        return null
      }

      const clearOne = (el) => {
        if (el === null || el === undefined) return
        if (el.dataset !== undefined && el.dataset.holoSceneFill === 'cleared') return
        let bg = ''
        try { bg = getComputedStyle(el).backgroundColor } catch (error) { bg = '' }
        if (bg === '' || bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') return
        el.setAttribute('data-holo-scene-fill', 'cleared')
        el.style.setProperty('background-color', 'transparent', 'important')
        cleared.push(el)
      }

      // This is the source package's own rule, moved to the right column: any
      // box that covers most of the column hides the plate, so its fill is
      // cleared while the plate is up. The size threshold is what keeps the
      // guide's entry capsules (small, opaque by design) intact -- only the
      // full-bleed panels behind them lose their paint.
      //
      // The column itself paints nothing, but its ancestors do: the frame
      // carries `--dsw-alias-bg-base`, and the shell has moved that fill between
      // the frame and the column across versions. So the ancestor chain is
      // cleared too, up to (never past) the body, and every change is recorded
      // for an exact restore.
      const clearFills = () => {
        const col = findColumn()
        if (col === null) return
        const rect = col.getBoundingClientRect()
        if (rect.width >= 40 && rect.height >= 40) {
          const all = col.querySelectorAll('*')
          for (let i = 0; i < all.length; i += 1) {
            const box = all[i].getBoundingClientRect()
            if (box.width < rect.width * 0.85 || box.height < rect.height * 0.5) continue
            clearOne(all[i])
          }
        }
        let node = col
        for (let i = 0; i < 7 && node !== null && node !== undefined; i += 1) {
          clearOne(node)
          if (node === document.body) break
          node = node.parentElement
        }
      }

      const restoreFills = () => {
        while (cleared.length > 0) {
          const el = cleared.pop()
          try {
            el.style.removeProperty('background-color')
            el.removeAttribute('data-holo-scene-fill')
          } catch (error) { /* a detached node needs no restore */ }
        }
      }

      // Which clips need the CSS flip. The video is centred in the slice
      // (`left: calc(50% - 304px)`), so the slice's centre and the video's own
      // centre coincide and a plain centre origin flips the plate in place.
      const applyMirror = (name) => {
        if (video === null) return
        video.style.setProperty('transform-origin', '50% 50%')
        if (SCENE_CSS_MIRRORED.indexOf(name) >= 0) video.classList.add('is-mirrored')
        else video.classList.remove('is-mirrored')
      }

      // Where the first quick-action card starts, in viewport coordinates.
      //
      // The start page's entries (工作区文件 / 新建终端 / 浏览器 ...) are
      // <button data-sidebar-right-guide-entry> elements laid out at the top of
      // the column. The hit band used to be measured from the column's own top
      // and stopped at a flat 62% of the plate, which put its lower edge in the
      // middle of those buttons -- clicking 工作区文件 or 新建终端 landed on the
      // band and her line played instead of the action running.
      //
      // The entries are centred vertically (`justify-content: center` with
      // `min-height: 100%`), so their top edge moves whenever the window
      // height changes. That is why this is a live measurement taken inside
      // place() rather than a constant worked out once.
      //
      // Returns null when no entry is on screen (a different tab in that
      // column), in which case the caller keeps the plain proportion.
      const guideEntryTop = () => {
        const col = findColumn()
        const scope = col === null ? document : col
        let best = null
        try {
          const all = scope.querySelectorAll('[data-sidebar-right-guide-entry]')
          if (all !== null && all !== undefined && typeof all.length === 'number') {
            for (let i = 0; i < all.length; i += 1) {
              const el = all[i]
              if (!visible(el)) continue
              const box = el.getBoundingClientRect()
              if (box.height <= 0) continue
              if (best === null || box.top < best) best = box.top
            }
          }
        } catch (error) {
          return null
        }
        return best
      }

      const place = () => {
        const col = findColumn()
        if (col === null) {
          clip.style.width = '0px'
          hit.show(false)
          return false
        }
        const box = col.getBoundingClientRect()
        if (box.width <= 0) {
          clip.style.width = '0px'
          hit.show(false)
          return false
        }
        // Cap the slice at the plate's own width and re-centre it inside the
        // column. The mask's fade band is a percentage OF THE SLICE, so a slice
        // wider than the 608px plate put the whole band in the empty margin
        // beside the artwork and left the artwork's edge hard. Capping makes the
        // slice edge and the visible edge the same line again, whatever the
        // column's width is.
        const plate = Math.min(Math.round(box.width), SCENE_PLATE_WIDTH)
        clip.style.left = Math.round(box.left + (box.width - plate) / 2) + 'px'
        clip.style.width = plate + 'px'
        // Mirror the same rectangle onto the hit band. The band keeps the
        // plate's own 608x1080 proportion, so it covers the same part of the
        // artwork whatever the column width is.
        band.left = Math.round(box.left + (box.width - plate) / 2)
        band.width = plate
        // The band is the whole plate now. It used to start a constant distance
        // below the column's top to keep off the header row; that is not needed
        // any more, because a hit that lands on a control is ignored outright
        // (see plainTarget) instead of being avoided by geometry.
        const top = Math.round(box.top)
        band.top = top
        let height = Math.round(plate * (1080 / 608) * 0.62)
        // Never reach into the quick-action cards. Their top edge is measured
        // live (see guideEntryTop) because the shell centres them vertically and
        // they shuffle as the window resizes. A 6px gap keeps the band off the
        // button's own rounded corner, where a stray click would otherwise land
        // on whichever of the two sits on top.
        const entryTop = guideEntryTop()
        if (entryTop !== null) {
          // Measured from the band's own top, which is the column's top now.
          const room = Math.round(entryTop - top) - 6
          if (room < height) height = room
        }
        // A column too short to leave any room collapses the band to zero
        // instead of going negative. The height is always written, even when it
        // is 0: place() must not leave a stale taller value behind, because the
        // caller (sync) is what decides whether the band is shown at all.
        if (height < 0) height = 0
        band.height = height
        // Tell the caller whether there is any clickable band left, so sync can
        // keep it out of the tree entirely rather than displaying a 0-height
        // box. A zero-height element eats no clicks either way; hiding it just
        // keeps the DOM honest.
        return height > 0
      }

      const play = () => {
        if (video === null) return
        try {
          const started = video.play()
          if (started !== null && started !== undefined && typeof started.catch === 'function') {
            started.catch(() => { /* a background clip that cannot autoplay is not an error */ })
          }
        } catch (error) { /* ignore */ }
      }

      // Switching the clip from the settings page: the page writes the choice and
      // fires the event, this layer only has to re-point the source. The video
      // element is reused rather than rebuilt so the layer never flickers out.
      //
      // `sync()` runs unconditionally afterwards because the choice can also
      // move the layer in or out of existence: picking the off switch has to
      // tear the plate down (no DOM mutation happens, so the observer will not
      // do it for us), and picking a clip again while the layer is down has to
      // bring it back up.
      //
      // This listener is registered for the layer's whole life, NOT inside
      // enter(). Registering it on entry left the off switch one-way: once the
      // plate was gone nobody was left listening, so choosing a clip again did
      // nothing until a restart.
      const onSceneChange = () => {
        try {
          const name = readSceneName()
          if (video !== null && name !== SCENE_OFF) {
            video.src = sceneSrcFor(name)
            applyMirror(name)
            video.load()
            play()
          }
        } catch (error) { /* ignore */ }
        sync()
      }
      window.addEventListener(SCENE_CHANGE_EVENT, onSceneChange)

      const enter = () => {
        if (on) return
        on = true
        document.documentElement.setAttribute('data-holo-scene', 'on')
        video = document.createElement('video')
        video.className = 'holo-scene-img'
        video.muted = true
        video.loop = true
        video.playsInline = true
        video.autoplay = true
        video.preload = 'auto'
        video.setAttribute('aria-hidden', 'true')
        video.setAttribute('muted', '')
        const name = readSceneName()
        video.src = sceneSrcFor(name)
        applyMirror(name)
        clip.insertBefore(video, scrim)
        place()
        clearFills()
        // place() runs again once the band is displayable: the cards' own
        // positions are only final after the plate is in the tree, and the band
        // is measured against them (see guideEntryTop).
        hit.show(true)
        const hasBand = place()
        if (hasBand === false) hit.show(false)
        play()
      }

      const leave = () => {
        if (!on) return
        on = false
        hit.show(false)
        document.documentElement.removeAttribute('data-holo-scene')
        restoreFills()
        if (video !== null) {
          try { video.pause() } catch (error) { /* ignore */ }
          // Dropping the source is what actually frees the decoder; a paused
          // <video> left in the tree keeps its buffers.
          try { video.removeAttribute('src'); video.load() } catch (error) { /* ignore */ }
          if (video.parentNode !== null) video.parentNode.removeChild(video)
          video = null
        }
        clip.style.width = '0px'
        hit.show(false)
      }

      // The on/off rule: the column is expanded and its own start page -- the
      // guide -- is rendered. That is the only surface this plate belongs to.
      // Opening a file, a terminal or the browser in that column replaces the
      // guide, so the plate leaves with it, and a collapsed column shows nothing
      // because there is no column to stand behind.
      const gateOpen = () => {
        // The off switch in the settings page wins over the column's state: with
        // it selected there is no plate at all, so the layer never even enters.
        if (readSceneName() === SCENE_OFF) return false
        const panel = findColumn()
        if (panel === null) return false
        if (!panel.hasAttribute('data-sidebar-right-open')) return false
        // Fullscreen: the panel is laid over the whole conversation instead of
        // beside it. Clearing its fills there would let the conversation show
        // through the start page, and the 608px plate sat as a cropped strip in
        // the middle -- so the plate stays down while the column is fullscreen.
        if (panel.getAttribute('data-sidebar-right-panel') === 'fullscreen') return false
        return findGate() !== null
      }

      const sync = () => perfWatch('scene.sync', () => {
        let show = false
        try {
          show = gateOpen()
        } catch (error) {
          show = false
        }
        // The hit band follows the gate AND yields to document-level modals.
        //
        // The modal case is the one that bit: the image lightbox is portalled to
        // <body> with role="dialog" aria-modal="true" and does NOT replace the
        // right column's start page, so `show` stays true and the band kept
        // covering the lightbox -- its top-right ✕ swallowed the click and her
        // line played instead of closing the image.
        if (show && !modalOpen()) {
          hit.show(place() !== false)
        } else {
          hit.show(false)
        }
        if (show && !on) enter()
        else if (!show && on) leave()
        else if (on) { place(); clearFills() }
      })

      const schedule = () => {
        if (raf !== 0) return
        const frame = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : null
        if (frame === null) { sync(); return }
        raf = frame(() => { raf = 0; sync() })
      }

      // The gate is a set of attribute writes on the right column plus the
      // guide's own insertion, so one observer covers both: the column opening
      // or closing, and the guide appearing or being replaced.
      let observer = null
      const Observer = typeof MutationObserver === 'function' ? MutationObserver : null
      if (Observer !== null) {
        observer = new Observer(schedule)
        try {
          observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: [
              'data-sidebar-right-open',
              'data-sidebar-right-panel',
              'data-sidebar-right-tab',
            ],
          })
        } catch (error) { observer = null }
      }

      // 拖窗口期间做两件减负的事：摘掉背板模糊（底下是逐帧变的视频，尺寸一变
      // 模糊核就要重算采样范围），并停住视频解码（解码与模糊重采样同时进行是
      // 这套组合里最贵的一档）。静下来 220ms 再补回来。
      // 降载只在这次 resize 洪流的第一下发一次 —— class 切换和 video.pause()
      // 都不便宜，60Hz 下每次都做反而又添一笔。之后只把恢复的定时器往后推。
      // 滚动不走这条：滚动太频繁，照做会把右栏的模糊一直按在地上，视觉上反而怪。
      let resizeSettle = 0
      let resizeSoft = false
      const onResize = () => {
        schedule()
        if (!resizeSoft) {
          resizeSoft = true
          blurL.classList.add('is-soft')
          blurR.classList.add('is-soft')
          if (video !== null && !document.hidden) { try { video.pause() } catch (error) { /* ignore */ } }
        }
        clearTimeout(resizeSettle)
        resizeSettle = setTimeout(() => {
          resizeSettle = 0
          resizeSoft = false
          blurL.classList.remove('is-soft')
          blurR.classList.remove('is-soft')
          if (!document.hidden) play()
        }, 220)
      }
      const onVisible = () => {
        if (!on || video === null) return
        if (document.hidden) { try { video.pause() } catch (error) { /* ignore */ } }
        else play()
      }
      window.addEventListener('resize', onResize)
      window.addEventListener('scroll', schedule, true)
      document.addEventListener('visibilitychange', onVisible)

      // A rail collapse swaps the column for a different node; the fills then
      // have to be cleared again on the new one. Cheap re-check on a slow beat,
      // and only while the plate is up.
      let rebind = 0
      try {
        rebind = window.setInterval(() => {
          if (!on) return
          const col = findColumn()
          // 只在列节点真的被换掉时才重做。原注释就是这个目的，但代码只赋值不判断，
          // 于是每 1.2 秒无条件跑 place() + clearFills() —— 而 clearFills 会遍历整列
          // 所有后代逐个 getBoundingClientRect，静置时这就是纯白烧的持续开销。
          // 列节点内部的 DOM 变动由上面那个 MutationObserver → sync() 覆盖，不会漏。
          if (col === watched) return
          watched = col
          place()
          clearFills()
        }, 1200)
      } catch (error) { rebind = 0 }

      sync()

      return {
        root,
        dispose: () => {
          window.removeEventListener('resize', onResize)
          window.removeEventListener('scroll', schedule, true)
          if (resizeSettle !== 0) clearTimeout(resizeSettle)
          document.removeEventListener('visibilitychange', onVisible)
          window.removeEventListener(SCENE_CHANGE_EVENT, onSceneChange)
          if (rebind !== 0) window.clearInterval(rebind)
          if (raf !== 0 && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(raf)
          if (observer !== null) observer.disconnect()
          leave()
          document.removeEventListener('click', onHit, true)
          document.removeEventListener('pointermove', onHover)
          setHover(false)
          if (sceneVoice !== null) {
            try { sceneVoice.pause() } catch (error) { /* ignore */ }
            sceneVoice = null
          }
          if (root.parentNode !== null) root.parentNode.removeChild(root)
        },
      }
    }

    /* ═══ 会话头像：设置键、默认头像与装饰层 ═══════════════════════════════

       功能：给会话双方各配一张头像，消息像好友聊天一样左右分列。

       做法是**纯 DOM 装饰**：给宿主已经渲染出来的消息行补一个头像节点，
       不改任何官方组件的代码、也不注册任何插槽。官方聊天列表的消息渲染器
       是按 kind 注册的（conversation.chat.node 的 user / assistant-step 两个
       key），注册同名 key 是**替换**官方渲染器 —— 那等于把宿主的消息卡片整个
       接过来养，升级一次就崩一次。而「在旁边放一张脸」只需要两件东西：一个
       稳定的选择器（data-chat-flow-kind，官方 ChatNodeSeat 写在每个消息行上的
       属性）与一个观察者（消息是动态插入的）。

       与 wallpaper-engine 那份的差别（这件事照抄不了的地方）：
         · 设置**全在 localStorage**，没有宿主设置 store。四个键：
           avatar-on（总开关）/ avatar-user / avatar-ai（文件名）/ avatar-repeat。
         · 图片本体由宿主落在 ~/.dsh-theme-holo/avatars/，路由 /holo-avatar/<side>，
           见 index.js。名字进 URL 的查询串当缓存键。
         · 面板改了设置就 dispatch AVATAR_CHANGE_EVENT ⇒ 本层重读一次。

       不变量：
         · **关掉 = 逐字节回到原生**：摘节点、抹行标记、撤 html 属性与两个
           变量、断开观察者。宿主 DOM 上不留任何痕迹。
         · **只碰消息行**：user / steering / assistant-step 三种 kind。
           工具调用、压缩标记、回合尾巴一律不碰（那些不是「好友发的消息」）。
         · **幂等**：同一个消息行只补一次（data-holo-avatar-row 是标记）；
           设置变化时就地更新已补节点的图与形状，不重建 DOM。
         · **不假设头像是行首**：第三方插件也会往这一行里塞东西、而且常常插到
           最前面 ⇒ 找节点一律按类名扫**直接子元素**，否则下一次 sweep 会把
           「首个子节点不是头像」误判成「节点没了」，再补一张脸。
         · **默认头像是画出来的、不是资源**：两张内置 SVG，不占安装包体积，
           也不随 npm 版本漂。
    */

    /** 三种「消息行」的 kind（官方 ChatNodeSeat 的 data-chat-flow-kind 值）→ 头像属于哪一方。 */
    const AVATAR_FLOW_SIDES = { user: 'user', steering: 'user', 'assistant-step': 'ai' }
    /** 消息行的选择器（只扫这三种）。 */
    const AVATAR_ROW_SELECTOR = '[data-chat-flow-kind="user"], [data-chat-flow-kind="steering"], [data-chat-flow-kind="assistant-step"]'
    /**
     * **全部**会话流行的选择器（分组用）。分组必须看见工具调用 / 思考过程这些
     * 不补头像的行：它们承载宿主的折叠状态，决定哪一条助手行才是屏幕上真正
     * 可见的「段首」。
     */
    const AVATAR_FLOW_ROW_SELECTOR = '[data-chat-flow-kind]'
    /** 宿主写在每条流条目上的回合号：同一回合的助手行按间隔露脸。 */
    const AVATAR_TURN_ATTR = 'data-chat-turn'
    /** 宿主「这一行属于折叠中的过程窗口」的标记 —— 折叠行不占「段首」也不计数。 */
    const AVATAR_FOLD_ATTR = 'data-turn-process-hidden'

    /** 注入标记：行上是 data-holo-avatar-row="<side>"，头像是 .holo-avatar 节点。 */
    const AVATAR_ROW_ATTR = 'data-holo-avatar-row'
    const AVATAR_NODE_CLASS = 'holo-avatar'
    const AVATAR_NODE_ATTR = 'data-holo-avatar-node'
    /** 「连续同侧消息的后续行」标记：加在**头像节点**上，CSS 只做 visibility: hidden。 */
    const AVATAR_CONT_CLASS = 'holo-avatar--cont'
    /** 同一件事在**行**上的标记（只给助手侧续行）：让该行退化成单列、列间距归零。 */
    const AVATAR_CONT_ROW_ATTR = 'data-holo-avatar-cont'
    /** 开关属性与两个观感变量（样式表里那一段读它们）。 */
    const AVATAR_ATTR = 'data-holo-avatar'
    const AVATAR_VAR_SIZE = '--holo-avatar-size'
    const AVATAR_VAR_ROUND = '--holo-avatar-round'
    /** 「这张图试过、加载失败」的记账属性（值 = 失败时那个 URL）：失败后按「没设置过」画内置头像。 */
    const AVATAR_IMG_FAILED = 'data-holo-avatar-imgfail'
    /** 「这一行已经交给可见性观察器」的登记标记（避免重复 observe）。 */
    const AVATAR_WATCHED_ATTR = 'data-holo-avatar-watched'
    /** 未装饰的行上暂存的「该不该露脸」结论：装饰时照抄，免得等下一次分组重算。 */
    const AVATAR_CONT_PENDING_ATTR = 'data-holo-avatar-cont-pending'

    /** 设置键（localStorage）。数据名与宿主路由的 side 名一致。 */
    const AVATAR_ON_KEY = 'dsh-theme-holo.avatar-on'
    const AVATAR_USER_KEY = 'dsh-theme-holo.avatar-user'
    const AVATAR_AI_KEY = 'dsh-theme-holo.avatar-ai'
    const AVATAR_REPEAT_KEY = 'dsh-theme-holo.avatar-repeat'
    /** 面板改了任何头像设置就 dispatch 一次；装饰层重读一遍。 */
    const AVATAR_CHANGE_EVENT = 'dsh-theme-holo:avatar-change'
    /** 头像边长（px）。这一版固定一档，不做滑块 —— 只求「配张脸」。 */
    const AVATAR_SIZE_PX = 40
    /** 助手头像再露脸的间隔（默认可与合法域）：1 = 每条都露，越大越稀。 */
    const AVATAR_REPEAT_DEFAULT = 6
    const AVATAR_REPEAT_MIN = 1
    const AVATAR_REPEAT_MAX = 30
    /** 上传路由前缀（与宿主半 index.js 的 AVATAR_BASE 同名，同源相对路径）。 */
    const AVATAR_ROUTE_BASE = '/holo-avatar/'
    /** 导入前缩到的边长：屏上最大也就 40px，512 够两倍屏用。 */
    const AVATAR_IMPORT_BOX = 512

    /**
     * 读一次头像设置。缺键 / 坏值一律回落默认，绝不抛 ——
     * 它会被观察者回调与面板渲染反复调用，抛一次就整层挂掉。
     */
    function readAvatarSettings() {
      const readStr = (key) => {
        try { return localStorage.getItem(key) || '' } catch (error) { return '' }
      }
      const rawRepeat = Number(readStr(AVATAR_REPEAT_KEY))
      // 0 / NaN / 空串都当「没设过」：合法域从 1 起，所以 0 不可能是用户的选择。
      const repeat = Number.isFinite(rawRepeat) && rawRepeat >= AVATAR_REPEAT_MIN
        ? Math.min(AVATAR_REPEAT_MAX, Math.round(rawRepeat))
        : AVATAR_REPEAT_DEFAULT
      return {
        on: readStr(AVATAR_ON_KEY) === '1',
        user: readStr(AVATAR_USER_KEY),
        ai: readStr(AVATAR_AI_KEY),
        repeat,
      }
    }

    /**
     * 头像图的 URL：/holo-avatar/<side>?v=<文件名>。
     * 文件名进查询串既是「这一方到底设置过没有」的判据，也是**缓存键** ——
     * 换图 ⇒ 换名 ⇒ URL 变（路由那边因此敢给长缓存）。
     * 没设置过就返回空串（调用方画内置默认头像）。
     */
    function avatarImageUrl(side, settings) {
      const s = settings || readAvatarSettings()
      const name = side === 'ai' ? s.ai : s.user
      if (!name) return ''
      return AVATAR_ROUTE_BASE + side + '?v=' + encodeURIComponent(name)
    }

    /**
     * 内置默认头像的**零件表**（唯一真源）。
     *
     * 两侧都画在 0..16 的方格上，`currentColor` 上色、fill="none" + 描边 ——
     * 于是它们自动跟随主题的文字色，深浅两套都不需要第二份配色。
     *   · user = 人像（头 + 肩），最不容易被误读的一张。
     *   · ai   = **一穗麦子**（中轴 + 两对谷粒）：赫萝与罗伦斯的记号，也是
     *            「麦秋晨光」这套配色的来处。不画品牌鲸 —— 头像位是角色自己的，
     *            不是广告位。
     */
    const AVATAR_GLYPH_PARTS = {
      user: [
        ['circle', { cx: '8', cy: '5.6', r: '2.5' }],
        ['path', { d: 'M3.4 13.2c0-2.3 2.1-3.8 4.6-3.8s4.6 1.5 4.6 3.8' }],
      ],
      ai: [
        ['path', { d: 'M8 15V4.4' }],
        ['path', { d: 'M8 5.6C6.9 5.6 6 6.5 6 7.6s.9 2 2 2' }],
        ['path', { d: 'M8 5.6C9.1 5.6 10 6.5 10 7.6s-.9 2-2 2' }],
        ['path', { d: 'M8 9C6.9 9 6 9.9 6 11s.9 2 2 2' }],
        ['path', { d: 'M8 9C9.1 9 10 9.9 10 11s-.9 2-2 2' }],
      ],
    }
    const AVATAR_GLYPH_VIEW_BOX = '0 0 16 16'

    /** 默认头像的 SVG 字符串（DOM 的 innerHTML 用）。 */
    function avatarGlyphSvgString(side, size) {
      const parts = AVATAR_GLYPH_PARTS[side] || AVATAR_GLYPH_PARTS.user
      const px = Number(size) > 0 ? Number(size) : 16
      const attrs = 'viewBox="' + AVATAR_GLYPH_VIEW_BOX + '" width="' + px + '" height="' + px
        + '" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"'
        + ' stroke-linejoin="round" aria-hidden="true" focusable="false"'
      const inner = parts.map(([tag, a]) => '<' + tag + ' '
        + Object.keys(a).map((k) => k + '="' + a[k] + '"').join(' ') + '/>').join('')
      return '<svg ' + attrs + '>' + inner + '</svg>'
    }

    /* ── 裁切取景：几何口径照 wallpaper-engine 那份 ─────────────────────────
       口径一句话：方形取景框边长 AVATAR_CROP_VIEW；`zoom = 1` 时图**短边刚好铺满**
       取景框（cover 语义 —— 再小就会在框里露白），放大只增不减。x / y 是 -1..1 的
       归一化平移，边界取「图不能露出空白」的最大可移动量。

       为什么平移存归一化值而不是像素：像素值在缩放后会失配（同一个 20px 偏移，
       zoom=1 时还看得见、zoom=4 时早就出框了）。归一化到「可用位移」上，缩放后
       边界自然跟着变，不需要额外的钳位状态机。
    */
    const AVATAR_CROP_VIEW = 260
    const AVATAR_CROP_ZOOM_MIN = 1
    const AVATAR_CROP_ZOOM_MAX = 4
    /** 待裁的原图与目标 side：**只存内存**，唯一消费者是这一次弹窗（不是设置）。 */
    let avatarCropPending = null

    /**
     * 取景框里那张图的实际绘制几何（换算成「显示 px」）。
     *
     * 唯一实现：弹窗渲染与真正裁切都读它，两处算法不会漂 ——
     * 「屏上看到的那一块」与「切出来那一块」因此必然逐像素对应。
     */
    function avatarCropGeometry(w, h, zoom, x, y) {
      const W = Number(w) || 0
      const H = Number(h) || 0
      const z = Math.max(AVATAR_CROP_ZOOM_MIN, Number(zoom) || AVATAR_CROP_ZOOM_MIN)
      if (!W || !H) return { dw: 0, dh: 0, dx: 0, dy: 0, base: 1 }
      const base = AVATAR_CROP_VIEW / Math.min(W, H) // 短边铺满
      const dw = W * base * z
      const dh = H * base * z
      const slackX = Math.max(0, (dw - AVATAR_CROP_VIEW) / 2)
      const slackY = Math.max(0, (dh - AVATAR_CROP_VIEW) / 2)
      const nx = Math.max(-1, Math.min(1, Number(x) || 0))
      const ny = Math.max(-1, Math.min(1, Number(y) || 0))
      return {
        dw, dh, base,
        dx: -slackX * nx, // 向右拖（nx>0）⇒ 图左移
        dy: -slackY * ny,
      }
    }

    /** 取景框里被框住那一块在原图里的边长（像素）。 */
    function avatarCropSourceSide(w, h, zoom) {
      const geo = avatarCropGeometry(w, h, zoom, 0, 0)
      const z = Math.max(AVATAR_CROP_ZOOM_MIN, Number(zoom) || AVATAR_CROP_ZOOM_MIN)
      // 显示 px → 原图 px 的换算系数
      const perSrc = 1 / (geo.base * z)
      return { perSrc, side: AVATAR_CROP_VIEW * perSrc }
    }

    /**
     * 把选中的图缩到 box 见方以内（等比，不裁）。
     *
     * 裁切已经产出正方形，这一步只是把边长收敛到 512 —— 原图 3000px 时裁出来
     * 还有 2500px，直接上传是白耗流量（屏上只显示 40px）。
     */
    function scaleBlobToBox(blob, box) {
      return new Promise((resolve, reject) => {
        let objectUrl = ''
        try { objectUrl = URL.createObjectURL(blob) } catch (error) { reject(new Error('无法读取裁好的图')); return }
        const revoke = () => { try { URL.revokeObjectURL(objectUrl) } catch (error) { /* ignore */ } }
        const image = new Image()
        image.onload = () => {
          try {
            const sw = image.naturalWidth || 0
            const sh = image.naturalHeight || 0
            if (!sw || !sh) throw new Error('裁好的图读不出尺寸')
            const k = Math.min(1, box / Math.max(sw, sh))
            const tw = Math.max(1, Math.round(sw * k))
            const th = Math.max(1, Math.round(sh * k))
            if (k === 1 && blob.type === 'image/webp') { revoke(); resolve(blob); return }
            const canvas = document.createElement('canvas')
            canvas.width = tw
            canvas.height = th
            const g = canvas.getContext('2d')
            if (g === null) throw new Error('画布不可用')
            g.imageSmoothingQuality = 'high'
            g.drawImage(image, 0, 0, sw, sh, 0, 0, tw, th)
            canvas.toBlob((out) => {
              revoke()
              if (out) resolve(out)
              else reject(new Error('缩放失败'))
            }, 'image/webp', 0.92)
          } catch (error) {
            revoke()
            reject(error)
          }
        }
        image.onerror = () => { revoke(); reject(new Error('裁好的图解不开')) }
        image.src = objectUrl
      })
    }

    /**
     * 装饰层：一次会话只有一个实例（模块级单例的观察者与开关都在闭包里）。
     *
     * 它对外的面只有两个：`sync()`（设置变了就调一次）与 `dispose()`。
     * 关 / 开 / 改图 / 改间隔全部走 sync —— 幂等，不留状态机。
     */
    function createAvatarLayer() {
      let observer = null
      /** IntersectionObserver：只装饰进入视口的行（没有它时 sync 里退回全量装饰）。 */
      let viewObserver = null
      let active = false
      let groupRaf = 0
      /** 视口外提前多少像素开始装饰：滚到跟前时脸已经在那儿，不会看到「突然冒出来」。 */
      const VIEW_MARGIN = '240px 0px'

      /** 开关与变量都挂在 <html> 上（与 data-holo-peek / data-holo-planner-off 同一个位置）。 */
      const htmlEl = () => (typeof document === 'undefined' ? null : document.documentElement)

      /**
       * 把一个已注入的头像节点**就地更新**到当前设置：里面是一张圆脸
       * （导入的图，或内置默认头像）。只在「该显示什么」真的变了才动 DOM。
       */
      function fillNode(node, side) {
        const url = avatarImageUrl(side)
        // 这一方这张图**试过且失败**（文件被删 / 路由某次没起来）⇒ 本轮按「没
        // 设置过」画内置头像；URL 不变就不再重试，换了一张图自然重试。
        const failed = Boolean(url) && node.getAttribute(AVATAR_IMG_FAILED) === url
        const want = url && !failed ? 'img' : 'glyph'
        if (node.getAttribute('data-holo-avatar-kind') === want) {
          if (want === 'img') {
            const img = node.firstElementChild
            const src = img ? img.getAttribute('src') : ''
            if (src !== url) { try { img.setAttribute('src', url) } catch (error) { /* ignore */ } }
          }
          return
        }
        node.setAttribute('data-holo-avatar-kind', want)
        try { node.textContent = '' } catch (error) { /* ignore */ }
        if (want === 'img') {
          const img = document.createElement('img')
          img.className = AVATAR_NODE_CLASS + '__img'
          img.setAttribute('alt', '')
          img.setAttribute('draggable', 'false')
          // <img> 兜底：图加载失败 ⇒ 记下这次失败（按 URL 记）并把节点**就地**
          // 改成内置默认头像 —— 会话里绝不会停在「破图」上。
          img.onerror = () => {
            try { node.setAttribute(AVATAR_IMG_FAILED, url) } catch (error) { /* ignore */ }
            fillNode(node, side)
          }
          img.setAttribute('src', url)
          node.appendChild(img)
        } else {
          const glyph = document.createElement('span')
          glyph.className = AVATAR_NODE_CLASS + '__glyph'
          glyph.innerHTML = avatarGlyphSvgString(side, 16)
          node.appendChild(glyph)
        }
      }

      /** 这一行里**本层注入的头像节点**（不假设它在行首，按类名扫直接子元素）。 */
      function nodeOf(row) {
        if (!row || !row.children) return null
        for (let i = 0; i < row.children.length; i += 1) {
          const kid = row.children[i]
          if (kid && kid.classList && kid.classList.contains(AVATAR_NODE_CLASS)) return kid
        }
        return null
      }

      /** 给一条消息行补头像（已补过则只做就地更新）。返回是否动过 DOM。 */
      function decorateRow(row) {
        if (!row || typeof row.getAttribute !== 'function') return false
        const side = AVATAR_FLOW_SIDES[row.getAttribute('data-chat-flow-kind')]
        if (!side) return false
        const marked = row.getAttribute(AVATAR_ROW_ATTR)
        const existing = nodeOf(row)
        if (existing && marked === side) {
          fillNode(existing, side)
          return false
        }
        // 旧节点先摘掉：同一行换了另一方（kind 变了），或标记已丢但节点还在。
        if (existing) { try { existing.remove() } catch (error) { /* ignore */ } }
        if (marked) { try { row.removeAttribute(AVATAR_ROW_ATTR) } catch (error) { /* ignore */ } }
        // 旧行可能带着上一轮的「续行塌列」标记；重建时先清掉，等分组重算再按新状态写。
        if (row.hasAttribute && row.hasAttribute(AVATAR_CONT_ROW_ATTR)) {
          try { row.removeAttribute(AVATAR_CONT_ROW_ATTR) } catch (error) { /* ignore */ }
        }
        const node = document.createElement('div')
        node.className = AVATAR_NODE_CLASS + ' ' + AVATAR_NODE_CLASS + '--' + side
        node.setAttribute(AVATAR_NODE_ATTR, side)
        node.setAttribute('aria-hidden', 'true')
        fillNode(node, side)
        // 插到行的**最前面**只是习惯位次：左右由样式表的 grid 列决定（助手第 1 列、
        // 用户第 2 列），插入位置不再承担左右语义。
        try { row.setAttribute(AVATAR_ROW_ATTR, side) } catch (error) { /* ignore */ }
        try { row.insertBefore(node, row.firstChild) } catch (error) { /* ignore */ }
        // 这一行在装饰之前就可能已经被分好组了（没节点时结论存在 pending 属性里）：
        // 直接照抄，省得等下一次 applyGrouping 再补一刀（那一下会闪）。
        if (row.hasAttribute && row.hasAttribute(AVATAR_CONT_PENDING_ATTR)) {
          try { node.classList.add(AVATAR_CONT_CLASS) } catch (error) { /* ignore */ }
          if (side === 'ai') { try { row.setAttribute(AVATAR_CONT_ROW_ATTR, '') } catch (error) { /* ignore */ } }
          // 用掉即抹：这一行的分组结论从此由 applyGrouping 直接写在节点上。
          try { row.removeAttribute(AVATAR_CONT_PENDING_ATTR) } catch (error) { /* ignore */ }
        }
        return true
      }

      /**
       * 把一行交给可见性观察器（**只登记，不装饰**）。
       *
       * 这一步是「只处理可见行」的全部秘密：整份会话一次性装饰时，打开一个
       * 几百条消息的会话就是几百次「建节点 + 插入 + 行改两列 grid」，全部落在
       * 同一个同步任务里 —— 那是秒级的主线程占用，表现就是整页点不动。
       * 改成登记之后，同一个任务里只有 N 次 observe()（不碰 DOM 结构），
       * 真正建节点的只有当前屏上那几十行。
       */
      function watchRow(row) {
        if (!viewObserver || !row) return
        try {
          if (row.getAttribute(AVATAR_WATCHED_ATTR) === '1') return
          row.setAttribute(AVATAR_WATCHED_ATTR, '1')
          viewObserver.observe(row)
        } catch (error) { /* ignore */ }
      }

      /** 扫一遍文档，把所有消息行登记给观察器（不装饰）。 */
      function watchAll() {
        if (typeof document.querySelectorAll !== 'function') return
        let rows
        try { rows = document.querySelectorAll(AVATAR_ROW_SELECTOR) } catch (error) { return }
        for (const row of rows) watchRow(row)
      }

      /**
       * 观察器回调：只装饰**进入视口**（含 240px 提前量）的行。
       *
       * 装饰完立刻 unobserve：这一行之后不需要再被观察（节点已经在了）。
       * 设置变化走 refreshDecorated() 就地更新，不依赖观察器。
       */
      function onIntersect(entries) {
        if (!active) return
        let decorated = false
        for (const entry of entries) {
          if (!entry || !entry.isIntersecting) continue
          const row = entry.target
          if (decorateRow(row)) decorated = true
          try { viewObserver.unobserve(row) } catch (error) { /* ignore */ }
        }
        if (decorated) scheduleGrouping()
      }

      /** 设置变了：把**已经装饰过**的节点就地更新（换图 / 换尺寸都走这条）。 */
      function refreshDecorated() {
        if (typeof document.querySelectorAll !== 'function') return
        let nodes
        try { nodes = document.querySelectorAll('[' + AVATAR_NODE_ATTR + ']') } catch (error) { return }
        for (const node of nodes) {
          const side = node.getAttribute(AVATAR_NODE_ATTR)
          if (side) fillNode(node, side)
        }
      }

      /**
       * 这一行**当前是否看不见**（宿主自己的两种折叠机制 + 标准 `hidden`）。
       *
       * 只看三样东西，都是宿主写在流条目上的真实事实：
       *   · 条目自己的 `hidden`（`hidden="until-found"` 也算隐藏）；
       *   · `data-turn-process-hidden`（这条属于「折叠中的过程窗口」）；
       *   · 祖先里那层 `[data-step-process-body][hidden]` —— 过程组折叠时是
       *     整个 body 被藏起来，成员行自己不带 `hidden`。
       * **不向上无限找 `hidden`**：侧栏 / 整页级隐藏也用 `hidden`，那种情况下
       * 把每行都判成「看不见」会让整轮头像全灭。
       */
      function rowHidden(row) {
        if (!row || typeof row.getAttribute !== 'function') return false
        if (row.hasAttribute && row.hasAttribute('hidden')) return true
        if (row.getAttribute(AVATAR_FOLD_ATTR) !== null) return true
        try {
          return Boolean(row.closest && row.closest('[data-step-process-body][hidden]'))
        } catch (error) { return false }
      }

      /**
       * 分组：助手侧**每回合第一张脸露出来、长回合按可见行数周期性再露**，
       * 用户侧连续消息只显示第一张。
       *
       * 为什么不能只按「连续同侧」：宿主把思考 / 工具调用渲染成**过程窗口**里的
       * 独立行，折叠时它们带 hidden / data-turn-process-hidden —— 若「段首」落在
       * 这些看不见的行上，本轮唯一可见的那条回复就会被判成续行，整轮一张脸都没有。
       * 为什么不能「一个回合只一张」：一个回合里思考 + 几十次工具调用能撑满好几屏，
       * 唯一那张脸早早滚出视野 ⇒ 整页看不到助手。所以口径是：
       *   · 回合的**第一条可见**助手行露脸；
       *   · 之后每过「助手头像间隔」条**可见**流条目（任何 kind，含工具调用）就在下一条
       *     可见助手行上再露一次 —— 脸因此跟着内容往下走；
       *   · 同一回合计一次「该露了」的额度，工具调用行不重置它（否则每一步工具调用都
       *     重新贴一张，正是「太频繁」来的那一侧）；不同回合（data-chat-turn 变了）重新起算；
       *   · 折叠窗口里的行不计数也不露脸（看不见的图不占位），展开 / 收起时重算；
       *   · 用户开口（user / steering）⇒ 助手侧重新从「第一条可见」起算。
       *
       * ⚠ 做法是给不露脸的行**头像节点加一个 --cont 修饰类**（CSS 里 visibility: hidden），
       * **绝不摘掉节点**：节点在，锚点下内容的宽度约束就不会塌。
       */
      function applyGrouping() {
        if (!active || typeof document.querySelectorAll !== 'function') return
        let rows
        try { rows = document.querySelectorAll(AVATAR_FLOW_ROW_SELECTOR) } catch (error) { return }
        // 间隔在每次重算时现读设置（面板改完就 dispatch，这一趟跟着重算）。
        const repeatRows = readAvatarSettings().repeat
        let prevSide = ''         // 用户侧连续段：任何非用户行都断开
        let turn                  // 助手侧当前回合（宿主没写 data-chat-turn 时是 undefined）
        let aiFacePending = true  // 下一条**可见**助手行该不该露脸
        let aiSince = 0           // 上次露脸之后又滚过去多少条**可见**流条目
        for (const row of rows) {
          const turnAttr = row.getAttribute(AVATAR_TURN_ATTR)
          if (turnAttr !== null && turnAttr !== turn) {
            // 新回合一进来就重新起算（第一条可见的助手行必定露脸）。
            turn = turnAttr
            aiFacePending = true
            aiSince = 0
          }
          const side = AVATAR_FLOW_SIDES[row.getAttribute('data-chat-flow-kind')]
          const hidden = rowHidden(row)
          // ⚠ 分组**按行算，不按节点算**。视口外那些还没装饰的行同样是「好友发的
          // 消息」：跳过它们会让「连续同侧」断在错误的位置 —— 用户侧第二条已经
          // 装饰、第一条还没装饰时，那条就会被误判成段首而多贴一张脸。
          if (!side) {
            prevSide = ''
            if (!hidden) aiSince += 1
            continue
          }
          let cont
          if (side === 'ai') {
            const show = !hidden && (aiFacePending || aiSince >= repeatRows)
            cont = !show
            if (!hidden) {
              if (show) { aiFacePending = false; aiSince = 0 } else { aiSince += 1 }
            }
            prevSide = 'ai'
          } else {
            cont = prevSide === 'user'
            prevSide = 'user'
            aiFacePending = true
            aiSince = 0
          }
          const node = nodeOf(row)
          if (!node) {
            // 还没装饰：把结论存在行上，decorateRow 建节点时直接照抄 ——
            // 否则这一行的「该不该露脸」要等下一次分组重算才补上（中间会闪一下）。
            try {
              if (cont) row.setAttribute(AVATAR_CONT_PENDING_ATTR, '')
              else if (row.hasAttribute(AVATAR_CONT_PENDING_ATTR)) row.removeAttribute(AVATAR_CONT_PENDING_ATTR)
            } catch (error) { /* ignore */ }
            continue
          }
          if (typeof node.classList.toggle === 'function') {
            try { node.classList.toggle(AVATAR_CONT_CLASS, cont) } catch (error) { /* ignore */ }
          }
          // 这一行已经有节点 ⇒ 行上那个 pending 结论已经用掉了，抹掉它。
          // 不抹的话，将来这一行重建节点（kind 变了 / 被别处摘掉）会读到上一轮的旧值。
          try {
            if (row.hasAttribute && row.hasAttribute(AVATAR_CONT_PENDING_ATTR)) {
              row.removeAttribute(AVATAR_CONT_PENDING_ATTR)
            }
          } catch (error) { /* ignore */ }
          // 助手续行：把行退化成单列（头像仍留在 DOM 里、只是不可见），正文不再被空列顶到右边。
          try {
            if (cont && side === 'ai') row.setAttribute(AVATAR_CONT_ROW_ATTR, '')
            else if (row.hasAttribute(AVATAR_CONT_ROW_ATTR)) row.removeAttribute(AVATAR_CONT_ROW_ATTR)
          } catch (error) { /* ignore */ }
        }
      }

      /**
       * 分组重算的**限频**入口：流式输出时消息行会连续插入，每插一行就全文档扫
       * 一次是 O(帧 × 行数)。合并到一帧一次（没有 rAF 的环境退化为同步）。
       */
      function scheduleGrouping() {
        if (groupRaf) return
        if (typeof requestAnimationFrame !== 'function') { applyGrouping(); return }
        groupRaf = requestAnimationFrame(() => {
          groupRaf = 0
          applyGrouping()
        })
      }

      /**
       * 观察者的回调。两类：
       *   ① **属性变化**（只订 hidden / 折叠标记 / 行种类 / 回合号）：宿主展开或
       *      收起过程窗口时「哪条助手行可见」会变 ⇒ 只需要重算分组（不重建节点）；
       *   ② 新增元素：新增的**消息行** ⇒ 交给可见性观察器，**不在这里建节点**。
       *      新行若已在视口内，观察器下一帧就会回调它 —— 延迟一帧，换来的是
       *      流式输出期间「每插一行就建一次节点」彻底消失。
       *      其余新增元素如果已经在登记过的行里就直接放行。
       */
      function onMutations(records) {
        if (!active) return
        let touched = false
        for (const r of records) {
          if (r.type === 'attributes') {
            touched = true
            continue
          }
          const added = r.addedNodes
          if (!added || !added.length) continue
          for (const n of added) {
            if (!n || n.nodeType !== 1) continue
            try {
              if (n.matches && n.matches(AVATAR_ROW_SELECTOR)) {
                watchRow(n)
                touched = true
                continue
              }
              // 已经在登记过（或装饰过）的行里 ⇒ 不用管。
              if (n.closest && n.closest('[' + AVATAR_WATCHED_ATTR + ']')) continue
              const inner = n.querySelectorAll ? n.querySelectorAll(AVATAR_ROW_SELECTOR) : []
              for (const row of inner) { watchRow(row); touched = true }
            } catch (error) { /* ignore */ }
          }
        }
        // 新行可能属于某个已装饰行的连续段 ⇒ 分组要重算；
        // 属性变化（折叠 / 展开）会让「当前可见的第一条助手行」换人 ⇒ 同样重算。
        if (touched) scheduleGrouping()
      }

      /** 全部收掉：摘节点、抹行标记与登记标记、撤 html 属性与两个变量、断两个观察者。 */
      function stop() {
        active = false
        if (observer) {
          try { observer.disconnect() } catch (error) { /* ignore */ }
          observer = null
        }
        if (viewObserver) {
          try { viewObserver.disconnect() } catch (error) { /* ignore */ }
          viewObserver = null
        }
        // 挂起的分组重算要取消：它不属于 fiber，留着会在卸载后再扫一次 DOM。
        if (groupRaf) {
          try { if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(groupRaf) } catch (error) { /* ignore */ }
          groupRaf = 0
        }
        const html = htmlEl()
        if (html) {
          html.removeAttribute(AVATAR_ATTR)
          html.style.removeProperty(AVATAR_VAR_SIZE)
          html.style.removeProperty(AVATAR_VAR_ROUND)
        }
        if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') return
        let nodes = []
        try { nodes = document.querySelectorAll('[' + AVATAR_NODE_ATTR + ']') } catch (error) { /* ignore */ }
        for (const n of nodes) { try { n.remove() } catch (error) { /* ignore */ } }
        // 已装饰的行：抹行标记与续行标记。
        let rows = []
        try { rows = document.querySelectorAll('[' + AVATAR_ROW_ATTR + ']') } catch (error) { /* ignore */ }
        for (const row of rows) {
          try { row.removeAttribute(AVATAR_ROW_ATTR) } catch (error) { /* ignore */ }
          try { row.removeAttribute(AVATAR_CONT_ROW_ATTR) } catch (error) { /* ignore */ }
        }
        // ⚠ 还要抹**所有登记过**的行：视口外那些只被 observe、没被装饰，
        // 它们身上只有 watched / pending 两个标记。漏掉这一轮，下次开开关时
        // 「已经登记过」的判定会把它们全部跳过 ⇒ 永远不装饰。
        let watched = []
        try { watched = document.querySelectorAll('[' + AVATAR_WATCHED_ATTR + ']') } catch (error) { /* ignore */ }
        for (const row of watched) {
          try { row.removeAttribute(AVATAR_WATCHED_ATTR) } catch (error) { /* ignore */ }
          try { row.removeAttribute(AVATAR_CONT_PENDING_ATTR) } catch (error) { /* ignore */ }
        }
      }

      /**
       * 设置变了就调一次（面板 dispatch 事件驱动，挂载时也调一次）。
       *
       * 开 → 挂开关属性与两个变量、起观察者、补一遍现况；关 → 全部收掉。
       * **每一条写入都是幂等的**：重复 setAttribute / 重复 sweep 的代价是
       * 「一次属性写 + 一次选择器扫描」，换来的是「任何时刻屏上的形态都等于
       * 当前设置」这条不需要额外状态机的性质。
       */
      function sync() {
        const settings = readAvatarSettings()
        const html = htmlEl()
        if (!settings.on || !html || typeof MutationObserver !== 'function' || !document.body) {
          if (active || observer) stop()
          else if (html) {
            html.removeAttribute(AVATAR_ATTR)
            html.style.removeProperty(AVATAR_VAR_SIZE)
            html.style.removeProperty(AVATAR_VAR_ROUND)
          }
          return
        }
        html.setAttribute(AVATAR_ATTR, 'on')
        html.style.setProperty(AVATAR_VAR_SIZE, AVATAR_SIZE_PX + 'px')
        html.style.setProperty(AVATAR_VAR_ROUND, '100')
        if (!observer) {
          try {
            observer = new MutationObserver(onMutations)
            observer.observe(document.body, {
              childList: true, subtree: true,
              // 折叠 / 展开过程窗口会改这些属性，而「哪条助手行可见」决定这一轮的脸贴在哪条上。
              // 只订这四枚，别的属性变化（包括本层自己加的 class）一概不惊动。
              attributes: true,
              attributeFilter: ['hidden', AVATAR_FOLD_ATTR, AVATAR_TURN_ATTR, 'data-chat-flow-kind'],
            })
          } catch (error) { observer = null }
        }
        if (!viewObserver && typeof IntersectionObserver === 'function') {
          try {
            // rootMargin 给 240px：滚到跟前时脸已经在那儿，不会看到「突然冒出来」。
            // threshold 0 = 露出一个像素就算进场；用 240px 的提前量弥补它。
            viewObserver = new IntersectionObserver(onIntersect, { rootMargin: VIEW_MARGIN, threshold: 0 })
          } catch (error) { viewObserver = null }
        }
        active = true
        if (!viewObserver) {
          // 没有 IntersectionObserver 的环境（老浏览器 / 无头沙箱）退回旧的
          // 全量装饰：慢，但功能不缺 —— 宁可这样，也不要「什么都不显示」。
          let rows
          try { rows = document.querySelectorAll(AVATAR_ROW_SELECTOR) } catch (error) { rows = [] }
          for (const row of rows) decorateRow(row)
          applyGrouping()
          return
        }
        // 只登记，不装饰。真正的 DOM 工作留给观察器在「这一行进视口」时做。
        watchAll()
        // 已经装饰过的节点还要就地更新（换图 / 改尺寸走这条）。
        refreshDecorated()
        applyGrouping()
      }

      return {
        sync,
        dispose() { stop() },
      }
    }

    /**
     * 仓库地址。设置卡片末尾那颗「★ Star」指向这里。
     *
     * 指向**本插件自己**的仓库：按钮文案是「给本插件点 Star」，而它长在赫萝的
     * 设置卡片里。不是别的插件的仓库。
     */
    const HOLO_REPO_URL = 'https://github.com/1015677515/dsh-theme-holo'

    function createLinkCard(React) {
      const h = React.createElement
      const useCallback = React.useCallback
      const useEffect = React.useEffect
      const useState = React.useState
      const useRef = React.useRef

      const rowStyle = { display: 'flex', alignItems: 'center', gap: '8px', margin: '4px 0 0' }
      const dimStyle = { color: 'var(--dsw-alias-label-secondary)', fontSize: '13px', lineHeight: '1.6' }
      const strongStyle = { color: 'var(--dsw-alias-label-primary)', fontWeight: 600, fontSize: '14px' }
      const BOOT_SKIP_KEY = 'dsh-theme-holo.skip-boot'
      const buttonStyle = (enabled) => ({
        cursor: enabled ? 'pointer' : 'not-allowed',
        opacity: enabled ? 1 : 0.55,
        borderRadius: '9px',
        padding: '7px 15px',
        font: '500 13px/1.2 "Microsoft YaHei",system-ui,sans-serif',
        border: '1px solid var(--dsw-alias-border-l3)',
        background: 'var(--dsw-alias-button-contrast-fill)',
        color: 'var(--dsw-alias-label-primary-foreground)',
      })
      const ghostButtonStyle = {
        cursor: 'pointer',
        borderRadius: '9px',
        padding: '7px 15px',
        font: '500 13px/1.2 "Microsoft YaHei",system-ui,sans-serif',
        border: '1px solid var(--dsw-alias-border-l3)',
        background: 'transparent',
        color: 'var(--dsw-alias-label-primary)',
      }

      return function WhaleLinkCard() {
        const [state, setState] = useState(null)
        const [busy, setBusy] = useState(false)
        const [note, setNote] = useState('')
        const [error, setError] = useState('')
        // 酒馆入口的三份状态：下载中、提示文案、以及一个「读一次 localStorage」
        // 的触发器。tavernStatus() 在每次渲染时现读，tick 只负责让清除记录后
        // 重新渲染一次，不把 localStorage 复制进 state 里做双份真相。
        const [tavernBusyState, setTavernBusy] = useState(false)
        const [tavernNote, setTavernNote] = useState('')
        const [tavernTick, setTavernTick] = useState(0)
        const [skipBoot, setSkipBoot] = useState(() => {
          try { return localStorage.getItem(BOOT_SKIP_KEY) === '1' } catch (err) { return false }
        })

        /* ── 会话头像 ──────────────────────────────────────────────────────
           两张图的名字存在 localStorage，图片本体在宿主落盘的
           ~/.dsh-theme-holo/avatars/（见 index.js 那段注释：放插件目录里，
           npm 更新就把用户自己导入的图一起清了）。

           任何一项变化都要 dispatch AVATAR_CHANGE_EVENT —— 装饰层是 DOM 补丁，
           它不在 React 树里（面板重渲染与它无关），只能靠事件知道「该重画了」。
           预览图走同一条 URL 构造（avatarImageUrl），所以面板里看到的就是
           会话里会出现的那一张。 */
        const [avatarOn, setAvatarOn] = useState(() => readAvatarSettings().on)
        const [avatarUser, setAvatarUserState] = useState(() => readAvatarSettings().user)
        const [avatarAi, setAvatarAiState] = useState(() => readAvatarSettings().ai)
        const [avatarRepeat, setAvatarRepeat] = useState(() => readAvatarSettings().repeat)
        const [avatarBusy, setAvatarBusy] = useState('')
        const [avatarError, setAvatarError] = useState('')

        /* 裁切取景的瞬态（不是设置：关掉弹窗就没了）。
           x / y / zoom 放在 ref 里同时镜像一份到 state：拖动时走 ref（命令式改
           style，不进 React），松手才收敛进 state —— 否则拖一次就是上百次整卡重渲染。 */
        const [cropSide, setCropSide] = useState('')
        const [cropUrl, setCropUrl] = useState('')
        const [cropW, setCropW] = useState(0)
        const [cropH, setCropH] = useState(0)
        const [cropZoom, setCropZoom] = useState(AVATAR_CROP_ZOOM_MIN)
        const [cropX, setCropX] = useState(0)
        const [cropY, setCropY] = useState(0)
        const cropLive = useRef({ x: 0, y: 0, zoom: AVATAR_CROP_ZOOM_MIN })
        const cropImgRef = useRef(null)

        /** 设置一改就喊一声。 */
        const announceAvatarChange = useCallback(() => {
          try { window.dispatchEvent(new CustomEvent(AVATAR_CHANGE_EVENT)) } catch (err) { /* ignore */ }
        }, [])

        const toggleAvatar = useCallback(() => {
          const next = !avatarOn
          try { localStorage.setItem(AVATAR_ON_KEY, next ? '1' : '0') } catch (err) { /* ignore */ }
          setAvatarOn(next)
          announceAvatarChange()
        }, [avatarOn, announceAvatarChange])

        /** 上传一张已经处理好的图（裁切 / 缩放之后）。 */
        const postAvatarBlob = useCallback(async (side, blob) => {
          const res = await fetch(AVATAR_ROUTE_BASE + side, {
            method: 'POST',
            headers: { 'Content-Type': blob.type },
            body: blob,
            cache: 'no-store',
          })
          let data = null
          try { data = await res.json() } catch (err) { data = null }
          if (!res.ok || !data || !data.ok) {
            const why = (data && data.error) ? data.error : ('HTTP ' + res.status)
            throw new Error(why)
          }
          const name = String(data.name || '')
          try { localStorage.setItem(side === 'ai' ? AVATAR_AI_KEY : AVATAR_USER_KEY, name) } catch (err) { /* ignore */ }
          if (side === 'ai') setAvatarAiState(name)
          else setAvatarUserState(name)
          announceAvatarChange()
        }, [announceAvatarChange])

        /**
         * 把取景框里那一块**按原图分辨率**裁出来（口径照 wallpaper-engine 那份）。
         *
         * 几何全部来自 avatarCropGeometry（唯一实现）—— 这里不自己再算一遍，
         * 否则「屏上看到的那一块」与「切出来那一块」迟早会漂。
         */
        const cropToBlob = useCallback((file, w, h, zoom, nx, ny) => new Promise((resolve, reject) => {
          let objectUrl = ''
          try {
            objectUrl = URL.createObjectURL(file)
          } catch (err) {
            reject(new Error('无法读取原图'))
            return
          }
          const revoke = () => {
            try { URL.revokeObjectURL(objectUrl) } catch (err) { /* ignore */ }
          }
          const image = new Image()
          image.onload = () => {
            try {
              const sw = image.naturalWidth || 0
              const sh = image.naturalHeight || 0
              if (!sw || !sh) throw new Error('原图读不出尺寸')
              const geo = avatarCropGeometry(w, h, zoom, nx, ny)
              const z = Math.max(AVATAR_CROP_ZOOM_MIN, Number(zoom) || AVATAR_CROP_ZOOM_MIN)
              // 显示 px -> 原图 px：取景框边长对应原图 (VIEW / (base*zoom)) 个像素。
              const perSrc = 1 / (geo.base * z)
              const side = AVATAR_CROP_VIEW * perSrc
              // 取景框左上角在图坐标里的位置：图中心 + dx/dy，再退半个框。
              const cx = sw / 2 - geo.dx * perSrc
              const cy = sh / 2 - geo.dy * perSrc
              const sx = Math.max(0, Math.min(sw - side, cx - side / 2))
              const sy = Math.max(0, Math.min(sh - side, cy - side / 2))
              const out = document.createElement('canvas')
              out.width = Math.max(1, Math.round(side))
              out.height = Math.max(1, Math.round(side))
              const g = out.getContext('2d')
              if (g === null) throw new Error('画布不可用')
              g.imageSmoothingQuality = 'high'
              g.drawImage(image, sx, sy, side, side, 0, 0, out.width, out.height)
              revoke()
              // 优先 WebP；环境不支持编码时退 PNG（无损，体积大一点但绝不失败）。
              out.toBlob((blob) => {
                if (blob && blob.type === 'image/webp') { resolve(blob); return }
                out.toBlob((png) => {
                  if (png) resolve(png)
                  else reject(new Error('裁切失败'))
                }, 'image/png')
              }, 'image/webp', 0.92)
            } catch (err) {
              revoke()
              reject(err)
            }
          }
          image.onerror = () => {
            revoke()
            reject(new Error('这个文件不是图片（或格式读不了）'))
          }
          image.src = objectUrl
        }), [])

        /**
         * 选好图之后的**第一站**：读原图尺寸，把弹窗支起来。
         * 真正上传发生在「确认并导入」（confirmCrop）—— 在此之前取消 = 什么都没发生。
         */
        const openCrop = useCallback((side, file) => {
          if (!file) return
          setAvatarError('')
          let url = ''
          try {
            url = URL.createObjectURL(file)
          } catch (err) {
            setAvatarError('无法读取这个文件')
            return
          }
          const probe = new Image()
          probe.onload = () => {
            const w = probe.naturalWidth || 0
            const h = probe.naturalHeight || 0
            if (!w || !h) {
              // 无 intrinsic size 的 SVG 走到这里：没尺寸就没法算几何。
              try { URL.revokeObjectURL(url) } catch (err) { /* ignore */ }
              setAvatarError('这张图读不出尺寸（无尺寸的 SVG？）')
              return
            }
            avatarCropPending = { side: side, file: file }
            cropLive.current = { x: 0, y: 0, zoom: AVATAR_CROP_ZOOM_MIN }
            setCropUrl(url)
            setCropW(w)
            setCropH(h)
            setCropZoom(AVATAR_CROP_ZOOM_MIN)
            setCropX(0)
            setCropY(0)
            setCropSide(side)
          }
          probe.onerror = () => {
            try { URL.revokeObjectURL(url) } catch (err) { /* ignore */ }
            setAvatarError('这个文件不是图片（或格式读不了）')
          }
          probe.src = url
        }, [])

        /** 关掉弹窗：撤预览 URL、丢掉待裁的原图，**不上传**。 */
        const closeCrop = useCallback(() => {
          if (cropUrl !== '') {
            try { URL.revokeObjectURL(cropUrl) } catch (err) { /* ignore */ }
          }
          avatarCropPending = null
          cropLive.current = { x: 0, y: 0, zoom: AVATAR_CROP_ZOOM_MIN }
          setCropSide('')
          setCropUrl('')
          setCropW(0)
          setCropH(0)
          setCropZoom(AVATAR_CROP_ZOOM_MIN)
          setCropX(0)
          setCropY(0)
        }, [cropUrl])

        /**
         * 拖动 / 滚轮期间把取景框里那张图**就地**挪到新几何。
         *
         * 为什么不 setState：拖一次就是上百个 pointermove，每个都重渲染整张设置
         * 卡片（二十几行 + 两个预览）会把拖动拖成幻灯片。渲染器只在完整渲染时按
         * 状态写 inline style，而这里走的是命令式 —— 松手那一次才收敛进状态，
         * 两种写法的结果是逐字相同的（同一份 avatarCropGeometry）。
         */
        const applyCropLive = useCallback(() => {
          const img = cropImgRef.current
          if (!img || !img.style) return
          const live = cropLive.current
          const geo = avatarCropGeometry(cropW, cropH, live.zoom, live.x, live.y)
          img.style.width = geo.dw + 'px'
          img.style.height = geo.dh + 'px'
          img.style.left = (AVATAR_CROP_VIEW - geo.dw) / 2 + geo.dx + 'px'
          img.style.top = (AVATAR_CROP_VIEW - geo.dh) / 2 + geo.dy + 'px'
        }, [cropW, cropH])

        const onCropPointerDown = useCallback((event) => {
          let lastX = event.clientX
          let lastY = event.clientY
          // 传**增量**而不是「相对按下点的总位移」：处理器每次都在已更新的 x/y 上
          // 继续累加，传总位移会让拖动越拖越快。
          const move = (ev) => {
            const dx = ev.clientX - lastX
            const dy = ev.clientY - lastY
            lastX = ev.clientX
            lastY = ev.clientY
            if (!dx && !dy) return
            const live = cropLive.current
            const geo = avatarCropGeometry(cropW, cropH, live.zoom, live.x, live.y)
            const slackX = Math.max(0, (geo.dw - AVATAR_CROP_VIEW) / 2)
            const slackY = Math.max(0, (geo.dh - AVATAR_CROP_VIEW) / 2)
            live.x = slackX > 0 ? Math.max(-1, Math.min(1, live.x - dx / slackX)) : 0
            live.y = slackY > 0 ? Math.max(-1, Math.min(1, live.y - dy / slackY)) : 0
            applyCropLive()
          }
          const up = () => {
            try {
              window.removeEventListener('pointermove', move)
              window.removeEventListener('pointerup', up)
              window.removeEventListener('pointercancel', up)
            } catch (err) { /* ignore */ }
            // 松手才收敛进状态。
            setCropX(cropLive.current.x)
            setCropY(cropLive.current.y)
          }
          try {
            window.addEventListener('pointermove', move)
            window.addEventListener('pointerup', up)
            window.addEventListener('pointercancel', up)
          } catch (err) { /* ignore */ }
          if (event.preventDefault) event.preventDefault()
        }, [applyCropLive, cropW, cropH])

        /** 滚轮缩放（增量）。按百分位取整：滚一格 +-0.1，浮点累加会留下 1.2000000000000002 这类尾巴。 */
        const onCropWheel = useCallback((event) => {
          const live = cropLive.current
          const next = Math.round(Math.max(AVATAR_CROP_ZOOM_MIN, Math.min(AVATAR_CROP_ZOOM_MAX,
            live.zoom + ((event.deltaY || 0) > 0 ? -0.1 : 0.1))) * 100) / 100
          live.zoom = next
          applyCropLive()
          setCropZoom(next)
          if (event.preventDefault) event.preventDefault()
        }, [applyCropLive])

        /** 缩放滑块（绝对值，100% = 短边铺满）。 */
        const onCropZoomInput = useCallback((event) => {
          const raw = Number(event && event.target ? event.target.value : event)
          const next = Math.max(AVATAR_CROP_ZOOM_MIN, Math.min(AVATAR_CROP_ZOOM_MAX,
            Number.isFinite(raw) ? raw / 100 : AVATAR_CROP_ZOOM_MIN))
          cropLive.current.zoom = next
          applyCropLive()
          setCropZoom(next)
        }, [applyCropLive])

        /** 确认裁切 -> 上传。中途任何一步失败都把原因摆到卡片上，并关掉弹窗。 */
        const confirmCrop = useCallback(async () => {
          const pending = avatarCropPending
          if (!pending) { closeCrop(); return }
          const side = pending.side
          setAvatarBusy(side)
          setAvatarError('')
          try {
            const cut = await cropToBlob(pending.file, cropW, cropH, cropZoom, cropX, cropY)
            // 裁完可能仍有几千像素：屏上只显示 40px，先收敛到 512 再传。
            const scaled = await scaleBlobToBox(cut, AVATAR_IMPORT_BOX)
            await postAvatarBlob(side, scaled)
            closeCrop()
          } catch (err) {
            setAvatarError('导入失败：' + String(err && err.message ? err.message : err))
            closeCrop()
          } finally {
            setAvatarBusy('')
          }
        }, [closeCrop, cropH, cropW, cropX, cropY, cropZoom, cropToBlob, postAvatarBlob])

        /** 打开系统文件选择器。input 是一次性的 DOM 副作用，用完就摘，不留在树里。 */
        const pickAvatar = useCallback((side) => {
          if (typeof document === 'undefined') return
          const input = document.createElement('input')
          input.type = 'file'
          input.accept = 'image/*'
          input.style.display = 'none'
          const detach = () => { try { input.remove() } catch (err) { /* ignore */ } }
          input.addEventListener('change', () => {
            const file = input.files && input.files[0]
            detach()
            if (file) openCrop(side, file)
          })
          // 按取消时 change 不触发；不摘就是留在 body 上的垃圾。
          input.addEventListener('cancel', detach)
          document.body.appendChild(input)
          input.click()
        }, [openCrop])

        const clearAvatar = useCallback(async (side) => {
          setAvatarBusy(side)
          setAvatarError('')
          try {
            const res = await fetch(AVATAR_ROUTE_BASE + side, { method: 'DELETE', cache: 'no-store' })
            let data = null
            try { data = await res.json() } catch (err) { data = null }
            if (!res.ok || !data || !data.ok) {
              const why = (data && data.error) ? data.error : ('HTTP ' + res.status)
              throw new Error(why)
            }
            try { localStorage.setItem(side === 'ai' ? AVATAR_AI_KEY : AVATAR_USER_KEY, '') } catch (err) { /* ignore */ }
            if (side === 'ai') setAvatarAiState('')
            else setAvatarUserState('')
            announceAvatarChange()
          } catch (err) {
            setAvatarError(String(err && err.message ? err.message : err))
          } finally {
            setAvatarBusy('')
          }
        }, [announceAvatarChange])

        const changeAvatarRepeat = useCallback((event) => {
          const raw = event && event.target ? event.target.value : event
          const n = Number(raw)
          const next = Number.isFinite(n) && n >= AVATAR_REPEAT_MIN
            ? Math.min(AVATAR_REPEAT_MAX, Math.round(n))
            : AVATAR_REPEAT_DEFAULT
          try { localStorage.setItem(AVATAR_REPEAT_KEY, String(next)) } catch (err) { /* ignore */ }
          setAvatarRepeat(next)
          announceAvatarChange()
        }, [announceAvatarChange])

        const toggleBoot = useCallback(() => {
          setSkipBoot((previous) => {
            const next = !previous
            try { localStorage.setItem(BOOT_SKIP_KEY, next ? '1' : '0') } catch (err) { /* ignore */ }
            return next
          })
        }, [])

        // The dark switch writes the app's own appearance preference: the theme
        // service owns that field, so this button and 设置 → 外观 stay one state.
        const [dark, setDark] = useState(() => {
          try { return document.body.hasAttribute('data-ds-dark-theme') } catch (err) { return false }
        })

        const toggleDark = useCallback(() => {
          setDark((previous) => {
            const next = !previous
            try {
              if (themeService && typeof themeService.setTheme === 'function') {
                themeService.setTheme(next ? 'dark' : 'light')
              } else if (typeof document !== 'undefined' && document.body !== null) {
                document.body.toggleAttribute('data-ds-dark-theme', next)
              }
            } catch (err) { /* ignore */ }
            return next
          })
        }, [])

        const [peekOff, setPeekOff] = useState(() => {
          try { return localStorage.getItem(PEEK_OFF_KEY) === '1' } catch (err) { return false }
        })

        const togglePeek = useCallback(() => {
          setPeekOff((previous) => {
            const next = !previous
            try { localStorage.setItem(PEEK_OFF_KEY, next ? '1' : '0') } catch (err) { /* ignore */ }
            try {
              document.documentElement.setAttribute('data-holo-peek', next ? 'off' : 'on')
            } catch (err) { /* ignore */ }
            return next
          })
        }, [])

        const [voiceOff, setVoiceOff] = useState(() => {
          try { return localStorage.getItem(PEEK_VOICE_OFF_KEY) === '1' } catch (err) { return false }
        })

        // 全部语音的总开关，以及字幕气泡的开关（后者是视觉，不是声音）。
        const [allVoiceOff, setAllVoiceOff] = useState(() => readVoiceOff())
        const [bubbleOff, setBubbleOff] = useState(() => readBubbleOff())

        const toggleAllVoice = useCallback(() => {
          const next = !allVoiceOff
          try { localStorage.setItem(VOICE_OFF_KEY, next ? '1' : '0') } catch (err) { /* ignore */ }
          setAllVoiceOff(next)
        }, [allVoiceOff])

        const toggleBubble = useCallback(() => {
          const next = !bubbleOff
          try { localStorage.setItem(BUBBLE_OFF_KEY, next ? '1' : '0') } catch (err) { /* ignore */ }
          setBubbleOff(next)
          // 气泡不在 React 树里，只能靠事件叫它把当前那条收掉。
          try { window.dispatchEvent(new CustomEvent(BUBBLE_CHANGE_EVENT)) } catch (err) { /* ignore */ }
        }, [bubbleOff])

        const toggleVoice = useCallback(() => {
          setVoiceOff((previous) => {
            const next = !previous
            try { localStorage.setItem(PEEK_VOICE_OFF_KEY, next ? '1' : '0') } catch (err) { /* ignore */ }
            return next
          })
        }, [])

        // Which of the six staged clips stands behind the right column. The
        // choice is written to storage and announced on `window`, because the
        // plate is a separate layer with no React tree of its own.
        const [sceneName, setSceneName] = useState(() => readSceneName())

        const changeScene = useCallback((event) => {
          const raw = event && event.target ? event.target.value : event
          const next = SCENE_OPTIONS.indexOf(raw) >= 0 ? raw : SCENE_NAME_DEFAULT
          try { localStorage.setItem(SCENE_NAME_KEY, next) } catch (err) { /* ignore */ }
          setSceneName(next)
          try {
            window.dispatchEvent(new CustomEvent(SCENE_CHANGE_EVENT, { detail: next }))
          } catch (err) { /* ignore */ }
        }, [])

        // The wordmark's placement lives in module state rather than here: the
        // card writes it, the floating layer reads it, and the two never share a
        // React tree. `logoRev` is a bare revision counter — bumping it is how
        // the card re-renders its readout after a drag, since the numbers it
        // displays come from the module, not from React state.
        const [logoEditOn, setLogoEditOn] = useState(() => {
          loadLogoPlace()
          return logoState.edit
        })
        const [logoHidden, setLogoHiddenState] = useState(() => {
          loadLogoPlace()
          return logoState.hidden
        })
        const [logoAlpha, setLogoAlphaState] = useState(() => {
          loadLogoPlace()
          return logoState.alpha
        })
        const [, setLogoRev] = useState(0)

        useEffect(() => {
          const seen = () => {
            setLogoEditOn(logoState.edit)
            setLogoHiddenState(logoState.hidden)
            setLogoAlphaState(logoState.alpha)
            setLogoRev((rev) => rev + 1)
          }
          logoWatchers.add(seen)
          return () => { logoWatchers.delete(seen) }
        }, [])

        const toggleLogoEdit = useCallback(() => {
          setLogoEdit(!logoState.edit)
        }, [])

        const resetLogo = useCallback(() => {
          resetLogoPlace()
        }, [])

        const toggleLogoHidden = useCallback(() => {
          setLogoHidden(!logoState.hidden)
        }, [])

        // The note pad is a tool, not an ornament, so it gets its own switch
        // like the peeker does. State mirrors module state through the same
        // watcher set the layer paints from.
        const [plannerOff, setPlannerOffState] = useState(() => {
          loadPlanner()
          return plannerState.off
        })

        useEffect(() => {
          const seen = () => { setPlannerOffState(plannerState.off) }
          plannerWatchers.add(seen)
          return () => { plannerWatchers.delete(seen) }
        }, [])

        const [plannerSimple, setPlannerSimpleState] = useState(() => {
          loadPlanner()
          return plannerState.simple
        })

        useEffect(() => {
          const seen = () => { setPlannerSimpleState(plannerState.simple) }
          plannerWatchers.add(seen)
          return () => { plannerWatchers.delete(seen) }
        }, [])

        const togglePlanner = useCallback(() => {
          setPlannerOff(!plannerState.off)
        }, [])

        const togglePlannerSimple = useCallback(() => {
          setPlannerSimple(!plannerState.simple)
        }, [])

        // The slider hands over a percentage; state stores a fraction. The setter
        // clamps, and the readout is fed the clamped value back so the thumb
        // never sits somewhere the layer is not.
        const changeLogoAlpha = useCallback((event) => {
          const raw = event && event.target ? event.target.value : event
          setLogoAlpha(Number(raw) / 100)
          setLogoAlphaState(logoState.alpha)
        }, [])

        const refresh = useCallback(() => {
          linkState().then((next) => {
            setState(next)
          }).catch((err) => {
            setError(String((err && err.message) || err))
          })
        }, [])

        const reload = useCallback(() => {
          try { window.location.reload() } catch (err) { /* ignore */ }
        }, [])

        useEffect(() => {
          refresh()
        }, [refresh])

        const run = useCallback(() => {
          setBusy(true)
          setError('')
          setNote('')
          linkInstall((text) => {
            setNote(text)
          }).then((added) => {
            setNote(added.length === 0 ? '联动内容已是最新，无需重复导入。' : '已写入：' + added.join('、'))
            refresh()
          }).catch((err) => {
            setError(String((err && err.message) || err))
          }).finally(() => {
            setBusy(false)
          })
        }, [refresh])

        let status
        if (state === null) {
          status = '正在检查小鲸鱼挂件…'
        } else if (!state.present) {
          status = '没有检测到小鲸鱼挂件。装上 dsh-whale-widget 之后再点按钮即可。'
        } else if (state.installed) {
          status = '已写入小鲸鱼挂件的数据目录：角色「赫萝」「赫萝Q版」，语音组「赫萝震惊」。'
        } else {
          const missing = []
          if (state.missingRoles.length > 0) missing.push('角色 ' + state.missingRoles.join('、'))
          if (state.missingVoice) missing.push('语音片段')
          if (state.missingGroup) missing.push('音效组')
          status = '还缺：' + missing.join('；') + '。'
        }

        // 仓库入口放最上面：整张卡片里只有它是往外跳的，不掺在设置项中间。
        //
        // **它是链接，不是真的去发 star**，这点是刻意的：真发
        // `PUT /user/starred/{owner}/{repo}` 需要一个 PAT，而这个包的前提是从不持有
        // token —— 浏览器半拿不到，宿主半只读别的插件已经写好的东西。一个真能点星的
        // 按钮必须先破坏这条前提。让用户在**自己的 GitHub 会话**里点，就是这颗按钮的
        // 全部动作；它只负责把仓库页递到面前。
        //
        // 样式对应 cyberegg 的 `S.iconBtn`（那边 client.js:1353）。赫萝这边的等价物
        // 是 `ghostButtonStyle`，再补三样让它表现得像按钮：display / boxSizing /
        // textDecoration —— `<a>` 默认是行内元素、带下划线、盒模型也算 content-box，
        // 直接套按钮样式会窄一圈还挂着下划线。
        //
        // 字与星用 `label-deep-diving`（主题自己的麦金：浅色 #A2701F / 深色 #E3B86A），
        // 深浅两套下都够亮，不用另调。
        const starLink = h('a', {
          key: 'star',
          href: HOLO_REPO_URL,
          target: '_blank',
          rel: 'noopener noreferrer',
          title: '在 GitHub 上给本插件点 Star',
          style: {
            ...ghostButtonStyle,
            display: 'inline-block',
            boxSizing: 'border-box',
            textDecoration: 'none',
            textAlign: 'center',
            color: 'var(--dsw-alias-label-deep-diving)',
          },
        }, '★ Star')

        const children = [
          h('div', { key: 'repoRow', style: { ...rowStyle, marginTop: 0 } }, starLink),
          h('div', { key: 'repoHint', style: { ...dimStyle, marginBottom: '14px' } },
            '源码与更新都在 GitHub。星星由你在自己的 GitHub 会话里点。'),
          h('div', { key: 'title', style: strongStyle }, '赫萝 × 小鲸鱼挂件'),
          h('div', { key: 'status', style: { ...dimStyle, marginTop: '6px' } }, status),
        ]
        if (note !== '') children.push(h('div', { key: 'note', style: { ...dimStyle, marginTop: '6px' } }, note))
        if (error !== '') {
          children.push(h('div', {
            key: 'error',
        style: { ...dimStyle, marginTop: '6px', color: 'var(--dsw-alias-state-error-primary, #B4432F)' },
          }, error))
        }
        const enabled = !busy && state !== null && state.present
        const button = h('button', {
          key: 'run',
          type: 'button',
          disabled: !enabled,
          onClick: run,
          style: buttonStyle(enabled),
        }, busy ? '正在导入…' : '一键导入联动内容')
        // The widget reads /dsh-whale/roles.json exactly once per page load
        // (`loadRoles()` has a single call site), so freshly written roles stay
        // invisible until the page reloads. Offering the reload here is the only
        // way to make that step obvious instead of looking like the import failed.
        const rowChildren = [button]
        if (state !== null && state.present && state.installed) {
          rowChildren.push(h('button', {
            key: 'reload',
            type: 'button',
            onClick: reload,
            style: ghostButtonStyle,
          }, '刷新页面'))
        }
        children.push(h('div', { key: 'row', style: rowStyle }, rowChildren))
        if (state !== null && state.present && state.installed) {
          children.push(h('div', {
            key: 'reloadHint',
            style: { ...dimStyle, marginTop: '6px' },
          }, '小鲸鱼挂件只在页面加载时读一次角色列表，导入后要点「刷新页面」（或按 Ctrl+R）才会在它的「角色」里出现。'))
        }
        children.push(h('div', {
          key: 'what',
          style: { ...dimStyle, marginTop: '6px' },
        }, '一键导入：角色图「赫萝」「赫萝Q版」+ 语音组「赫萝震惊」。已存在的条目会跳过，不会重复添加。'))

        // The reel is 12 seconds over everything; a user who is done watching it
        // should not have to click through it on every launch. The choice is
        // remembered per machine, exactly like the score switch.
        children.push(h('div', {
          key: 'bootTitle',
          style: { ...strongStyle, marginTop: '14px', paddingTop: '12px', borderTop: '0.5px solid var(--dsw-alias-border-l3)' },
        }, '开场动画'))
        children.push(h('div', { key: 'bootStatus', style: { ...dimStyle, marginTop: '6px' } },
          skipBoot ? '已关闭：启动时直接进入界面。' : '已开启：每次启动播放约 12 秒。'))
        children.push(h('div', { key: 'bootRow', style: rowStyle }, h('button', {
          key: 'bootToggle',
          type: 'button',
          onClick: toggleBoot,
          style: buttonStyle(true),
        }, skipBoot ? '开启开场动画' : '关闭开场动画')))

        children.push(h('div', {
          key: 'peekTitle',
          style: { ...strongStyle, marginTop: '14px', paddingTop: '12px', borderTop: '0.5px solid var(--dsw-alias-border-l3)' },
        }, '探头的赫萝'))
        children.push(h('div', { key: 'peekStatus', style: { ...dimStyle, marginTop: '6px' } },
          peekOff ? '已关闭：输入框边上不再出现探头。' : '已开启：鼠标移到输入框边上时她会探出头来。'))
        children.push(h('div', { key: 'peekRow', style: rowStyle }, h('button', {
          key: 'peekToggle',
          type: 'button',
          onClick: togglePeek,
          style: buttonStyle(true),
        }, peekOff ? '启用探头的赫萝' : '不启用探头的赫萝')))

        children.push(h('div', {
          key: 'allVoiceTitle',
          style: { ...strongStyle, marginTop: '14px', paddingTop: '12px', borderTop: '0.5px solid var(--dsw-alias-border-l3)' },
        }, '语音'))
        children.push(h('div', { key: 'allVoiceStatus', style: { ...dimStyle, marginTop: '6px' } },
          allVoiceOff
            ? '已关闭：所有语音静音 —— 探头、便笺、待机画面，以及各按钮自己的提示音（字幕另有开关；点下去时正在播的那一声会播完）。'
            : '已开启：插件会出声的地方都出声。下面的单项开关只管各自那一处（按钮提示音由这里统一管）。'))
        children.push(h('div', { key: 'allVoiceRow', style: rowStyle }, h('button', {
          key: 'allVoiceToggle',
          type: 'button',
          onClick: toggleAllVoice,
          style: buttonStyle(true),
        }, allVoiceOff ? '开启全部语音' : '关闭全部语音')))

        children.push(h('div', {
          key: 'voiceTitle',
          style: { ...strongStyle, marginTop: '14px', paddingTop: '12px', borderTop: '0.5px solid var(--dsw-alias-border-l3)' },
        }, '探头的她说话'))
        children.push(h('div', { key: 'voiceStatus', style: { ...dimStyle, marginTop: '6px' } },
          voiceOff ? '已关闭：点她只有动作，没有声音。' : '已开启：点她会「疑惑」一声。'))
        children.push(h('div', { key: 'voiceRow', style: rowStyle }, h('button', {
          key: 'voiceToggle',
          type: 'button',
          onClick: toggleVoice,
          style: buttonStyle(true),
        }, voiceOff ? '开启探头语音' : '关闭探头语音')))

        children.push(h('div', {
          key: 'bubbleTitle',
          style: { ...strongStyle, marginTop: '14px', paddingTop: '12px', borderTop: '0.5px solid var(--dsw-alias-border-l3)' },
        }, '台词字幕'))
        children.push(h('div', { key: 'bubbleStatus', style: { ...dimStyle, marginTop: '6px' } },
          bubbleOff
            ? '已关闭：她说台词时不再显示字幕气泡（声音不受影响）。'
            : '已开启：她说台词时会浮出一行字幕，点它可以提前收起。'))
        children.push(h('div', { key: 'bubbleRow', style: rowStyle }, h('button', {
          key: 'bubbleToggle',
          type: 'button',
          onClick: toggleBubble,
          style: buttonStyle(true),
        }, bubbleOff ? '开启字幕气泡' : '关闭字幕气泡')))

        children.push(h('div', {
          key: 'darkTitle',
          style: { ...strongStyle, marginTop: '14px', paddingTop: '12px', borderTop: '0.5px solid var(--dsw-alias-border-l3)' },
        }, '黑夜模式'))
        children.push(h('div', { key: 'darkStatus', style: { ...dimStyle, marginTop: '6px' } },
          dark ? '已开启：界面使用「星夜麦田」深色配色。' : '已关闭：界面使用「麦秋晨光」浅色配色。'))
        children.push(h('div', {
          key: 'darkWarn',
          style: { ...dimStyle, marginTop: '4px', color: 'var(--dsw-alias-state-warn-label)' },
        }, '黑夜模式未完全做好适配，请谨慎打开'))
        children.push(h('div', { key: 'darkRow', style: rowStyle }, h('button', {
          key: 'darkToggle',
          type: 'button',
          onClick: toggleDark,
          style: buttonStyle(true),
        }, dark ? '关闭黑夜模式' : '开启黑夜模式')))

        // The standby plate behind the right column. Six clips are staged in
        // ./素材/动画 and served from there, so the options are literally the
        // file names -- replacing a file on disk is all it takes to re-skin one.
        children.push(h('div', {
          key: 'sceneTitle',
          style: { ...strongStyle, marginTop: '14px', paddingTop: '12px', borderTop: '0.5px solid var(--dsw-alias-border-l3)' },
        }, '右侧待机动画'))
        children.push(h('div', { key: 'sceneStatus', style: { ...dimStyle, marginTop: '6px' } },
          sceneName === SCENE_OFF
            ? '已关闭：右侧栏的开始页不再显示待机动画，进入开始页时也不会加载任何视频。'
            : '当前：' + sceneName +
              (sceneName === SCENE_NAME_DEFAULT ? '（默认）' : '') +
              '。只在右侧栏的开始页显示；左右边缘渐变到 50% 不透明度。'))
        children.push(h('div', { key: 'sceneRow', style: rowStyle }, h('select', {
          key: 'sceneSelect',
          value: sceneName,
          onChange: changeScene,
          'aria-label': '右侧待机动画',
          style: {
            cursor: 'pointer',
            borderRadius: '9px',
            padding: '7px 11px',
            font: '500 13px/1.2 "Microsoft YaHei",system-ui,sans-serif',
            border: '1px solid var(--dsw-alias-border-l3)',
            background: 'transparent',
            color: 'var(--dsw-alias-label-primary)',
            minWidth: '180px',
          },
        }, SCENE_OPTIONS.map((one) => h('option', { key: one, value: one }, one)))))

        children.push(h('div', {
          key: 'plannerTitle',
          style: { ...strongStyle, marginTop: '14px', paddingTop: '12px', borderTop: '0.5px solid var(--dsw-alias-border-l3)' },
        }, '羊皮纸便笺'))

        // 开关一：整个写字板的总开关。
        children.push(h('div', { key: 'plannerStatus', style: { ...dimStyle, marginTop: '6px' } },
          plannerOff
            ? '已关闭：写字板完全关闭，徽章、面板、头部按钮都不出现。'
            : (plannerSimple
              ? '已开启：入口是顶部工具条里的「写字板」按钮，点开是一张羊皮纸便笺；右下角不再显示徽章。'
              : '已开启：右下角一枚麦穗环徽章，点开是一张羊皮纸便笺，可以打字、可以粘贴图片；拖住徽章可以换位置。')))
        children.push(h('div', { key: 'plannerRow', style: rowStyle }, h('button', {
          key: 'plannerToggle',
          type: 'button',
          onClick: togglePlanner,
          style: buttonStyle(true),
        }, plannerOff ? '启用羊皮纸便笺' : '关闭写字板')))

        // 开关二：简化入口 —— 把「点图标」换成「点头部按钮」。
        children.push(h('div', {
          key: 'plannerSimpleRow',
          style: { ...rowStyle, marginTop: '8px' },
        }, h('button', {
          key: 'plannerSimpleToggle',
          type: 'button',
          onClick: togglePlannerSimple,
          disabled: plannerOff,
          style: buttonStyle(!plannerOff),
        }, plannerSimple ? '关闭简化写字板按钮' : '简化写字板按钮')))
        children.push(h('div', { key: 'plannerSimpleHint', style: { ...dimStyle, marginTop: '6px' } },
          plannerOff
            ? '写字板已关闭，先启用后再选入口。'
            : (plannerSimple
              ? '当前用顶部工具条的「写字板」按钮打开（在「提示词」左边），徽章已隐藏。'
              : '打开后：隐藏右下角徽章，改在顶部工具条「提示词」左边放一个「写字板」按钮。')))

        // The wordmark's placement. Editing is a mode rather than an inline
        // form: the mark is a floating layer, so the only honest control is to
        // make the mark itself draggable.
        const metrics = logoMetrics()
        children.push(h('div', {
          key: 'logoTitle',
          style: { ...strongStyle, marginTop: '14px', paddingTop: '12px', borderTop: '0.5px solid var(--dsw-alias-border-l3)' },
        }, '更改 logo 位置'))
        children.push(h('div', { key: 'logoStatus', style: { ...dimStyle, marginTop: '6px' } },
          logoHidden
            ? '已关闭：logo 隐藏中，不显示也不影响任何点击。'
            : logoEditOn
              ? '编辑中：拖动图片移动，拖右下角小方块改变大小。当前位置 ' +
                metrics.left + ', ' + metrics.top + '，高 ' + metrics.height + 'px。'
              : '已关闭：logo 停在原处，不会挡住任何点击。'))
        children.push(h('div', { key: 'logoRow', style: rowStyle },
          h('button', {
            key: 'logoToggle',
            type: 'button',
            onClick: toggleLogoEdit,
            // Turning editing on while the mark is hidden would arm a drag with
            // nothing to grab, so the button stays disabled in that state.
            disabled: logoHidden,
            style: buttonStyle(!logoHidden),
          }, logoEditOn ? '完成调整（固定下来）' : '更改 logo 位置'),
          h('button', {
            key: 'logoHide',
            type: 'button',
            onClick: toggleLogoHidden,
            style: buttonStyle(true),
          }, logoHidden ? '显示 logo' : '关闭 logo'),
          h('button', {
            key: 'logoReset',
            type: 'button',
            onClick: resetLogo,
            style: ghostButtonStyle,
          }, '恢复默认位置')))
        if (logoEditOn) {
          children.push(h('div', {
            key: 'logoHint',
            style: { ...dimStyle, marginTop: '6px' },
          }, '调好之后点「完成调整」，位置和大小会记住；按 Esc 也可以退出编辑。'))
        }
        children.push(h('div', { key: 'alphaStatus', style: { ...dimStyle, marginTop: '10px' } },
          '不透明度：' + Math.round(logoAlpha * 100) + '%' +
          (Math.abs(logoAlpha - LOGO_ALPHA_DEFAULT) < 1e-9 ? '（默认）' : '')))
        children.push(h('div', { key: 'alphaRow', style: rowStyle }, h('input', {
          key: 'alphaRange',
          type: 'range',
          min: '10',
          max: '100',
          step: '1',
          value: String(Math.round(logoAlpha * 100)),
          onChange: changeLogoAlpha,
          onInput: changeLogoAlpha,
          'aria-label': 'logo 不透明度',
          style: {
            flex: '1 1 auto',
            minWidth: '0',
            maxWidth: '260px',
            cursor: 'pointer',
            accentColor: 'var(--dsw-alias-label-primary, #3A2C1A)',
          },
        })))

        /* ---- 赫萝的黄昏酒馆 ------------------------------------------------
           一个独立的 3D 互动小场景，按需下载、默认不装。

           为什么不做进主包：酒馆含一个 1.8 MB 的骨骼模型和一组物品图，
           装进来会让每个用户都多背几 MB，而大多数人只想要主题本身。
           所以它走「代码随插件走、素材按需下」：
             - tavern/ 的 html/js/css/vendor 随插件安装（约 150 KB）
             - tavern/assets 不进 package.json 的 files，要下载才有
           下载源是 Release 附件 zip，版本号跟插件版本对齐。

           这一段目前是骨架：入口和按钮都在，但 download 分支还没有接上
           真实的下载地址（等附件上传后再填）。点了会如实说明「还没上传」，
           不会假装成功。 */
        const TAVERN_STATE_KEY = 'dsh-theme-holo.tavern-installed'
        const TAVERN_VERSION_KEY = 'dsh-theme-holo.tavern-version'

        /* 必须是「绝对 URL」，不能是相对路径。
         *
         * DSH 桌面版（Electron）在 app.asar 里装了这个：
         *   webContents.setWindowOpenHandler(({ url }) => {
         *     if (["http:", "https:"].includes(new URL(url).protocol))
         *       shell.openExternal(url)
         *     return { action: "deny" }
         *   })
         * 也就是说 window.open 一律不开窗口，只把 http/https 转交系统浏览器。
         *
         * ⚠️ 桌面版的 window.location.origin 是 `dsh-app://app` —— DSH 自己的
         * 协议，不是 http。用它拼出来的地址同样会被 deny（实测：点了没反应，
         * 诊断里显示「目标：dsh-app://app/holo-tavern/...」）。
         *
         * 所以真实地址要从宿主取：/holo-base-url 返回
         * webApp.getAdvertisedUrl()，那才是 http://127.0.0.1:<端口>。
         * 端口每次启动都会变，只能现取。 */
        const TAVERN_PATH = '/holo-tavern/lesson/index.html'
        const BASE_URL_ENDPOINT = '/holo-base-url'

        /** 取真实 HTTP 根地址；取不到就退回 location.origin（网页版仍是对的）。 */
        const resolveBaseUrl = async () => {
          try {
            const res = await fetch(BASE_URL_ENDPOINT, { cache: 'no-store' })
            if (res.ok) {
              const data = await res.json()
              const url = String((data && data.url) || '')
              if (/^https?:\/\//i.test(url)) return url.replace(/\/+$/, '')
            }
          } catch (err) { /* 落回下面的兜底 */ }
          try {
            return String(window.location.origin || '').replace(/\/+$/, '')
          } catch (err) {
            return ''
          }
        }

        const tavernUrl = async () => {
          const base = await resolveBaseUrl()
          return base + TAVERN_PATH
        }

        const tavernStatus = () => {
          try {
            const installed = localStorage.getItem(TAVERN_STATE_KEY) === '1'
            const version = localStorage.getItem(TAVERN_VERSION_KEY) || ''
            return { installed, version }
          } catch (err) {
            return { installed: false, version: '' }
          }
        }

        /* 素材到底在不在磁盘上？
         *
         * 只看 localStorage 是不够的：开发机上素材已经随仓库提交进
         * tavern/assets，但那两个 localStorage 键没人写过，于是「前往」按钮
         * 会被永久禁用——而它禁用的理由（怕白屏）其实不成立。
         *
         * 所以改为真问一次服务器：HEAD /holo-tavern/assets/holo.glb。
         * 200 就是有，其余都当没有。这样两种情况都对：
         *   - 开发机（assets 已提交）     -> 探测通过，按钮立刻可点
         *   - 别人装了发布版（files 不收
         *     tavern/assets）             -> 探测 404，按钮保持禁用等下载
         */
        const [tavernProbe, setTavernProbe] = useState('pending')
        /* 下载后哪些素材缺失（由 /holo-tavern-status 报回）。
           非空 = 下载过但没完整，提示用户重下。 */
        const [tavernBroken, setTavernBroken] = useState([])

        useEffect(() => {
          let alive = true
          const check = async () => {
            try {
              /* 问 host，不问单个文件。搬家后素材不随包发布，
                 而 lesson/、vendor/ 一直都在，所以「目录存在」不再是完整度信号；
                 下载写到一半中断时，早写下的文件已经在盘上，
                 单探 holo.glb 会误判为可进，结果是白屏或图全裂。 */
              const res = await fetch('/holo-tavern-status', { cache: 'no-store' })
              if (!res.ok) throw new Error('HTTP ' + res.status)
              const data = await res.json()
              if (!alive) return
              if (data && data.ready) {
                setTavernBroken([])
                setTavernProbe('present')
              } else {
                const miss = (data && data.mediaMissing) || []
                setTavernBroken(miss)
                setTavernProbe(data && data.code ? 'incomplete' : 'absent')
              }
            } catch (err) {
              if (!alive) return
              /* 端点不存在（旧版宿主）时退回旧行为：探模型文件。
                 保住向后兼容，不让旧宿主直接变砖。 */
              try {
                const r = await fetch('/holo-tavern/assets/holo.glb', { method: 'HEAD', cache: 'no-store' })
                if (alive) setTavernProbe(r.ok ? 'present' : 'absent')
              } catch (e2) {
                if (alive) setTavernProbe('absent')
              }
            }
          }
          check()
          return () => { alive = false }
        }, [tavernTick])

        children.push(h('div', {
          key: 'tavernTitle',
          style: { ...strongStyle, marginTop: '14px', paddingTop: '12px', borderTop: '0.5px solid var(--dsw-alias-border-l3)' },
        }, '赫萝的黄昏酒馆'))

        const tavern = tavernStatus()
        // 「能用」= localStorage 记过下载，或者服务器上真的有模型。
        const tavernReady = tavern.installed || tavernProbe === 'present'
        children.push(h('div', { key: 'tavernStatus', style: { ...dimStyle, marginTop: '6px' } },
          tavernProbe === 'pending'
            ? '正在检查本地素材…'
            : tavernReady
              ? (tavern.installed
                ? '已下载' + (tavern.version ? '（v' + tavern.version + '）' : '') + '：点下面「前往黄昏酒馆」在新标签页打开。'
                : '素材已就位（本地已存在，无需下载）：点下面「前往黄昏酒馆」在新标签页打开。')
              : tavernProbe === 'incomplete'
                ? '素材不完整，缺 ' + tavernBroken.length + ' 项（如 ' + tavernBroken.slice(0, 3).join('、')
                  + (tavernBroken.length > 3 ? ' 等' : '') + '）。\n请点下面「重新下载素材」补齐；反复失败请提 issue。'
                : '未下载。酒馆是一个独立的 3D 互动小场景（约 4.6 MB），默认不随插件安装，需要时再下。'))

        const tavernBusy = tavernBusyState
        const tavernButtons = [
          h('button', {
            key: 'tavernOpen',
            type: 'button',
            // 地址解析已走通（host 侧 /__base-url），恢复按状态禁用。
            disabled: !tavernReady,
            onClick: async () => {
              /* 目标地址必须现取：桌面版要问宿主拿 http://127.0.0.1:<端口>，
               * 因为 location.origin 是 dsh-app://app，用它拼的地址会被
               * Electron 的 setWindowOpenHandler 直接 deny（点了没反应）。 */
              setTavernNote('正在打开…')
              let url = ''
              try {
                url = await tavernUrl()
              } catch (err) {
                setTavernNote('取地址失败：' + String(err && err.message ? err.message : err))
                return
              }
              const lines = ['目标：' + url]
              if (!/^https?:\/\//i.test(url)) {
                lines.push('⚠ 这个地址不是 http(s)，桌面版不会转交浏览器。')
                setTavernNote(lines.join('\n'))
                return
              }
              try {
                const w = window.open(url, '_blank')
                lines.push('已请求打开' + (w === null ? '（由 Electron 转交系统浏览器）' : ''))
              } catch (err) {
                lines.push('window.open 抛错：' + String(err && err.message ? err.message : err))
              }
              setTavernNote(lines.join('\n'))
            },
            style: buttonStyle(tavernReady),
          }, '前往黄昏酒馆'),
          h('button', {
            key: 'tavernDownload',
            type: 'button',
            disabled: tavernBusy,
            onClick: async () => {
              if (tavernBusy) return
              setTavernBusy(true)
              setTavernNote('正在下载酒馆素材（约 4.9 MB）…')
              try {
                /* 交给 host 做：前端拿到的字节存不进插件目录，
                 * host 有 node:fs，能直接写进 tavern/，静态路由立刻就能服务。 */
                const res = await fetch('/holo-tavern-install', { method: 'POST' })
                let data = null
                try { data = await res.json() } catch (err) { /* 非 JSON */ }

                if (res.ok && data && data.ok) {
                  const mb = (data.bytes / 1024 / 1024).toFixed(1)
                  localStorage.setItem(TAVERN_STATE_KEY, '1')
                  localStorage.setItem(TAVERN_VERSION_KEY, String(data.bytes))
                  setTavernNote('已下载 ' + mb + ' MB，写入 ' + data.written + ' 个文件。'
                    + (data.skipped ? '（跳过 ' + data.skipped + ' 个可疑路径）' : '')
                    + '可以点「前往黄昏酒馆」了。')
                  setTavernTick((n) => n + 1)
                } else {
                  const why = (data && data.error) ? data.error : ('HTTP ' + res.status)
                  setTavernNote('下载失败：' + why + '\n（网络问题请稍后重试；反复失败请提 issue）')
                }
              } catch (err) {
                setTavernNote('下载失败：' + String(err && err.message ? err.message : err))
              } finally {
                setTavernBusy(false)
              }
            },
            style: buttonStyle(!tavernBusy),
          }, tavernBusy
            ? '正在下载…'
            : (tavern.installed ? '重新下载素材' : '下载酒馆（约 4.9 MB）')),
        ]
        if (tavernReady) {
          tavernButtons.push(h('button', {
            key: 'tavernRemove',
            type: 'button',
            onClick: () => {
              try {
                localStorage.removeItem(TAVERN_STATE_KEY)
                localStorage.removeItem(TAVERN_VERSION_KEY)
              } catch (err) { /* ignore */ }
              setTavernNote('已清除本地记录。素材文件仍在磁盘上，如需彻底删除请手动删掉插件目录下的 tavern/assets。')
              setTavernTick((n) => n + 1)
            },
            style: ghostButtonStyle,
          }, '清除记录'))
        }
        children.push(h('div', { key: 'tavernRow', style: rowStyle }, tavernButtons))
        if (tavernNote !== '') {
          children.push(h('div', {
            key: 'tavernNote',
            style: {
              ...dimStyle,
              marginTop: '6px',
              color: 'var(--dsw-alias-state-warn-label)',
              // 诊断信息是多行的，必须保留换行且可选中复制
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-all',
              userSelect: 'text',
              fontFamily: 'ui-monospace, Consolas, monospace',
              fontSize: '12px',
            },
          }, tavernNote))
        }

        /* ---- 会话头像 ---------------------------------------------------
           总开关 + 两行上传 + 间隔滑块。装饰本体是 createAvatarLayer()，
           它不在 React 树里（会话界面上的 DOM 补丁），所以这里只写设置、发事件，
           「画脸」那件事完全归它 —— 面板重渲染与头像节点互不牵连。 */
        children.push(h('div', {
          key: 'avatarTitle',
          style: { ...strongStyle, marginTop: '14px', paddingTop: '12px', borderTop: '0.5px solid var(--dsw-alias-border-l3)' },
        }, '会话头像'))
        children.push(h('div', { key: 'avatarToggleRow', style: rowStyle }, h('button', {
          key: 'avatarToggle',
          type: 'button',
          onClick: toggleAvatar,
          style: buttonStyle(true),
        }, avatarOn ? '关闭会话头像' : '开启会话头像')))
        children.push(h('div', {
          key: 'avatarStatus',
          style: { ...dimStyle, marginTop: '6px' },
        }, avatarOn
          ? '已开启：你的消息靠右、带你的头像；她的消息靠左、带她的头像。'
          : '已关闭：会话保持原样，不显示任何头像。'))

        if (avatarOn) {
          /** 默认头像的 React 版（面板预览用）：与装饰层同一张零件表。 */
          const renderAvatarGlyph = (side, size) => {
            const parts = AVATAR_GLYPH_PARTS[side] || AVATAR_GLYPH_PARTS.user
            const px = Number(size) > 0 ? Number(size) : 16
            return h('svg', {
              viewBox: AVATAR_GLYPH_VIEW_BOX,
              width: px,
              height: px,
              fill: 'none',
              stroke: 'currentColor',
              'stroke-width': '1.4',
              'stroke-linecap': 'round',
              'stroke-linejoin': 'round',
              'aria-hidden': 'true',
              focusable: 'false',
            }, parts.map(([tag, attrs], i) => h(tag, { ...attrs, key: 'p' + i })))
          }

          const avatarSideRow = (side, label, hint, name) => {
            const isBusy = avatarBusy === side
            const url = avatarImageUrl(side, { on: avatarOn, user: avatarUser, ai: avatarAi, repeat: avatarRepeat })
            const faceBox = {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '44px',
              height: '44px',
              flex: '0 0 auto',
              overflow: 'hidden',
              borderRadius: '50%',
              background: 'var(--dsw-alias-bg-layer-3)',
              border: '1px solid var(--dsw-alias-border-l3)',
            }
            const face = url !== ''
              ? h('img', {
                key: 'face',
                src: url,
                alt: '',
                draggable: false,
                style: { display: 'block', width: '100%', height: '100%', objectFit: 'cover' },
              })
              : h('span', {
                key: 'face',
                style: { display: 'flex', color: 'var(--dsw-alias-label-secondary)' },
              }, renderAvatarGlyph(side, 34))
            const acts = [h('button', {
              key: 'pick',
              type: 'button',
              disabled: isBusy,
              onClick: () => pickAvatar(side),
              style: buttonStyle(!isBusy),
            }, isBusy ? '导入中…' : (name ? '替换图片…' : '导入图片…'))]
            if (name) {
              acts.push(h('button', {
                key: 'clear',
                type: 'button',
                disabled: isBusy,
                onClick: () => clearAvatar(side),
                style: ghostButtonStyle,
              }, '清除'))
            }
            return h('div', {
              key: 'avatar-' + side,
              style: { ...rowStyle, marginTop: '10px', alignItems: 'flex-start' },
            },
            h('span', { key: 'faceBox', style: faceBox }, face),
            h('div', {
              key: 'meta',
              style: { display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' },
            },
            h('span', { key: 'label', style: { ...strongStyle, fontSize: '13px' } }, label),
            h('span', { key: 'hint', style: dimStyle }, hint),
            h('div', { key: 'acts', style: { ...rowStyle, marginTop: '4px' } }, acts)))
          }

          children.push(avatarSideRow('user', '「我」的头像', '你的消息在右侧，头像跟着在右侧', avatarUser))
          children.push(avatarSideRow('ai', '「赫萝」的头像', '她的消息在左侧，头像跟着在左侧', avatarAi))

          children.push(h('div', {
            key: 'avatarRepeatStatus',
            style: { ...dimStyle, marginTop: '12px' },
          }, '助手头像间隔：每过 ' + avatarRepeat + ' 条可见的思考 / 工具调用 / 回复，'
            + '就在下一条消息前再露一次脸。1 = 每条都露，越大越稀。'))
          children.push(h('div', { key: 'avatarRepeatRow', style: rowStyle }, h('input', {
            key: 'avatarRepeatRange',
            type: 'range',
            min: String(AVATAR_REPEAT_MIN),
            max: String(AVATAR_REPEAT_MAX),
            step: '1',
            value: String(avatarRepeat),
            onChange: changeAvatarRepeat,
            onInput: changeAvatarRepeat,
            'aria-label': '助手头像间隔',
            style: {
              flex: '1 1 auto',
              minWidth: '0',
              maxWidth: '260px',
              cursor: 'pointer',
              accentColor: 'var(--dsw-alias-label-primary, #3A2C1A)',
            },
          })))
        }

        if (avatarError !== '') {
          children.push(h('div', {
            key: 'avatarError',
        style: { ...dimStyle, marginTop: '6px', color: 'var(--dsw-alias-state-error-primary, #B4432F)' },
          }, avatarError))
        }

        /* 裁切取景弹窗：只在「已选好图、还没确认」时画。
           它是 children 的最后一个 —— 靠 position: fixed 脱出设置卡片的排版，
           不参与卡片的高度计算（否则弹窗一开，下面的「七、常用命令」那种排版都会跳）。 */
        if (cropSide !== '') {
          const geo = avatarCropGeometry(cropW, cropH, cropZoom, cropX, cropY)
          const croBusy = avatarBusy === cropSide
          children.push(h('div', { key: 'avatarCrop', className: 'holo-crop' },
            h('div', { className: 'holo-crop__card' },
              h('div', { className: 'holo-crop__title' }, '裁切头像'),
              h('div', { className: 'holo-crop__hint' },
                '拖动调整位置、滚轮或滑块缩放；框内这一块会作为头像（方形）。'),
              h('div', {
                className: 'holo-crop__view',
                style: { width: AVATAR_CROP_VIEW + 'px', height: AVATAR_CROP_VIEW + 'px' },
                onPointerDown: onCropPointerDown,
                onWheel: onCropWheel,
              },
              h('img', {
                className: 'holo-crop__img',
                src: cropUrl,
                alt: '',
                draggable: false,
                ref: cropImgRef,
                style: {
                  width: geo.dw + 'px',
                  height: geo.dh + 'px',
                  left: (AVATAR_CROP_VIEW - geo.dw) / 2 + geo.dx + 'px',
                  top: (AVATAR_CROP_VIEW - geo.dh) / 2 + geo.dy + 'px',
                },
              }),
              h('span', { className: 'holo-crop__frame', 'aria-hidden': 'true' })),
              h('div', { className: 'holo-crop__zoom' },
                h('span', null, '缩放'),
                h('input', {
                  type: 'range',
                  min: String(AVATAR_CROP_ZOOM_MIN * 100),
                  max: String(AVATAR_CROP_ZOOM_MAX * 100),
                  step: '5',
                  value: String(Math.round(cropZoom * 100)),
                  onChange: onCropZoomInput,
                  onInput: onCropZoomInput,
                  'aria-label': '缩放',
                }),
                h('output', null, Math.round(cropZoom * 100) + '%')),
              h('div', { className: 'holo-crop__actions' },
                h('button', {
                  key: 'cancel',
                  type: 'button',
                  onClick: closeCrop,
                  style: ghostButtonStyle,
                }, '取消'),
                h('button', {
                  key: 'confirm',
                  type: 'button',
                  disabled: croBusy,
                  onClick: confirmCrop,
                  style: buttonStyle(!croBusy),
                }, croBusy ? '导入中…' : '确认并导入')))))
        }

        return h('div', { style: { padding: '4px 0 2px' } }, children)
      }
    }

    // The client loader hot-swaps a plugin by invalidating its module and
    // re-running the factory, then re-applying the plugin — without reloading
    // the page (`dsh-client-modules` `reload(id, rev)`). A reel that starts on
    // every `apply` therefore replays for twelve seconds on every edit of this
    // file. The reel belongs to the page session rather than to the fiber, so a
    // window-level latch keeps it to one showing per page load: it survives a
    // module re-execution and resets when the page actually reloads.
    const BOOT_SHOWN_KEY = '__dshThemeHoloBootShown'

    return {
      name: 'themeHolo',
      inject: [],
      apply(ctx) {
        // Dialogs the offer raises outlive the boot fiber, so the plugin owns
        // them: tearing the theme down must take its modal with it.
        const linkDialogs = new Set()
        ctx.effect(() => () => {
          for (const dialog of linkDialogs) dialog.dispose()
          linkDialogs.clear()
        }, 'theme-holo: whale link dialogs')

        // Plugin-owned stylesheet: removed with the plugin's fiber.
        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          const tag = document.createElement('style')
          tag.dataset.plugin = 'dsh-theme-holo'
          tag.dataset.pluginCss = 'dsh-theme-holo/theme.css'
          tag.textContent = STYLE
          document.head.appendChild(tag)
          return () => {
            tag.remove()
          }
        }, 'theme-holo: theme stylesheet')

        // The boot scene: a wheat field, a lantern moon, two amber eyes, then the
        // wordmark. Twelve seconds of canvas-drawn reel above everything, and any
        // click or key cuts it short.
        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          // One showing per page load — see BOOT_SHOWN_KEY. A hot-swapped
          // re-apply must not restart the reel.
          let shown = false
          try { shown = window[BOOT_SHOWN_KEY] === true } catch (error) { shown = false }
          if (shown) return () => {}
          const boot = createBoot(() => {
            maybeOfferLink().then((dialog) => {
              if (dialog !== null) linkDialogs.add(dialog)
            }).catch((error) => { /* the offer is optional; never surface */ })
          })
          // Set only after the reel actually started: a throwing createBoot
          // leaves the latch clear so the next apply can try again.
          try { window[BOOT_SHOWN_KEY] = true } catch (error) { /* no window: harmless */ }
          return () => boot.dispose()
        }, 'theme-holo: boot scene')

        // Role labels in the transcript get a quiet colour code.
        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          const tags = createLogTags()
          return () => tags.dispose()
        }, 'theme-holo: transcript labels')

        // Build anchor: bump CLIENT_REV whenever the browser half changes. After a
        // refresh, `document.documentElement.dataset.holoClient` tells you whether
        // the new bytes actually reached the browser -- without it, "still broken"
        // and "old code still cached" look exactly the same.
        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          document.documentElement.setAttribute('data-holo-client', CLIENT_REV)
          return () => {
            try { document.documentElement.removeAttribute('data-holo-client') } catch (error) { /* ignore */ }
          }
        }, 'theme-holo: client revision')

        // The companion peeking over the composer's edge.
        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          try {
            const peeker = createPeeker((trigger) => {
              if (typeof holoVoiceAnnounce === 'function') holoVoiceAnnounce(trigger)
            })
            document.body.appendChild(peeker.root)
            holoPeekerHandle = peeker
            return () => {
              if (holoPeekerHandle === peeker) holoPeekerHandle = null
              peeker.dispose()
            }
          } catch (error) {
            return () => {}
          }
        }, 'theme-holo: peeking companion')

        // The living profile card: peek it at the account row, hide the moment
        // the pointer leaves. The account menu itself stays untouched.
        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          const card = createProfileCard()
          document.body.appendChild(card.root)
          // 卡片与账号那一行之间的间距。菜单那个原语自己也有一档偏移，
          // 这里先取一个保守值，跟它保持同一档（改菜单间距时这里要跟着改）。
          const gap = 6
          let hideTimer = 0
          const hideSoon = () => {
            clearTimeout(hideTimer)
            hideTimer = setTimeout(() => card.leave(), 180)
          }
          const onOver = (event) => {
            const target = event.target
            if (!(target instanceof Element)) return
            const account = target.closest(ACCOUNT_ROW)
            if (account !== null) {
              clearTimeout(hideTimer)
              // 菜单已经展开时不要挡在它上面 —— 那会把菜单第一项盖住。
              if (account.getAttribute('aria-expanded') === 'true') { card.leave(); return }
              card.enter((account.textContent || '').trim(), account, gap)
              return
            }
            if (card.root.contains(target)) clearTimeout(hideTimer)
            else hideSoon()
          }
          const onDown = (event) => {
            const target = event.target
            if (target instanceof Element && target.closest(ACCOUNT_ROW) !== null) {
              clearTimeout(hideTimer)
              card.leave()
            }
          }
          document.addEventListener('pointerover', onOver, true)
          document.addEventListener('pointerdown', onDown, true)
          // Only a scroll inside the sidebar moves the account row. The message
          // list scrolls constantly while a turn streams; hiding on that made the
          // card flash for a moment and vanish.
          const onScroll = (event) => {
            const target = event.target
            if (target instanceof Element && target.closest('[class*="sidebarCol"]') !== null) hideSoon()
          }
          document.addEventListener('scroll', onScroll, true)
          return () => {
            clearTimeout(hideTimer)
            document.removeEventListener('pointerover', onOver, true)
            document.removeEventListener('pointerdown', onDown, true)
            document.removeEventListener('scroll', onScroll, true)
            card.dispose()
          }
        }, 'theme-holo: living profile card')

        // The wordmark: a free-floating layer the person positions themselves.
        // It is created outside the React tree on purpose — the settings card
        // re-renders constantly, and a mark inside it would remount mid-drag.
        // Placement is stored as viewport percentages, so a window resize or a
        // maximise carries the mark along without a single listener.
        //
        // It goes straight onto <body>. An earlier revision attached it inside
        // the conversation header so it could paint underneath the header's
        // text; that works, but the mark then cannot leave the header, and it
        // was also lost every time a main panel (the plugin settings page, for
        // one) replaced the conversation — the header is torn down with it and
        // the mark rode the detached subtree into the bin. On <body> there is
        // nothing to be torn down with: the layer outlives every panel swap and
        // needs no observer to come back.
        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          let pad = null
          const announce = (trigger, from) => {
            if (typeof holoVoiceAnnounce === 'function') holoVoiceAnnounce(trigger, from)
          }
          try { pad = createPlanner(announce) } catch (error) { pad = null }
          if (pad === null) return () => {}
          try {
            document.body.appendChild(pad.root)
          } catch (error) {
            return () => {}
          }
          holoPlannerHandle = pad
          return () => {
            if (holoPlannerHandle === pad) holoPlannerHandle = null
            pad.dispose()
          }
        }, 'theme-holo: parchment note pad')

        // 会话头像：DOM 装饰层。它不属于任何 React 树 —— 会话界面上的消息行归
        // 宿主渲染，这一层只在旁边补一张脸（见 createAvatarLayer 的注释）。
        // 挂载时按当前设置同步一次；面板改设置会 dispatch 事件把它叫醒。
        // 卸载 / HMR 重挂走同一条 stop 路径 ⇒ 节点、行标记、html 属性一起收掉。
        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          let layer = null
          try {
            layer = createAvatarLayer()
          } catch (error) {
            layer = null
          }
          if (layer === null) return () => {}
          const onChange = () => {
            try { layer.sync() } catch (error) { /* ignore */ }
          }
          try { window.addEventListener(AVATAR_CHANGE_EVENT, onChange) } catch (error) { /* ignore */ }
          try { layer.sync() } catch (error) { /* ignore */ }
          return () => {
            try { window.removeEventListener(AVATAR_CHANGE_EVENT, onChange) } catch (error) { /* ignore */ }
            try { layer.dispose() } catch (error) { /* ignore */ }
          }
        }, 'theme-holo: chat avatars')

        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          let layer = null
          try {
            layer = createLogoLayer()
          } catch (error) {
            layer = null
          }
          if (layer === null) return () => {}
          try {
            document.body.appendChild(layer.root)
          } catch (error) {
            return () => {}
          }
          return () => layer.dispose()
        }, 'theme-holo: floating wordmark')

        // The wheat at the foot of the sidebar. The field itself now lives on
        // <body>, but it is still measured against the host's column, so the
        // layer still waits for that column to exist: the frame is rendered by
        // the shell after the plugins load. A MutationObserver rather than a
        // retry timer — a poll here would also keep a headless test process
        // alive forever, and this way the layer starts on the very frame the
        // column appears.
        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          let layer = null
          let observer = null
          const attach = () => {
            if (layer !== null) return true
            try { layer = createWheatLayer() } catch (error) { layer = null }
            return layer !== null
          }
          if (!attach()) {
            observer = new MutationObserver(() => {
              if (attach() && observer !== null) {
                observer.disconnect()
                observer = null
              }
            })
            observer.observe(document.documentElement, { childList: true, subtree: true })
          }
          return () => {
            if (observer !== null) observer.disconnect()
            if (layer !== null) layer.dispose()
          }
        }, 'theme-holo: wheat at the sidebar foot')

        // The idle plate behind the right column: up while that column shows
        // its own start page, gone the moment something real is opened there.
        // Unlike the wheat, this layer owns a decoder, so it is created and
        // destroyed with the page rather than hidden -- see createScene().
        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          let scene = null
          // Pass a lazy closure, not holoVoiceAnnounce itself: this effect
          // registers BEFORE the voice-cue effect below, so at registration
          // time holoVoiceAnnounce is still null. The closure reads it at
          // click time, by which point it is wired.
          const announce = (trigger, from) => {
            if (typeof holoVoiceAnnounce === 'function') holoVoiceAnnounce(trigger, from)
          }
          try { scene = createScene(announce) } catch (error) { scene = null }
          if (scene === null) return () => {}
          return () => scene.dispose()
        }, 'theme-holo: idle plate behind the right column')


        // The install button on the plugin's own row page. `ctx.inject` rather
        // than a hard `inject: ['slots']` dependency: a shell without the slots
        // service must still get the theme, just without the button.
        // The dark switch needs the theme service's own preference write; a
        // shell without that service falls back to the body attribute.
        if (typeof ctx.inject === 'function') {
          ctx.inject(['theme'], (tctx) => {
            themeService = (tctx && tctx.theme) || null
            // Runs after the service is captured: the one-time light default
            // needs `setTheme` to make the correction stick across reloads.
            applyFirstRunLight()
          })
        }

        // Peek opt-out: re-applied on every load so the choice survives a
        // reload without writing anything to the host settings document.
        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          let off = false
          try { off = localStorage.getItem(PEEK_OFF_KEY) === '1' } catch (err) { off = false }
          document.documentElement.setAttribute('data-holo-peek', off ? 'off' : 'on')
          return () => {}
        }, 'theme-holo: peek latch')

        // Spoken cues for shell buttons (see VOICE_CUES), each with a bubble
        // showing the translation above her right shoulder.
        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          let bubble = null
          let cues = null
          const getPeekBox = () => (holoPeekerHandle !== null ? holoPeekerHandle.peekBox : null)
          try { bubble = createVoiceBubble(getPeekBox) } catch (error) { bubble = null }
          if (bubble === null) return () => {}
          try { document.body.appendChild(bubble.root) } catch (error) { return () => {} }
          try { cues = createVoiceCues(bubble) } catch (error) { cues = null }
          holoVoiceAnnounce = (cues !== null && typeof cues.announce === 'function')
            ? (trigger, from) => { try { cues.announce(trigger, from) } catch (error) { /* ignore */ } }
            : null
          return () => {
            holoVoiceAnnounce = null
            if (cues !== null) cues.dispose()
            bubble.dispose()
          }
        }, 'theme-holo: voice cues')

        // Note pad opt-out: same pattern as the peeker's latch above — the
        // choice is re-applied on every load so it survives a reload without
        // writing to the host's own settings document.
        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          loadPlanner()
          applyPlannerOff()
          return () => {
            try { document.documentElement.removeAttribute('data-holo-planner-off') } catch (error) { /* ignore */ }
          }
        }, 'theme-holo: planner latch')

        let React = null
        try {
          React = require('react')
        } catch (error) {
          React = null
        }
        if (React !== null && typeof ctx.inject === 'function') {
          // Built once: a component type re-created per render would remount on
          // every parent update and throw its state (busy, message) away.
          const LinkCard = createLinkCard(React)
          ctx.inject(['slots'], (sctx) => {
            // The bundle page is the one a person lands on from the Plugins list,
            // so the card belongs there: `plugins.bundle.config` renders between
            // the package description and its rows. The row entry is kept so the
            // same card is still reachable from the component row.
            sctx.slots.inject('plugins.bundle.config', () => sctx.slots.register({
              name: 'plugins.bundle.config',
              key: 'dsh-theme-holo',
            }, (props) => React.createElement(LinkCard, props)))
            // 「写字板」按钮：与 ErrorNotes 的「提示词 / 错误库」同一个 slot，
            // order 20 < 它的 30 → 排在「提示词」左边。
            const PlannerButton = createHeaderButton(React)
            sctx.slots.inject('conversation.session.header.utilities', () => sctx.slots.register({
              name: 'conversation.session.header.utilities',
              id: 'theme-holo-planner',
              order: 20,
            }, PlannerButton))
            sctx.slots.inject('plugins.row.config', () => sctx.slots.register({
              name: 'plugins.row.config',
              key: 'dsh-theme-holo#theme-holo',
            }, (props) => {
              if (props && props.view === 'summary') return '联动与开场动画'
              return React.createElement(LinkCard, props)
            }))
          })
        }
      },
    }
  },
})
