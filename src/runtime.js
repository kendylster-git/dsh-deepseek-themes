/*
 * Browser runtime for dsh-deepseek-themes.
 *
 * Reads the stored preset, registers four native ThemeDefinitions with DSH's
 * theme service, keeps the selected one active, and renders a General
 * settings row. The palette only changes CSS color tokens; no layout, text,
 * network access, storage outside this browser, or host route is added.
 */

const DST_THEME_ATTR = 'data-dsh-dst-theme'
const DST_FRAME_ATTR = 'data-dsh-dst-frame'
const DST_REGION_ATTR = 'data-dsh-dst-region'
const DST_STYLE_ID = 'dsh-deepseek-themes/style'
const DST_STYLE_SOURCE = 'dsh-deepseek-themes'

/** The official token baseline plus each preset's own roles. */
function dstBuildPalettes() {
  return THEMES.map((preset) => ({
    ...preset,
    tokens: Object.assign({}, BASE_TOKEN_DATA[preset.base], preset.overrides),
    themeId: `${THEME_ID_PREFIX}${preset.id}`,
  }))
}

const DST_PALETTES = dstBuildPalettes()

function dstBuildStyleText() {
  return `
/* ---- settings row: follows the active DSH theme tokens ---- */
.dst-row {
  container: dsh-deepseek-themes / inline-size;
  box-sizing: border-box;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
}
.dst-row__title {
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
}
.dst-row__description {
  margin-top: 2px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.dst-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  min-width: 0;
}
.dst-card {
  box-sizing: border-box;
  position: relative;
  min-width: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-xl);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
@media (hover: hover) {
  .dst-card:hover:not([aria-pressed='true']) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}
.dst-card[aria-pressed='true'] {
  border-color: var(--dsw-alias-appearance-selected-border);
  background: var(--dsw-alias-appearance-selected-fill);
}
.dst-card:focus-visible,
.dst-reset:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.dst-preview {
  position: relative;
  display: block;
  height: 44px;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.14);
}
.dst-preview__line {
  position: absolute;
  left: 8px;
  top: 10px;
  width: 30%;
  height: 3px;
  border-radius: 2px;
  opacity: 0.72;
}
.dst-preview__line--short {
  top: 16px;
  width: 21%;
  opacity: 0.36;
}
.dst-preview__chip {
  position: absolute;
  left: 8px;
  bottom: 7px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.32);
}
.dst-card__copy {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}
.dst-card__name {
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dst-card__hint {
  display: block;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 16px;
}
.dst-check {
  position: absolute;
  top: 5px;
  right: 5px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  background: var(--dsw-alias-button-info-fill);
  color: var(--dsw-alias-label-on-color);
  font-size: 11px;
  font-weight: 700;
  line-height: 17px;
}
.dst-reset {
  align-self: flex-start;
  margin: 0;
  padding: 4px 9px;
  border: 0.5px solid transparent;
  border-radius: var(--dsw-radius-lg, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
}
@media (hover: hover) {
  .dst-reset:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}
@container dsh-deepseek-themes (max-width: 720px) {
  .dst-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@container dsh-deepseek-themes (max-width: 359px) {
  .dst-grid { grid-template-columns: minmax(0, 1fr); }
}

/* ---- Workspace folders: the active workspace gets no special icon color.
   DSH marks its native folder glyph with a folderActive class and gives it
   the accent token; every workspace folder uses the same neutral as the
   inactive rows instead, in all four presets. ---- */
html[${DST_THEME_ATTR}] [class*='folderActive'] {
  color: var(--dsw-alias-label-tertiary);
}

/* ---- Window chrome: the frame seen through the rounded main-column corner
   uses exactly the same fill as the "应用 / 编辑" caption row in every preset. ---- */
html[${DST_THEME_ATTR}] [${DST_FRAME_ATTR}],
html[${DST_THEME_ATTR}] [${DST_FRAME_ATTR}]::before {
  background-color: var(--dsw-specific-sidebar-fill);
  background-image: none;
}

/* ---- DSH Classic: the deep navy glow of the Harness hero over graphite ---- */
html[${DST_THEME_ATTR}='dsh-classic'] [${DST_REGION_ATTR}='main'] {
  background-color: var(--dsw-alias-bg-base);
  background-image:
    radial-gradient(120% 82% at 52% -8%, #23466f 0%, #1b3658 20%, #14283f 38%, #0e1b2b 56%, rgba(14, 19, 27, 0) 80%),
    radial-gradient(54% 48% at 94% 12%, rgba(38, 80, 128, 0.58) 0%, rgba(20, 46, 76, 0.22) 44%, rgba(14, 19, 27, 0) 78%),
    radial-gradient(70% 74% at 6% 106%, #1d4164 0%, #173452 26%, #112339 48%, rgba(14, 19, 27, 0) 76%),
    radial-gradient(38% 36% at 12% 102%, rgba(57, 119, 177, 0.22) 0%, rgba(32, 77, 119, 0.10) 46%, rgba(14, 19, 27, 0) 78%),
    linear-gradient(180deg, #0b1624 0%, #0e131b 52%, #0e131b 100%);
}
/* DSH's active-chat composer seat fades to opaque graphite in just 36px,
   clipping the lower-left glow with a visible horizontal edge. Let that
   existing scrim fade across the whole seat instead, using eased alpha stops
   so the underlying navy-to-graphite gradient remains continuous. */
html[${DST_THEME_ATTR}='dsh-classic'] [${DST_REGION_ATTR}='main'] [data-phase='active'] [class*='composerSeat'] {
  background: linear-gradient(
    180deg,
    rgba(14, 19, 27, 0) 0%,
    rgba(14, 20, 30, 0.06) 16%,
    rgba(14, 22, 35, 0.22) 36%,
    rgba(14, 23, 37, 0.46) 56%,
    rgba(14, 22, 35, 0.70) 74%,
    rgba(14, 20, 30, 0.88) 88%,
    #0e131b 100%
  );
}
/* The painted conversation and sidebar roots are opaque in DSH's own CSS.
   Let the theme's region gradient show through those native layers. */
html[${DST_THEME_ATTR}='dsh-classic'] [${DST_REGION_ATTR}='main'] [data-phase],
html[${DST_THEME_ATTR}='dsh-classic'] [${DST_REGION_ATTR}='sidebar'] > *,
html[${DST_THEME_ATTR}='dsh-classic'] [${DST_REGION_ATTR}='rightbar'] > * {
  background: transparent;
}
html[${DST_THEME_ATTR}='dsh-classic'] [${DST_REGION_ATTR}='rightbar'] [data-dockkit-column][data-dockkit-content],
html[${DST_THEME_ATTR}='dsh-classic'] [${DST_REGION_ATTR}='rightbar'] [data-dockkit-empty] {
  background-color: #0e131b;
  background-image: linear-gradient(180deg, #11243b 0%, #0f1c2d 30%, #0e131b 62%, #0e131b 100%);
}
html[${DST_THEME_ATTR}='dsh-classic'] [${DST_REGION_ATTR}='sidebar'] {
  /* The native sidebar root paints --dsw-specific-sidebar-fill over its column.
     Making the inherited token transparent inside the column reveals this gradient. */
  --dsw-specific-sidebar-fill: transparent;
  background-color: #101721;
  background-image: linear-gradient(180deg, #112743 0%, #0f1f32 27%, #101721 58%, #101721 100%);
}
html[${DST_THEME_ATTR}='dsh-classic'] [${DST_REGION_ATTR}='rightbar'] {
  background-color: var(--dsw-alias-bg-base);
  background-image: linear-gradient(180deg, #11243b 0%, #0f1c2d 30%, #0e131b 62%, #0e131b 100%);
}

/* ---- Website Cloud White: the soft white-to-pale-blue field of deepseek.com ---- */
html[${DST_THEME_ATTR}='website-cloud-white'] [${DST_REGION_ATTR}='main'] {
  background-color: #fdfeff;
  background-image:
    radial-gradient(72% 58% at 8% 0%, rgba(160, 195, 240, 0.86) 0%, rgba(190, 216, 250, 0.58) 30%, rgba(220, 235, 254, 0.26) 56%, rgba(253, 254, 255, 0) 80%),
    radial-gradient(62% 54% at 96% -4%, rgba(146, 187, 241, 0.82) 0%, rgba(180, 213, 251, 0.55) 32%, rgba(220, 237, 255, 0.24) 58%, rgba(253, 254, 255, 0) 82%),
    radial-gradient(54% 44% at 52% 106%, rgba(191, 215, 247, 0.62) 0%, rgba(228, 239, 253, 0.30) 46%, rgba(253, 254, 255, 0) 78%),
    linear-gradient(180deg, #fdfeff 0%, #f1f7fe 34%, #e6f0fc 70%, #f4f9fe 100%);
}
html[${DST_THEME_ATTR}='website-cloud-white'] [${DST_REGION_ATTR}='main'] [data-phase],
html[${DST_THEME_ATTR}='website-cloud-white'] [${DST_REGION_ATTR}='sidebar'] > *,
html[${DST_THEME_ATTR}='website-cloud-white'] [${DST_REGION_ATTR}='rightbar'] > * {
  background: transparent;
}
html[${DST_THEME_ATTR}='website-cloud-white'] [${DST_REGION_ATTR}='rightbar'] [data-dockkit-column][data-dockkit-content],
html[${DST_THEME_ATTR}='website-cloud-white'] [${DST_REGION_ATTR}='rightbar'] [data-dockkit-empty] {
  background-color: #b1cfee;
  background-image:
    radial-gradient(124% 32% at 50% 0%, rgba(228, 241, 255, 0.34) 0%, rgba(208, 228, 250, 0.15) 52%, rgba(190, 216, 246, 0) 82%),
    linear-gradient(180deg, #b1cfee 0%, #bdd5f1 48%, #c8ddf4 100%);
}
html[${DST_THEME_ATTR}='website-cloud-white'] [${DST_REGION_ATTR}='sidebar'] {
  --dsw-specific-sidebar-fill: transparent;
  background-color: #aac9ee;
  background-image:
    radial-gradient(132% 30% at 50% 0%, rgba(230, 242, 255, 0.42) 0%, rgba(209, 229, 251, 0.18) 52%, rgba(193, 216, 245, 0) 84%),
    linear-gradient(180deg, #aac9ee 0%, #b8d2f0 46%, #c5dbf4 100%);
}
html[${DST_THEME_ATTR}='website-cloud-white'] [${DST_REGION_ATTR}='rightbar'] {
  background-color: #b1cfee;
  background-image:
    radial-gradient(124% 32% at 50% 0%, rgba(228, 241, 255, 0.34) 0%, rgba(208, 228, 250, 0.15) 52%, rgba(190, 216, 246, 0) 82%),
    linear-gradient(180deg, #b1cfee 0%, #bdd5f1 48%, #c8ddf4 100%);
}

/* ---- Web Blue & White: the DeepSeek logo-blue family on a white canvas.
   The top caption bar is exactly logo blue #4D6BFE. DSH's Windows menu lives
   in a [data-windows-menu] shadow host and its native caption symbols follow
   the hidden --dsw-specific-sidebar-fill probe, so both are switched to white
   for that bar. The sidebars fade from pale logo-blue to a richer periwinkle,
   and the in-app DeepSeek wordmark uses saturated logo blue directly. ---- */
html[${DST_THEME_ATTR}='web-blue-white'] [class*='brandIdentity'] {
  color: #4d6bfe;
}
html[${DST_THEME_ATTR}='web-blue-white'] [data-windows-menu] {
  --dsw-alias-label-primary: #ffffff;
  --dsw-alias-label-secondary: #ffffff;
  --dsw-alias-interactive-bg-hover: rgba(8, 20, 84, 0.24);
  --dsw-alias-state-business-primary: #ffffff;
}
html[${DST_THEME_ATTR}='web-blue-white'] body > span[style*='--dsw-specific-sidebar-fill'] {
  color: #ffffff !important;
}
html[${DST_THEME_ATTR}='web-blue-white'] [${DST_REGION_ATTR}='sidebar'] {
  --dsw-specific-sidebar-fill: transparent;
  background-color: #9db3ff;
  background-image: linear-gradient(180deg, #e8f0ff 0%, #d8e5ff 18%, #b9ceff 54%, #9db3ff 100%);
}
html[${DST_THEME_ATTR}='web-blue-white'] [${DST_REGION_ATTR}='rightbar'] {
  background-color: #9db3ff;
  background-image: linear-gradient(180deg, #bfd1ff 0%, #9db3ff 100%);
}
html[${DST_THEME_ATTR}='web-blue-white'] [${DST_REGION_ATTR}='rightbar'] [data-dockkit-column][data-dockkit-content],
html[${DST_THEME_ATTR}='web-blue-white'] [${DST_REGION_ATTR}='rightbar'] [data-dockkit-empty] {
  background-color: #9db3ff;
  background-image: linear-gradient(180deg, #bfd1ff 0%, #9db3ff 100%);
}

/* ---- Platform Fog Blue: one dark fog-blue system across canvas and chrome ---- */
html[${DST_THEME_ATTR}='platform-fog-blue'] [${DST_FRAME_ATTR}] {
  background-color: #314f6b;
  background-image: linear-gradient(90deg, #314f6b 0%, #263f56 42%, #152b3e 72%, #0e1620 100%);
}
html[${DST_THEME_ATTR}='platform-fog-blue'] [${DST_FRAME_ATTR}]::before {
  background-color: #314f6b;
  background-image: linear-gradient(90deg, #314f6b 0%, #263f56 42%, #152b3e 72%, #0e1620 100%);
}
html[${DST_THEME_ATTR}='platform-fog-blue'] [${DST_REGION_ATTR}='sidebar'] {
  --dsw-specific-sidebar-fill: transparent;
  background-color: #152533;
  background-image: linear-gradient(166deg, #2d4e6a 0%, #223d55 28%, #162d41 58%, #101e2d 82%, #0c1620 100%);
  border-right-color: rgba(190, 220, 255, 0.14);
}
html[${DST_THEME_ATTR}='platform-fog-blue'] [${DST_REGION_ATTR}='rightbar'] {
  background-color: #142333;
  background-image: linear-gradient(160deg, #294861 0%, #1c354b 44%, #101e2c 100%);
  border-left-color: rgba(190, 220, 255, 0.12);
}
html[${DST_THEME_ATTR}='platform-fog-blue'] [${DST_REGION_ATTR}='rightbar'] [data-dockkit-column][data-dockkit-content],
html[${DST_THEME_ATTR}='platform-fog-blue'] [${DST_REGION_ATTR}='rightbar'] [data-dockkit-empty] {
  background-color: #142333;
  background-image: linear-gradient(160deg, #294861 0%, #1c354b 44%, #101e2c 100%);
}
html[${DST_THEME_ATTR}='platform-fog-blue'] [${DST_REGION_ATTR}='main'] {
  background-color: var(--dsw-alias-bg-base);
  background-image:
    radial-gradient(92% 60% at 14% -10%, rgba(102, 139, 181, 0.30) 0%, rgba(54, 87, 112, 0.16) 38%, rgba(14, 22, 32, 0) 74%),
    radial-gradient(56% 48% at 100% 110%, rgba(46, 97, 137, 0.24) 0%, rgba(24, 52, 73, 0.10) 48%, rgba(14, 22, 32, 0) 78%),
    linear-gradient(158deg, #122436 0%, #101e2d 36%, #0e1620 72%, #0c141d 100%);
}
html[${DST_THEME_ATTR}='platform-fog-blue'] [${DST_REGION_ATTR}='main'] [data-phase] {
  background: transparent;
}
`
}

