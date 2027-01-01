import * as React from 'react';
import {Linking, StyleSheet} from 'react-native';
import {WebView} from 'react-native-webview';
import {
  AUTH_SERVER_GENERIC_ERROR_MESSAGE,
  buildAuthorizeUrl,
  buildCallbackUrl,
  getKeycloakHost,
  isConsentReturnDeeplink,
  isLeftKeycloakUrl,
} from '../utils/openBankingConsentBridge';
import {parseDeepLink} from 'urpay/utils/FUNC/parseURL';

export type ConsentCallbackContext = {
  intentId: string;
  callback: string;
  state: string;
  requestUri?: string;
};

export type BridgeHandle = {
  returnToCallback: (callback: string, state: string) => void;
};

export type EntryParams = {
  clientId: string;
  requestUri: string;
};

type BridgeProps = {
  clientId: string;
  requestUri: string;
  // Keycloak callback to load instead of the authorize URL, when the bridge that
  // ran the authorize step was unmounted before the user approved/rejected.
  returnUrl?: string;
  onConsentContext: (ctx: ConsentCallbackContext) => void;
  onFinished: () => void;
  onError: (msg: string) => void;
};
let capturedConsentContext: ConsentCallbackContext | null = null;

export const takeCapturedConsentContext = (
  intentId?: string
): ConsentCallbackContext | null => {
  const ctx = capturedConsentContext;
  if (!ctx || !intentId || ctx.intentId !== intentId) {
    return null;
  }
  capturedConsentContext = null;
  return ctx;
};

export const HiddenAuthBridge = React.forwardRef<BridgeHandle, BridgeProps>(
  (
    {clientId, requestUri, returnUrl, onConsentContext, onFinished, onError},
    ref
  ) => {
    const webRef = React.useRef<WebView>(null);
    const handedOff = React.useRef(false);
    const consentContextCaptured = React.useRef(false);
    // Without a host the authorize URL is "https:///..."; iOS WebView then
    // treats it as a file URL and WKWebView throws, crashing the app.
    const hasKeycloakHost = !!getKeycloakHost();

    const authorizeUrl = React.useMemo(
      () => buildAuthorizeUrl({clientId, requestUri}),
      [clientId, requestUri]
    );

    React.useEffect(() => {
      capturedConsentContext = null;
    }, [authorizeUrl]);

    const leftKeycloak = React.useCallback((url = '') => {
      return isLeftKeycloakUrl(url);
    }, []);

    const handOffToTpp = React.useCallback(
      async (url: string) => {
        if (!url || handedOff.current) {
          return;
        }
        handedOff.current = true;
        webRef.current?.stopLoading?.();

        try {
          await Linking.openURL(url);
          onFinished?.();
        } catch (e) {
          onError?.(AUTH_SERVER_GENERIC_ERROR_MESSAGE);
        }
      },
      [onError, onFinished]
    );

    const onUnexpectedAuthResponse = React.useCallback(() => {
      onError?.(AUTH_SERVER_GENERIC_ERROR_MESSAGE);
    }, [onError]);

    React.useEffect(() => {
      if (!hasKeycloakHost) {
        onUnexpectedAuthResponse();
        return;
      }
      const timeout = setTimeout(() => {
        if (!handedOff.current && !consentContextCaptured.current) {
          onUnexpectedAuthResponse();
        }
      }, 10000);

      return () => clearTimeout(timeout);
    }, [hasKeycloakHost, onUnexpectedAuthResponse]);

    React.useImperativeHandle(ref, () => ({
      returnToCallback: (callback: string, state: string) => {
        const callbackUrl = buildCallbackUrl(callback, state);
        if (!callbackUrl) {
          onError?.(AUTH_SERVER_GENERIC_ERROR_MESSAGE);
          return;
        }
        webRef.current?.injectJavaScript(
          `window.location.href=${JSON.stringify(callbackUrl)};true;`
        );
      },
    }));

    const captureConsentContext = React.useCallback(
      (url: string): boolean => {
        if (!isConsentReturnDeeplink(url) || consentContextCaptured.current) {
          return false;
        }
        // Same "?" encoding as isConsentReturnDeeplink, so `callback` and
        // `state` survive parseDeepLink.
        const {searchParams} = parseDeepLink(
          url.replace(/\?/g, '%3F').replace('%3F', '?')
        );
        const intentId = searchParams.get('intent_id');
        const callback = searchParams.get('callback');
        const state = searchParams.get('state');
        if (!intentId || !callback || !state) {
          onError?.(AUTH_SERVER_GENERIC_ERROR_MESSAGE);
          return false;
        }
        consentContextCaptured.current = true;
        const ctx = {
          intentId,
          callback,
          state,
          requestUri: searchParams.get('request_uri') ?? undefined,
        };
        capturedConsentContext = ctx;
        onConsentContext(ctx);
        return true;
      },
      [onConsentContext, onError]
    );

    React.useEffect(() => {
      const subscription = Linking.addEventListener('url', ({url}) => {
        if (captureConsentContext(url)) {
          webRef.current?.stopLoading?.();
        }
      });
      return () => subscription.remove();
    }, [captureConsentContext]);

    const onShouldStartLoadWithRequest = React.useCallback(
      (request: any) => {
        const url = request?.url || '';

        if (isConsentReturnDeeplink(url)) {
          captureConsentContext(url);
          return false;
        }

        if (leftKeycloak(url)) {
          handOffToTpp(url);
          return false;
        }

        return true;
      },
      [captureConsentContext, handOffToTpp, leftKeycloak]
    );

    const onNavigationStateChange = React.useCallback(
      (nav: any) => {
        if (leftKeycloak(nav?.url || '')) {
          handOffToTpp(nav.url);
        }
      },
      [handOffToTpp, leftKeycloak]
    );

    if (!hasKeycloakHost) {
      return null;
    }

    return (
      <WebView
        ref={webRef}
        source={{uri: returnUrl || authorizeUrl}}
        originWhitelist={['*']}
        onShouldStartLoadWithRequest={onShouldStartLoadWithRequest}
        onNavigationStateChange={onNavigationStateChange}
        onError={(e: any) =>
          onError?.(e?.nativeEvent?.description || 'WebView error')
        }
        sharedCookiesEnabled
        thirdPartyCookiesEnabled
        incognito={false}
        javaScriptEnabled
        style={styles.hiddenBridge}
        containerStyle={styles.hiddenBridgeContainer}
      />
    );
  }
);

