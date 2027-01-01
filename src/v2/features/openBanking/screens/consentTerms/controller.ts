import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/core';
import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions/setToast';
import {
  takeCapturedConsentContext,
  useConsentFlow,
} from '../../contexts/ConsentFlowContext';
import {
  buildCallbackUrl,
  safeDecode,
} from '../../utils/openBankingConsentBridge';
import { getConsentTermsDetails } from '../../utils/helper';
import { OpenBankingRouteNames } from '../../routes/list';
import {
  CONSENT_ACTION_APPROVE,
  CONSENT_ACTION_LOADING,
  CONSENT_ACTION_REJECT,
  HANDLED_REQUEST_URI_KEY,
} from '../../utils/constants';
import { mmkvStorage } from 'urpay/hooks/mmkv';
import type { ConsentDetails } from '../../types';
import type { LabelTranslationType } from 'src/v2/components/atoms/text';

// Shown when a failure carries no backend status code to map.
const SERVICE_UNAVAILABLE_MESSAGE_KEY = 'neopWallet&Vas.Service.Description';

export const useController = () => {
  const { t } = useTranslation();
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const { setEntryParams, consentCallback, setConsentCallback } =
    useConsentFlow();

  const [consentTerms, setConsentTerms] = useState<ConsentDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<
    (typeof CONSENT_ACTION_LOADING)[keyof typeof CONSENT_ACTION_LOADING] | null
  >(null);
  const [showServiceUnavailableModal, setShowServiceUnavailableModal] =
    useState(false);
  const [errorMessage, setErrorMessage] = useState<LabelTranslationType>({
    key: SERVICE_UNAVAILABLE_MESSAGE_KEY,
  });

  const consentIdentity = useRef('');
  const callbackContextRef = useRef(consentCallback);

  const entryClientId = route?.params?.client_id;
  // The generic deeplink handler decodes query values, but buildAuthorizeUrl
  // expects request_uri still URL-encoded. Decode-then-encode is idempotent.
  const rawRequestUri = route?.params?.request_uri;
  const entryRequestUri = rawRequestUri
    ? encodeURIComponent(safeDecode(rawRequestUri))
    : rawRequestUri;
  const isBridgeFlow = Boolean(entryClientId && entryRequestUri);

  useEffect(() => {
    callbackContextRef.current = consentCallback;
  }, [consentCallback]);

  const closeScreen = useCallback(() => {
    navigation.getParent()?.goBack() ?? navigation.goBack();
  }, [navigation]);

  useEffect(() => {
    if (!isBridgeFlow) {
      // Remounted by the app-level handler on the Keycloak return link:
      // resume with the context the bridge captured before it unmounted.
      const captured = takeCapturedConsentContext(route?.params?.intent_id);
      if (captured) {
        setConsentCallback(captured);
        return;
      }
      dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
      closeScreen();
      return;
    }
    // request_uri is single-use. A JS reload (e.g. language change) makes iOS
    // replay the launch deeplink, so ignore one this flow already started with.
    if (mmkvStorage.getString(HANDLED_REQUEST_URI_KEY) === entryRequestUri) {
      closeScreen();
      return;
    }
    mmkvStorage.set(HANDLED_REQUEST_URI_KEY, entryRequestUri);
    setEntryParams({ clientId: entryClientId, requestUri: entryRequestUri });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isBridgeFlow, entryClientId, entryRequestUri]);

  // Both failure shapes carry the backend header.status.code as errorCode:
  // a 2xx with a non-"I" status (mapping layer) and a non-2xx rejection
  // (getErrorCodeFromCatch). Without a code (e.g. no connection) keep the
  // generic service-unavailable message.
  const errorHandler = useCallback((error: any) => {
    const errorCode = error?.withError ? error?.errorCode : undefined;
    setErrorMessage(
      errorCode
        ? API.getErrorMessage(errorCode).message
        : { key: SERVICE_UNAVAILABLE_MESSAGE_KEY }
    );
    setLoading(false);
    setActionLoading(null);
    setShowServiceUnavailableModal(true);
  }, []);

  const getConsent = useCallback(
    async (identity: string) => {
      try {
        setLoading(true);
        consentIdentity.current = identity || '';
        const response = await API.API_Calls.OpenBankingConsent.getConsentData({
          consentIdentity: consentIdentity.current,
        });
        if (response.withError) {
          errorHandler(response);
          return;
        }
        setConsentTerms(getConsentTermsDetails(response?.body));
        setLoading(false);
      } catch (e) {
        errorHandler(e);
      }
    },
    [errorHandler]
  );

  useEffect(() => {
    if (!consentCallback?.intentId) {
      return;
    }
    getConsent(consentCallback.intentId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [consentCallback?.intentId]);

  const navigateToTransferring = useCallback(
    ({
      redirectionUrl,
      callback,
      state,
      bankName,
    }: {
      redirectionUrl?: string;
      callback?: string;
      state?: string;
      bankName?: string;
    }) => {
      navigation.navigate(OpenBankingRouteNames.TRANSFERRING, {
        redirectionUrl,
        callback,
        state,
        bankName: bankName ?? consentTerms?.ttpName,
      });
    },
    [consentTerms, navigation]
  );

  const updateConsent = useCallback(
    async (consentAuthorizationAction: string) => {
      const callbackContext = callbackContextRef.current;
      if (!callbackContext?.callback || !callbackContext?.state) {
        dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
        return;
      }

      setActionLoading(
        consentAuthorizationAction === CONSENT_ACTION_APPROVE
          ? CONSENT_ACTION_LOADING.APPROVE
          : CONSENT_ACTION_LOADING.REJECT
      );
      try {
        API.setHeaderData({ xConsentToken: consentTerms?.xConsentToken });
        const response = await API.API_Calls.OpenBankingConsent.updateConsent({
          consentIdentity: consentIdentity.current,
          data: {
            walletNumber: consentTerms?.currentAccount || '',
            consentAuthorizationAction,
          },
        });
        if (response.withError) {
          errorHandler(response);
          return;
        }
        navigateToTransferring({
          callback: callbackContext.callback,
          state: callbackContext.state,
          redirectionUrl:
            response?.body?.TPPRedirectionURI ||
            buildCallbackUrl(callbackContext.callback, callbackContext.state),
          bankName: consentTerms?.ttpName,
        });
        // Deliberately leave actionLoading set on success: navigation.navigate()
        // doesn't await the stack transition, so clearing it here would flip
        // this screen back to the approval/details view for a frame before the
        // push to Transferring lands, flickering details -> success. The error
        // paths above still clear it via errorHandler so the user isn't stuck
        // on the spinner when the request fails.
      } catch (e) {
        errorHandler(e);
      } finally {
        API.setHeaderData({ xConsentToken: undefined });
      }
    },
    [consentTerms, dispatch, errorHandler, navigateToTransferring, t]
  );

  const onApprove = useCallback(
    () => updateConsent(CONSENT_ACTION_APPROVE),
    [updateConsent]
  );
  const returnToTpp = useCallback(() => {
    const callbackContext = callbackContextRef.current;
    if (!callbackContext?.callback || !callbackContext?.state) {
      dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
      return;
    }
    navigateToTransferring({
      callback: callbackContext.callback,
      state: callbackContext.state,
      redirectionUrl: buildCallbackUrl(
        callbackContext.callback,
        callbackContext.state
      ),
      bankName: consentTerms?.ttpName,
    });
  }, [consentTerms, dispatch, navigateToTransferring, t]);

  // Reject notifies /authorize first, then hands the user back to the TPP
  // whether that call succeeds or fails.
  const onReject = useCallback(async () => {
    const callbackContext = callbackContextRef.current;
    if (!callbackContext?.callback || !callbackContext?.state) {
      returnToTpp();
      return;
    }

    setActionLoading(CONSENT_ACTION_LOADING.REJECT);
    try {
      API.setHeaderData({ xConsentToken: consentTerms?.xConsentToken });
      await API.API_Calls.OpenBankingConsent.updateConsent({
        consentIdentity: consentIdentity.current,
        data: {
          walletNumber: consentTerms?.currentAccount || '',
          consentAuthorizationAction: CONSENT_ACTION_REJECT,
        },
      });
    } catch (e) {
      // Ignored: the user is returned to the TPP regardless of the result.
    } finally {
      API.setHeaderData({ xConsentToken: undefined });
    }
    // actionLoading stays set so the screen doesn't flicker back to the
    // approval view before the push to Transferring lands.
    returnToTpp();
  }, [consentTerms, returnToTpp]);

  const onServiceUnavailableDone = useCallback(() => {
    setShowServiceUnavailableModal(false);
    // Any failure (details or authorize) means nothing was approved, so never
    // show the Transferring/success screen - just close the flow.
    closeScreen();
  }, [closeScreen]);

  const showLoader = loading || actionLoading !== null;
  const showApproval = !!consentTerms && !showServiceUnavailableModal;

  return {
    showLoader,
    showApproval,
    consentTerms,
    showServiceUnavailableModal,
    errorMessage,
    onApprove,
    onReject,
    onServiceUnavailableDone,
  };
};
