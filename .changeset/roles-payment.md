---
"@adasouls/sdk": minor
---

`rolesPayment(payment, { rolesModifier, roleKey })`: the transaction for an agent whose signer has a Zodiac Roles role on its owner's Safe. The agent sends it with its own key, the Safe pays, and the chain refuses anything outside the role (ADA-97, pay only). `erc20Transfer` is unchanged for agents that pay from a plain wallet.
