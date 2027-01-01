/**
 * URL parsing utilities for API requests
 */

export interface IParsedUrl {
  baseUrl: string;
  params: Record<string, string>;
}

/**
 * Parse request URL and extract base URL and query parameters
 *
 * Handles:
 * - Protocol removal (https://, http://)
 * - Domain removal
 * - Query parameter extraction and decoding
 *
 * @param url - Full URL or relative URL with optional query params
 * @returns Object with baseUrl (path without params) and params object
 *
 * @example
 * parseRequestUrl('https://api.example.com/v1/banks?country=EG&currency=EGP')
 * // Returns: { baseUrl: 'v1/banks', params: { country: 'EG', currency: 'EGP' } }
 */
export const parseRequestUrl = (url?: string | null): IParsedUrl => {
  if (!url) {
    return {
      baseUrl: '',
      params: {},
    };
  }

  let cleanUrl = url;

  // Remove protocol and domain if present
  if (cleanUrl.includes('://')) {
    const parts = cleanUrl.split('://');
    cleanUrl = parts[1].split('/').slice(1).join('/');
  }

  // Extract query params
  const [pathWithoutParams, queryString] = cleanUrl.split('?');
  const baseUrl = pathWithoutParams.replace(/^\/+|\/+$/g, '');

  const params: Record<string, string> = {};
  if (queryString) {
    queryString.split('&').forEach((param) => {
      const [key, value] = param.split('=');
      if (key) {
        params[decodeURIComponent(key)] = decodeURIComponent(value || '');
      }
    });
  }

  return {baseUrl, params};
};
