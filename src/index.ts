import { AdaSoulsClient, type AdaSoulsClientOptions } from "./client.js";
import { Agent } from "./agent.js";

export { AdaSoulsClient } from "./client.js";
export { Agent } from "./agent.js";
export { EconomicActionHandle } from "./economic-action-handle.js";
export {
  AuthorizationTooOldError,
  GuardedWallet,
  GuardedWalletMismatchError,
  PaymentInDoubtError,
  PaymentNotReportedError,
  PaymentNotSentError,
  erc20Transfer,
  rolesPayment,
} from "./guarded-wallet.js";
export type { Erc20TransferCall, RolesGuard, RolesPaymentCall, FindPayment, GuardedWalletOptions, Paid, PayInput, SendPayment } from "./guarded-wallet.js";
export { FilePaymentStore, MemoryPaymentStore } from "./payment-store.js";
export type { PaymentRecord, PaymentStore } from "./payment-store.js";
export * from "./errors.js";
export * from "./types.js";

/**
 * `const adasouls = new AdaSouls({ apiKey })`, per 06-api-contracts.md.
 * Everything else hangs off `.agent(agentId)`.
 */
export class AdaSouls {
  private readonly client: AdaSoulsClient;

  constructor(options: AdaSoulsClientOptions) {
    this.client = new AdaSoulsClient(options);
  }

  agent(agentId: string): Agent {
    return new Agent(this.client, agentId);
  }
}
