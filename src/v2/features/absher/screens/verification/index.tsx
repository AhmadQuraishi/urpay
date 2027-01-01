import React, {useMemo} from 'react';
import {View} from 'react-native';

import Button from 'src/v2/components/atoms/button';
import Text from 'src/v2/components/atoms/text';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import AbsherVerificationFlow from '../../components/verificationFlow';
import {style} from './styles';
import {useController} from './useController';

export const AbsherVerificationScreen = (): React.ReactElement => {
  const {
    loading,
    onDone,
    formattedTime,
    handleOpenAbsherApp,
    handleTryAgain,
    isRefreshing,
    isTryAgainDisabled,
    showGracePeriodWarning,
  } = useController();

  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const headerProps = useMemo(
    () => ({
      closeIndicator: 'POP' as const,
      headerLabel: {key: 'neopRegistration.AbsherVer.Header'},
      subTitleLabel: {key: 'neopRegistration.AbsherVer.Description'},
    }),
    []
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'OpenAbsher.Button'},
        onPress: handleOpenAbsherApp,
      },
    }),
    [handleOpenAbsherApp]
  );

  return (
    <ScreenWithScroll
      headerProps={headerProps}
      footerProps={footerProps}
      screenLoader={loading || isRefreshing}>
      <AbsherVerificationFlow />

      <View style={styles.timerSection}>
        <Text
          label={{key: 'neopRegistration.AbsherVer1'}}
          textSize="S"
          align="center"
          color={AppStylesV2.content_paragraph}
        />
        <Text
          label={formattedTime}
          textSize="XXXXL"
          align="center"
          color={AppStylesV2.content_accent}
        />
      </View>

      <Button
        label={{key: 'TryAgain.Button'}}
        type={'text_action'}
        appearance="button_large"
        onPress={handleTryAgain}
        iconName={'reloadArrow'}
        disabled={isTryAgainDisabled}
        loading={isRefreshing}
      />
      <PageSpace />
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

export default AbsherVerificationScreen;
