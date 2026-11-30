import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'

const waitScript = fileURLToPath(new URL('../../.github/actions/migrate/wait.sh', import.meta.url))
let directory: string

beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), 'statreg-migration-test-'))
  writeFileSync(join(directory, 'calls'), '0')
  writeFileSync(
    join(directory, 'environment'),
    `
nais() {
  if [[ "$*" != "job run list ssbno-statreg-migrate-123-2 --team ssbno --environment test --output json --non-interactive" ]]; then
    echo "Unexpected nais arguments: $*" >&2
    return 2
  fi
  local count
  count=$(cat "$TEST_DIRECTORY/calls")
  echo "$((count + 1))" > "$TEST_DIRECTORY/calls"
  jq -r --argjson count "$count" '.[$count] // .[-1]' "$TEST_DIRECTORY/responses"
  return "$TEST_NAIS_EXIT"
}
sleep() {
  SECONDS=$((SECONDS + TEST_CLOCK_STEP))
}
`
  )
})

afterEach(() => {
  rmSync(directory, { recursive: true, force: true })
})

function waitForMigrations(responses: string[], clockStep = 1, naisExit = 0) {
  writeFileSync(join(directory, 'responses'), JSON.stringify(responses))
  const result = spawnSync('bash', [waitScript], {
    encoding: 'utf8',
    timeout: 5000,
    env: {
      ...process.env,
      BASH_ENV: join(directory, 'environment'),
      TEST_DIRECTORY: directory,
      TEST_CLOCK_STEP: String(clockStep),
      TEST_NAIS_EXIT: String(naisExit),
      MIGRATION_JOB: 'ssbno-statreg-migrate-123-2',
      NAIS_ENVIRONMENT: 'test',
    },
  })
  expect(result.error).toBeUndefined()
  return result
}

describe('migration deployment gate', () => {
  test('waits for the current attempt to appear, run, and succeed', () => {
    const result = waitForMigrations(['[]', '[{"status":"RUNNING"}]', '[{"status":"SUCCEEDED"}]'])

    expect(result.status).toBe(0)
    expect(readFileSync(join(directory, 'calls'), 'utf8').trim()).toBe('3')
  })

  test.each(['FAILED', 'UNKNOWN'])('blocks rollout when the run reports %s', (status) => {
    const result = waitForMigrations([JSON.stringify([{ status }])])

    expect(result.status).toBe(1)
    expect(result.stdout).toContain(
      `::error::Migration Job ssbno-statreg-migrate-123-2 did not succeed (status: ${status})`
    )
  })

  test.each(['not json', '{}', '[{"status":"SUCCEEDED"},{"status":"RUNNING"}]'])(
    'does not accept an invalid or ambiguous response: %s',
    (response) => {
      const result = waitForMigrations([response])

      expect(result.status).not.toBe(0)
      expect(result.stderr).not.toBe('')
    }
  )

  test('does not accept success-shaped output from a failed monitoring command', () => {
    const result = waitForMigrations(['[{"status":"SUCCEEDED"}]'], 1, 7)

    expect(result.status).toBe(7)
  })

  test.each(['[]', '[{"status":"RUNNING"}]'])('blocks rollout after the deadline: %s', (response) => {
    const result = waitForMigrations([response], 661)

    expect(result.status).toBe(1)
    expect(result.stdout).toContain('::error::Timed out waiting for migration Job ssbno-statreg-migrate-123-2.')
  })
})
