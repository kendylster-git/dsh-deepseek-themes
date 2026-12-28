# Changelog

All notable changes to `dsh-deepseek-themes` are recorded here. The project
follows [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-26

### Added

- Four full-interface themes: **DSH Classic**, **Website Cloud White**,
  **Web Blue & White**, and **Platform Fog Blue**.
- A **DeepSeek classic themes** row under **Settings → General** with live
  switching and a **Restore native appearance (follow system)** action.
- Local preference persistence under `dsh.deepseek-themes.v1`.
- English and Simplified Chinese UI copy and plugin metadata.
- Readable secondary-token helper copy across default, hover and selected
  surfaces; the native-restore control is an action rather than a pressed
  toggle. All small copy passes 4.5:1 contrast on those surfaces.
- Reworked the atmospheric presets after comparing them with the official
  pages again: DSH Classic now shows a clearly visible navy-to-graphite
  gradient over the main canvas and sidebars, and Website Cloud White uses
  stronger layered white-to-pale-blue cloud gradients on its canvas and
  sidebars. Web Blue & White keeps its flat white canvas and uses one deeper
  neutral gray (#DCE4EC) for both the top window bar and the sidebar.
  Platform Fog Blue is unchanged. Link/accent and muted text colors were
  rebalanced for the brighter gradient tones.
- Final chrome pass for the requested look: Website Cloud White now uses a
  much deeper mist-blue gradient for the top window bar, left sidebar and
  right auxiliary sidebar (#AAC9EE to #C8DDF4 family, active sidebar row
  #96B9E5) while the bright main canvas stays unchanged. DSH Classic adds a
  soft blue-gray radial glow rising from the lower-left of the main canvas,
  balancing the existing navy glow above. Native opaque sidebar and Dockkit
  rightbar layers are made transparent or gradient-painted so both effects
  actually render. Verification now runs 75 contrast checks covering the
  gradient stress colors, deeper cloud chrome, active sidebar fill and gray
  Web chrome.
- Original 256 px icon and real DSH screenshots for the marketplace listing.
- All four presets now give every workspace folder glyph the same neutral
  `label-tertiary` color. DSH's accent-colored active-folder rule is
  neutralized, so the active workspace no longer stands out as a different
  colored folder icon; buttons, links and other accents are untouched.
- Softened DSH Classic's lower-left glow across the active-chat composer.
  DSH's native composer scrim became opaque graphite in only 36px, which
  visibly clipped the glow with a horizontal edge. The theme now replaces
  that scrim with eased alpha stops over the full composer seat, so the
  navy-to-graphite ramp remains continuous. Only the active-chat scrim in
  DSH Classic changes; composer content and the other presets are untouched.
- Reworked Platform Fog Blue into one coherent dark fog-blue system after
  reviewing DSH-market. The locally light main-column palette was removed:
  main canvas, cards and portals now all use deep blue-slate tokens, ice-blue
  text and brighter sky-blue accents. Steel-blue fog gradients are visible
  on the window bar, both sidebars and the main canvas; plugin titles now use
  light text on dark cards. An intermediate Web Blue & White pass (later
  superseded by the logo-blue rewrite below) used window bar `#98AABF`, both auxiliary sidebars `#B8C5D3`, active rows
  `#A4B8CE`, with muted text/icons darkened to stay readable. The white Web
  canvas and DeepSeek Blue actions are unchanged. Verification runs 99
  contrast checks including Platform fog-gradient surfaces and plugin cards.
- Unified the Windows caption bar with the frame visible through the rounded
  top-left corner of the main column in every preset. DSH Classic, Website
  Cloud White and Web Blue & White use their single sidebar-fill color for
  both surfaces; Platform Fog Blue uses the exact same horizontal steel-blue
  gradient for both, removing the brighter curved wedge at the corner.
- Re-anchored Web Blue & White to the DeepSeek Logo Blue family after the
  palette drifted toward neutral gray. Brand text, buttons, links, selection
  and accent roles now use logo blue (`#4D6BFE`, with link text `#3451E8`),
  and the in-app DeepSeek brand identity is explicitly recolored to
  `#4D6BFE`. The exterior is blue-white rather than gray-white: the initial
  exterior pass used window bar `#718BFF` (tightened below), sidebar gradient
  `#E8F0FF → #D8E5FF → #B9CEFF → #9DB3FF`
  (active row `#7894FF`), and matching blue rightbar gradient. Main surfaces
  stay white with subtle blue-white secondary tints and deep navy text.
  Verification now runs 99 contrast checks including the new logo-blue
  chrome, active row, links and brand text.
- Tried the exact brand blue on the Web Blue & White top bar: the caption bar
  is now strictly `#4D6BFE`, not a lighter tint. Its application/edit labels,
  hover/focus states and native minimize/maximize/close symbols are white;
  hover darkens the logo blue instead of washing it out. The sidebar, main
  canvas and other three presets are unchanged. White on `#4D6BFE` is 4.33:1,
  so the verification records the UI-chrome threshold transparently and the
  change was checked live on DSH 0.3.0-rc.5, including switching to Classic
  and back to confirm the symbols and logo-blue bar restore correctly. The
  white-foreground half of this trial was superseded by the next entry.
- Restored the Web Blue & White topbar text and window symbols to their
  original deep navy at user request while keeping the bar itself exactly
  `#4D6BFE`. The temporary `[data-windows-menu]` shadow-host color variables
  and hidden native-symbol probe override were removed, so menu labels return
  to `#17264A` and minimize/maximize/close return to `#0F1B40`. Live pixels
  confirm both foreground colors and the unchanged logo-blue bar. The
  tradeoff is documented honestly: 3.43:1 for labels and 3.88:1 for native
  symbols on this background, below AA normal-text contrast.
- Restored compatibility with DSH `0.4.0-rc.1`. The theme code was stopped
  only by its stale manifest ceiling (`<0.4.0-0`), so `engines.dsh` and
  `dsh.compatibility.dsh` now declare `>=0.3.0-rc.5 <0.5.0-0`. Live checks on
  0.4.0-rc.1 covered all four presets, the Platform and Web right auxiliary
  sidebars, native restore, and persistence after reload. DSH 0.4 still
  defines every base token used on Windows; its nine new sidebar-glass
  variables are macOS-vibrancy-only.
- Zero-dependency build and verification scripts.

### Verified

- DeepSeek Harness `0.3.0-rc.5` and `0.4.0-rc.1`, Windows Desktop.
- All four presets, native restore through both the plugin row and DSH's
  built-in appearance controls, a right-sidebar pass for Platform Fog Blue,
  preference persistence after a page reload, and disable → re-enable
  restoring the stored preset (Platform Fog Blue was used for that check).
- Packed release tarball generated with `pnpm pack` and checked for the
  expected runtime, metadata, screenshot, documentation and source files.
