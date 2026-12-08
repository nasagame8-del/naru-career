/** Restrict the one-time editorial preview to the already approved existing articles. */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const [base, head] = process.argv.slice(2);
const checkSha = value => /^[a-f0-9]{40}$/.test(value ?? '');
assert(checkSha(base) && checkSha(head), 'Expected exact commit IDs');
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' });
const prior = '206609d1572c53a1a54281549032134aaafd6d77';
const approved = '9cad9b387d7e5b6303d2d0fd0d3ba70545768ce8';
const corrections = '8d14c8ee4cde4a779deeae20d3445a0549758597';
const listing = (a, b) => git('diff', '--name-only', a, b).trim().split('\n').filter(Boolean);
const pattern = /^content\/articles\/([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/;
const changed = listing(base, head);
const allow = new Set(listing(prior, approved).filter(p => pattern.test(p)));
const articles = changed.filter(p => pattern.test(p));
assert(articles.length >= 1 && articles.length <= 10, 'One to ten published articles per rollout');
const permitted = new Set([
  'data/article-body-emphasis.json',
  '.github/workflows/article-factory-validation.yml',
  '.github/workflows/cloudflare-article-preview.yml',
  'scripts/editorial-rewrite-cohort.mjs',
  'scripts/editorial-rewrite-preview.py',
  ...articles,
]);
assert(changed.every(p => permitted.has(p)), 'Content rollout includes unrelated changes');
const slugs = articles.map(p => p.match(pattern)[1]);
const json = (ref) => JSON.parse(git('show', ref + ':data/article-body-emphasis.json'));
const before = json(base), after = json(head), target = json(corrections);
for (const [i, p] of articles.entries()) {
  assert(allow.has(p), 'Not among approved 77: ' + p);
  const beforeBlob = git('show', base + ':' + p);
  const afterBlob = git('show', head + ':' + p);
  const reference = ['backdoor-economy', 'second-new-grad-retirement-pay'].includes(slugs[i]) ? corrections : approved;
  assert.notEqual(beforeBlob, afterBlob, 'The same article should not be released twice: ' + p);
  assert.equal(afterBlob, git('show', reference + ':' + p), 'Body outside approved editorial scope: ' + p);
  assert.equal(fs.readFileSync(p, 'utf8'), afterBlob, 'Unexpected checked out article: ' + p);
}
for (const key of new Set([...Object.keys(before), ...Object.keys(after), ...slugs])) {
  assert.deepEqual(after[key], slugs.includes(key) ? target[key] : before[key], 'Unexpected emphasis: ' + key);
}
process.stdout.write(slugs.join(' '));
