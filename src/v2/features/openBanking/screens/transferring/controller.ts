import {useCallback, useEffect, useRef, useState} from 'react';
import {Linking} from 'react-native';
import {useDispatch} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';
import {
  LOGIN_STATUS,
  SetLoginStatus,
} from 'src/redux/redux.actions/setLoginStatus';
import {useConsentFlow} from '../../contexts/ConsentFlowContext';
import {buildCallbackUrl} from '../../utils/openBankingConsentBridge';
import {TRANSFERRING_REDIRECT_DELAY_MS} from '../../utils/constants';

type RouteParams = {
  callback?: string;
  state?: string;
  redirectionUrl?: string;
  bankName?: string;
};

export const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const route = useRoute<any>();
  const {returnToCallback} = useConsentFlow();
  const routerProps = (route?.params ?? {}) as RouteParams;
  const callback = routerProps.callback;
  const state = routerProps.state;
  const bankName = routerProps.bankName || '';
  const redirectionUrl =
    routerProps.redirectionUrl ||
    (callback && state ? buildCallbackUrl(callback, state) : '');

  const hasRedirectedRef = useRef(false);
  const redirectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  // The redirect runs through the hidden Keycloak WebView, so it can take a
  // moment to leave the app; show it on the button so a tap visibly registers.
  // Only set by Done: the auto-redirect leaves the button as is.
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [showErrorSheet, setShowErrorSheet] = useState(false);

  const finishLinkingRedirect = useCallback(() => {
    dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
    navigation.getParent()?.goBack() ?? navigation.goBack();
  }, [dispatch, navigation]);

  // Returns true when it has taken care of finishing the flow (and thus of
  // navigating away), so callers know not to also navigate back themselves.
  const performRedirect = useCallback(() => {
    if (hasRedirectedRef.current) {
      return true;
    }

    if (callback && state && returnToCallback(callback, state)) {
      hasRedirectedRef.current = true;
      return true;
    }

    if (!redirectionUrl) {
      return false;
    }

    hasRedirectedRef.current = true;
    Linking.canOpenURL(redirectionUrl).then((supported) => {
      if (supported) {
        Linking.openURL(redirectionUrl).finally(() => {
          finishLinkingRedirect();
        });
      } else {
        finishLinkingRedirect();
      }
    });
    return true;
  }, [callback, finishLinkingRedirect, redirectionUrl, returnToCallback, state]);

  const clearRedirectTimeout = useCallback(() => {
    if (redirectTimeoutRef.current) {
      clearTimeout(redirectTimeoutRef.current);
      redirectTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    redirectTimeoutRef.current = setTimeout(() => {
      redirectTimeoutRef.current = null;
      performRedirect();
    }, TRANSFERRING_REDIRECT_DELAY_MS);
    return clearRedirectTimeout;
  }, [clearRedirectTimeout, performRedirect]);

  // Done skips the remaining auto-redirect delay and goes to the same link now.
  const onDone = useCallback(() => {
    clearRedirectTimeout();
    if (hasRedirectedRef.current) {
      setShowErrorSheet(true);
      return;
    }
    if (performRedirect()) {
      setIsRedirecting(true);
    } else {
      navigation.goBack();
    }
  }, [clearRedirectTimeout, navigation, performRedirect]);

  const onErrorSheetDone = useCallback(() => {
    setShowErrorSheet(false);
    finishLinkingRedirect();
  }, [finishLinkingRedirect]);

  return {onDone, bankName, isRedirecting, showErrorSheet, onErrorSheetDone};
};
