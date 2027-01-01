// under development
// this file is not used in after the global wallet feature is implemented in backend

/**
 * Global Wallet Utilities
 *
 * Utilities for checking if a country supports global wallet transfers
 */

import remoteConfigUtil from 'urpay/utils/remoteConfig';

let cachedWalletCountries: Set<string> | null = null;
let cachedDefaultMtoByCountry: Map<string, string> | null = null;
let cachePromise: Promise<void> | null = null;

/**
 * Ensure global wallet configuration cache is loaded.
 * Uses caching to avoid repeated API calls
 */
async function ensureGlobalWalletCache(): Promise<void> {
  // Return if cache already available
  if (cachedWalletCountries && cachedDefaultMtoByCountry) {
    return;
  }

  // Return existing promise if fetch is in progress
  if (cachePromise) {
    await cachePromise;
    return;
  }

  // Fetch wallet configurations
  cachePromise = (async () => {
    try {
      // Supports either direct array payload or wrapped object parsed by remote config utility.
      const wallets = (remoteConfigUtil.getGlobalWalletsConfig() as any[]) || [];

      // Extract unique country codes + a default MTO per country
      const countries = new Set<string>();
      const defaultMtoByCountry = new Map<string, string>();

      wallets.forEach((wallet: any) => {
        const countryIso3Code = wallet?.countryIso3Code as string | undefined;
        // Backward-safe: payload field name may differ by source.
        const mtoCode =
          (wallet?.mtoCode as string | undefined) ||
          (wallet?.mtoType as string | undefined);
        if (countryIso3Code) {
          countries.add(countryIso3Code);
          if (mtoCode && !defaultMtoByCountry.has(countryIso3Code)) {
            defaultMtoByCountry.set(countryIso3Code, mtoCode);
          }
        }
      });

      cachedWalletCountries = countries;
      cachedDefaultMtoByCountry = defaultMtoByCountry;
    } catch (e) {
      // On error, return empty set
      cachedWalletCountries = new Set();
      cachedDefaultMtoByCountry = new Map();
    } finally {
      cachePromise = null;
    }
  })();

  await cachePromise;
}

/**
 * Check if a country code supports global wallets
 * @param countryCode - Country code (ISO3 or mapped code)
 * @returns Promise<boolean> - True if country supports global wallets
 */
export async function hasGlobalWalletSupport(
  countryCode: string | undefined
): Promise<boolean> {
  if (!countryCode) {
    return false;
  }

  await ensureGlobalWalletCache();

  // Check both ISO3 code and mapped code (countryCode might be either)
  return cachedWalletCountries?.has(countryCode) === true;
}

/**
 * Synchronous check using cached data (returns false if cache not ready)
 * Use this when you need a quick check and can accept false negatives
 * @param countryCode - Country code (ISO3 or mapped code)
 * @returns boolean - True if country supports global wallets (or undefined if cache not ready)
 */
export function hasGlobalWalletSupportSync(
  countryCode: string | undefined
): boolean | undefined {
  if (!countryCode || !cachedWalletCountries) {
    return undefined;
  }

  return cachedWalletCountries.has(countryCode);
}

/**
 * Get default global wallet MTO code for a country (async)
 * @param countryCode - ISO3 country code
 */
export async function getGlobalWalletDefaultMtoCode(
  countryCode: string | undefined
): Promise<string | undefined> {
  if (!countryCode) return undefined;
  await ensureGlobalWalletCache();
  return cachedDefaultMtoByCountry?.get(countryCode);
}

/**
 * Get default global wallet MTO code for a country (sync; returns undefined if cache not ready)
 * @param countryCode - ISO3 country code
 */
export function getGlobalWalletDefaultMtoCodeSync(
  countryCode: string | undefined
): string | undefined {
  if (!countryCode || !cachedDefaultMtoByCountry) return undefined;
  return cachedDefaultMtoByCountry.get(countryCode);
}

/**
 * Clear the cache (useful for testing or when wallet configurations might have changed)
 */
export function clearGlobalWalletCache(): void {
  cachedWalletCountries = null;
  cachedDefaultMtoByCountry = null;
  cachePromise = null;
}
