import createClient from 'openapi-fetch'
import type { paths } from '@statisticsnorway/statreg-api-types'

const client = createClient<paths>({ baseUrl: '/api' })

export default client

const ADMIN_MODE_KEY = 'statreg.adminMode'

export function saveAdminMode(enabled: boolean) {
  if (enabled) sessionStorage.removeItem(ADMIN_MODE_KEY)
  else sessionStorage.setItem(ADMIN_MODE_KEY, 'off')
}

// Keep requests consistent with the view until the page reloads.
try {
  if (sessionStorage.getItem(ADMIN_MODE_KEY) === 'off') {
    client.use({
      onRequest({ request }) {
        request.headers.set('X-Admin-Mode', 'off')
      },
    })
  }
} catch {
  // Storage may be unavailable. Use the server's default permissions.
}
