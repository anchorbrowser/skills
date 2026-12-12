#!/usr/bin/env node
// Checks every top-level skill folder: frontmatter, size, links, evals, and the skills.sh.json groups.
// Node 20+, no dependencies. Exits 1 on any error.

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const MAX_DESCRIPTION = 1024;
const MAX_LINES = 150;

const errors = [];
const fail = (where, message) => errors.push(`${where}: ${message}`);

const skills = readdirSync(ROOT).filter(
  (entry) => !entry.startsWith('.') && statSync(join(ROOT, entry)).isDirectory() && existsSync(join(ROOT, entry, 'SKILL.md')),
);

function frontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return null;
  const fields = {};
  for (const line of match[1].split('\n')) {
    const pair = line.match(/^([a-z_-]+):\s*(.*)$/);
    if (pair) fields[pair[1]] = pair[2].replace(/^["']|["']$/g, '');
  }
  return fields;
}

function markdownFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return markdownFiles(path);
    return entry.name.endsWith('.md') ? [path] : [];
  });
}

for (const skill of skills) {
  const path = join(ROOT, skill, 'SKILL.md');
  const text = readFileSync(path, 'utf8');
  const meta = frontmatter(text);
  if (!meta) {
    fail(skill, 'SKILL.md has no frontmatter');
    continue;
  }
  if (meta.name !== skill) fail(skill, `name "${meta.name}" does not match the folder`);
  if (!meta.description) fail(skill, 'description is missing');
  else if (meta.description.length > MAX_DESCRIPTION) fail(skill, `description is over ${MAX_DESCRIPTION} characters`);
  const lines = text.split('\n').length;
  if (lines > MAX_LINES) fail(skill, `SKILL.md is ${lines} lines; keep it under ${MAX_LINES} and move detail to references/`);

  for (const file of markdownFiles(join(ROOT, skill))) {
    const body = readFileSync(file, 'utf8');
    for (const [, target] of body.matchAll(/\]\(([^)#\s]+\.md)\)/g)) {
      if (!/^https?:/.test(target) && !existsSync(resolve(dirname(file), target))) {
        fail(file.slice(ROOT.length + 1), `broken link to ${target}`);
      }
    }
  }

  const evalsPath = join(ROOT, skill, 'evals', 'evals.json');
  if (existsSync(evalsPath)) {
    try {
      const evals = JSON.parse(readFileSync(evalsPath, 'utf8'));
      if (evals.skill_name !== skill) fail(skill, `evals skill_name "${evals.skill_name}" does not match`);
      if (!Array.isArray(evals.evals) || evals.evals.length < 3) fail(skill, 'evals.json needs at least 3 evals');
      for (const item of evals.evals ?? []) {
        if (!item.prompt || !item.expected_output || !item.assertions?.length) fail(skill, `eval ${item.id} needs prompt, expected_output and assertions`);
      }
    } catch (error) {
      fail(skill, `evals.json is not valid JSON: ${error.message}`);
    }
  }
}

const grouped = JSON.parse(readFileSync(join(ROOT, 'skills.sh.json'), 'utf8')).groupings.flatMap((group) => group.skills);
for (const skill of skills) if (!grouped.includes(skill)) fail('skills.sh.json', `${skill} is not in any group`);
for (const name of grouped) if (!skills.includes(name)) fail('skills.sh.json', `${name} has no folder`);

const readme = readFileSync(join(ROOT, 'README.md'), 'utf8');
for (const skill of skills) if (!readme.includes(`(${skill}/SKILL.md)`)) fail('README.md', `${skill} is not in the skills table`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`${skills.length} skills valid: ${skills.join(', ')}`);