function dstReadStoredTheme() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY)
  } catch {
    return null
  }
}

function dstStoreTheme(id) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, id)
  } catch {
    /* A locked-down browser may refuse localStorage; the choice still works for this session. */
  }
}

function dstNormalizeId(id) {
  if (id === THEME_NATIVE) return THEME_NATIVE
  return DST_PALETTES.some((preset) => preset.id === id) ? id : THEME_DEFAULT
}

/** Mark the four native application containers. Only our own data-* attributes are touched. */
function dstMarkRegions() {
  if (typeof document === 'undefined') return
  for (const right of document.querySelectorAll('[data-rightbar-col]')) {
    const main = right.previousElementSibling
    const sidebar = main ? main.previousElementSibling : null
    const frame = right.parentElement
    if (frame) frame.setAttribute(DST_FRAME_ATTR, '')
    if (main) main.setAttribute(DST_REGION_ATTR, 'main')
    if (sidebar) sidebar.setAttribute(DST_REGION_ATTR, 'sidebar')
    right.setAttribute(DST_REGION_ATTR, 'rightbar')
  }
}

function dstClearRegions() {
  if (typeof document === 'undefined') return
  for (const attr of [DST_FRAME_ATTR, DST_REGION_ATTR]) {
    for (const element of document.querySelectorAll(`[${attr}]`)) element.removeAttribute(attr)
  }
}

