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
- Original 256 px icon and real DSH screenshots for the marketplace listing.
- Zero-dependency build and verification scripts.

### Verified

- DeepSeek Harness `0.3.0-rc.5`, Windows Desktop.
- All four presets, native restore through both the plugin row and DSH's
  built-in appearance controls, a right-sidebar pass for Platform Fog Blue,
  preference persistence after a page reload, and disable → re-enable
  restoring the stored preset (Platform Fog Blue was used for that check).
- Packed release tarball generated with `pnpm pack` and checked for the
  expected runtime, metadata, screenshot, documentation and source files.
