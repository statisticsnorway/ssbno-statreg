import { afterEach, expect, test, vi } from 'vitest'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.resetModules()
})

test('switching off and back on applies the same mode to authentication and writes after reload', async () => {
  const storage = new Map<string, string>()
  vi.stubGlobal('sessionStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
    removeItem: (key: string) => storage.delete(key),
  })
  // Node requires absolute URLs, whereas the browser resolves /api against the site.
  vi.stubGlobal(
    'Request',
    class extends Request {
      constructor(input: string, init?: RequestInit) {
        super(new URL(input, 'http://localhost'), init)
      }
    }
  )
  const send = vi.fn<(request: Request) => Promise<Response>>(async () => Response.json({}))
  vi.stubGlobal('fetch', send)

  for (const enabled of [true, false, true]) {
    vi.resetModules()
    const { default: client, saveAdminMode } = await import('../src/api')
    await client.GET('/auth/authenticate')
    await client.PUT('/releases/{id}', { params: { path: { id: '1' } }, body: { comment: 'test' } })
    expect(send).toHaveBeenCalledTimes(2)
    for (const [request] of send.mock.calls) {
      expect(request.headers.get('X-Admin-Mode')).toBe(enabled ? null : 'off')
    }
    send.mockClear()
    saveAdminMode(!enabled)
  }
})
