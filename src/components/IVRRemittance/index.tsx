import getTestId from 'urpay/utils/getTestId';
import React, {useMemo} from 'react';
import {SafeAreaView, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import {AppHeader} from '../AppHeaderV2';
import Button from '../ButtonV2';
import Text from '../TextV2';
import LottieView from '../LottieView';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {LOTTIE_IVR_NAME} from './constants';
import styles, {getLottieStyle} from './style';
import {useIVRRemittanceController} from './useController';
import type {IVRRemittanceProps} from './type';

export type {
  IVRRemittanceAppStyles,
  IVRRemittanceIvrStatusPayload,
  IVRRemittanceOnErrorArg,
  IVRRemittanceStatusCallbacks,
  IVRRemittanceConfirmBeneficiaryRequest,
  IVRRemittanceConfirmBeneficiaryResponse,
  UseIVRRemittanceControllerParams,
  IVRRemittanceProps,
} from './type';

const IVRRemittance = ({
  title,
  subtitle,
  hint,
  retryButtonLabel,
  onCancel,
  ...controllerParams
}: IVRRemittanceProps) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const {width} = Util.Functions.GetDeviceDimensions();
  const styling = useStyle(styles);

  const {counter, retryLoading, handleRetry, hasRetry, isRetryDisabled} =
    useIVRRemittanceController(controllerParams);

  const retryLabel = useMemo(
    () => retryButtonLabel ?? t('IVR.Transfer.Button'),
    [retryButtonLabel, t]
  );

  const lottieStyle = useMemo(() => getLottieStyle(width), [width]);

  const headerRightIcons = useMemo(
    () => [
      {
        icon: 'Cancel' as const,
        action: onCancel,
      },
    ],
    [onCancel]
  );

  return (
    <SafeAreaView
      {...getTestId('IVRRemittance.SafeArea')}
      style={styling.safeArea}>
      <AppHeader
        headerBackground={AppStylesV2.background_default}
        headerText={title}
        rightIcon={headerRightIcons}
      />
      <View {...getTestId('IVRRemittance.Main')} style={styling.main}>
        <LottieView
          {...getTestId('IVRRemittance.Lottie')}
          name={LOTTIE_IVR_NAME}
          style={lottieStyle}
        />
        <Text
          {...getTestId('IVRRemittance.Subtitle')}
          size="16"
          align={'center'}
          color={AppStylesV2.content_paragraph}
          weight={'bold'}
          style={styling.subtitle}>
          {subtitle}
        </Text>
        <Text
          {...getTestId('IVRRemittance.Counter')}
          align={'center'}
          weight={'bold'}
          size={'46'}
          color={AppStylesV2.content_heading}
          style={styling.counter}>
          {counter}
        </Text>
        {hint ? (
          <Text
            {...getTestId('IVRRemittance.Hint')}
            align={'center'}
            size={'16'}
            color={AppStylesV2.content_paragraph}
            style={styling.hint}>
            {hint}
          </Text>
        ) : null}
        {hasRetry ? (
          <Button
            type={'secondary'}
            label={retryLabel}
            icon={'IVRCallAgain'}
            iconSize={20}
            iconContainerStyle={styling.buttonIconContainer}
            action={handleRetry}
            containerStyle={styling.retryButton}
            loading={retryLoading}
            disabled={isRetryDisabled || retryLoading}
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
};

export default IVRRemittance;
