import React, { useMemo } from 'react';

import CheckView from 'src/v2/components/atoms/checkView';
import Text from 'src/v2/components/atoms/text';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

import AbsherConsentFlow from '../../components/consentFlow';
import { style } from './styles';
import { useController } from './useController';

export const AbsherConsentScreen = (): React.ReactElement => {
  const {
    consentChecked,
    setConsentChecked,
    loading,
    isLoading,
    handleInstallPress,
    onDone,
    handleNextPress,
    isLimitExceeded,
    showGracePeriodWarning,
    isDigitalIdGracePeriodExpired,
    isInRegistration,
  } = useController();

  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);

  const headerProps = useMemo(
    () => ({
      headerLabel: { key: 'neopRegistration.AllSet.Title' },
      subTitleLabel: { key: 'neopRegistration.AllSet.Description2' },
      closeIndicator:
        isInRegistration || isDigitalIdGracePeriodExpired ? 'NONE' : 'POP',
    }),
    [isInRegistration, isDigitalIdGracePeriodExpired]
  );

  const footerProps = useMemo(
    () => ({
      horizontal: true,
      children: (
        <CheckView
          checked={consentChecked}
          onChange={setConsentChecked}
          size="L"
          style={styles.checkboxRow}
        >
          <Text
            label={{ key: 'LoginReg.AbsherR.Checkbox' }}
            textSize="S"
            color={AppStylesV2.content_paragraph}
            style={styles.checkboxLabel}
          />
        </CheckView>
      ),

      primaryButton: {
        label: { key: 'General.Next' },
        onPress: handleNextPress,
        disabled: !consentChecked || isLoading || isLimitExceeded,
        loading: isLoading,
      },
      secondaryButton:
        isDigitalIdGracePeriodExpired || !isInRegistration
          ? undefined
          : {
              label: { key: 'Skip.Button' },
              onPress: onDone,
              disabled: isLoading,
            },
    }),
    [
      isDigitalIdGracePeriodExpired,
      AppStylesV2,
      consentChecked,
      handleNextPress,
      isLimitExceeded,
      isLoading,
      setConsentChecked,
      styles,
      onDone,
    ]
  );

  return (
    <ScreenWithScroll
      headerProps={headerProps}
      footerProps={footerProps}
      screenLoader={loading}
      style={styles.scrollContent}
    >
      <AbsherConsentFlow onInstallPress={handleInstallPress} />

      {isLimitExceeded ? (
        <Disclaimer
          message={'LoginReg.AbsherA.Hint'}
          type={'general'}
          showCloseButton={false}
        />
      ) : null}

      {showGracePeriodWarning ? (
        <Disclaimer
          message={'neopLog&Reg.AbsherStep.Hint'}
          type={'general'}
          showCloseButton={false}
        />
      ) : null}
    </ScreenWithScroll>
  );
};

export default AbsherConsentScreen;
