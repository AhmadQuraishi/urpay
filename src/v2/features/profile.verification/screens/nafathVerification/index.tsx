import React, {useMemo} from 'react';
import {ActivityIndicator, View} from 'react-native';
import Screen from 'src/v2/components/templates/screens/screen';
import {useNafathVerificationController} from './useController';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {style} from './styles';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import ResendCodeReview from 'src/v2/components/molecules/resendCodeReview';
import {StepsFlow} from 'src/v2/features/verification';

export const NafathVerification = (): React.ReactElement => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const {
    isNumberExpired,
    isLoading,
    nafathBodyRes,
    random,
    handleButtonPress,
    stepsContents,
    handleResendAction,
    handleBack,
    handleCancel,
    upgradeConsumerRules,
  } = useNafathVerificationController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: {key: 'nafath.verification'},
      subTitleLabel: {key: 'NafathVerf.Description'},
      closeIndicator: upgradeConsumerRules?.requiresNafath ? 'POP' : 'NONE',
      onDismiss: handleBack,
      rightActions: [
        {
          label: {key: 'Cancel.Button'},
          onPress: handleCancel,
        },
      ],
    }),
    [upgradeConsumerRules?.requiresNafath, handleBack, handleCancel]
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'NafathVerf.PrimaryButton'},
        onPress: handleButtonPress,
        disabled: !nafathBodyRes?.random && !random,
      },
    }),
    [handleButtonPress, nafathBodyRes?.random, random]
  );

  return (
    <Screen headerProps={headerProps} footerProps={footerProps}>
      <View style={styles.container}>
        <View style={styles.numberContainer}>
          <Icon name="numContainer" width={250} height={220} />
          <View style={styles.numberTextContainer}>
            <Text
              label={random ?? nafathBodyRes?.random}
              color={
                isNumberExpired
                  ? AppStylesV2.content_negative
                  : AppStylesV2.content_body
              }
              textSize="XXXXL"
            />
            {isLoading && <ActivityIndicator animating={isLoading} />}
          </View>
        </View>

        <StepsFlow
          style={styles.stepsWrapper}
          contents={stepsContents}
          iconWidth={32}
          iconHeight={32}
          textMaxWidth={140}
        />

        {(nafathBodyRes?.random || random) && (
          <ResendCodeReview
            // buttonLabel={{key: 'NafathVerf.resend'}}
            buttonLabel={''}
            timer={180}
            label={{
              key: isNumberExpired
                ? 'NafathVerf.Hint1'
                : 'LoginReg.NafathVerf.Hint1',
            }}
            onPress={handleResendAction}
          />
        )}
      </View>
    </Screen>
  );
};

export default NafathVerification;
