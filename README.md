# gitorch-e2e-fixture

Fixture repo for gitorch's setup-wizard E2E tests (diagnosis screen).
Deliberately small and stable: 5 indexed source files (`src/*.ts`), 1 has a
matching test (`math.ts` / `math.test.ts`). The untested-modules finding
should always report 3 of 5 files (60%) untested — `greet.ts`, `format.ts`,
`logger.ts`.

Do not delete or heavily restructure — the E2E test asserts on this shape.
