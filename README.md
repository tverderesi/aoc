# Advent of Code solutions

My solutions, organized by year: [2015](2015/), [2016](2016/), [2022](2022/), and [2024](2024/).

The 2022 solutions were consolidated from my earlier repository. See [the 2022 guide](2022/README.md) for commands and puzzle links. Run the smoke tests with `node --test`.

## Verification contract (PStack)

Follow the shared [verification PStack guide](https://github.com/tverderesi/arch_docs/blob/main/verification-pstack.md)
proportionately: these are standalone puzzle solutions, not a web application.
Preserve historical year/day interfaces and dependency choices.

| Entry point | Owner | Invariant / observable outcome |
| --- | --- | --- |
| 2022 day CLI and exported `solve` | Individual day parser and solver | Read the caller's local input path; report the answer(s) in the documented order; reject invalid instructions or numbers |
| 2024 Day 1 CLI | Individual part script | Read `input.txt` in its intended working directory; produce the expected answer without mutating the input |
| Regression fixtures | Test runner and isolated temporary directories | Use deterministic small inputs; no real puzzle account, network access, tokens or private input; clean up fixtures |
| Historical entries | Each year/day directory | Keep existing entry points and logic scoped; do not imply full verification of every solution |

Run Node 24 (the [CI workflow](.github/workflows/ci.yml) uses the same version):

```sh
node --test
```

The smoke suite checks both 2024 Day 1 scripts, the 2022 Day 1/2/10 solver contracts,
their CLI output on local synthetic files, and explicit invalid/missing input
failure paths. No build, hosted deployment or UI is needed. Add a focused
solver and CLI fixture when changing a different solution; history outside this
suite is not automatically verified. Record the exact PR head, Node version,
test results and any untested day in the PR; merge normally only after CI passes.
