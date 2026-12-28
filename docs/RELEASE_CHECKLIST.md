# Release checklist — before official publication

This checkout has been installed from its local tarball and exercised in
DSH 0.3.0-rc.5 and 0.4.0-rc.1 on Windows Desktop. The public GitHub repository is live at
<https://github.com/kendylster-git/dsh-deepseek-themes> on branch `main` with
the `dsh-plugin` topic. The npm package and DSH-market catalog entry have not
been published yet.

## 1. Decide the release identity

The npm name `dsh-deepseek-themes` and version `1.0.0` are free as of the
release-candidate build. The release identity is `kendylster-git`, already set
in these places:

- `package.json`: `repository.url`, `homepage`, `bugs.url`
- `docs/submission/kendylster-git__dsh-deepseek-themes.yml`

Keep the repository name `dsh-deepseek-themes` so the catalog `name` stays
`<owner>/dsh-deepseek-themes`.

## 2. Publish the repository

1. Create a **public** GitHub repository named `dsh-deepseek-themes`.
2. Push this directory's contents (the repository root must contain
   `package.json`, `cordis.patch.yml`, `client.js` and `index.js`).
3. Add the GitHub topic **`dsh-plugin`**.
4. Wait until the public repository has existed for **at least one day**.

Steps 1–3 are done: the public repository was created on 2026-12-26 at
09:03:27 UTC (17:03:27 Asia/Shanghai), `origin` points at it, `main` tracks
`origin/main`, and topics include `dsh-plugin`. The catalog one-day age gate
becomes eligible on 2026-12-27 at 09:03:27 UTC (17:03:27 Asia/Shanghai).

The catalog's CI checks the `dsh.bundle` manifest in `package.json`, the
repository age and the submission file. `dsh.bundle.patch` is present and
points at `./cordis.patch.yml`; the extra `dsh.client` manifest is what ships
the browser module.

## 3. Publish to npm

Nothing is installed at publish time — there are no dependencies, lifecycle
scripts or native builds. Use the repository owner's npm account:

```sh
npm publish --access public
```

Then verify the artifact, not just the command output:

- `registry.npmjs.org/dsh-deepseek-themes` reports `dist-tags.latest` as
  `1.0.0` and its `repository.url` points at the GitHub repository.
- The `dist.tarball` URL downloads a valid `.tgz`.
- `npm pack --dry-run` lists `client.js`, `index.js`, `cordis.patch.yml`,
  `locale/*.json`, `assets/icon.png`, `assets/screenshots/*.png`,
  `screenshots.json`, `README*.md`, `CHANGELOG.md`, `LICENSE` and `src/`.
- A **fresh** DSH profile can run `dsh plugin --profile <fresh> add
  dsh-deepseek-themes@1.0.0` and the General settings row appears.

The public registry can take a short while to serve a brand-new package; a
mirror may lag further. DSH's pnpm resolver also does not select a release
less than 24 hours old unless its exact version is named.

## 4. Submit to the catalog behind DSH-market

DSH-market reads the curated [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)
list. Open **one pull request** against that repository adding exactly one
file at:

```text
data/plugins/<owner>__dsh-deepseek-themes.yml
```

Use the prepared owner-named draft in
`docs/submission/kendylster-git__dsh-deepseek-themes.yml`. Its category is **`theme`**, which is required for the
entry to appear in DSH-market's dedicated **Themes** tab rather than under
UI Enhancements. Do not edit the generated READMEs by hand and do not add
comments to the YAML. One entry per plugin; this repository ships one plugin
entry containing four selectable presets.

## 5. Post-publication smoke check

- DSH-market shows the raster icon from GitHub, the one-line description and
  the screenshots from `screenshots.json`.
- Installing from the storefront succeeds in a clean profile.
- Activating the theme from DSH-market's Themes tab applies **DSH Classic**
  and the plugin row appears under Settings → General.
- All four cards switch, the native-restore action works, and built-in
  appearance controls return to native.
- Disabling/uninstalling the package restores the native appearance and
  removes the row. `dsh.deepseek-themes.v1` in browser localStorage is the
  only stored value.

## Facts already checked in this release candidate

- `node scripts/build.mjs` rebuilds the checked-in `client.js`.
- `node scripts/verify.mjs` passes (149 tokens × 4 themes, contrast, metadata,
  icon, screenshot list and hygiene). The final candidate runs 99 contrast
  checks, including the brightest gradient tones used by DSH Classic,
  Website Cloud White and Platform Fog Blue, the deeper Cloud chrome and
  active sidebar fill, the logo-blue Web chrome and Platform plugin-card text.