type ConsentFlowContextValue = {
  bridgeRef: React.RefObject<BridgeHandle | null>;
  entryParams: EntryParams | null;
  setEntryParams: (params: EntryParams | null) => void;
  consentCallback: ConsentCallbackContext | null;
  setConsentCallback: (ctx: ConsentCallbackContext | null) => void;
  // Returns false when there is no valid callback URL to return to.
  returnToCallback: (callback: string, state: string) => boolean;
};

const ConsentFlowContext = React.createContext<ConsentFlowContextValue | null>(
  null
);

export const ConsentFlowProvider = ({
  children,
  bridgeRef,
  entryParams,
  setEntryParams,
  consentCallback,
  setConsentCallback,
  setReturnUrl,
}: {
  children: React.ReactNode;
  bridgeRef: React.RefObject<BridgeHandle | null>;
  entryParams: EntryParams | null;
  setEntryParams: (params: EntryParams | null) => void;
  consentCallback: ConsentCallbackContext | null;
  setConsentCallback: (ctx: ConsentCallbackContext | null) => void;
  setReturnUrl: (url: string) => void;
}): React.ReactElement => {
  const returnToCallback = React.useCallback(
    (callback: string, state: string): boolean => {
      const callbackUrl = buildCallbackUrl(callback, state);
      if (!callbackUrl) {
        return false;
      }
      if (bridgeRef.current) {
        bridgeRef.current.returnToCallback(callback, state);
      } else {
        // The Keycloak return link remounted this stack, so the bridge that ran
        // the authorize step is gone: mount a new one on the callback URL. It
        // shares the WebView cookie store, so the Keycloak session carries over.
        setReturnUrl(callbackUrl);
      }
      return true;
    },
    [bridgeRef, setReturnUrl]
  );

  const value = React.useMemo(
    () => ({
      bridgeRef,
      entryParams,
      setEntryParams,
      consentCallback,
      setConsentCallback,
      returnToCallback,
    }),
    [
      bridgeRef,
      entryParams,
      setEntryParams,
      consentCallback,
      setConsentCallback,
      returnToCallback,
    ]
  );

  return (
    <ConsentFlowContext.Provider value={value}>
      {children}
    </ConsentFlowContext.Provider>
  );
};

export const useConsentFlow = (): ConsentFlowContextValue => {
  const ctx = React.useContext(ConsentFlowContext);
  if (!ctx) {
    throw new Error('useConsentFlow must be used within ConsentFlowProvider');
  }
  return ctx;
};

const styles = StyleSheet.create({
  // react-native-webview renders style on the inner native webview but wraps
  // it in its own outer View defaulting to flex:1 — only zeroing containerStyle
  // (not just style) stops that outer wrapper from claiming layout space.
  hiddenBridgeContainer: {
    flex: 0,
    flexGrow: 0,
    width: 0,
    height: 0,
    opacity: 0,
    position: 'absolute',
  },
  hiddenBridge: {
    flex: 1,
    width: 0,
    height: 0,
  },
});