function dstApply(ctx, React) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return
  const { theme, locale, slots } = ctx
  const doc = document
  const html = doc.documentElement

  let activeId = dstNormalizeId(dstReadStoredTheme())
  let disposed = false
  let themeDisposers = []
  let styleElement = null
  let observer = null
  let scheduled = false
  let offThemeChange = null
  let offLocale = null
  const listeners = new Set()
  let currentHandle = null

  const byId = new Map(DST_PALETTES.map((preset) => [preset.id, preset]))
  const activePalette = () => byId.get(activeId) || null

  const notify = () => {
    for (const listener of [...listeners]) {
      try { listener() } catch { /* one failed subscriber must not break the theme */ }
    }
  }

  const subscribe = (listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }

  const refreshRegions = () => {
    if (disposed) return
    dstMarkRegions()
  }

  const scheduleRegions = () => {
    if (disposed || scheduled) return
    scheduled = true
    const run = () => {
      scheduled = false
      if (!disposed) refreshRegions()
    }
    if (typeof window.requestAnimationFrame === 'function') window.requestAnimationFrame(run)
    else window.setTimeout(run, 16)
  }

  const paintThemeAttribute = () => {
    if (activeId === THEME_NATIVE) html.removeAttribute(DST_THEME_ATTR)
    else html.setAttribute(DST_THEME_ATTR, activeId)
  }

  /** Apply the active preset through DSH's registered theme ids (or return to native appearance). */
  const enforceActiveTheme = () => {
    if (disposed) return
    if (activeId === THEME_NATIVE) {
      paintThemeAttribute()
      refreshRegions()
      return
    }
    const preset = activePalette()
    paintThemeAttribute()
    refreshRegions()
    try {
      if (theme.getTheme().active.id !== preset.themeId) theme.setTheme(preset.themeId)
    } catch {
      /* The theme service remains authoritative; the next theme/change retries. */
    }
  }

  const onThemeChange = () => {
    if (disposed) return
    if (activeId !== THEME_NATIVE && theme.getTheme().active.id !== activePalette().themeId) {
      // A built-in appearance cube or a restored settings document moved the
      // host off our registered theme. Treat that as an intentional return to
      // native appearance, so those controls never look broken.
      activeId = THEME_NATIVE
      dstStoreTheme(THEME_NATIVE)
      paintThemeAttribute()
      refreshRegions()
      notify()
      return
    }
    paintThemeAttribute()
    refreshRegions()
  }

  const selectTheme = (id) => {
    if (disposed) return
    if (id !== THEME_NATIVE && !byId.has(id)) return
    const changed = id !== activeId
    activeId = id
    dstStoreTheme(id)
    if (id === THEME_NATIVE) {
      html.removeAttribute(DST_THEME_ATTR)
      refreshRegions()
      try {
        if (theme.getTheme().preference !== 'system') theme.setTheme('system')
      } catch { /* ignore */ }
    } else {
      enforceActiveTheme()
    }
    if (changed) notify()
  }

  const createRow = () => createDeepSeekThemesRow(React, {
    themes: DST_PALETTES,
    getActiveId: () => activeId,
    selectTheme,
    subscribe,
    locale,
  })

  ctx.effect(() => {
    // Locale strings for the row (English and Simplified Chinese).
    const disposeEn = locale.register(THEME_LOCALE_NS, 'en', THEME_STRINGS.en)
    const disposeZh = locale.register(THEME_LOCALE_NS, 'zh', THEME_STRINGS.zh)
    if (typeof locale.subscribe === 'function') {
      offLocale = locale.subscribe(() => notify())
    }

    // Style sheet for the settings row and the few non-color decorative surfaces.
    styleElement = doc.createElement('style')
    styleElement.id = DST_STYLE_ID
    styleElement.textContent = dstBuildStyleText()
    ;(doc.head || html).appendChild(styleElement)

    // Register real themes with DSH's theme service. Custom ids are process-local,
    // so choosing one never rewrites the user's built-in light/dark/system setting.
    themeDisposers = DST_PALETTES.map((preset) => theme.register({
      id: preset.themeId,
      colorScheme: preset.colorScheme,
      tokens: preset.tokens,
    }))

    offThemeChange = ctx.on('theme/change', onThemeChange)

    // Browser reality: React may remount the frame. Keep the four region markers fresh.
    observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.addedNodes && record.addedNodes.length > 0) { scheduleRegions(); break }
      }
    })
    observer.observe(doc.documentElement, { childList: true, subtree: true })

    // Settings → General → our row.
    const makeRow = createRow()
    const scope = slots.inject('settings.general.item', () => slots.register({
      name: 'settings.general.item',
      id: 'deepseek-themes',
      order: 12,
    }, makeRow))

    // Initial application.
    paintThemeAttribute()
    refreshRegions()
    if (activeId === THEME_NATIVE) {
      // Leave the user's current built-in appearance alone until they pick a preset.
      if (theme.getTheme().preference === 'system') {
        // already following the system; nothing to write
      }
    } else {
      try { theme.setTheme(activePalette().themeId) } catch { /* ignored */ }
    }

    try {
      currentHandle = Object.freeze({
        presets: DST_PALETTES.map((preset) => ({ id: preset.id, colorScheme: preset.colorScheme })),
        get active() { return activeId },
        get registered() { return DST_PALETTES.map((preset) => preset.themeId) },
        select: selectTheme,
      })
      window.__DSH_DEEPSEEK_THEMES__ = currentHandle
    } catch { currentHandle = null }

    return () => {
      disposed = true
      if (typeof offThemeChange === 'function') {
        try { offThemeChange() } catch { /* already detached */ }
      }
      if (typeof offLocale === 'function') {
        try { offLocale() } catch { /* already detached */ }
      }
      if (observer) observer.disconnect()
      observer = null
      try { if (typeof scope === 'function') scope() } catch { /* already detached */ }
      // Remove the registered themes before restoring page state. Removing the
      // active custom theme makes the theme service fall back to the user's
      // native preference without any extra write.
      for (const dispose of [...themeDisposers].reverse()) {
        try { dispose() } catch { /* already disposed */ }
      }
      themeDisposers = []
      for (const dispose of [disposeZh, disposeEn]) {
        try { dispose() } catch { /* already disposed */ }
      }
      if (styleElement) styleElement.remove()
      styleElement = null
      dstClearRegions()
      html.removeAttribute(DST_THEME_ATTR)
      listeners.clear()
      if (currentHandle !== null && window.__DSH_DEEPSEEK_THEMES__ === currentHandle) {
        try { delete window.__DSH_DEEPSEEK_THEMES__ } catch { window.__DSH_DEEPSEEK_THEMES__ = undefined }
      }
    }
  }, 'deepseek-themes: runtime')
}
