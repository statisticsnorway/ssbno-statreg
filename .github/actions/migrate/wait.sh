#!/usr/bin/env bash
set -euo pipefail

: "${MIGRATION_JOB:?MIGRATION_JOB must be set}"
: "${NAIS_ENVIRONMENT:?NAIS_ENVIRONMENT must be set}"

deadline=$((SECONDS + 660))

while (( SECONDS < deadline )); do
  runs=$(nais job run list "$MIGRATION_JOB" \
    --team ssbno \
    --environment "$NAIS_ENVIRONMENT" \
    --output json \
    --non-interactive)
  status=$(jq -er '
    if type != "array" then error("Expected a list of migration runs")
    elif length == 0 then "PENDING"
    elif length == 1 then .[0].status
    else error("Expected exactly one migration run")
    end
  ' <<< "$runs")

  echo "Migration Job $MIGRATION_JOB: $status"
  case "$status" in
    SUCCEEDED)
      exit 0
      ;;
    PENDING|RUNNING)
      sleep 10
      ;;
    *)
      echo "::error::Migration Job $MIGRATION_JOB did not succeed (status: $status). Inspect its logs with nais job log."
      exit 1
      ;;
  esac
done

echo "::error::Timed out waiting for migration Job $MIGRATION_JOB."
exit 1
