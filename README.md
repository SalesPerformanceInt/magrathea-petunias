# The plant shop's order code, in two parts

Made up for the factory's test runs: no real product's code, no customer data.

- `pricing/`: prices and money. Runs on the Node the CI image has (24).
- `checkout/`: an order's summary, built on `pricing`, which it imports as source. It pins Node 20.9.0 (`.nvmrc`), and `npm ci` refuses any other version.

Each part installs, builds and tests on its own, in its own folder:

| Part | Install | Build | Tests |
|---|---|---|---|
| `pricing` | `npm ci` | none | `npm test` |
| `checkout` | `npm ci` | `npm run build` | `npm test` |

A change to `pricing` runs both parts' checks, since `checkout` builds on it.

Every order is shown in its own currency (`order.currency`: `USD` or `EUR`).
