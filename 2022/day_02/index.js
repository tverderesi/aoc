const { readFileSync } = require('node:fs');

function solve(input) {
  return input.trim().split(/\r?\n/).reduce((total, line) => {
    const match = /^([ABC])\s+([XYZ])$/.exec(line.trim());
    if (!match) throw new Error('Expected two valid moves');
    const opponent = 'ABC'.indexOf(match[1]);
    const player = 'XYZ'.indexOf(match[2]);
    const result = (player - opponent + 3) % 3;
    return total + player + 1 + [3, 6, 0][result];
  }, 0);
}

if (require.main === module) {
  console.log(solve(readFileSync(process.argv[2] ?? 'input.txt', 'utf8')));
}
module.exports = { solve };
