import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, test, vi } from 'vitest'
import App from '../src/App'
import { useAuth } from '../src/context/AuthContext'

vi.mock('../src/context/AuthContext', () => ({ useAuth: vi.fn() }))

function renderPage(path: string, isAdmin: boolean, canSwitchAdminMode: boolean, loading = false) {
  vi.mocked(useAuth).mockReturnValue({ auth: { isAdmin, canSwitchAdminMode }, loading })
  return renderToStaticMarkup(createElement(MemoryRouter, { initialEntries: [path] }, createElement(App)))
}

const adminPages = [
  '/oppgaver',
  '/sperredato',
  '/statistikk/opprett',
  '/statistikk/kpi/opprett',
  '/statistikk/kpi/rediger',
]
const sharedPages = [
  '/',
  '/publisering/1',
  '/publisering/1/rediger',
  '/statistikk',
  '/statistikk/kpi',
  '/statistikk/kpi/versjoner',
  '/statistikk/kpi/2/opprett',
]

describe.each([
  { mode: 'admin', isAdmin: true, canSwitch: true },
  { mode: 'admin switched off', isAdmin: false, canSwitch: true },
  { mode: 'ordinary user', isAdmin: false, canSwitch: false },
])('$mode', ({ isAdmin, canSwitch }) => {
  test.each([...sharedPages, ...adminPages])('%s', (path) => {
    const html = renderPage(path, isAdmin, canSwitch)
    expect(html.includes('Adminmodus')).toBe(canSwitch)
    expect(html.includes('href="/oppgaver"')).toBe(isAdmin)
    expect(html.includes('Du har ikke tilgang')).toBe(!isAdmin && adminPages.includes(path))
    if (path === '/') expect(html.includes('Se sperrede datoer')).toBe(isAdmin)
    if (path === '/statistikk') expect(html.includes('Opprett ny statistikk')).toBe(isAdmin)
    if (path === '/statistikk/kpi') {
      expect(html.includes('Rediger kontakter')).toBe(!isAdmin)
      expect(html.includes('/statistikk/kpi/rediger')).toBe(isAdmin)
    }
    if (path === '/publisering/1') {
      expect(html.includes('Slett')).toBe(isAdmin)
      expect(html).toContain('/publisering/1/rediger')
    }
    if (path === '/publisering/1/rediger') expect(html).toContain(isAdmin ? 'Lagre og godkjenn' : 'Send datoforslag')
    if (path === '/statistikk/kpi/2/opprett') expect(html).toContain(isAdmin ? 'Meld dato' : 'Send datoforslag')
  })
})

test('does not show a stale role while checking access', () => {
  const html = renderPage('/oppgaver', true, true, true)
  expect(html).toContain('Henter brukertilgang')
  expect(html).not.toContain('Adminmodus')
})
