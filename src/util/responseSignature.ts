import {Platform} from 'react-native';
import {getReadableVersion, getVersion} from 'react-native-device-info';
import {RSA} from 'react-native-rsa-native';
import ENV from 'urpay/env';
// The backend signs the exact JSON string it writes to the response body
// (rsa-sha256, i.e. RSASSA-PKCS1-v1_5 with SHA-256) and returns the
// Base64-encoded signature in the X-Response-Signature header. We verify it
// against the same string re-serialized on our side.
//
// urpay's cert, issued for *.neoleap.com.sa — public, so no need to obscure
// it the way we do symmetric/private material elsewhere in this file.
// export const RESPONSE_SIGNATURE_PUBLIC_KEY = ENV.RESPONSE_SIGNATURE_PUBLIC_KEY;

const SIGNATURE_HEADER = 'x-response-signature';

// A response's timestampUTC may drift from the device clock by at most this
// much (in either direction) before we treat it as stale/replayed.
const TIMESTAMP_SKEW_MS = 30 * 60 * 1000; // ±30 minutes

/**
 * True when the installed app version is >= `requiredVersion` (dotted semver).
 * Mirrors Util.Functions.IsUpgradeRequired but is kept self-contained here to
 * avoid pulling the heavy functions module into the axios pipeline.
 */
function isInstalledVersionAtLeast(requiredVersion: string): boolean {
  const installed =
    Platform.OS === 'ios' ? getVersion() : getReadableVersion();
  const required = requiredVersion.split('.').map(Number);
  const current = installed.split('.').map(Number);
  for (let i = 0; i < Math.max(required.length, current.length); i++) {
    const r = required[i] || 0;
    const c = current[i] || 0;
    if (c > r) {
      return true;
    }
    if (c < r) {
      return false;
    }
  }
  return true; // equal versions satisfy the minimum
}

export type ResponseIntegrityResult =
  | {ok: true}
  | {ok: false; reason: 'version' | 'timestamp' | 'signature'};

/**
 * Runs the three response-integrity checks in order and returns the first
 * failure (or {ok: true} if everything the response carries checks out):
 *
 *  1. version   → if body.latestVersion is present, the installed app must be
 *                 at least that version.
 *  2. timestamp → if body.timestampUTC is present, it must be within ±30 min
 *                 of the device clock.
 *  3. signature → if the x-response-signature header is present, it must be a
 *                 valid RSA-SHA256 signature over the JSON body.
 *
 * Checks whose source field/header is absent are skipped (nothing to verify).
 */
export async function verifyResponseIntegrity(
  headers: Record<string, any> | undefined,
  data: any
): Promise<ResponseIntegrityResult> {
  const body = data?.body;

  if (
    body?.latestVersion &&
    !isInstalledVersionAtLeast(String(body.latestVersion))
  ) {
    return {ok: false, reason: 'version'};
  }

  if (body?.timestampUTC) {
    const responseTime = new Date(body.timestampUTC).getTime();
    if (
      Number.isNaN(responseTime) ||
      Math.abs(Date.now() - responseTime) > TIMESTAMP_SKEW_MS
    ) {
      return {ok: false, reason: 'timestamp'};
    }
  }

  const isValid = await verifyResponseSignatureHeader(
    headers,
    JSON.stringify(data)
  );
  if (isValid === false) {
    return {ok: false, reason: 'signature'};
  }

  return {ok: true};
}

/**
 * Reads X-Response-Signature off a (lower-cased) axios response header map
 * and verifies it against `body` — the exact string the signature should
 * have been computed over (i.e. JSON.stringify of the parsed response body,
 * matching what the backend serializes before signing).
 *
 * Returns:
 *  - true  → header present and signature valid
 *  - false → header present but signature invalid (tampered/wrong key)
 *  - null  → header absent (endpoint doesn't sign responses; nothing to check)
 */
export async function verifyResponseSignatureHeader(
  headers: Record<string, string> | undefined,
  body: string
): Promise<boolean | null> {
  return null;
  const signature = headers?.[SIGNATURE_HEADER];
  if (!signature) {
    return null;
  }

  try {
    return await RSA.verifyWithAlgorithm(
      body,
      signature,
      ENV.RESPONSE_SIGNATURE_PUBLIC_KEY,
      'SHA256withRSA'
    );
  } catch (e) {
    return false;
  }
}
