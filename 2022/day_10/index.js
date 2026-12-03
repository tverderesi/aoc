const { readFileSync } = require('node:fs');

function solve(input, checkpoints = [20, 60, 100, 140, 180, 220], width = 40) {
  const samples = new Set(checkpoints);
  const pixels = [];
  let cycle = 0;
  let x = 1;
  let signal = 0;

  function tick() {
    const column = cycle % width;
    pixels.push(Math.abs(column - x) <= 1 ? '#' : '.');
    cycle++;
    if (samples.has(cycle)) signal += cycle * x;
  }

  for (const raw of input.trim().split(/\r?\n/)) {
    const instruction = raw.trim();
    if (instruction === 'noop') {
      tick();
      continue;
    }
    const match = /^addx\s+(-?\d+)$/.exec(instruction);
    if (!match) throw new Error('Invalid CPU instruction');
    tick();
    tick();
    x += Number(match[1]);
  }

  const rows = [];
  for (let offset = 0; offset < pixels.length; offset += width) {
    rows.push(pixels.slice(offset, offset + width).join(''));
  }
  return { signal, display: rows.join('\n') };
}

if (require.main === module) {
  const { signal, display } = solve(readFileSync(process.argv[2] ?? 'input.txt', 'utf8'));
  console.log(signal);
  console.log(display);
}
module.exports = { solve };
