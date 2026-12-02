import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const failures = [];
const pass = (message) => console.log(`✓ ${message}`);
const fail = (message) => failures.push(message);
const read = (path) => readFileSync(join(root, path), 'utf8');

const roles = [
  'coordinator.md',
  'curriculum-analyst.md',
  'lesson-designer.md',
  'assessment-builder.md',
  'qa-reviewer.md'
];

for (const file of roles) {
  const path = `roles/${file}`;
  if (!existsSync(join(root, path))) {
    fail(`missing role: ${path}`);
    continue;
  }
  const text = read(path);
  for (const heading of ['## Job', '## Inputs', '## Outputs', '## Quality bar']) {
    if (!text.includes(heading)) fail(`${path} lacks ${heading}`);
  }
}
if (!failures.some((item) => item.includes('role'))) pass('5 role files include job, inputs, outputs, and quality bar');

const taskFiles = readdirSync(join(root, 'tasks'))
  .filter((file) => file.endsWith('.md'))
  .map((file) => `tasks/${file}`);
const assignedTools = new Set();

for (const path of taskFiles) {
  const text = read(path);
  if (!/^assigned_to: .+$/m.test(text)) fail(`${path} has no assigned_to field`);
  const tool = text.match(/^tool: (.+)$/m)?.[1];
  if (!tool) fail(`${path} has no tool field`);
  else assignedTools.add(tool);
  if (!/^status: done$/m.test(text)) fail(`${path} is not done`);
  const output = text.match(/^output: (.+)$/m)?.[1];
  if (!output || !existsSync(join(root, output))) fail(`${path} output is missing: ${output ?? 'unset'}`);
  if (!text.includes('## Work log')) fail(`${path} has no work log`);
}
if (!failures.some((item) => item.includes('tasks/'))) pass(`${taskFiles.length} active task files are owned, logged, done, and linked to outputs`);
if (assignedTools.size < 2) fail(`team uses only ${assignedTools.size} AI tool; expected at least 2`);
else pass(`team uses ${assignedTools.size} distinct AI tools: ${[...assignedTools].sort().join(', ')}`);

for (const path of [
  'tasks/archive/TASK-201-lesson-revision.md',
  'tasks/archive/TASK-202-assessment-revision.md',
  'outputs/review/qa-review-round-1.md',
  'outputs/review/qa-review-round-2.md'
]) {
  if (!existsSync(join(root, path))) fail(`missing review-loop evidence: ${path}`);
}

const round1 = read('outputs/review/qa-review-round-1.md');
const round2 = read('outputs/review/qa-review-round-2.md');
if (!round1.includes('FAIL') || (round1.match(/BLOCKER/g) ?? []).length < 2) {
  fail('round 1 does not record a failed review with substantive blockers');
}
if (!round2.includes('Verdict: PASS') || !round2.includes('Regression checks')) {
  fail('round 2 does not record a verified pass');
}
if (!failures.some((item) => item.includes('round ')) && !failures.some((item) => item.includes('review-loop'))) {
  pass('review loop preserves a failed v1, routed revisions, and a verified final pass');
}

const lesson = read('outputs/team/final/lesson.md');
const workedExamples = (lesson.match(/^## Worked Example /gm) ?? []).length;
if (workedExamples !== 2) fail(`final lesson has ${workedExamples} worked examples, expected 2`);
const durationRows = [...lesson.matchAll(/^\| \d+[–-]\d+ \| (\d+) \|/gm)].map((match) => Number(match[1]));
const totalMinutes = durationRows.reduce((sum, n) => sum + n, 0);
if (totalMinutes !== 60) fail(`final lesson totals ${totalMinutes} minutes, expected 60`);
if (workedExamples === 2 && totalMinutes === 60) pass('final lesson has exactly 2 worked examples and 60 scheduled minutes');

const mastery = read('outputs/team/final/mastery-check.md');
const questionBlock = mastery.split('## Questions')[1]?.split('## Answers')[0] ?? '';
const answerBlock = mastery.split('## Answers and explanations')[1] ?? '';
const questionCount = (questionBlock.match(/^\d+\./gm) ?? []).length;
const answerCount = (answerBlock.match(/^\d+\./gm) ?? []).length;
if (questionCount !== 6 || answerCount !== 6) {
  fail(`mastery check count is ${questionCount} questions/${answerCount} answers, expected 6/6`);
} else {
  pass('final mastery check has exactly 6 questions and 6 explanations');
}
if (!mastery.includes('repeated random sampling') || !mastery.includes('μ is fixed')) {
  fail('final mastery check lacks the required confidence-interpretation correction');
} else {
  pass('required 95% confidence misconception is explicitly corrected');
}

for (const path of [
  'outputs/baseline/single-ai-result.md',
  'docs/comparison.md',
  'evidence/handoff-log.md',
  'scripts/start-herdr-team.sh'
]) {
  if (!existsSync(join(root, path))) fail(`missing submission evidence: ${path}`);
}

if (failures.length) {
  console.error('\nWORKFLOW INVALID');
  for (const message of failures) console.error(`✗ ${message}`);
  process.exit(1);
}

console.log('\nWORKFLOW VALID');
