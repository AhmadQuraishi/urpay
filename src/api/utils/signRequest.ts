import {sha256} from 'react-native-sha256';
// --- Helper functions ---
async function sha256Hex(data) {
  const output = await sha256(`${data}`);
  return output;
}

// --- Main signing function ---
export async function signRequest({
  method,
  path,
  body /*, secret*/,
  requestHeader,
}) {
  try {
    const timestamp = new Date().toISOString();
    const bodyStringify = body ? JSON.stringify(body) : '';
    const bodyHash = await sha256Hex(bodyStringify);
    const selectedHeaders = [
      'x-device-id',
      'x-device-name',
      'x-device-platform',
      'x-session-language',
      'x-app-version',
      'x-security-token',
      'x-session-id',
      'x-latitude',
      'x-longitude',
      'x-principle-id',
      'x-device-token',
    ];

    let selectedFromRequestHeaders = {};
    Object.keys(requestHeader)
      .sort()
      .map((key) => {
        if (selectedHeaders.includes(key.toLowerCase())) {
          selectedFromRequestHeaders[key.toLowerCase()] =
            '' + requestHeader[key] + '';
        }
      });
    const selectedFromRequestHeadersString = JSON.stringify(
      selectedFromRequestHeaders
    );
    const requestHeaderHash = await sha256Hex(selectedFromRequestHeadersString);
    const canonical = [
      `body_sha256:${bodyHash}`,
      `headers_sha256:${requestHeaderHash}`,
      method.toUpperCase(),
      path,
      `timestamp:${timestamp}`,
    ].join('\n');

    // Create HMAC signature
    const signature = await sha256Hex(canonical);
    // Headers to send with the request
    const headers = {
      ...requestHeader,
      'X-Timestamp': timestamp,
      'X-Signature': signature,
    };

    return {headers, canonical, signature};
  } catch (error) {}

  return {headers: requestHeader};
}
