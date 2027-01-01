import { useCallback, useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Linking } from 'react-native';
import { TermsAndConditions } from 'src/v2/constants/termsAndConditions';
import { SetToast } from 'urpay/redux/redux.actions';
import { Util } from 'urpay/utils/index';

import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';

export interface ConsentPolicyViewParams {
  source?: string;
  headerTitle?: string;
  showAcceptButton?: boolean;
  showDeclineButton?: boolean;
  onAccept?: () => void;
  onDecline?: () => void;
  policyId?: string;
  currentConsentStatus?: boolean;
}

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  // Destructure route params with defaults
  const {
    source = TermsAndConditions.ConsentsPrivacyUrl,
    headerTitle = 'general.privacy',
    onAccept: onAcceptProp,
    onDecline: onDeclineProp,
    showAcceptButton = false,
    showDeclineButton = false,
    policyId = '',
    currentConsentStatus = true,
  } = (route.params as ConsentPolicyViewParams) || {};

  // WebView ref
  const webViewRef = useRef<any>(null);

  // State
  const [consentStatus, setConsentStatus] = useState(currentConsentStatus);
  const [showConsentSwitch, setShowConsentSwitch] = useState(
    !currentConsentStatus
  );
  const refMandatoryModalOpen = useRef<BottomSheetRef>(null);
  const refNonMandatoryModalOpen = useRef<BottomSheetRef>(null);
  // const [mandatoryModalOpen, setMandatoryModalOpen] = useState(false);
  // const [nonMandatoryModalOpen, setNonMandatoryModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Determine if consent is mandatory
  const isMandatory =
    policyId === Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY ||
    policyId === Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS;

  // Navigate back
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  // Handle WebView scroll for non-mandatory consents
  const handleWebViewScroll = useCallback(
    (event: any) => {
      if (!isMandatory) {
        const { contentOffset, contentSize, layoutMeasurement } =
          event.nativeEvent;
        const isAtBottom =
          contentOffset.y + layoutMeasurement.height >= contentSize.height - 20;
        if (isAtBottom && !showConsentSwitch) {
          setShowConsentSwitch(true);
        }
      }
    },
    [isMandatory, showConsentSwitch]
  );

  // Handle WebView message (for non-scrollable content)
  const handleWebViewMessage = useCallback(
    (event: any) => {
      try {
        const data = JSON.parse(event?.nativeEvent?.data || '{}');
        if (
          data?.type === 'NON_SCROLLABLE' &&
          !isMandatory &&
          !showConsentSwitch &&
          data?.nonScrollable === true
        ) {
          setShowConsentSwitch(true);
        }
      } catch (e) {}
    },
    [isMandatory, showConsentSwitch]
  );

  // Inject JS on WebView load to check if scrollable
  const handleWebViewLoadEnd = useCallback(() => {
    webViewRef.current?.injectJavaScript(`(function(){
            try {
                var doc = document.documentElement || {};
                var isScrollable = (doc.scrollHeight || 0) > (window.innerHeight || 0) + 2;
                window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'NON_SCROLLABLE', nonScrollable: !isScrollable }));
            } catch (_) {}
        })();`);
  }, []);

  // Call phone number
  const callNumber = useCallback(
    async (phoneNumber: string) => {
      try {
        const phoneUrl = `tel:${phoneNumber}`;
        const canOpen = await Linking.canOpenURL(phoneUrl);
        if (canOpen) {
          await Linking.openURL(phoneUrl);
        } else {
          dispatch(SetToast('Unable to make phone call', 'danger'));
        }
      } catch (error) {
        console.error('Error opening phone dialer:', error);
        dispatch(SetToast('Unable to make phone call', 'danger'));
      }
    },
    [dispatch]
  );

  // Handle switch toggle
  const handleSwitchToggle = useCallback(() => {
    if (isMandatory) {
      refMandatoryModalOpen.current?.open();
    } else {
      if (consentStatus) {
        // If currently accepted, show modal to reject
        refNonMandatoryModalOpen.current?.open();
      } else {
        // If currently rejected, directly accept
        if (onAcceptProp) {
          onAcceptProp();
        }
        setConsentStatus(true);
      }
    }
  }, [isMandatory, consentStatus, onAcceptProp]);

  // Mandatory modal handlers
  const handleInsideSaudiArabia = useCallback(() => {
    callNumber('8001000081');
  }, [callNumber]);

  const handleOtherCountry = useCallback(() => {
    callNumber('+966115218444');
  }, [callNumber]);

  // Non-mandatory modal handlers
  const handleNoThanks = useCallback(() => {}, []);

  const handleReject = useCallback(() => {
    if (onDeclineProp) {
      onDeclineProp();
    }
    setConsentStatus(false);
  }, [onDeclineProp]);

  // Accept button handler
  const handleAccept = useCallback(() => {
    if (onAcceptProp) {
      onAcceptProp();
    }
  }, [onAcceptProp]);

  // Decline button handler
  const handleDecline = useCallback(() => {
    if (onDeclineProp) {
      onDeclineProp();
    }
  }, [onDeclineProp]);

  return {
    policyId,
    source,
    showAcceptButton,
    showDeclineButton,
    consentStatus,
    showConsentSwitch,
    refMandatoryModalOpen,
    refNonMandatoryModalOpen,
    loading,
    isMandatory,
    currentConsentStatus,
    webViewRef,

    // Handlers
    handleBack,
    handleWebViewScroll,
    handleWebViewMessage,
    handleWebViewLoadEnd,
    handleSwitchToggle,
    handleInsideSaudiArabia,
    handleOtherCountry,
    handleNoThanks,
    handleReject,
    handleAccept,
    handleDecline,
  };
};

export default useController;
