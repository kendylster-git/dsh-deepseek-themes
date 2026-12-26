# Release checklist — before official publication

This checkout is the **release candidate**. It has been installed from its
local directory and exercised in DSH 0.3.0-rc.5 on Windows Desktop. Nothing
has been published to npm, pushed to a public GitHub repository, or submitted
to the DSH-market catalog yet.

## 1. Decide the release identity

The npm name `dsh-deepseek-themes` and version `1.0.0` are free as of the
release-candidate build. Before publishing, replace `OWNER` in these places
with the GitHub user or organisation that will host the repository:

- `package.json`: `repository.url`, `homepage`, `bugs.url`
- the submission entry: copy
  `docs/submission/OWNER__dsh-deepseek-themes.yml` to
  `<owner>__dsh-deepseek-themes.yml` and replace `OWNER` in `url` and `name`

Keep the repository name `dsh-deepseek-themes` so the catalog `name` stays
`<owner>/dsh-deepseek-themes`.

## 2. Publish the repository

1. Create a **public** GitHub repository named `dsh-deepseek-themes`.
2. Push this directory's contents (the repository root must contain
   `package.json`, `cordis.patch.yml`, `client.js` and `index.js`).
3. Add the GitHub topic **`dsh-plugin`**.
4. Wait until the public repository has existed for **at least one day**.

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

Use the prepared draft in `docs/submission/OWNER__dsh-deepseek-themes.yml`
(fill in `OWNER`). Its category is **`theme`**, which is required for the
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
  icon, screenshot list and hygiene). The final candidate runs 100 contrast
  checks, including the brightest gradient tones used by DSH Classic,
  Website Cloud White and Platform Fog Blue, the deeper Cloud chrome and
  active sidebar fill, the darker Web chrome, and Platform plugin-card text.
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
  A live Windows Desktop capture after install shows the active workspace's
  folder glyph on the gray Web Blue & White sidebar in the same neutral gray
  as the inactive workspace folders below it. The same rule uses each
  preset's own tertiary token (Classic `#B8C8DA`, Cloud `#304D6A`, Web
  `#2F3E50`, Platform `#B1C6DB`), so no preset has a special accent
  folder icon for the active workspace.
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
  and card `#1C2F42`. On Web Blue & White the live window sampled `#98AABF`
  for the window bar, `#B8C5D3` for the sidebar and `#FFFFFF` for the canvas;
  the darker chrome, active items and muted text were checked at 100 tests.
  The checked-in `platform-fog-blue.png` and `settings-row.png` were refreshed
  from this final build; the Platform gallery image is the live DSH-market
  page cropped to its main content (no personal sidebar). It shows the same
  readable cards that prompted the redesign.
- Caption/corner consistency pass: built bundle assertions require the shared
  frame/caption fill and the same Platform gradient on both layers. Live
  captures on Windows DSH 0.3.0-rc.5 at the original 1282px window: the
  caption-bar and corner-wedge pixels both read `#101721` in DSH Classic,
  `#aac9ee` in Website Cloud White, `#98aabf` in Web Blue & White, and the
  Platform Fog Blue rounded corner no longer shows the old `#365a77` bright
  wedge—it now blends with the `#2b4660` caption-bar fill at that x-position.
- `pnpm pack` produced `dist/dsh-deepseek-themes-1.0.0.tgz`; its file list
  includes the browser artifact, host entry, patch, locales, icon, screenshots,
  README files, license, docs, sources and build/verification scripts.
- No npm publication, GitHub repository, GitHub topic or catalog PR has been
  created yet by this task.
