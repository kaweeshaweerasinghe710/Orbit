/** External service endpoints and API-wide constants. */
export const API_CONFIG = {
  /** Spaceflight News API v4 — public, no key required. */
  spaceflightBaseUrl: 'https://api.spaceflightnewsapi.net/v4/',
  /** DummyJSON — used for authentication only. */
  dummyJsonBaseUrl: 'https://dummyjson.com/',
  /** Items requested per page for infinite scroll. */
  pageSize: 10,
  requestTimeoutMs: 15000,
} as const;
