# Hard Hat Blockchain

A small Solidity learning project built with Hardhat. It contains an ETH deposit
contract and an ERC-20 token implementation using OpenZeppelin Contracts.

## Contracts

### `Coffre`

Allows an address to deposit ETH and withdraw its recorded balance. The
`soldes(address)` public mapping exposes each address's recorded balance.

### `MonJeton`

An ERC-20 token named **TekUp Token** (`TKP`). The constructor accepts the
initial supply in whole tokens and mints it to the deployer.

## Requirements

- Node.js and npm

## Getting started

Install the project dependencies:

```bash
npm install
```

Run the test suite:

```bash
npm test
```

The test files are in the `test/` directory. Hardhat compiles the contracts
using Solidity `0.8.28` and runs the tests on its local development network.

## Project structure

```text
contracts/     Solidity contracts
test/          Hardhat tests
hardhat.config.js
package.json
```

## Disclaimer

This project is for learning and development. The contracts have not been
independently audited and should not be used to hold real funds or assets.
