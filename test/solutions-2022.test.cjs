const assert = require('node:assert/strict');
const { test } = require('node:test');
const calories = require('../2022/day_01/index.js');
const game = require('../2022/day_02/index.js');
const cpu = require('../2022/day_10/index.js');

test('2022 Day 1 ranks groups and includes the final group', () => {
  assert.deepEqual(calories.solve('1\r\n2\r\n\r\n7\r\n\r\n4\n'), [7, 14]);
  assert.throws(() => calories.solve('not a number'), /calorie count/);
});

test('2022 Day 2 scores a win, a loss, and a draw', () => {
  assert.equal(game.solve('C X\nA Z\nB Y\n'), (6 + 1) + (0 + 3) + (3 + 2));
  assert.throws(() => game.solve('A Q'), /valid moves/);
});

test('2022 Day 10 updates the register after both addx cycles', () => {
  assert.deepEqual(cpu.solve('noop\naddx 2\nnoop\n', [2, 3, 4], 2), {
    signal: 17,
    display: '##\n#.',
  });
  assert.throws(() => cpu.solve('addx invalid'), /Invalid CPU instruction/);
});
