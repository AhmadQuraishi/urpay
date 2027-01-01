import React, {
  useRef,
  useImperativeHandle,
  useCallback,
  useState,
  useMemo,
} from 'react';
import {useNavigation} from '@react-navigation/core';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import {Util} from 'src/util';
import {useDispatch} from 'react-redux';
import {Transaction} from 'src/v2/features/transactions/apis/transactions.types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

interface IH2HCancelTransactionAlertModalProps {
  transactionDetails: Transaction;
  onSuccess: () => void;
}

export interface IH2HCancelTransactionAlertModalRef {
  close: () => void;
  open: (value: boolean) => void;
  scrollTop: () => void;
  scrollTo: (y: number) => void;
}

export const H2HCancelTransactionAlertModal = React.forwardRef<
  IH2HCancelTransactionAlertModalRef,
  IH2HCancelTransactionAlertModalProps
>((props, ref) => {
  const navigation = useNavigation<any>();
  const modalRef = useRef<BottomSheetRef>(null);
  const [isCancelled, setIsCancelled] = useState(false);
  const viewStyle = useStyle(styles);
  const dispatch = useDispatch();

  // Fix: openModal should accept a boolean parameter like the original
  const openModal = useCallback((value: boolean) => {
    setIsCancelled(value);
    modalRef.current?.open();
  }, []);

  const close = useCallback(() => {
    modalRef.current?.close();
  }, []);

  useImperativeHandle(ref, () => ({
    close,
    open: openModal, // This now accepts boolean parameter
    scrollTop: () => modalRef.current?.scrollTop(),
    scrollTo: (y: number) => modalRef.current?.scrollTo(y),
  }));

  const isCashPickup = useMemo(
    () =>
      props.transactionDetails.transactionRequestType ===
      Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_CASH,
    [props.transactionDetails.transactionRequestType]
  );

  const isAmendCancelAllowed = useMemo(
    () =>
      Util.Functions.IsItemEntitled(
        Util.Constants.ITEM_ENTITLEMENTS.CANCEL_AMEND
      )?.entitled,
    []
  );

  const isShowCancelButton = useMemo(
    () => {
      const status = props?.transactionDetails?.externalTransactionStatus;
      return (
        isAmendCancelAllowed &&
        isCashPickup &&
        status !== undefined &&
        [
          'PaymentReceivedAck',
          Util.Constants.INTERNATIONAL_TRANSACTION_STATUS.AVAILABLE,
          Util.Constants.INTERNATIONAL_TRANSACTION_STATUS.AVAIL,
        ].includes(status) &&
        isCancelled
      );
    },
    [
      isAmendCancelAllowed,
      isCashPickup,
      props.transactionDetails.externalTransactionStatus,
      isCancelled,
    ]
  );

  const cancellationInProgress = useMemo(
    () =>
      isAmendCancelAllowed &&
      props.transactionDetails.externalTransactionStatus ===
        Util.Constants.INTERNATIONAL_TRANSACTION_STATUS
          .CANCELLATION_IN_PROGRESS &&
      isCashPickup &&
      isCancelled,
    [
      isAmendCancelAllowed,
      props.transactionDetails.externalTransactionStatus,
      isCashPickup,
      isCancelled,
    ]
  );

  const handleSecondaryButton = useCallback(() => {
    close();
    if (cancellationInProgress) {
      Util.Functions.callCustomerSupport(dispatch);
    }
  }, [close, cancellationInProgress, dispatch]);

  const handlePrimaryButton = useCallback(() => {
    close();
    if (isShowCancelButton) {
      navigation.navigate(PrivateRoutes.DASHBOARD.MONEYGRAM_CANCEL, {
        id: props.transactionDetails.transactionReferenceId,
        transactionTimestamp: props.transactionDetails.transactionDateAndTime,
        onSuccess: props.onSuccess,
        mto: Util.Constants.TRANSFER_OPTIONS.H2H,
      });
    } else {
      Util.Functions.callCustomerSupport(dispatch);
    }
  }, [
    close,
    isShowCancelButton,
    navigation,
    props.transactionDetails.transactionReferenceId,
    props.transactionDetails.transactionDateAndTime,
    props.onSuccess,
    dispatch,
  ]);

  // Text content based on state
  const titleText = useMemo(() => {
    if (!isCancelled) {
      return 'IntTransfer.H2HSupport.Title';
    }
    if (cancellationInProgress) {
      return 'InTransfer.CancAgain.Title';
    }
    return 'InTransfer.CancelTra2.Header';
  }, [isCancelled, cancellationInProgress]);

  const descriptionText = useMemo(() => {
    if (!isCancelled) {
      return 'IntTransfer.H2HSupport.Des';
    }
    if (isShowCancelButton) {
      return 'InTransfer.CancelTra2.Des';
    }
    if (cancellationInProgress) {
      return 'InTransfer.CancAgain.Des';
    }
    return 'InTransfer.CancelTra3.Des';
  }, [isCancelled, isShowCancelButton, cancellationInProgress]);

  const secondaryButtonText = useMemo(() => {
    return cancellationInProgress
      ? 'CallCustomerCare.Button'
      : 'NoThanks.Button';
  }, [cancellationInProgress]);

  const primaryButtonText = useMemo(() => {
    if (!isCancelled) {
      return 'CallNow.Button';
    }
    if (isShowCancelButton || cancellationInProgress) {
      return 'CancelTransfer.Button';
    }
    return 'CallCustomerCare.Button';
  }, [isCancelled, isShowCancelButton, cancellationInProgress]);

  const primaryButtonType = useMemo(() => {
    return isCancelled ? 'primary_default' : 'negative_state';
  }, [isCancelled]);

  const footer = useMemo(() => {
    return (
      <View style={viewStyle.actions}>
        <Button
          type="secondary_default"
          label={{key: secondaryButtonText}}
          appearance="button_medium"
          onPress={handleSecondaryButton}
        />

        <View style={viewStyle.spacer} />

        <Button
          type={primaryButtonType}
          label={{key: primaryButtonText}}
          onPress={handlePrimaryButton}
          appearance="button_medium"
          disabled={cancellationInProgress}
        />
      </View>
    );
  }, [secondaryButtonText, handleSecondaryButton, primaryButtonType, primaryButtonText, handlePrimaryButton, cancellationInProgress, viewStyle]);

  return (
    <BottomSheet
      ref={modalRef}
      snapPoint={530}
      closeClickOutSide={true}
      panGestureEnabled={true}
      footerComponent={footer}>
      <View style={viewStyle.container}>
        <View style={viewStyle.content}>
          {isCancelled && (
            <Icon
              name="info"
              width={90}
              height={90}
              fill={viewStyle.content_negative}
              style={viewStyle.icon}
            />
          )}

          <Text
            weight="bold"
            align="center"
            style={[viewStyle.title, isCancelled && viewStyle.titleWithIcon]}
            textSize="XXL"
            label={{key: titleText}}
          />

          <Text
            weight="light"
            align="center"
            textSize="M"
            style={viewStyle.description}
            label={{key: descriptionText}}
          />
        </View>
      </View>
    </BottomSheet>
  );
});

export default React.memo(H2HCancelTransactionAlertModal);
