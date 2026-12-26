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
| **Web Blue & White** / 网页版蓝白 | [chat.deepseek.com](https://chat.deepseek.com/) · [API docs](https://api-docs.deepseek.com/zh-cn/) | Flat pure white canvas; the top window bar and sidebar share a deeper neutral gray (#DCE4EC); DeepSeek Blue primary actions. |
| **Platform Fog Blue** / 开放平台雾蓝 | [platform.deepseek.com](https://platform.deepseek.com/) | Steel-blue to charcoal fog gradient on the title bar and sidebars, white task canvas, ink-black primary buttons, bright blue accents. |

Each preset changes the whole interface, including the chat transcript,
message bubbles, composer, tool cards, code blocks, Markdown, menus, and
overlays — not just the outer frame. Colors are picked for readable foreground
and background pairs. Text, icons, controls, and status colors stay on DSH's
native semantic tokens.

In all four presets, workspace folder glyphs use one neutral color each:
the active workspace does not get a special accent-colored folder icon. The
expanded workspace tree and selected conversation still show where you are.
Buttons, links, and other DeepSeek Blue accents are unchanged.

### Screenshots

Captured from the running plugin on DSH 0.3.0-rc.5, Windows Desktop, in a
clean new session (main pane; personal sidebar content is intentionally not
published).

| DSH Classic | Website Cloud White |
| --- | --- |
| ![DSH Classic](assets/screenshots/dsh-classic.png) | ![Website Cloud White](assets/screenshots/website-cloud-white.png) |
| **Web Blue & White** | **Platform Fog Blue** |
| ![Web Blue & White](assets/screenshots/web-blue-white.png) | ![Platform Fog Blue](assets/screenshots/platform-fog-blue.png) |

Details — the deepened cloud-blue non-main chrome of **Website Cloud White**,
captured from a blank session (only generic navigation and tool launchers are shown):

| Top window bar + sidebar | Right auxiliary sidebar |
| --- | --- |
| ![Website Cloud White top bar and sidebar](assets/screenshots/cloud-chrome.png) | ![Website Cloud White right auxiliary sidebar](assets/screenshots/cloud-rightbar.png) |

Detail — the shared deeper neutral-gray top bar and sidebar in **Web Blue & White** (generic
navigation only; workspaces and sessions omitted):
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

- Declared DSH range: `>=0.3.0-rc.5 <0.4.0-0`.
- Verified in this release: **DSH 0.3.0-rc.5**, Windows Desktop, including
  switch/native restore, a right-sidebar pass for Platform Fog Blue, and
  persistence after a page reload.
- The theme layer uses DSH's public theme registration service and the
  `settings.general.item` slot. Platform Fog Blue also marks DSH's native
  frame / main / sidebar containers with private `data-dsh-dst-*` attributes
  for its gradient and scoped light main column. If a future DSH release
  changes that native layout, color tokens still apply and only those
  decorative gradient/scoped roles can fall back. Versions outside the
  declared range are not claimed to work.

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
