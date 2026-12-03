const { readFileSync } = require('node:fs');

function solve(input) {
  const totals = input.trim().split(/\r?\n\s*\r?\n/).map((group) =>
    group.split(/\r?\n/).reduce((sum, line) => {
      if (!/^\d+$/.test(line.trim())) throw new Error('Expected a calorie count');
      return sum + Number(line);
    }, 0),
  );
  totals.sort((a, b) => b - a);
  return [totals[0], totals.slice(0, 3).reduce((sum, value) => sum + value, 0)];
}

if (require.main === module) {
  console.log(solve(readFileSync(process.argv[2] ?? 'input.txt', 'utf8')).join('\n'));
}
module.exports = { solve };
