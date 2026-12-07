import type { Router } from 'express'
import {
  createStatistic,
  getStatisticByShortname,
  updateStatistic,
  getFilteredStatistics,
  updateStatisticContacts,
} from '@/services/statisticsService'
import { getStatisticVersions } from '@/services/versionService'
import { requireAdminAuthorization, skipAuth } from '@/../plugins/authMiddleware'
import { handleErrors } from '@/lib/prismaErrors'
import { prisma } from '@/lib/prisma'
import { ensureString, ensureStringArray } from '@/lib/utils'
import { StatregError } from '@/lib/statregError'

export default function statisticsController(router: Router) {
  router.get('/statistics/:shortname', skipAuth, async (req, res) => {
    try {
      const data = await getStatisticByShortname(ensureString(req.params.shortname), prisma)
      res.json(data)
    } catch (error) {
      return handleErrors(error, res)
    }
  })

  router.post('/statistics/:shortname', requireAdminAuthorization(), async (req, res) => {
    try {
      res.json(await createStatistic(prisma, ensureString(req.params.shortname), req.body))
    } catch (error) {
      return handleErrors(error, res)
    }
  })

  router.get('/statistics', skipAuth, async (req, res) => {
    try {
      const start = req.query?.start ? Number(req.query.start) : undefined
      const count = req.query?.count ? Number(req.query.count) : undefined
      const sort = ensureString(req.query.sort as string) || undefined
      const filterByShortnames = ensureStringArray(req.query.shortname as string)
      const filterByContactPrincipalName = ensureStringArray(req.query.contact as string)
      const filterByStatisticName = ensureString(req.query.name as string) || undefined

      const data = await getFilteredStatistics(
        { start, count, filterByShortnames, filterByContactPrincipalName, filterByStatisticName, sort },
        prisma
      )
      res.json(data)
    } catch (error) {
      return handleErrors(error, res)
    }
  })

  router.put('/statistics/:shortname', requireAdminAuthorization(), async (req, res) => {
    try {
      const result = await updateStatistic(ensureString(req.params.shortname), req.body, prisma)
      res.json(result)
    } catch (error) {
      return handleErrors(error, res)
    }
  })

  router.put('/statistics/:shortname/contacts', async (req, res) => {
    try {
      const input = req.body
      if (!Array.isArray(input) || !input.every((item) => typeof item === 'string')) {
        throw new StatregError('principalNames must be an array of strings', 400)
      }
      const result = await updateStatisticContacts(ensureString(req.params.shortname), input, prisma)
      res.json(result)
    } catch (error) {
      return handleErrors(error, res)
    }
  })

  router.get('/statistics/:shortname/versions', async (req, res) => {
    try {
      const data = await getStatisticVersions(ensureString(req.params.shortname), prisma)
      res.json(data)
    } catch (error) {
      return handleErrors(error, res)
    }
  })
}
