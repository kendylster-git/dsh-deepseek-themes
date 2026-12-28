// Static + palette checks that run before every npm pack and in CI.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const read = (file) => readFileSync(join(root, file), 'utf8')
const json = (file) => JSON.parse(read(file))

const pkg = json('package.json')
const base = json('src/base-tokens.json')
const source = read('client.js')

// --- Marketplace and protocol shape ------------------------------------------------
assert.equal(pkg.name, 'dsh-deepseek-themes')
assert.match(pkg.version, /^\d+\.\d+\.\d+$/)
assert.equal(pkg.private, undefined)
assert.equal(pkg.license, 'MIT')
assert.equal(pkg.repository?.url, 'git+https://github.com/kendylster-git/dsh-deepseek-themes.git')
assert.equal(pkg.homepage, 'https://github.com/kendylster-git/dsh-deepseek-themes#readme')
assert.equal(pkg.bugs?.url, 'https://github.com/kendylster-git/dsh-deepseek-themes/issues')
assert.equal(pkg.publishConfig?.access, 'public')
assert.ok(pkg.dsh?.bundle?.patch, 'dsh.bundle.patch is required for listing')
assert.ok(pkg.dsh?.client?.platform === 'web', 'web client manifest is required')
assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
assert.equal(pkg.engines.dsh, '>=0.3.0-rc.5 <0.5.0-0')
assert.equal(pkg.dsh.compatibility.dsh, pkg.engines.dsh)
assert.equal(pkg.engines.node, '>=20')
assert.equal(pkg.dependencies, undefined)
assert.equal(pkg.peerDependencies, undefined)
for (const forbidden of ['preinstall', 'install', 'postinstall', 'prepare']) {
  assert.equal(pkg.scripts?.[forbidden], undefined, `${forbidden} must not run on install`)
}
assert.match(read('cordis.patch.yml'), /id:\s*deepseek-themes/)
assert.match(read('index.js'), /export function apply/)
for (const file of ['index.js', 'client.js', 'cordis.patch.yml', 'LICENSE', 'README.md', 'README.zh.md',
  'locale/en.json', 'locale/zh.json', 'assets/icon.png', 'screenshots.json']) {
  assert.ok(existsSync(join(root, file)), `missing release file: ${file}`)
}
const submissionFile = 'docs/submission/kendylster-git__dsh-deepseek-themes.yml'
assert.ok(existsSync(join(root, submissionFile)), 'missing owner-named marketplace submission file')
const submission = read(submissionFile)
assert.ok(submission.includes('https://github.com/kendylster-git/dsh-deepseek-themes'))
assert.ok(submission.includes('name: kendylster-git/dsh-deepseek-themes'))
assert.ok(submission.includes('category: theme'))
assert.ok(!/\bOWNER\b/.test(submission), 'submission still has placeholder owner')
const icon = readFileSync(join(root, 'assets/icon.png'))
assert.deepEqual([...icon.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 'icon must be PNG')
assert.ok(statSync(join(root, 'assets/icon.png')).size <= 256 * 1024, 'icon must fit plugin manager limit')
assert.equal(icon.readUInt32BE(16), 256)
assert.equal(icon.readUInt32BE(20), 256)

// --- Locale metadata ---------------------------------------------------------------
for (const locale of ['en', 'zh']) {
  const meta = json(`locale/${locale}.json`).meta
  assert.ok(meta.title && meta.description, `locale ${locale} needs meta title and description`)
  assert.ok(!meta.detail, 'README is the package detail document; no single-image detail is declared')
}
for (const file of ['README.md', 'README.zh.md']) {
  assert.ok(read(file).length > 800, `${file} needs usable documentation`)
  assert.ok(/unaffiliated|not affiliated|非官方|未获.*授权|不隶属于/.test(read(file)), `${file} must disclaim affiliation`)
}
const shots = JSON.parse(read('screenshots.json'))
assert.ok(Array.isArray(shots) && shots.length >= 1 && shots.length <= 8)
for (const oldPlaceholder of ['OWNER/dsh-deepseek-themes', 'github.com/OWNER/dsh-deepseek-themes']) {
  for (const file of ['package.json', submissionFile]) {
    assert.ok(!read(file).includes(oldPlaceholder), `${file} still contains ${oldPlaceholder}`)
  }
}
for (const path of shots) {
  assert.ok(!path.startsWith('/') && !path.includes('..'), 'screenshot path must stay in the package')
  assert.ok(existsSync(join(root, path)), `missing screenshot: ${path}`)
  assert.ok(statSync(join(root, path)).size > 1000, `screenshot looks empty: ${path}`)
}

// --- Bundle hygiene -----------------------------------------------------------------
for (const forbidden of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'sendBeacon', 'eval(', 'new Function(', 'http://', 'https://']) {
  assert.ok(!source.includes(forbidden), `client.js must not contain ${forbidden}`)
}
assert.ok(source.includes("id: 'dsh-deepseek-themes'"), 'browser artifact id must equal the package name')
assert.ok(!/\b(?:document|window)\.__proto__\b/.test(source))
assert.match(source, /\[class\*='folderActive'\]\s*\{\s*color: var\(--dsw-alias-label-tertiary\);/,
  'active workspace folders must share the neutral inactive-folder color in every theme')
assert.match(source, /\[data-phase='active'\] \[class\*='composerSeat'\]\s*\{\s*background: linear-gradient\(/,
  'DSH Classic must soften the active composer scrim over the lower-left glow')
assert.ok(source.includes([
  'html[${DST_THEME_ATTR}] [${DST_FRAME_ATTR}],',
  '    html[${DST_THEME_ATTR}] [${DST_FRAME_ATTR}]::before {',
  '      background-color: var(--dsw-specific-sidebar-fill);',
  '      background-image: none;',
].join('\n')), 'all presets must share the caption-bar fill with the rounded-corner frame wedge')
assert.equal(
  source.split('linear-gradient(90deg, #314f6b 0%, #263f56 42%, #152b3e 72%, #0e1620 100%)').length - 1,
  2,
  'Platform Fog Blue frame and caption bar must use the same horizontal gradient',
)
new vm.Script(source, { filename: 'client.js' })

// --- Palettes ------------------------------------------------------------------------
const baseKeys = Object.keys(base.light).sort()
assert.equal(baseKeys.length, 149)
assert.deepEqual(Object.keys(base.dark).sort(), baseKeys)
assert.notDeepEqual(base.light, base.dark, 'base reference must keep both DSH schemes')

const context = { window: {}, console, queueMicrotask }
vm.createContext(context)
const harness = [
  `const BASE_TOKEN_DATA = ${JSON.stringify(base)};`,
  read('src/palettes.js'),
  read('src/strings.js'),
  read('src/settings-row.js'),
  read('src/runtime.js'),
  'globalThis.__VERIFY__ = { palettes: DST_PALETTES, strings: THEME_STRINGS, native: THEME_NATIVE, defaultId: THEME_DEFAULT, key: THEME_STORAGE_KEY };',
].join('\n')
vm.runInContext(harness, context, { filename: 'source-harness.js' })
// vm creates objects with a different realm's prototypes; take a plain JSON copy.
const { palettes, strings, native, defaultId, key } = JSON.parse(JSON.stringify(context.__VERIFY__))

assert.equal(palettes.length, 4)
assert.deepEqual(palettes.map((p) => p.id),
  ['dsh-classic', 'website-cloud-white', 'web-blue-white', 'platform-fog-blue'])
assert.equal(defaultId, 'dsh-classic')
assert.equal(native, 'native')
assert.equal(key, 'dsh.deepseek-themes.v1')
assert.equal(new Set(palettes.map((p) => p.themeId)).size, 4)
for (const p of palettes) {
  assert.ok(['light', 'dark'].includes(p.colorScheme))
  assert.deepEqual(Object.keys(p.tokens).sort(), baseKeys, `${p.id}: must cover every DSH theme token`)
  for (const [name, value] of Object.entries(p.tokens)) {
    assert.equal(typeof value, 'string', `${p.id} ${name}`)
    assert.ok(value.length > 0 && value.length < 200 && !/;|\}|undefined|null/.test(value), `${p.id} ${name}: unsafe CSS value`)
  }
  assert.ok(strings.en[`name.${p.id}`] && strings.zh[`name.${p.id}`], `${p.id}: needs both names`)
  assert.ok(strings.en[`hint.${p.id}`] && strings.zh[`hint.${p.id}`], `${p.id}: needs both hints`)
  assert.equal(p.mainTokens, undefined, `${p.id}: all regions must follow one coherent scheme`)
}
for (const locale of ['en', 'zh']) {
  for (const p of palettes) {
    assert.ok(strings[locale][`name.${p.id}`], `${locale}: missing name for ${p.id}`)
    assert.ok(strings[locale][`hint.${p.id}`], `${locale}: missing hint for ${p.id}`)
  }
  for (const k of ['heading', 'description', 'restore']) assert.ok(strings[locale][k], `${locale}: missing ${k}`)
}

// --- Readability checks over the surfaces that are plain colors ----------------------
const parseColor = (value) => {
  if (value.startsWith('#')) {
    const h = value.slice(1)
    const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
    assert.match(full, /^[0-9a-f]{6}$/i, `expected a hex color, got ${value}`)
    return [...[0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255), 1]
  }
  const match = value.match(/^rgba?\(([^)]+)\)$/)
  assert.ok(match, `expected a hex/rgb/rgba color, got ${value}`)
  const parts = match[1].split(',').map((v) => Number(v.trim()))
  assert.ok(parts.length === 3 || parts.length === 4, `bad rgb color ${value}`)
  return [parts[0] / 255, parts[1] / 255, parts[2] / 255, parts[3] ?? 1]
}
/** Composite a possibly translucent color over an opaque backdrop. */
const over = (top, backdrop) => {
  const t = Array.isArray(top) ? top : parseColor(top)
  const b = Array.isArray(backdrop) ? backdrop : parseColor(backdrop)
  return [0, 1, 2].map((i) => t[i] * t[3] + b[i] * (1 - t[3]))
}
const luminance = (rgb) => rgb
  .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0)