- Live run on DSH 0.3.0-rc.5: selected each preset, reloaded and confirmed the
  saved preset returned; disabled and re-enabled the bundle and confirmed the
  stored non-default preset (Platform Fog Blue) came back; restored native
  via the plugin row; verified a built-in appearance control returns to
  native; opened the right auxiliary sidebar under Platform Fog Blue and saw
  the dark chrome scope apply; checked that the chooser wraps to two columns
  at the original 1282 px window size and returns to four columns when wider.
- Post-review live pass on DSH 0.3.0-rc.5: the larger gradients are visibly
  rendered on the actual main canvas and sidebars (not just declared in CSS);
  sampled DSH Classic background tones run from deep blue `#1f3d63` near the
  top centre down to graphite `#0e131b`; sampled Website Cloud White runs from
  `#b0cdf3` pale-blue cloud to white. Web Blue & White still has a `#ffffff`
  main canvas. Platform Fog Blue was later rebuilt as a single dark scheme.
  Chat screenshots come from a real blank new session; chrome detail crops
  contain only generic navigation and no personal content, and the Platform
  Fog Blue gallery image is the public DSH-market page.
- Final chrome pass on DSH 0.3.0-rc.5: Website Cloud White's window bar
  samples `#aac9ee`; its left sidebar renders the visible mist-blue ramp
  `#b6d1f1` at the top to `#c3daf3` near the bottom, and an opened right
  auxiliary sidebar renders its own `#b7d2ef` to `#c7dcf4` gradient with
  white tool cards. The main canvas stayed on the original bright cloud
  gradient. DSH Classic now visibly lifts the lower-left of the main canvas
  from graphite to sampled blue-gray tones including `#16324f` around the
  lower-left, while the top glow still peaks near `#1f3d63`; the right
  auxiliary pane and sidebar also render their intended gradients. All eight
  `screenshots.json` entries were checked; the Cloud chrome and rightbar and
  the Web sidebar detail crops contain only generic blank-session chrome.
- Workspace-folder pass: DSH's native `folderActive` accent rule is overridden
  to `--dsw-alias-label-tertiary` for all presets by the shared themed
  selector, and `scripts/verify.mjs` asserts that rule exists in `client.js`.
  A live Windows Desktop capture after install showed the active workspace's
  folder glyph in the same neutral color as the inactive folders. The same
  rule applies in every preset and uses each one's current tertiary token
  (Classic `#B8C8DA`, Cloud `#304D6A`, Web `#263B64`, Platform `#B1C6DB`),
  so no preset has a special accent folder icon for the active workspace.
- Composer-fade pass: in a live active conversation under DSH Classic, the
  lower-left glow now fades through sampled colors `#152F4D` → `#16304C` →
  `#163049` → `#152A43` → `#122439` → `#101D2D` → `#0F151E` toward graphite
  instead of reaching flat `#0e131b` within the native 36px scrim. A 258px
  vertical sample showed no sharp step (largest one-pixel channel-sum change
  was 7, versus the previous abrupt drop), confirming the horizontal cutoff
  is gone. `scripts/verify.mjs` asserts the active composer scrim override is
  present in the built client.
- Final market-readability pass: Platform Fog Blue no longer scopes a light
  token map onto the main column. The whole document uses the dark blue-slate
  palette, so DSH-market plugin cards and header share one scheme. A live
  DSH-market capture under the new theme showed light plugin names; measured
  token contrast is 13.89:1 for `label-primary` on `card-fill` and 10.10:1
  for secondary card copy. Sampled gradient colors include window bar
  `#314F6A`, sidebar `#223D55` → `#162D41` → `#0F1C29`, main glow `#1F354B`,
  and card `#1C2F42`. Web Blue & White was later re-anchored to the Logo Blue
  family; its final measurements are recorded below.
  The checked-in `platform-fog-blue.png` and `settings-row.png` were refreshed
  from this final build; the Platform gallery image is the live DSH-market
  page cropped to its main content (no personal sidebar). It shows the same
  readable cards that prompted the redesign.
