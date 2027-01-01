// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useState, useRef} from 'react';
import {AppHeader} from '../../components/AppHeaderV2';

import {View, StyleSheet} from 'react-native';
import {WebView} from 'react-native-webview';
import ButtonV2 from '../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import ConsentStatusSwitch from './components/ConsentStatusSwitch';
import RejectMandatoryModal from './components/RejectMandatoryModal';
import RejectNonMandatoryModal from './components/RejectNonMandatoryModal';
import {Linking} from 'react-native';
import {Util} from 'urpay/utils';

const ConsentPolicyView = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute(); // Access the route object
  const dispatch = useDispatch();

  // Destructure route params and provide default values
  const {
    source = `https://www.urpay.com.sa/${i18n.language}/app/privacy`,
    headerTitle = t('general.privacy'),
    onAccept = () => {},
    onDecline = () => {},
    showAcceptButton = false,
    showDeclineButton = false,
    policyId = '',
    currentConsentStatus = true, // Default to accepted if not provided
  } = route.params || {};

  // Refs for modals
  const rejectMandatoryModalRef = useRef();
  const rejectNonMandatoryModalRef = useRef();

  // State for consent status (for non-mandatory consents)
  const [consentStatus, setConsentStatus] = useState(currentConsentStatus); // Use the passed consent status
  const [showConsentSwitch, setShowConsentSwitch] =
    useState(!currentConsentStatus); // Show immediately if rejected

  // Determine if consent is mandatory based on policy ID
  // UrPayMCPN and UrPayMCSMS are not mandatory
  // pv_UrPay and tnc_UrPay are mandatory
  const isMandatory =
    policyId === Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY ||
    policyId === Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS;
  const closeAction = () => {
    navigation.goBack();
  };

  const webViewRef = useRef(null);

  const handleWebViewScroll = (event) => {
    if (!isMandatory) {
      const {contentOffset, contentSize, layoutMeasurement} = event.nativeEvent;
      const isAtBottom =
        contentOffset.y + layoutMeasurement.height >= contentSize.height - 20;
      if (isAtBottom && !showConsentSwitch) {
        setShowConsentSwitch(true);
      }
    }
  };

  const handleWebViewMessage = (event) => {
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
  };

  const handleSwitchToggle = () => {
    if (isMandatory) {
      rejectMandatoryModalRef.current?.open();
    } else {
      // For non-mandatory consents
      if (currentConsentStatus) {
        // If currently accepted, show modal to reject
        rejectNonMandatoryModalRef.current?.open();
      } else {
        // If currently rejected, directly accept without modal
        onAccept();
        setConsentStatus(true);
      }
    }
  };

  const callNumber = async (phoneNumber) => {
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
  };

  const handleInsideSaudiArabia = () => {
    rejectMandatoryModalRef.current?.close();
    callNumber('+966115218444');
  };

  const handleOtherCountry = () => {
    rejectMandatoryModalRef.current?.close();
    callNumber('8001000081');
  };

  // Handlers for RejectNonMandatory modal (non-mandatory consents)
  const handleNoThanks = () => {
    rejectNonMandatoryModalRef.current?.close();
    // Keep the current status, just close the modal
  };

  const handleReject = () => {
    rejectNonMandatoryModalRef.current?.close();
    // Call the decline function and update status
    onDecline();
    setConsentStatus(false);
  };

  return (
    <View
      {...getTestId('View.56a410b2-f033-8dca-af0d-fbf936aa4650')}
      style={styles.container}>
      <AppHeader
        bgColor={AppStylesV2.background_light}
        leftIcon={{
          icon: 'Back',
          action: closeAction,
        }}
        // style={{paddingLeft: AppStylesV2.page_padding}}
        headerText={headerTitle}
      />
      <View
        {...getTestId('View.bbaff0d8-2859-4185-9cca-3de3e212c71e')}
        style={{flex: 1, backgroundColor: AppStylesV2.background_light}}>
        <WebView
          {...getTestId('WebView.47695f16-b77a-4e57-9355-6e11a7fed725')}
          ref={webViewRef}
          originWhitelist={['*']}
          source={{
            uri: source,
          }}
          onLoadEnd={() => {
            // One-shot: ask if the page is scrollable (no layout or height math)
            webViewRef.current?.injectJavaScript(`(function(){
              try {
                var doc = document.documentElement || {};
                var isScrollable = (doc.scrollHeight || 0) > (window.innerHeight || 0) + 2;
                window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'NON_SCROLLABLE', nonScrollable: !isScrollable }));
              } catch (_) {}
            })();`);
          }}
          onScroll={handleWebViewScroll}
          scrollEventThrottle={16}
          onMessage={handleWebViewMessage}
        />

        {/* Consent Status Switch */}
        {isMandatory ? (
          // For mandatory consents, show immediately with actual status
          <ConsentStatusSwitch
            title={headerTitle}
            status={currentConsentStatus} // Show actual consent status
            onToggle={handleSwitchToggle}
          />
        ) : (
          // For non-mandatory consents, show only when user reaches end of WebView
          showConsentSwitch && (
            <ConsentStatusSwitch
              title={headerTitle}
              status={consentStatus} // Show current status (accepted/rejected)
              onToggle={handleSwitchToggle}
            />
          )
        )}

        {(showAcceptButton || showDeclineButton) && (
          <View
            {...getTestId('View.242975a1-efba-401c-aa3b-8caa5d7dd159')}
            style={{
              marginTop: AppStylesV2.page_padding,
              marginHorizontal: AppStylesV2.page_padding,
              paddingBottom: 29,
            }}>
            {showDeclineButton && (
              <ButtonV2
                {...getTestId('ButtonV2.fbd1eced-c1cd-429a-971c-99cacbc6df20')}
                label={t('Decline.Button')}
                action={onDecline}
                type={'secondary'}
                style={{marginBottom: 10}}
              />
            )}
            {showAcceptButton && (
              <ButtonV2
                {...getTestId('ButtonV2.87ac9ae3-955a-41b9-a112-886efde6b543')}
                label={t('Accept.Button')}
                action={onAccept}
              />
            )}
          </View>
        )}
      </View>

      {/* Reject Mandatory Modal - for mandatory consents */}
      <RejectMandatoryModal
        ref={rejectMandatoryModalRef}
        onClose={() => rejectMandatoryModalRef.current?.close()}
        onInsideSaudiArabia={handleInsideSaudiArabia}
        onOtherCountry={handleOtherCountry}
        isPrivacy={policyId === Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY}
      />

      {/* Reject Non-Mandatory Modal - for non-mandatory consents */}
      <RejectNonMandatoryModal
        ref={rejectNonMandatoryModalRef}
        onClose={() => rejectNonMandatoryModalRef.current?.close()}
        onNoThanks={handleNoThanks}
        onReject={handleReject}
      />
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_light,
    },
  });

export default ConsentPolicyView;
