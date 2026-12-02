#!/usr/bin/env bash
set -euo pipefail

project_dir=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)

for command_name in herdr jq codex; do
  if ! command -v "$command_name" >/dev/null 2>&1; then
    echo "Missing required command: $command_name" >&2
    exit 1
  fi
done

if ! codex login status 2>&1 | grep -q 'Logged in'; then
  echo "Codex is not authenticated. Run: codex login" >&2
  exit 1
fi

if herdr agent get coordinator >/dev/null 2>&1; then
  echo "ScholarSprint is already running in Herdr. Talk only to the agent named: coordinator"
  herdr agent list
  exit 0
fi

created=$(herdr workspace create --cwd "$project_dir" --label ScholarSprint --no-focus)
coordinator_pane=$(printf '%s\n' "$created" | jq -r '.result.root_pane.pane_id')

split_1=$(herdr pane split "$coordinator_pane" --direction right --no-focus)
curriculum_pane=$(printf '%s\n' "$split_1" | jq -r '.result.pane.pane_id')

split_2=$(herdr pane split "$coordinator_pane" --direction down --no-focus)
lesson_pane=$(printf '%s\n' "$split_2" | jq -r '.result.pane.pane_id')

split_3=$(herdr pane split "$curriculum_pane" --direction down --no-focus)
assessment_pane=$(printf '%s\n' "$split_3" | jq -r '.result.pane.pane_id')

split_4=$(herdr pane split "$lesson_pane" --direction right --no-focus)
qa_pane=$(printf '%s\n' "$split_4" | jq -r '.result.pane.pane_id')

herdr agent start coordinator --kind codex --pane "$coordinator_pane" --timeout 120000 --
herdr agent start curriculum --kind codex --pane "$curriculum_pane" --timeout 120000 --
herdr agent start lesson --kind codex --pane "$lesson_pane" --timeout 120000 --
herdr agent start assessment --kind codex --pane "$assessment_pane" --timeout 120000 --
herdr agent start qa-reviewer --kind codex --pane "$qa_pane" --timeout 120000 --

herdr agent prompt coordinator "Read AGENTS.md and roles/coordinator.md. You are the only agent who speaks to the boss. Inspect the existing reference run, then wait for the boss request." --wait --timeout 300000
herdr agent prompt curriculum "Read AGENTS.md and roles/curriculum-analyst.md. Inspect your completed reference task and wait for Coordinator file updates." --wait --timeout 300000
herdr agent prompt lesson "Read AGENTS.md and roles/lesson-designer.md. Inspect your completed reference task and wait for Coordinator file updates." --wait --timeout 300000
herdr agent prompt assessment "Read AGENTS.md and roles/assessment-builder.md. Inspect your completed reference task and wait for Coordinator file updates." --wait --timeout 300000
herdr agent prompt qa-reviewer "Read AGENTS.md and roles/qa-reviewer.md. Inspect the two review rounds and wait for Coordinator file updates." --wait --timeout 300000

echo "ScholarSprint is ready in Herdr. Talk only to the agent named: coordinator"
echo "Boss request: $project_dir/prompts/boss-request.md"
herdr agent list
