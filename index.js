/**
 * Host half of dsh-deepseek-themes.
 *
 * The bundle has no Host behaviour: colors, the theme registration and the
 * settings row all live in the browser module (client.js). This inert row
 * exists so the package is a real installable DSH bundle that can be enabled,
 * disabled and uninstalled as one unit.
 */

export const name = 'deepseekThemes'

/** The Client module owns every resource; nothing needs tearing down here. */
export function apply() {}
