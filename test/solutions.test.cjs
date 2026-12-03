const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { basename, join } = require('node:path');
const { test } = require('node:test');

const sample = '3   4\n4   3\n2   5\n1   3\n3   9\n3   3';
for (const [file, answer] of [['part_one.js', '11'], ['part_two.js', '31']]) {
  test(`2024 Day 1 ${file} matches the published example`, () => {
    const cwd = mkdtempSync(join(tmpdir(), 'aoc-example-'));
    try {
      const script = join(__dirname, '..', '2024', 'day_01', file);
      writeFileSync(join(cwd, 'input.txt'), sample);
      writeFileSync(join(cwd, basename(file)), readFileSync(script));
      assert.equal(execFileSync(process.execPath, [file], { cwd, encoding: 'utf8' }).trim(), answer);
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });
}
