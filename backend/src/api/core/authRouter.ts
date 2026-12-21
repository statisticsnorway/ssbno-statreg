import { type RequestHandler, Router } from 'express'
import { asyncLocalStorage, isCurrentUserAdmin } from '@/lib/context'

const AUTH_PREFIX = '/api/auth'

export default function createAuthRouter(requireAuth: RequestHandler): Router {
  const router = Router()

  // TODO: MIM-2824 Remove this endpoint before we go live!
  router.get(`${AUTH_PREFIX}/me`, requireAuth, (req, res) => {
    // For local testing, add requireUserAuthentication here
    res.json({
      claims: req.auth?.claims,
      username: req.auth?.username,
      email: req.auth?.email,
    })
  })

  router.get(`${AUTH_PREFIX}/authenticate`, requireAuth, (req, res) => {
    res.set('Cache-Control', 'no-store')
    res.json({
      isAdmin: isCurrentUserAdmin(),
      canSwitchAdminMode: asyncLocalStorage.getStore()?.canSwitchAdminMode === true,
      email: req.auth?.email ?? '',
      fullName: req.auth?.name ?? '',
    })
  })

  return router
}
