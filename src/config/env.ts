export const ENV = {
  clerkPublishableKey: import.meta.env.VITE_CLERK_PUBLISHABLE_KEY ?? '',
  apiBaseUrl:
    import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8100/api/v1',
  socketUrl: import.meta.env.VITE_SOCKET_URL ?? 'http://127.0.0.1:8100',
  requestTimeoutMs: 45_000,
  /**
   * Off until a payment gateway is live: customers book without paying and see no payment
   * controls. Turning it on brings back the Pay buttons and booking amounts everywhere.
   */
  paymentsEnabled: import.meta.env.VITE_PAYMENTS_ENABLED === 'true',
} as const;
