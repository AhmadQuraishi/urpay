import AppContext from 'urpay/utils/AppContext';

// Long, distinctive name since AppContext's key-value store is flat/shared
// across unrelated features.
const LAST_USED_CACHE_KEY = 'API_CACHE_DATA_LAST_USED_KEY';

const getCacheKey = (nameSpace: string, req: unknown): string =>
  `${nameSpace}_${JSON.stringify(req)}`;

export function getCacheData<T = any>(
  nameSpace: string,
  req: unknown
): T | undefined {
  const key = getCacheKey(nameSpace, req);
  const cached = AppContext.get(key, true);
  // Update the pointer on a hit too, or a later removeLastKeyCache() could
  // delete an unrelated entry written after this lookup.
  AppContext.put(LAST_USED_CACHE_KEY, key, true);
  return cached ?? undefined;
}

export function putCacheData<T = any>(
  nameSpace: string,
  req: unknown,
  data: T
): void {
  const key = getCacheKey(nameSpace, req);
  AppContext.put(key, data, true);
  AppContext.put(LAST_USED_CACHE_KEY, key, true);
}

// Deletes only the single most-recently used cache entry (read or written).
// Safe to call when nothing is pointed to, and safe to call twice in a row.
export function removeLastKeyCache(): void {
  const lastKey = AppContext.get(LAST_USED_CACHE_KEY, true);
  if (lastKey) {
    AppContext.delete(lastKey, true);
    AppContext.delete(LAST_USED_CACHE_KEY, true);
  }
}