- Caption/corner consistency pass: built bundle assertions require the shared
  frame/caption fill and the same Platform gradient on both layers. Live
  captures on Windows DSH 0.3.0-rc.5 at the original 1282px window: the
  caption-bar and corner-wedge pixels both read `#101721` in DSH Classic,
  `#aac9ee` in Website Cloud White, and the Platform Fog Blue rounded corner
  no longer shows the old `#365a77` bright wedge—it now blends with the
  `#2b4660` caption-bar fill at that x-position. After the Web logo-blue retune
  its caption bar and corner frame used `#718BFF`; the final topbar pass below
  tightens both to exact `#4D6BFE`.
- Logo Blue exterior pass for Web Blue & White: live captures on DSH 0.3.0-rc.5
  at the original window size sampled the then-current window bar `#718BFF`, the sidebar
  ramp `#E2ECFF` near the brand to `#9DB3FF` at the bottom, and the pure white
  canvas `#FFFFFF`. The in-app DeepSeek wordmark's dominant rendered color is
  exactly `#4D6BFE`. With the right auxiliary sidebar open it renders
  `#B9CCFF → #9DB3FF` behind the white tool cards. At that stage caption and
  rounded-corner frame agreed at `#718BFF`.
- Exact-logo-blue topbar pass: the Web Blue & White
  `--dsw-specific-sidebar-fill` is exactly `#4D6BFE`, so the whole top
  caption bar and rounded-corner frame sample `#4D6BFE` (RGB 77,107,254) in
  the live window. The main canvas stayed `#FFFFFF` and the sidebars stayed
  their blue gradients. A first try made the 14px application/edit labels and
  native window symbols white (4.33:1); the user then asked to restore their
  original colors. The final build removes the `[data-windows-menu]` shadow
  variable overrides and hidden probe rule. Live capture confirms menu label
  pixels return to `#17264A` and minimize/maximize/close pixels to `#0F1B40`
  while the bar remains exact `#4D6BFE`. `scripts/verify.mjs` checks the
  logo-blue brand/button/accent tokens, topbar token, absence of the white
  overrides, original navy token values, brand identity and chrome colors.
  All 99 checks pass; the restored navy chrome is measured at 3.43:1 for menu
  labels and 3.88:1 for native symbols, below normal-text AA by user choice.
- `pnpm pack` produced `dist/dsh-deepseek-themes-1.0.0.tgz`; its file list
  includes the browser artifact, host entry, patch, locales, icon, screenshots,
  README files, license, docs, sources and build/verification scripts.
- GitHub publication pass: Git Credential Manager authenticated the
  `kendylster-git` account; the GitHub API created the public repository
  `kendylster-git/dsh-deepseek-themes` with `main` as default branch. The
  local `origin` was set to
  `https://github.com/kendylster-git/dsh-deepseek-themes.git`, `main` was
  pushed with upstream tracking, and topics now include `dsh-plugin`.
  `package.json` repository/homepage/bugs point at that owner, and the
  submission draft is `docs/submission/kendylster-git__dsh-deepseek-themes.yml`.
  Verification asserts the owner metadata and that the old `OWNER`
  placeholders are gone. No npm publication or catalog PR has been created.
- DSH 0.4.0-rc.1 compatibility pass (2026-12-28): the upgrade originally
  rejected `dsh-deepseek-themes@1.0.0` with `incompatible-version` because
  both `engines.dsh` and `dsh.compatibility.dsh` ended at `<0.4.0-0`.
  Widening both to `>=0.3.0-rc.5 <0.5.0-0`, rebuilding and reinstalling let
  the unchanged browser bundle load successfully. Live on Windows Desktop
  0.4.0-rc.1: all four presets rendered and reported their selection;
  Website Cloud White was the persisted active preset on first load;
  DSH Classic rendered its navy-graphite atmosphere; Web Blue & White
  rendered a pure white canvas, blue sidebar gradient and exact topbar RGB
  77,107,254 (`#4D6BFE`), menu-label pixels RGB 23,38,74 (`#17264A`) and
  window-control pixels RGB 15,27,64 (`#0F1B40`); Platform Fog Blue rendered
  its deep fog-blue surface, and both Web and Platform gradients painted the
  right auxiliary sidebar. The plugin's native-restore action returned to
  DSH's light native appearance (all four selections false). Selecting Web
  again and reloading the renderer preserved Web with its exact logo-blue
  topbar and white canvas. The upgraded theme package still provides every
  one of the 149 baseline variable names; its nine new sidebar-glass
  variables are scoped under `html[data-platform='darwin']` only, so no
  Windows token was removed or newly required. The user's newly installed
  `@xrn1997/dsh-session-delete@0.24.3` loaded alongside it and exposed the
  recycle-bin navigation entry.
