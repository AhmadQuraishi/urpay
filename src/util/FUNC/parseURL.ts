/**
 * SearchParams class that mimics URLSearchParams API
 */
class SearchParams {
  private params: Map<string, string[]>;

  constructor(params: Record<string, string>) {
    this.params = new Map();
    Object.entries(params).forEach(([key, value]) => {
      const existing = this.params.get(key) || [];
      this.params.set(key, [...existing, value]);
    });
  }

  get(key: string): string | null {
    const values = this.params.get(key);
    return values?.[0] ?? null;
  }

  getAll(key: string): string[] {
    return this.params.get(key) || [];
  }

  has(key: string): boolean {
    return this.params.has(key);
  }

  keys(): string[] {
    return Array.from(this.params.keys());
  }
}

interface DeepLinkResult {
  protocol: string;
  hostname: string;
  searchParams: SearchParams;
}

/**
 * Parses a deep link string into components
 * @param raw - The raw deep link string (e.g., "urpay://action?param1=value1&param2=value2")
 * @returns Object with protocol, hostname, and searchParams
 * @throws Error if the input is invalid or null
 *
 * @example
 * const link = parseDeepLink('urpay://game-start?score=100&level=5');
 * console.log(link.hostname); // "game-start"
 * console.log(link.searchParams.get('score')); // "100"
 */
export const parseDeepLink = (
  raw: string | null | undefined
): DeepLinkResult => {
  if (!raw || typeof raw !== 'string') {
    console.warn('Invalid deep link input:', raw);
    return {
      protocol: '',
      hostname: '',
      searchParams: new SearchParams({}),
    };
  }

  try {
    const trimmedRaw = raw.trim();
    const [schemeAndHost, queryString] = trimmedRaw.split('?');

    if (!schemeAndHost) {
      throw new Error('Invalid deep link format: missing scheme and host');
    }

    const protocolIndex = schemeAndHost.indexOf('://');

    const protocol =
      protocolIndex !== -1
        ? schemeAndHost.substring(0, protocolIndex + 3) // "urpay://"
        : '';

    const hostname =
      protocolIndex !== -1
        ? schemeAndHost.substring(protocolIndex + 3)
        : schemeAndHost;

    if (!hostname) {
      throw new Error('Invalid deep link format: missing hostname');
    }

    const params: Record<string, string> = {};

    if (queryString) {
      queryString.split('&').forEach((pair) => {
        if (!pair) return; // Skip empty pairs

        const [key, value] = pair.split('=');

        if (!key) return; // Skip if no key

        try {
          params[key] = decodeURIComponent(value ?? '');
        } catch (error) {
          console.warn(`Failed to decode parameter: ${key}=${value}`, error);
          params[key] = value ?? '';
        }
      });
    }

    return {
      protocol,
      hostname,
      searchParams: new SearchParams(params),
    };
  } catch (error) {
    console.error('Error parsing deep link:', error, raw);
    return {
      protocol: '',
      hostname: '',
      searchParams: new SearchParams({}),
    };
  }
};
