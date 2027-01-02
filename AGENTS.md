# Advent of Code solutions agent guide

- Organize solutions and puzzle references by year. Preserve independent historical language and dependency choices; do not add a single application framework across these folders.
- Run `node --test` on Node 24 as in [.github/workflows/ci.yml](.github/workflows/ci.yml). Use the year-specific README for runtime commands and inputs. Keep tests independent of private puzzle input, access tokens and external services.
- Add small examples that prove correctness without pasting puzzle text or credentials. Keep changes scoped to the solution or tests being improved; do not refactor all years as a side effect.

- Use the [PStack verification contract](README.md#verification-contract-pstack) when modifying a solution. Identify the affected day, its input and output contract, synthetic evidence, and any untested historical paths. Never substitute one successful day for coverage of every year.
