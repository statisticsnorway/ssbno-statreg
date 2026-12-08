// @ts-expect-error This import is used by K6, it handles this import.
import http from 'k6/http'
// @ts-expect-error This import is used by K6, this file is not built or used in tests.
import { URLSearchParams } from 'https://jslib.k6.io/url/1.0.0/index.js'
import { sleep, check } from 'k6'
// @ts-expect-error This import is used by K6, this file is not built or used in tests.
import faker from 'k6/x/faker'
import { paths } from '../../../api-types/dist/api-types'

type ReleasesResponse = paths['/releases']['get']['responses']['200']['content']['application/json']

const BASE_URL = __ENV.BASE_URL || 'https://statistikkregisteret.intern.test.ssb.no/api/releases'
const DAY_MS = 24 * 60 * 60 * 1000

const isoDate = (d: Date) => d.toISOString().slice(0, 10)
const now = Date.now()
const rangeStart = isoDate(new Date(now - 365 * DAY_MS))
const rangeEnd = isoDate(new Date(now))

const shortnamesTemp = ['fritidsbyggomr', 'hyttegrend', 'miljovirk', 'forutland', 'renter', 'bibliotek', 'fagskoler']

export const options = {
  stages: [
    { duration: '5m', target: 100 }, // Ramp-up traffic to 100 users over 5 minutes
    { duration: '60m', target: 100 }, // Keep traffic statically at 100 users for 1 hour
    { duration: '5m', target: 0 }, // Ramp-down over 5 minutes
  ],
}

export default function () {
  const after = new Date(faker.time.dateRange(rangeStart, rangeEnd, 'yyyy-MM-dd'))

  const searchParams = new URLSearchParams([
    ['publish_time_after', after.toISOString()],
    ['publish_time_before', new Date(now).toISOString()],
    ['shortname', faker.strings.randomString(shortnamesTemp)],
  ])

  // Fixed name tag: random query strings would otherwise create one metric series per URL.
  const res = http.get(`${BASE_URL}?${searchParams.toString()}`, { tags: { name: 'GET /releases' } })
  check(res, {
    'status is 200': (r) => r.status === 200,
    'body has releases array': (r) => Array.isArray((r.json() as ReleasesResponse).releases),
    'Response time is less than 3 seconds': (r) => r.timings.duration < 3000,
  })
  sleep(1)
}
