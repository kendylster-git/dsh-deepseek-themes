/*
 * React settings row for the General section.
 *
 * React is supplied by DSH's browser module loader; this file uses
 * React.createElement directly so no JSX build step is required.
 */

function createDeepSeekThemesRow(React, deps) {
  const h = React.createElement
  const { useState, useEffect } = React

  function themeCard(theme, t, activeId) {
    const selected = activeId === theme.id
    const p = theme.preview
    return h('button', {
      key: theme.id,
      type: 'button',
      className: 'dst-card',
      'aria-pressed': selected,
      title: `${t(`name.${theme.id}`)} — ${t(`hint.${theme.id}`)}`,
      onClick: () => deps.selectTheme(theme.id),
    },
      h('span', {
        className: 'dst-preview',
        'aria-hidden': 'true',
        style: { background: p.background },
      },
        h('span', { className: 'dst-preview__line', style: { background: p.ink } }),
        h('span', { className: 'dst-preview__line dst-preview__line--short', style: { background: p.ink } }),
        p.split ? h('span', { className: 'dst-preview__page', style: { background: p.split } }) : null,
        h('span', { className: 'dst-preview__chip', style: { background: p.accent } }),
      ),
      h('span', { className: 'dst-card__copy' },
        h('span', { className: 'dst-card__name' }, t(`name.${theme.id}`)),
        h('span', { className: 'dst-card__hint' }, t(`hint.${theme.id}`)),
      ),
      selected ? h('span', { className: 'dst-check', 'aria-hidden': 'true' }, '✓') : null,
    )
  }

  function DeepSeekThemesRow() {
    const [, bump] = useState(0)
    const refresh = () => bump((value) => value + 1)
    useEffect(() => deps.subscribe(refresh), [])
    useEffect(() => deps.locale.subscribe(refresh), [])

    const t = deps.locale.bind(THEME_LOCALE_NS)
    const activeId = deps.getActiveId()

    return h('div', { className: 'dst-row' },
      h('div', { className: 'dst-row__head' },
        h('div', { className: 'dst-row__title' }, t('heading')),
        h('div', { className: 'dst-row__description' }, t('description')),
      ),
      h('div', {
        className: 'dst-grid',
        role: 'group',
        'aria-label': t('heading'),
      }, deps.themes.map((theme) => themeCard(theme, t, activeId))),
      h('button', {
        type: 'button',
        className: 'dst-reset',
        onClick: () => deps.selectTheme(THEME_NATIVE),
      }, t('restore')),
    )
  }

  return DeepSeekThemesRow
}
