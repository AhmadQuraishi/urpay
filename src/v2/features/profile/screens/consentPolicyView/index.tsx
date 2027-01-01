import React, { memo, useMemo } from 'react';
import { WebView } from 'react-native-webview';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Screen from 'src/v2/components/templates/screens/screen';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import styles from './styles';
import useController from './controller';
import SwitchButton from 'src/v2/components/atoms/switchButton';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import { useRoute } from '@react-navigation/native';
import { CONSENT_LABELS } from 'src/v2/features/profile/utils/constants.ts';
import { Util } from 'src/util';

const ConsentPolicyView: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  const {
    policyId,
    source,
    consentStatus,
    showConsentSwitch,
    refMandatoryModalOpen,
    refNonMandatoryModalOpen,
    isMandatory,
    currentConsentStatus,
    webViewRef,

    handleBack,
    handleWebViewScroll,
    handleWebViewMessage,
    handleWebViewLoadEnd,
    handleSwitchToggle,
    handleInsideSaudiArabia,
    handleOtherCountry,
    handleNoThanks,
    handleReject,
  } = useController();

  const labels =
    CONSENT_LABELS[policyId] ||
    CONSENT_LABELS[Util.Constants.CONSENTS.POLICY.PUSH_NOTIFICATIONS];

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: labels.title,
      closeIndicator: 'POP',
      onClose: handleBack,
    }),
    [labels.title, handleBack]
  );

  const getStatusText = useMemo(() => {
    return consentStatus
      ? { key: 'Accepted.Status' }
      : { key: 'status.Rejected' };
  }, [consentStatus]);

  const getStatusColor = useMemo(() => {
    return consentStatus
      ? AppStylesV2.background_positive
      : AppStylesV2.content_negative;
  }, [consentStatus]);

  const renderConsentSwitch = useMemo(() => {
    const shouldShow = isMandatory || showConsentSwitch;
    if (!shouldShow) return null;

    const statusValue = isMandatory ? currentConsentStatus : consentStatus;

    return (
      <SwitchButton
        label={labels.title}
        subLabel={getStatusText}
        value={statusValue}
        onValueChange={handleSwitchToggle}
        style={{ marginHorizontal: 16 }}
        subTitleColor={getStatusColor}
      />
    );
  }, [
    labels.title,
    isMandatory,
    showConsentSwitch,
    currentConsentStatus,
    consentStatus,
    getStatusText,
    getStatusColor,
    handleSwitchToggle,
  ]);

  console.log({ labels });

  const footerProps = {
    children: renderConsentSwitch,
  };

  return (
    <>
      <Screen
        headerProps={headerProps}
        footerProps={footerProps}
        contentStyle={{ paddingHorizontal: 0 }}
      >
        <View style={viewStyle.container}>
          <View style={viewStyle.webViewContainer}>
            <WebView
              ref={webViewRef}
              originWhitelist={['*']}
              source={{ uri: source }}
              onLoadEnd={handleWebViewLoadEnd}
              onScroll={handleWebViewScroll}
              scrollEventThrottle={16}
              onMessage={handleWebViewMessage}
            />
          </View>

          {/* {renderButtons()} */}
        </View>
      </Screen>

      {/* Mandatory Consent Modal (T&C, Privacy Policy) */}
      <InfoModal
        ref={refMandatoryModalOpen}
        onClose={() => {}}
        isOpen={false}
        titleLabel={labels.rejectTitle}
        messageLabel={labels.rejectMessage}
        icon={{
          name: 'topupInfo#revamp',
          color: AppStylesV2.content_negative,
          backgroundColor: AppStylesV2.background_light_negative,
        }}
        primaryButton={{
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
          label: { key: 'InsideKSA.Button' },
          action: handleInsideSaudiArabia,
        }}
        secondaryButton={{
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
          label: { key: 'OtherCountry.Button' },
          action: handleOtherCountry,
        }}
      />

      {/* Non-Mandatory Consent Modal (SMS, Push Notifications) */}
      <InfoModal
        ref={refNonMandatoryModalOpen}
        isOpen={false}
        onClose={() => {}}
        titleLabel={labels.rejectTitle}
        messageLabel={labels.rejectMessage}
        icon={{
          name: 'topupInfo#revamp',
          color: AppStylesV2.content_negative,
          backgroundColor: AppStylesV2.background_light_negative,
        }}
        primaryButton={{
          type: BUTTON_TYPES.PRIMARY_DEFAULT,
          label: { key: 'Reject.Button' },
          action: handleReject,
        }}
        secondaryButton={{
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
          label: { key: 'NoThanks.Button' },
          action: handleNoThanks,
        }}
      />
    </>
  );
};

export default memo(ConsentPolicyView);
