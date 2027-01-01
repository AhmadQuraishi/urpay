// @flow

import getTestId from 'src/util/getTestId';
import * as React from 'react';
import {
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SliderModalV2 } from 'src/components/SliderModalV2/sliderModalV2';
import { PageSpace, TextV2 } from 'src/components';
import Button from 'src/components/ButtonV2';
import { Util } from 'src/util';
import { useNavigation } from '@react-navigation/core';
import { PrivateRoutes } from 'src/routes/RoutesList';
import Icon from 'src/components/IconsV2';
import { useTheme } from 'src/Theme/useTheme';

export const H2HCancelTransactionAlertModal = React.forwardRef((props, ref) => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const modalRef = useRef();
  const navigation = useNavigation();
  const [isCancelled, setIsCancelled] = useState(false);

  useImperativeHandle(ref, () => ({
    close: () => modalRef.current.close(),
    open: open,
  }));
  const isAmendCancelAllowed = useMemo(
    () =>
      Util.Functions.IsItemEntitled(
        Util.Constants.ITEM_ENTITLEMENTS.CANCEL_AMEND
      )?.entitled,
    []
  );

  const isShowCancelButton = useMemo(
    () => isAmendCancelAllowed && isCancelled,
    [isAmendCancelAllowed, isCancelled]
  );

  const cancellationInProgress = useMemo(
    () =>
      isAmendCancelAllowed &&
      props.transactionDetails.externalTransactionStatus ===
      Util.Constants.INTERNATIONAL_TRANSACTION_STATUS
        .CANCELLATION_IN_PROGRESS &&
      isCancelled,
    [
      isAmendCancelAllowed,
      props.transactionDetails.externalTransactionStatus,
      isCancelled,
    ]
  );

  const open = useCallback((value) => {
    setIsCancelled(value);
    modalRef.current.open('top');
  }, []);

  const buttonSecondary = React.useCallback(() => {
    modalRef.current.close();
  }, [cancellationInProgress]);

  const buttonPrimary = useCallback(() => {
    modalRef.current.close();
    if (isShowCancelButton) {
      navigation.navigate(PrivateRoutes.DASHBOARD.CANCEL_TRANSFER, {
        id: props.transactionDetails.transactionReferenceId,
        transactionTimestamp: props.transactionDetails.transactionDateAndTime,
        onSuccess: props.onSuccess,
        mto: Util.Constants.TRANSFER_OPTIONS.H2H,
      });
    }
  }, [
    isShowCancelButton,
    navigation,
    props.transactionDetails.transactionReferenceId,
    props.transactionDetails.transactionDateAndTime,
    props.onSuccess,
  ]);

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.ada18605-24bf-4865-ba24-bd39e56592e1')}
      ref={modalRef}
      snapPoint={530}
      maxHeight={450}
      autoCalculateHeight={true}
      style={{
        backgroundColor: AppStylesV2.background_default,
      }}>
      <View
        {...getTestId('View.5e08abd4-f636-4ac1-b2b7-2eab223a3209')}
        style={{
          justifyContent: 'space-between',
          alignItems: 'center',
          flex: 1,
          marginHorizontal: 0,
        }}>
        <View
          {...getTestId('View.8939f714-0e6c-4ad7-923f-8f1b726d199e')}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 15,
          }}>
          {!!isCancelled && (
            <Icon
              {...getTestId('Icon.1e7153ca-53a2-4445-b310-155f17cf8382')}
              name={'Info'}
              width={90}
              height={90}
              fill={AppStylesV2.content_negative}
            />
          )}

          <TextV2
            {...getTestId('TextV2.5fed6c65-1adf-48f3-beca-3be9eb366dd3')}
            size={24}
            weight={'bold'}
            color={AppStylesV2.content_heading}
            style={{
              marginBottom: 15,
              marginTop: isCancelled ? 25 : 0,
              textAlign: 'center',
            }}>
            {t(
              !isCancelled
                ? 'IntTransfer.H2HSupport.Title'
                : cancellationInProgress
                  ? 'InTransfer.CancAgain.Title'
                  : 'InTransfer.CancelTra2.Header'
            )}
          </TextV2>
          <TextV2
            {...getTestId('TextV2.2b76dcf5-78e3-4a92-a644-5a4dbfb2ddce')}
            size={16}
            weight={'light'}
            color={AppStylesV2.content_paragraph}
            style={{ textAlign: 'center', paddingHorizontal: 12 }}>
            {t(
              cancellationInProgress
                ? 'InTransfer.CancAgain.Des'
                : 'InTransfer.CancelTra2.Des'
            )}
          </TextV2>
        </View>
        <View
          {...getTestId('View.191cda33-b9eb-4f61-b81d-a64a93a1a638')}
          style={{ width: '100%', paddingHorizontal: 16 }}>
          <Button
            label={t(
              cancellationInProgress ? 'NoThanks.Button' : 'NoThanks.Button'
            )}
            action={buttonSecondary}
            type={'secondary'}
          />
          <PageSpace
            {...getTestId('PageSpace.f2ebf653-a31e-450e-b6b9-31598271c8ab')}
            size={8}
          />
          <Button
            label={t(
              isShowCancelButton || cancellationInProgress
                ? 'CancelTransfer.Button'
                : 'general.close'
            )}
            disabled={cancellationInProgress}
            action={buttonPrimary}
            type={isCancelled ? 'primary' : 'cancel'}
          />
        </View>
      </View>
    </SliderModalV2>
  );
});
