import express from 'express'
import request from 'supertest'
import { afterEach, describe, expect, test, vi } from 'vitest'
import {
  createKeycloakAuthMiddleware,
  requireAdminAuthorization,
  requireAuthorization,
} from '../plugins/authMiddleware'
import controllerRouter from '../src/api/core/controllerRouter'
import createAuthRouter from '../src/api/core/authRouter'
import { isCurrentUserAdmin } from '../src/lib/context'

vi.mock('@/lib/prisma', () => ({ prisma: {} }))

vi.mock('jose', () => ({
  createRemoteJWKSet: () => ({}),
  jwtVerify: async (token: string) => ({
    payload: { preferred_username: 'tester', dapla: { groups: [token] } },
  }),
}))

describe('admin mode', () => {
  afterEach(() => vi.unstubAllEnvs())

  test.each([
    ['false', 'local', 'off'],
    ['true', 'admins', 'off'],
    ['true', 'users', 'on'],
  ])('admin routes reject %s / %s / %s', async (enabled, group, mode) => {
    vi.stubEnv('AUTH_ENABLED', enabled)
    vi.stubEnv('ADMIN_GROUPS', 'admins')
    const auth =
      enabled === 'false' ? requireAuthorization() : createKeycloakAuthMiddleware('issuer', 'https://jwks', 'audience')
    const app = express().use(controllerRouter(auth))
    const api = request(app)
    for (const operation of [
      api.post('/api/statistics/kpi'),
      api.put('/api/statistics/kpi'),
      api.post('/api/shortnames'),
      api.post('/api/releases/bulk-approve'),
      api.post('/api/calendar/blocked-release-days/2030-01-01'),
      api.delete('/api/calendar/blocked-release-days/2030-01-01'),
    ]) {
      await operation
        .set('Authorization', 'Bearer ' + group)
        .set('X-Admin-Mode', mode)
        .expect(403)
    }
  })

  test('local admin can switch off and back on without Keycloak', async () => {
    vi.stubEnv('AUTH_ENABLED', 'false')
    const app = express()
    const auth = requireAuthorization()
    app.use(createAuthRouter(auth))
    app.get('/admin', auth, requireAdminAuthorization(), (_req, res) => res.sendStatus(200))

    for (const enabled of [true, false, true]) {
      const headers = enabled ? {} : { 'X-Admin-Mode': 'off' }
      const response = await request(app).get('/api/auth/authenticate').set(headers).expect(200)
      expect(response.body).toMatchObject({ canSwitchAdminMode: true, isAdmin: enabled })
      await request(app)
        .get('/admin')
        .set(headers)
        .expect(enabled ? 200 : 403)
    }
  })

  test.each([
    ['admins', '', true, true],
    ['admins', 'off', true, false],
    ['users', '', false, false],
    ['users', 'off', false, false],
    ['users', 'on', false, false],
  ] as const)('group %s with mode "%s"', async (group, mode, canSwitchAdminMode, isAdmin) => {
    vi.stubEnv('AUTH_ENABLED', 'true')
    vi.stubEnv('ADMIN_GROUPS', 'admins')
    const app = express()
    const auth = createKeycloakAuthMiddleware('issuer', 'https://jwks', 'audience')
    app.use(createAuthRouter(auth))
    app.get('/admin', auth, requireAdminAuthorization(), (_req, res) => res.sendStatus(200))
    app.get('/user', auth, (req, res) => res.json({ username: req.auth?.username, isAdmin: isCurrentUserAdmin() }))

    const headers = { Authorization: 'Bearer ' + group, ...(mode && { 'X-Admin-Mode': mode }) }
    const response = await request(app).get('/api/auth/authenticate').set(headers).expect(200)
    expect(response.body).toMatchObject({ canSwitchAdminMode, isAdmin })
    await request(app).get('/user').set(headers).expect(200, { username: 'tester', isAdmin })
    await request(app)
      .get('/admin')
      .set(headers)
      .expect(isAdmin ? 200 : 403)
    if (canSwitchAdminMode && !isAdmin) {
      await request(app).get('/admin').set('Authorization', headers.Authorization).expect(200)
    }
  })
})
