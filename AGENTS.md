# Working in this repository

- Money is formatted only by `formatPrice` in `pricing/src/money.js`. Code outside `pricing` passes amounts in cents to it and never builds a price string itself.
- Tests use Node's own test runner (`node:test`) with `node:assert/strict`. Each part keeps its tests in its own `test/` folder.
- Run a part's commands in its own folder (`README.md`).
