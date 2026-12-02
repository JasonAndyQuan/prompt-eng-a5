import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = (path) => readFileSync(resolve(root, path), 'utf8');

test('all five distinct roles exist', () => {
  const files = [
    'roles/coordinator.md',
    'roles/curriculum-analyst.md',
    'roles/lesson-designer.md',
    'roles/assessment-builder.md',
    'roles/qa-reviewer.md'
  ];
  for (const file of files) assert.ok(existsSync(resolve(root, file)), file);
});

test('task assignments use at least two AI tools', () => {
  const taskFiles = [
    'tasks/TASK-100-coordinator.md',
    'tasks/TASK-101-curriculum.md',
    'tasks/TASK-102-lesson.md',
    'tasks/TASK-103-assessment.md',
    'tasks/TASK-104-qa-review.md'
  ];
  const tools = new Set(taskFiles.map((file) => read(file).match(/^tool: (.+)$/m)?.[1]));
  tools.delete(undefined);
  assert.deepEqual([...tools].sort(), ['codex', 'gemini']);
});

test('the review loop fails first and passes after revision', () => {
  assert.match(read('outputs/review/qa-review-round-1.md'), /Verdict: FAIL/);
  assert.match(read('outputs/review/qa-review-round-2.md'), /Verdict: PASS/);
  assert.ok(existsSync(resolve(root, 'tasks/archive/TASK-201-lesson-revision.md')));
  assert.ok(existsSync(resolve(root, 'tasks/archive/TASK-202-assessment-revision.md')));
});

test('final lesson meets count and timing constraints', () => {
  const lesson = read('outputs/team/final/lesson.md');
  assert.equal((lesson.match(/^## Worked Example /gm) ?? []).length, 2);
  const durations = [...lesson.matchAll(/^\| \d+[–-]\d+ \| (\d+) \|/gm)].map((match) => Number(match[1]));
  assert.equal(durations.reduce((sum, value) => sum + value, 0), 60);
});

test('final assessment corrects the required misconception', () => {
  const mastery = read('outputs/team/final/mastery-check.md');
  assert.match(mastery, /repeated random sampling/);
  assert.match(mastery, /μ is fixed/);
  assert.doesNotMatch(mastery, /\*\*There is a 95% probability that μ/);
});

test('baseline and comparison are preserved', () => {
  assert.ok(existsSync(resolve(root, 'outputs/baseline/single-ai-result.md')));
  assert.match(read('docs/comparison.md'), /Single AI vs\. multi-agent team/);
});
