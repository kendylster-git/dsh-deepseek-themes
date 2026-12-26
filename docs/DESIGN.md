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
| `web-blue-white` | DeepSeek Web login and API docs | Pure white canvas, neutral light-gray separators, original blue action pill (#3964FE, #4D6BFE), dark neutral ink. Flatter than Cloud White: no main-canvas gradient. Per the requested revision, its top window bar and sidebar share a deeper neutral gray #DCE4EC through the same `--dsw-specific-sidebar-fill` token. The white canvas and blue actions stay unchanged. |
| `platform-fog-blue` | DeepSeek Open Platform landing/login | The steel-blue-to-charcoal left mist field (`#668BB5 → #506270 → #273955 → #111315`), the bright blue banner (`#3B82F6`, `#7EACF9`) and the right-hand white surface with ink-black primary action. |

The four names are labels for this plugin; they are not DeepSeek product or
theme names. Marketing sites do not specify every state of a coding chat UI,
so the remaining roles (e.g. diff colors, warning/success states, code
highlight colors) reuse DSH's native semantic colors and are checked against
the chosen surfaces.

The first two references are atmospheric rather than flat. Their gradients are
static CSS `background-image` layers on the marked main/sidebar containers,
layered over ordinary semantic token colors. DSH 0.3.0-rc.5 paints an opaque
conversation root and sidebar root over those wrappers. The presets make the
native conversation root transparent; inside the sidebar column they set the
inherited `--dsw-specific-sidebar-fill` to transparent so the native sidebar
root reveals the theme gradient. The right auxiliary sidebar is a Dockkit pane
whose docked `[data-dockkit-column][data-dockkit-content]` sections normally
paint `--dsw-alias-bg-base`; those pane hosts receive the same gradient
directly, while floating panes keep their native raised-surface styling.
Bubbles, cards, controls and text remain on the semantic tokens. Link and
muted-text tokens were also deepened/brightened for the strongest gradient
tone, and verification checks those flat stress colors plus the deeper cloud
chrome and active sidebar fill. Platform Fog Blue keeps the split treatment
described below and Web Blue & White keeps a pure white canvas with its top
window bar and sidebar sharing the deeper gray chrome fill.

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

## Mixed surfaces in Platform Fog Blue

The Open Platform reference is a split composition. A single global token
table cannot express "dark steel-blue chrome, white task canvas".

`platform-fog-blue` therefore:

1. uses a dark token table globally, so the frame, overlays, menus and portals
   have the right dark chrome semantics;
2. injects a scoped copy of the light token table on the native main-column
   container, giving the task area its white background, dark text, light
   cards and ink-black primary controls;
3. paints the static fog gradient on the marked frame and sidebar containers.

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
tokens or change the native layout markers used by Platform Fog Blue. The
manifest therefore declares a narrow `0.3.0-rc.5..<0.4.0-0` range and the
decoration / marker use is isolated so token colors keep working even if a
gradient or the scoped light main pane cannot attach.
