import {parseDeepLink} from 'urpay/utils/FUNC/parseURL';
import {KEYCLOAK_HOST} from './constants';

// Accepts a bare host or a full URL ("https://host/") and returns just the
// host. A KEYCLOAK_HOST configured with its scheme would otherwise build
// "https://https://host//realms/..." — a URL whose host parses as "https", which
// the bridge then treats as "left Keycloak" and opens in the external browser.
export const normalizeHost = (value = ''): string =>
  (value.trim().replace(/^[a-z][a-z0-9+.-]*:\/\//i, '').split(/[/?#]/)[0] || '')
    .split(':')[0]
    .toLowerCase();

export const getKeycloakHost = (): string =>
  normalizeHost(KEYCLOAK_HOST);

export const safeDecode = (value = ''): string => {
  try {
    return decodeURIComponent(value);
  } catch (e) {
    return value;
  }
};

export const isConsentReturnDeeplink = (url = ''): boolean => {
  // Keycloak sends `callback` with an unencoded "?", and parseDeepLink splits on
  // every "?" (dropping `state`): encode them all, then restore the first one.
  const {searchParams} = parseDeepLink(
    url.replace(/\?/g, '%3F').replace('%3F', '?')
  );
  return Boolean(
    searchParams.get('intent_id') &&
      searchParams.get('callback') &&
      searchParams.get('state')
  );
};

export const buildAuthorizeUrl = ({
  clientId,
  requestUri,
}: {
  clientId: string;
  requestUri: string;
}): string =>
  `https://${getKeycloakHost()}/realms/pasp/protocol/openid-connect/auth` +
  `?client_id=${encodeURIComponent(clientId)}` +
  `&request_uri=${requestUri}`;

export const buildCallbackUrl = (callback: string, state: string): string => {
  const decodedCallback = safeDecode(callback);
  if (!decodedCallback) {
    return '';
  }
  const separator = decodedCallback.includes('?') ? '&' : '?';
  return `${decodedCallback}${separator}state=${encodeURIComponent(state || '')}`;
};

export const isLeftKeycloakUrl = (
  url = '',
  keycloakHost = getKeycloakHost()
): boolean => {
  if (!url || isConsentReturnDeeplink(url)) {
    return false;
  }

  const lowerUrl = url.toLowerCase();
  if (lowerUrl.startsWith('http://') || lowerUrl.startsWith('https://')) {
    return normalizeHost(url) !== normalizeHost(keycloakHost);
  }

  return true;
};

export const AUTH_SERVER_GENERIC_ERROR_MESSAGE =
  "Authentication couldn't be completed. Please try again using the provider app";
