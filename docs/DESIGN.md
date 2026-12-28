# Design notes

## What a preset owns

The plugin registers four real themes with DSH's client `theme` service using
`ctx.theme.register({ id, colorScheme, tokens })`. Each preset supplies all
**149** color tokens defined by `@deepseek-ai/dsh-client-ui-theme`
0.3.0-rc.5: backgrounds, surfaces, text levels, borders, links, buttons,
selection, bubbles, code blocks, Markdown, diff colors, charts, tooltip and
toast surfaces. This is what makes the main content, tool cards and code
blocks follow the palette rather than only recoloring the outer frame.

The values are plain CSS color strings. Each built-in preset starts from the
matching native DSH light or dark token table and replaces its semantic
roles. The base table is checked in as `src/base-tokens.json`; presets live in
`src/palettes.js`.

## The four references

| Preset | Source | What was taken |
| --- | --- | --- |
| `dsh-classic` | DeepSeek Harness marketing page | The dark hero's deep blue atmosphere (#23466F → #1B3658 → #14283F → #0E131B, with a lighter blue glow at the upper right), the embedded DSH UI's dark graphite surfaces, near-white primary text, cool gray-blue secondary text and DeepSeek Blue (#4d6bfe, #5686fe, #9ac2ff for dark-surface accent text). The static navy-to-graphite gradient covers the main canvas, with a second soft blue-gray glow rising from the lower-left (peak #1D4164, easing through #173452 and #112339 back to graphite). The sidebar has a shorter navy echo; the right dock pane uses the same dark gradient family. |
| `website-cloud-white` | DeepSeek home page | Its pale blue cloud gradients (white, #FDFEFF, #D2DFF1 and #B7C7E5, built from layered #A0C3F0/#92BBF1 radial washes), deep navy ink and the bright blue call to action. The main canvas keeps a bright white centre with blue cloud banks at the upper corners and a cool lower wash. Non-main chrome is deliberately deeper: window bar `#AAC9EE`; sidebar `#AAC9EE → #B8D2F0 → #C5DBF4` with a lighter top mist; right auxiliary sidebar `#B1CFEE → #BDD5F1 → #C8DDF4`. Sidebar active rows use `#96B9E5`. |
| `web-blue-white` | DeepSeek Web / DeepSeek Logo Blue | Pure white canvas with deep navy text `#0F1B40` and blue-tinted white secondary surfaces. The top caption bar (`"应用 / 编辑"` plus the Windows minimize/maximize/close symbols) is **exactly `#4D6BFE`**, while its labels and symbols deliberately retain the original deep navy (`#17264A` and `#0F1B40`). The left sidebar fades `#E8F0FF → #D8E5FF → #B9CEFF → #9DB3FF`, the right auxiliary sidebar runs `#BFD1FF → #9DB3FF`, and active sidebar rows are `#7894FF`. Brand/logo/button/accent tokens also use `#4D6BFE`; readable text links use the deeper same-hue `#3451E8`. The in-app DeepSeek brand identity is recolored to `#4D6BFE` on the pale-blue top of the sidebar. |
| `platform-fog-blue` | DeepSeek Open Platform landing/login | The steel-blue fog and charcoal atmosphere of the platform's public identity, rebuilt as **one dark fog-blue system**. The window bar runs `#314F6B → #263F56 → #152B3E → #0E1620`; the sidebar runs `#2D4E6A → #223D55 → #162D41 → #101E2D → #0C1620`; the right auxiliary bar uses `#294861 → #1C354B → #101E2C`. The main canvas carries soft fog light: a steel-blue radial glow peaking near `#1F354B` over a blue-slate `#0E1620` ground. Cards `#18293A`, blue-slate layers and bright sky-blue accents complete the same palette in every panel. |

The four names are labels for this plugin; they are not DeepSeek product or
theme names. Marketing sites do not specify every state of a coding chat UI,
so the remaining roles (e.g. diff colors, warning/success states, code
highlight colors) reuse DSH's native semantic colors and are checked against
the chosen surfaces.

The atmospheric presets use static CSS `background-image` layers over ordinary
semantic token colors. DSH 0.3.0-rc.5 paints an opaque conversation root and
sidebar root over the marked wrappers. For DSH Classic, Website Cloud White
and Platform Fog Blue the native conversation root is made transparent; inside
the sidebar the inherited `--dsw-specific-sidebar-fill` is set to transparent
so the native sidebar root reveals the theme gradient. The right auxiliary
sidebar is a Dockkit pane whose docked
`[data-dockkit-column][data-dockkit-content]` sections normally paint
`--dsw-alias-bg-base`; those pane hosts receive the matching theme gradient
directly, while floating panes keep their native raised-surface styling.
Bubbles, cards, controls and text remain on the semantic tokens. Link and
muted-text tokens were tuned against the strongest gradient tones, and
verification checks those stress colors plus the Cloud chrome, the darker Web
chrome and active sidebar fill, and the Platform fog surfaces and cards.

For Web Blue & White, `--dsw-specific-sidebar-fill` is exact DeepSeek Logo
Blue `#4D6BFE` at the document root. The foreground is deliberately left
unoverridden so the original theme colors are restored: DSH's
`[data-windows-menu]` shadow-host buttons take secondary navy `#17264A`
(primary `#0F1B40` on hover/focus), and the native minimize/maximize/close
symbols follow DSH's hidden probe using `--dsw-alias-label-primary` `#0F1B40`.
A white-foreground variant was tried and then rolled back at user request.
On exact `#4D6BFE` these restored navy colors measure 3.43:1 for menu labels
and 3.88:1 for native symbols, below normal-text AA; this is an explicit
visual preference rather than an accessibility claim. A scoped sidebar rule
makes the inherited token transparent and paints the pale-to-deep logo-blue
gradient itself; the right auxiliary pane hosts receive their matching blue
gradient directly. Its main canvas stays pure white, while buttons, links,
selection and the in-app brand identity use the DeepSeek Logo Blue family
(`#4D6BFE`, with `#3451E8` for link text on white).

### DSH Classic composer fade

In an active conversation, DSH's native composer seat places a scrim over the
canvas: `linear-gradient(180deg, transparent 0px, var(--dsw-alias-bg-base)
36px)`. With the custom lower-left glow, that 36px opaque cutoff read as a hard
horizontal line. Under the DSH Classic theme the plugin replaces only that
active-chat scrim with an eased, multi-stop alpha gradient spanning the whole
composer seat: transparent at its top, then gently increasing alpha through
blue-tinted dark stops until graphite `#0E131B` at its bottom. The composer
card, text, controls and the underlying radial glow are unchanged, and the
override is scoped to `[data-dsh-dst-region='main'] [data-phase='active']
[class*='composerSeat']`. Other phases and presets keep DSH's native scrim.

### Workspace folder glyphs

DSH marks the active workspace row with a native `folderActive` class whose
color is `--dsw-alias-state-business-primary`; inactive workspace folder
glyphs use `--dsw-alias-label-tertiary`. That made the active folder blue and
the folders underneath it gray. The plugin deliberately removes that visual
difference in every preset: under `html[data-dsh-dst-theme]` any element whose
class contains `folderActive` uses `var(--dsw-alias-label-tertiary)` instead.
This is a color-only override; workspace selection, expansion, the session
tree and keyboard focus remain native. It does not repurpose the accent token
itself, so buttons, links and other DeepSeek Blue states keep their color.

### Windows caption bar and rounded-corner frame

On Windows DSH paints the `"应用 / 编辑"` caption row with `.frame::before` and
reveals `.frame`'s own background through the rounded top-left corner of the
main column. Platform Fog Blue had given those two frame layers different
gradients, which produced a brighter curved wedge at that corner. The theme
styles now set the frame and its `::before` caption layer from the same fill
in every preset: the root `--dsw-specific-sidebar-fill` color for DSH Classic,
Website Cloud White and Web Blue & White, and one identical `90deg` steel-blue
gradient for both layers in Platform Fog Blue. The corner wedge therefore
blends into the caption bar instead of drawing a separate outline.

## Unified dark Platform Fog Blue

Earlier revisions paired dark steel-blue chrome with a locally light main
column. That produced a visible mismatch on DSH-market: the page header was
light, while plugin cards still followed the global dark tokens, leaving dark
cards with dark titles. The current preset removes the scoped light palette
entirely. All 149 theme tokens are dark, so the main canvas, plugin cards,
menus, dialogs, portals and sidebars use one coherent blue-slate system.

The main canvas, left sidebar, right auxiliary sidebar and window bar each use
the gradients listed above; the window bar is a restrained steel-blue that
darkens toward the right, while the deeper canvas catches soft fog light near
its upper-left. Plugin-card titles use the ice-blue `label-primary` token
`#F3F8FF` on the dark card fill `#18293A` (about 13.9:1), so DSH-market names
are clearly readable. Muted text roles were raised to `#B1C6DB` for small copy
on the brighter fog tones. The theme remains `colorScheme: dark`.

The only DOM metadata the plugin adds are its own data attributes
(`data-dsh-dst-theme` on `<html>`, `data-dsh-dst-frame` on the frame and
`data-dsh-dst-region="main|sidebar|rightbar"` on the column wrappers).
Cleanup removes them on disable/uninstall. No host elements are moved,
replaced or cloned.

## Settings surface

The row is registered into DSH's root `settings.general.item` list with
locale-bound strings (namespace `deepseekThemes`, English and Simplified
Chinese). It renders four preview cards and a native-restore button using
only DSH semantic tokens for its own text, borders, focus ring, hover and
selected states. React comes from DSH's module loader; nothing is imported
from client packages.

The stored preference is the only state: localStorage key
`dsh.deepseek-themes.v1`, value `dsh-classic`,
`website-cloud-white`, `web-blue-white`, `platform-fog-blue` or `native`.

## Native hand-off

Custom theme ids are registered through DSH's own theme service, and DSH's
built-in preference is not overwritten when one is selected. Choosing the
restore action sets DSH's built-in preference to `system`. Choosing one of
DSH's built-in Light / Dark / Follow-system buttons while a preset is active
is observed through `theme/change`; the plugin records `native` and removes
its own attribute. Disposing the plugin's registrations makes DSH unregister
the custom themes and restore the native preference.

## Deliberate non-goals

- No wallpaper, video, animation, particles, or startup splash.
- No typography, spacing, radius, layout or component rewrites.
- No icons copied from DeepSeek or third parties.
- No network requests, telemetry, host routes, credentials or filesystem
  access.
- No dependencies and no install-time scripts.

The cost of a color-only theme is that a future DSH release could rename
tokens or change the native layout markers used by the atmospheric presets. The
manifest declares `>=0.3.0-rc.5 <0.5.0-0`: both 0.3.0-rc.5 and 0.4.0-rc.1 were
exercised on Windows Desktop, and the decoration / marker use is isolated so
token colors keep working even if a gradient cannot attach. The DSH 0.4 theme
package still provides every token used here; its nine new sidebar-glass
tokens are scoped to macOS vibrancy, outside the validated Windows surface.
