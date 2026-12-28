# dsh-deepseek-themes

[English](README.md) | [简体中文](README.zh.md)

Four full-interface color themes for [DeepSeek Harness](https://www.deepseek.com/harness/)
(DSH), each inspired by the palette of a different official DeepSeek website.
This is an unofficial community theme pack. One small, readable browser
bundle; no dependencies, network requests, telemetry, or install scripts.

![DeepSeek classic themes row in DSH Settings](assets/screenshots/settings-row.png)

## The four themes

| Theme (English / 中文) | Reference | Character |
| --- | --- | --- |
| **DSH Classic** / DSH 经典 | [deepseek.com/harness](https://www.deepseek.com/harness/) | A deep-navy-to-graphite gradient across the top of the canvas, a softer blue-gray glow rising from the lower-left and easing gently beneath the active-chat composer, graphite surfaces and bubbles, near-white text, DeepSeek Blue actions. |
| **Website Cloud White** / 官网云白 | [deepseek.com](https://www.deepseek.com/) | Layered white-to-pale-blue cloud gradients on the main canvas; deeper mist-blue chrome (#AAC9EE → #C5DBF4) on the top window bar and sidebar, and (#B1CFEE → #C8DDF4) on the right auxiliary sidebar; navy ink and blue actions. |
| **Web Blue & White** / 网页版蓝白 | [chat.deepseek.com](https://chat.deepseek.com/) · [API docs](https://api-docs.deepseek.com/zh-cn/) | Pure white canvas with DeepSeek Logo Blue (#4D6BFE) brand/buttons/accents and deep navy ink. The top **应用／编辑** caption bar is exactly #4D6BFE, with its original deep-navy menu labels (#17264A) and window symbols (#0F1B40); sidebars fade #E8F0FF → #9DB3FF (active row #7894FF). |
| **Platform Fog Blue** / 开放平台雾蓝 | [platform.deepseek.com](https://platform.deepseek.com/) | One coherent dark fog-blue scheme: steel-blue-to-charcoal window bar and sidebar gradient, a blue-slate main canvas with soft fog light (#1F354B → #0E1620), matching dark cards, ice-blue text and sky-blue accents. |

Each preset changes the whole interface, including the chat transcript,
message bubbles, composer, tool cards, code blocks, Markdown, menus, and
overlays — not just the outer frame. Colors are picked for readable foreground
and background pairs. Text, icons, controls, and status colors stay on DSH's
native semantic tokens.

In all four presets, workspace folder glyphs use one neutral color each:
the active workspace does not get a special accent-colored folder icon. The
expanded workspace tree and selected conversation still show where you are.
Buttons, links, and other DeepSeek Blue accents are unchanged.

On Windows, the frame revealed around the rounded top-left corner of the main
column uses the same fill as the top **应用 / 编辑** caption bar in every preset;
there is no differently colored ring or wedge at that corner.

### Screenshots

Captured from the running plugin on DSH 0.3.0-rc.5, Windows Desktop. Chat
views use a clean new session with the personal sidebar excluded; the Platform
Fog Blue preview is the public DSH-market page, showing its coherent dark cards
and readable plugin names.

| DSH Classic | Website Cloud White |
| --- | --- |
| ![DSH Classic](assets/screenshots/dsh-classic.png) | ![Website Cloud White](assets/screenshots/website-cloud-white.png) |
| **Web Blue & White** | **Platform Fog Blue** |
| ![Web Blue & White](assets/screenshots/web-blue-white.png) | ![Platform Fog Blue on DSH-market](assets/screenshots/platform-fog-blue.png) |

Details — the deepened cloud-blue non-main chrome of **Website Cloud White**,
captured from a blank session (only generic navigation and tool launchers are shown):

| Top window bar + sidebar | Right auxiliary sidebar |
| --- | --- |
| ![Website Cloud White top bar and sidebar](assets/screenshots/cloud-chrome.png) | ![Website Cloud White right auxiliary sidebar](assets/screenshots/cloud-rightbar.png) |

Detail — **Web Blue & White** now paints the top caption bar in exact DeepSeek Logo Blue `#4D6BFE`, keeping the original deep-navy labels and window controls, above its blue-gradient sidebar (generic navigation only; workspaces and sessions omitted):
![Web Blue & White top bar and sidebar detail](assets/screenshots/web-sidebar.png)

## Install

From a DSH-market storefront, find **DeepSeek classic themes** in the Themes &
Appearance section and install it; or in DSH open **Plugins → Add plugin** and
enter the package name:

```text
dsh-deepseek-themes
```

CLI equivalent:

```sh
dsh plugin --profile desktop add dsh-deepseek-themes
```

The package has no dependencies and no install/build scripts. A newly
published npm release may take a little while to appear on registry mirrors;
after installing, restart DSH if your client asks for it.

## Use

1. Open **Settings** (`Ctrl+,` on Windows/Linux; `Cmd+,` on macOS).
2. Open **General settings** and scroll to **DeepSeek classic themes**.
3. Pick **DSH 经典**, **官网云白**, **网页版蓝白**, or **开放平台雾蓝**. The
   interface changes immediately.
4. **Restore native appearance (follow system)** returns to DSH's own
   appearance. Selecting DSH's built-in Light, Dark, or Follow system control
   also returns to native appearance.

The selected preset is remembered on this device in browser local storage
under the single key `dsh.deepseek-themes.v1`. A first run defaults to
**DSH Classic**, a dark appearance.

## Compatibility

- Declared DSH range: `>=0.3.0-rc.5 <0.5.0-0`.
- Verified in this release: **DSH 0.3.0-rc.5** and **DSH 0.4.0-rc.1**,
  Windows Desktop. On 0.4.0-rc.1 all four presets render, native restore
  works, the left/right chrome gradients and exact `#4D6BFE` Web top bar
  with its original navy foreground remain intact, and Web Blue & White
  persists after a renderer reload. The 0.4 theme package adds only macOS
  vibrancy-specific sidebar tokens; every token used on Windows remains
  available.
- The theme layer uses DSH's public theme registration service and the
  `settings.general.item` slot. The atmospheric presets mark DSH's native
  frame / main / sidebar containers with private `data-dsh-dst-*` attributes
  for their gradients. Platform Fog Blue is a single dark palette for the
  whole document, including main-canvas cards and portalled menus, rather
  than a light island inside a dark theme. If a future DSH release changes
  that native layout, color tokens still apply and only the decorative
  gradient roles can fall back. Versions outside the declared range are not
  claimed to work.

## Privacy and security

- **No network access:** no `fetch`, XHR, WebSocket, route registration, or
  remote resources.
- **No collection:** no analytics, telemetry, identifiers, or logging of user
  content.
- **No file or credential access:** no host filesystem, shell, credential, or
  session access.
- **No executable dependencies:** pure JavaScript browser bundle with zero
  npm dependencies and no install hooks.
- The only state is one browser `localStorage` entry for the chosen preset.
  Disabling or uninstalling the plugin unregisters its themes and styles; the
  page returns to DSH's native appearance.

The full browser source is in [`client.js`](client.js), assembled from the
readable modules in [`src/`](src/) by [`scripts/build.mjs`](scripts/build.mjs).

## Development

```sh
node scripts/build.mjs     # writes client.js from src/
node scripts/verify.mjs    # palette, contrast, metadata, files, hygiene checks
python scripts/make_icon.py # optional: redraw assets/icon.png (needs Pillow)
```

No dependencies are needed for build or verification. The base token table in
`src/base-tokens.json` was resolved from the color tokens shipped with
`@deepseek-ai/dsh-client-ui-theme` 0.3.0-rc.5. Each preset overrides those
roles with its own colors; verification checks all 149 tokens, contrast for
primary text roles, assets, locale metadata, and bundle hygiene.

Design notes: [`docs/DESIGN.md`](docs/DESIGN.md) ·
Release checklist: [`docs/RELEASE_CHECKLIST.md`](docs/RELEASE_CHECKLIST.md)

## Uninstall

Remove **DeepSeek classic themes** from DSH's Plugins page (or run
`dsh plugin --profile desktop remove dsh-deepseek-themes`). The active custom
theme is unregistered and DSH falls back to its native appearance.

## Disclaimer and license

This is an independent community project and is **not affiliated with,
sponsored by, or endorsed by DeepSeek**. “DeepSeek”, “DeepSeek Harness”, and
related names belong to their respective owner. The palettes are inspired by
colors publicly visible on DeepSeek's websites; no logos, illustrations,
marketing copy, or source files from those sites are included. The swatch-fan
icon is original artwork.

[MIT License](LICENSE).
