const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { mkdtempSync, writeFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');

function withInput(input, run) {
  const cwd = mkdtempSync(join(tmpdir(), 'aoc-cli-'));
  try {
    const path = join(cwd, 'fixture.txt');
    writeFileSync(path, input);
    return run(path,cwd);
  } finally {
    rmSync(cwd,{recursive:true,force:true});
  }
}
function cli(day, path, cwd) {
  return spawnSync(process.execPath,[join(__dirname,'..','2022',day,'index.js'),path],{cwd,encoding:'utf8'});
}
for(const [day,input,answer] of [
  ['day_01','2\n3\n\n8\n\n1','8\n14'],
  ['day_02','A X\nB Z\nC Y','15'],
  ['day_10','noop\naddx 2\nnoop','0\n####'],
]) {
  test('2022 '+day+' executes through its CLI with a synthetic local input',()=>{
    withInput(input,(path,cwd)=>{
      const result=cli(day,path,cwd);
      assert.equal(result.status,0,result.stderr);
      assert.equal(result.stdout.trim(),answer);
      assert.equal(result.stderr,'');
    });
  });
}
test('2022 invalid or missing input fails without printing an answer',()=>{
  withInput('not a number',(path,cwd)=>{
    const invalid=cli('day_01',path,cwd);
    assert.notEqual(invalid.status,0);
    assert.match(invalid.stderr,/Expected a calorie count/);
    assert.equal(invalid.stdout,'');
    const missing=cli('day_02',join(cwd,'missing.txt'),cwd);
    assert.notEqual(missing.status,0);
    assert.match(missing.stderr,/ENOENT/);
    assert.equal(missing.stdout,'');
  });
});