const contrast = (a, b) => {
  const x = luminance(a)
  const y = luminance(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}
const report = []
for (const p of palettes) {
  const scopes = [['chrome', p.tokens]]
  if (p.mainTokens) scopes.push(['light main', p.mainTokens])
  for (const [scope, t] of scopes) {
    const bg = t['--dsw-alias-bg-base']
    const surface = t['--dsw-alias-bg-layer-1']
    const secondary = t['--dsw-alias-label-secondary']
    const primary = t['--dsw-alias-label-primary']
    const selected = t['--dsw-alias-appearance-selected-fill']
    const hover = t['--dsw-alias-interactive-bg-hover']
    // [label, foreground, top color, optional opaque backdrop for a
    // translucent top color, minimum contrast]. An omitted backdrop means the
    // top color is opaque on its own.
    const cases = [
      ['primary text', primary, bg, undefined, 7],
      ['secondary text', secondary, bg, undefined, 4.5],
      ['link', t['--dsw-alias-link'], bg, undefined, 4.5],
      ['solid info control', t['--dsw-alias-label-on-color'], t['--dsw-alias-button-info-fill'], undefined, 3],
      // The chooser's description, hints and action text are small; they use
      // the secondary token. Check every surface state the row can render.
      ['small copy / card', secondary, surface, undefined, 4.5],
      ['small copy / hover on base', secondary, hover, bg, 4.5],
      ['small copy / hover on card', secondary, hover, surface, 4.5],
      ['small copy / selected on base', secondary, selected, bg, 4.5],
      ['small copy / selected on card', secondary, selected, surface, 4.5],
      ['primary / selected on base', primary, selected, bg, 4.5],
      ['primary / selected on card', primary, selected, surface, 4.5],
    ]
    for (const [label, fg, top, under, minimum] of cases) {
      const background = over(top, under ?? top)
      const ratio = contrast(over(fg, background), background)
      assert.ok(ratio >= minimum, `${p.id} ${scope}: ${label} contrast ${ratio.toFixed(2)} is below ${minimum}:1`)
      report.push(`${p.id.padEnd(22)} ${scope.padEnd(10)} ${label.padEnd(28)} ${ratio.toFixed(2)}:1`)
    }
  }
}

// The two atmospheric presets are not flat: check text roles against their
// brightest gradient tone (the least favourable point for light/dark text).
const tokenTable = (id) => palettes.find((p) => p.id === id).tokens
const flatContrast = (fg, bg, minimum, label) => {
  const backdrop = over(bg, bg)
  const ratio = contrast(over(fg, backdrop), backdrop)
  assert.ok(ratio >= minimum, `${label}: contrast ${ratio.toFixed(2)} is below ${minimum}:1`)
  report.push(`${label.padEnd(62)} ${ratio.toFixed(2)}:1`)
}
const hue = tokenTable('dsh-classic')
for (const [role, token] of [
  ['primary', '--dsw-alias-label-primary'],
  ['secondary', '--dsw-alias-label-secondary'],
  ['tertiary', '--dsw-alias-label-tertiary'],
  ['caption', '--dsw-alias-label-caption'],
  ['link', '--dsw-alias-link'],
]) {
  flatContrast(hue[token], '#23466f', 4.5, `dsh-classic on #23466f gradient / ${role}`)
}
const cloud = tokenTable('website-cloud-white')
for (const [role, token] of [
  ['primary', '--dsw-alias-label-primary'],
  ['secondary', '--dsw-alias-label-secondary'],
  ['tertiary', '--dsw-alias-label-tertiary'],
  ['caption', '--dsw-alias-label-caption'],
  ['link', '--dsw-alias-link'],
]) {
  flatContrast(cloud[token], '#a3ccf5', 4.5, `website-cloud-white on #a3ccf5 cloud / ${role}`)
}
assert.equal(cloud['--dsw-specific-sidebar-fill'], '#aac9ee',
  'Website Cloud White chrome must use the deeper cloud-blue fill')
assert.equal(cloud['--dsw-specific-sidebar-nav-item-active'], '#96b9e5',
  'Website Cloud White sidebar active fill must be deepened with the chrome')
for (const [role, token] of [
  ['primary', '--dsw-alias-label-primary'],
  ['secondary', '--dsw-alias-label-secondary'],
  ['tertiary', '--dsw-alias-label-tertiary'],
  ['caption', '--dsw-alias-label-caption'],
  ['link', '--dsw-alias-link'],
  ['menu icon', '--dsw-alias-menu-icon'],
]) {
  flatContrast(cloud[token], '#aac9ee', 4.5, `website-cloud-white on #aac9ee deeper chrome / ${role}`)
}
flatContrast(cloud['--dsw-alias-label-primary'], '#96b9e5', 4.5,
  'website-cloud-white primary text on active sidebar item')
flatContrast(cloud['--dsw-alias-label-secondary'], '#96b9e5', 4.5,
  'website-cloud-white secondary text on active sidebar item')
const web = tokenTable('web-blue-white')
assert.equal(web['--dsw-specific-sidebar-fill'], '#4d6bfe',
  'Web Blue & White top caption bar must use exact DeepSeek logo blue #4D6BFE')
assert.equal(web['--dsw-specific-sidebar-nav-item-active'], '#7894ff',
  'Web Blue & White active sidebar item must use the richer logo-blue tint')
for (const token of [
  '--dsw-alias-brand-primary',
  '--dsw-alias-brand-text',
  '--dsw-alias-button-info-fill',
  '--dsw-alias-button-primary-fill',
  '--dsw-alias-appearance-selected-border',
  '--dsw-alias-border-selected',
  '--dsw-alias-state-business-primary',
  '--dsw-specific-sidebar-right-flash',
]) {
  assert.equal(web[token], '#4d6bfe', `Web Blue & White ${token} must use DeepSeek logo blue #4D6BFE`)
}
assert.equal(web['--dsw-alias-link'], '#3451e8', 'Web Blue & White text links need the darker logo-blue shade for AA contrast')
assert.match(source, /--dsw-specific-sidebar-fill: transparent;/,
  'Web Blue & White must make the native sidebar root transparent so its logo-blue gradient renders')
assert.ok(source.includes('background-image: linear-gradient(180deg, #e8f0ff 0%, #d8e5ff 18%, #b9ceff 54%, #9db3ff 100%);'),
  'Web Blue & White must carry the pale-to-deep logo-blue sidebar gradient')
assert.ok(source.includes("html[${DST_THEME_ATTR}='web-blue-white'] [class*='brandIdentity']"),
  'Web Blue & White must target the in-app DeepSeek brand identity for its logo-blue wordmark')
assert.match(source, /\[class\*='brandIdentity'\]\s*\{\s*color: #4d6bfe;/, 'Web Blue & White wordmark must use #4D6BFE')
assert.ok(!source.includes("html[${DST_THEME_ATTR}='web-blue-white'] [data-windows-menu] {"),
  'Web Blue & White must not recolor the Windows menu shadow host; its original navy labels are restored')
assert.ok(!source.includes("body > span[style*='--dsw-specific-sidebar-fill']"),
  'Web Blue & White must not override the hidden caption probe; native symbols return to their original navy')
// The user chose the original deep-navy foreground even on the exact brand-blue
// bar. These ratios are intentionally below normal-text AA 4.5:1; the three
// chrome roles are recorded at the 3:1 UI threshold so regressions are caught.
flatContrast(web['--dsw-alias-label-secondary'], web['--dsw-specific-sidebar-fill'], 3,
  'web-blue-white original navy application/edit menu labels on exact #4d6bfe topbar')
flatContrast(web['--dsw-alias-label-primary'], web['--dsw-specific-sidebar-fill'], 3,
  'web-blue-white original navy minimize/maximize/close caption symbols on exact #4d6bfe topbar')
flatContrast(web['--dsw-alias-label-primary'], web['--dsw-specific-sidebar-fill'], 3,
  'web-blue-white original navy hovered/focused menu label tone on exact #4d6bfe topbar')
assert.equal(web['--dsw-alias-label-primary'], '#0f1b40', 'Web topbar native caption symbols restore original navy')
assert.equal(web['--dsw-alias-label-secondary'], '#17264a', 'Web topbar menu labels restore original navy')
for (const [role, token] of [
  ['primary', '--dsw-alias-label-primary'],
  ['secondary', '--dsw-alias-label-secondary'],
  ['tertiary', '--dsw-alias-label-tertiary'],
  ['caption', '--dsw-alias-label-caption'],
  ['menu icon', '--dsw-alias-menu-icon'],
]) {
  flatContrast(web[token], '#9db3ff', 4.5, `web-blue-white on #9db3ff deep-blue sidebar / ${role}`)
}
flatContrast(web['--dsw-alias-brand-text'], '#e8f0ff', 3,
  'web-blue-white logo-blue wordmark on pale-blue sidebar top (large logo text)')
flatContrast(web['--dsw-alias-label-primary'], '#7894ff', 4.5,
  'web-blue-white primary text on active sidebar item')
flatContrast(web['--dsw-alias-label-secondary'], '#7894ff', 4.5,
  'web-blue-white secondary text on active sidebar item')

const fog = tokenTable('platform-fog-blue')
for (const [surface, hex] of [
  ['main canvas / fog glow', '#1f354b'],
  ['window bar / steel end', '#314f6b'],
  ['sidebar / steel end', '#2d4e6a'],
  ['rightbar / steel end', '#294861'],
]) {
  for (const [role, token] of [
    ['primary', '--dsw-alias-label-primary'],
    ['secondary', '--dsw-alias-label-secondary'],
    ['tertiary', '--dsw-alias-label-tertiary'],
    ['caption', '--dsw-alias-label-caption'],
    ['link', '--dsw-alias-link'],
    ['menu icon', '--dsw-alias-menu-icon'],
  ]) {
    flatContrast(fog[token], hex, 4.5, `platform-fog-blue on ${surface} ${hex} / ${role}`)
  }
}
flatContrast(fog['--dsw-alias-label-primary'], fog['--dsw-alias-card-fill'], 7,
  'platform-fog-blue plugin-card title on card fill')
flatContrast(fog['--dsw-alias-label-secondary'], fog['--dsw-alias-card-fill'], 4.5,
  'platform-fog-blue plugin-card secondary text on card fill')

process.stdout.write(`Verified ${palettes.length} themes × ${baseKeys.length} tokens, metadata, files and bundle hygiene.\n`)
process.stdout.write(report.slice(0, 12).join('\n') + `\n… ${report.length} contrast checks passed in total.\n`)
