"""Regenerate the @local/brand-holo client bundle (UTF-8 safe, no PowerShell round-trip)."""
import json
import os

BASE = r"C:\Users\11431\.dsh\plugins\brand-holo"
b64 = open(r"C:\Users\11431\.dsh\brand\brand-avatar.b64").read().strip()

TITLE = "赫萝"
CN = "狼与香辛料"
EN = "Spice and Wolf"

CSS = r"""
/* Holo brand lockup — replaces the sidebar's official mark and wordmark.
   Scoped to the sidebar brand classes, so a host rename degrades to a no-op. */
.wtg9ga_brandIdentity,
[class*="brandIdentity"] {
  gap: 7px !important;
  align-items: center !important;
  height: 34px !important;
}

.wtg9ga_brandMark,
[class*="brandMark"] {
  width: 27px !important;
  height: 27px !important;
  flex: 0 0 27px !important;
  border-radius: 50% !important;
  background-image: url("data:image/png;base64,__AVATAR__") !important;
  background-size: cover !important;
  background-position: 50% 42% !important;
  background-repeat: no-repeat !important;
  box-shadow:
    0 0 0 1.5px rgba(170, 122, 62, 0.55),
    0 0 0 3px rgba(255, 250, 240, 0.65),
    0 1px 4px rgba(80, 52, 20, 0.22) !important;
  overflow: hidden !important;
}

.wtg9ga_brandMark > *,
[class*="brandMark"] > * {
  display: none !important;
}

.wtg9ga_brandName,
[class*="brandName"] {
  display: flex !important;
  flex-direction: column !important;
  justify-content: center !important;
  align-items: flex-start !important;
  height: 34px !important;
  gap: 0 !important;
  font-size: 0 !important;
  line-height: 1 !important;
  letter-spacing: 0 !important;
}

.wtg9ga_brandName > *:not(.holo-lockup),
[class*="brandName"] > *:not(.holo-lockup) {
  display: none !important;
}

.holo-lockup {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 0;
  font-size: 0;
  line-height: 1;
  pointer-events: none;
}

.holo-lockup .holo-title {
  display: block;
  font-family: "KaiTi", "STKaiti", "楷体", "Kaiti SC", "Songti SC", serif;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: 2.2px;
  text-indent: 1px;
  color: var(--dsw-alias-label-primary, #33291C);
  text-shadow: 0 1px 0 rgba(255, 252, 245, 0.55);
}

.holo-lockup .holo-cn {
  display: block;
  margin-top: 1px;
  font-family: "KaiTi", "STKaiti", "楷体", "Kaiti SC", "Songti SC", serif;
  font-size: 7.5px;
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: 2.3px;
  text-indent: 1px;
  color: var(--dsw-alias-label-tertiary, #8C7A61);
}

.holo-lockup .holo-en {
  display: block;
  margin-top: 1px;
  font-family: "Montserrat", "Segoe UI", "Helvetica Neue", sans-serif;
  font-size: 6.8px;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: 1.35px;
  color: var(--dsw-alias-label-caption, #A5947C);
  opacity: 0.95;
}
""".replace("__AVATAR__", b64)

js = """// Holo brand — browser half.
//
// The sidebar renders the official mark and wordmark into the
// `sidebar.brand.mark` / `sidebar.brand.name` slots. Rather than fight the slot
// registry, this module hides their contents with CSS and parks its own lockup
// inside the name box: a portrait mark plus 赫萝 / 狼与香辛料 / Spice and Wolf.
// A MutationObserver re-parks the lockup if the host re-renders the sidebar.
window.__ModuleLoader__.load({
  id: '@local/brand-holo',
  factory(require) {
    const CSS = __CSS__
    const TITLE = __TITLE__
    const CN = __CN__
    const EN = __EN__
    const TAG = '@local/brand-holo/brand.css'

    const mountStyle = () => {
      if (document.querySelector('style[data-plugin-css="' + TAG + '"]') !== null) return
      const tag = document.createElement('style')
      tag.dataset.plugin = '@local/brand-holo'
      tag.dataset.pluginCss = TAG
      tag.textContent = CSS
      document.head.appendChild(tag)
    }

    const makeLockup = () => {
      const box = document.createElement('span')
      box.className = 'holo-lockup'
      box.setAttribute('aria-hidden', 'true')
      for (const [cls, text] of [['holo-title', TITLE], ['holo-cn', CN], ['holo-en', EN]]) {
        const line = document.createElement('span')
        line.className = cls
        line.textContent = text
        box.appendChild(line)
      }
      return box
    }

    const park = (nameBox) => {
      if (nameBox === null || nameBox === undefined) return
      if (nameBox.querySelector('.holo-lockup') !== null) return
      nameBox.appendChild(makeLockup())
    }

    let cached = null
    const ensure = () => {
      if (cached !== null && cached.isConnected && cached.querySelector('.holo-lockup') !== null) return
      const boxes = document.querySelectorAll('.wtg9ga_brandName, [class*="brandName"]')
      for (const box of boxes) {
        park(box)
        cached = box
      }
    }

    let scheduled = false
    const schedule = () => {
      if (scheduled) return
      scheduled = true
      const run = () => {
        scheduled = false
        try { ensure() } catch (error) { /* the host is mid-render; next mutation retries */ }
      }
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run)
      else setTimeout(run, 16)
    }

    const apply = () => {
      if (typeof document === 'undefined' || document.head === null) return
      mountStyle()
      ensure()
      if (typeof MutationObserver === 'function' && document.body !== null) {
        const observer = new MutationObserver(schedule)
        observer.observe(document.body, { childList: true, subtree: true })
      }
    }

    return { apply }
  },
})
""".replace("__CSS__", json.dumps(CSS)).replace("__TITLE__", json.dumps(TITLE)).replace("__CN__", json.dumps(CN)).replace("__EN__", json.dumps(EN))

path = os.path.join(BASE, "client.js")
open(path, "w", encoding="utf-8", newline="\n").write(js)
print("wrote", path, os.path.getsize(path))
print("title escapes:", json.dumps(TITLE))
