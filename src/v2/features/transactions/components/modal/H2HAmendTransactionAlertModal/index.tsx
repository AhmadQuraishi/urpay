import React, {useRef, useImperativeHandle, useCallback, useMemo} from 'react';
import {useNavigation} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import {Util} from 'src/util';
import {Transaction} from 'src/v2/features/transactions/apis/transactions.types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

type IH2HAmendTransactionAlertModalProps = {
  transactionDetails: Transaction;
  onSuccess: () => void;
};

export const H2HAmendTransactionAlertModal = React.forwardRef<
  BottomSheetRef,
  IH2HAmendTransactionAlertModalProps
>((props, ref) => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const modalRef = useRef<BottomSheetRef>(null);
  const viewStyle = useStyle(styles);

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

  const isShowAmendButton = useMemo(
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
        ].includes(status)
      );
    },
    [
      isAmendCancelAllowed,
      isCashPickup,
      props.transactionDetails.externalTransactionStatus,
    ]
  );

  const amendInProgress = useMemo(
    () =>
      isAmendCancelAllowed &&
      props.transactionDetails.externalTransactionStatus ===
        Util.Constants.INTERNATIONAL_TRANSACTION_STATUS.AMENDMENT_IN_PROGRESS &&
      isCashPickup,
    [
      isAmendCancelAllowed,
      props.transactionDetails.externalTransactionStatus,
      isCashPickup,
    ]
  );

  const close = useCallback(() => {
    modalRef.current?.close();
  }, []);

  const open = useCallback(() => {
    modalRef.current?.open();
  }, []);

  useImperativeHandle(ref, () => ({
    close,
    open,
    scrollTop: () => modalRef.current?.scrollTop(),
    scrollTo: (y: number) => modalRef.current?.scrollTo(y),
  }));

  const callCustomerSupport = useCallback(() => {
    Util.Functions.callCustomerSupport(dispatch);
  }, [dispatch]);

  const handleSecondaryButton = useCallback(() => {
    close();
    if (amendInProgress) {
      callCustomerSupport();
    }
  }, [close, amendInProgress, callCustomerSupport]);

  const handlePrimaryButton = useCallback(() => {
    close();
    if (isShowAmendButton) {
      navigation.navigate(PrivateRoutes.DASHBOARD.H2H_AMEND, {
        id: props.transactionDetails.transactionReferenceId,
        beneficiaryName:
          props.transactionDetails.beneficiaryDetails?.beneficiary
            ?.accountHolderName,
        transactionCreateDate: props.transactionDetails.transactionDateAndTime,
        onSuccess: props.onSuccess,
      });
    } else {
      callCustomerSupport();
    }
  }, [
    close,
    isShowAmendButton,
    navigation,
    props.transactionDetails.transactionReferenceId,
    props.transactionDetails.beneficiaryDetails?.beneficiary?.accountHolderName,
    props.transactionDetails.transactionDateAndTime,
    props.onSuccess,
    callCustomerSupport,
  ]);

  // Memoized text content
  const titleText = useMemo(() => {
    if (isShowAmendButton) {
      return 'IntTransfer.EdTransH.Title';
    }
    if (amendInProgress) {
      return 'IntTransfer.EditTagain.Title';
    }
    return 'IntTransfer.EdTransA.Title';
  }, [isShowAmendButton, amendInProgress]);

  const descriptionText = useMemo(() => {
    if (isShowAmendButton) {
      return 'IntTransfer.EdTransH.Des2';
    }
    if (amendInProgress) {
      return 'IntTransfer.EditTagain.Des';
    }
    return 'IntTransfer.EdTransA.Des';
  }, [isShowAmendButton, amendInProgress]);

  const secondaryButtonText = useMemo(() => {
    return amendInProgress ? 'CallCustomerCare.Button' : 'NoThanks.Button';
  }, [amendInProgress]);

  const primaryButtonText = useMemo(() => {
    if (isShowAmendButton || amendInProgress) {
      return 'EditTransferDetails.Button';
    }
    return 'CallCustomerCare.Button';
  }, [isShowAmendButton, amendInProgress]);

  const footer = useMemo(() => {
    return (
      <View style={viewStyle.actions}>
        <Button
          type="secondary_default"
          label={{key: secondaryButtonText}}
          onPress={handleSecondaryButton}
          appearance="button_medium"
        />

        <View style={viewStyle.spacer} />

        <Button
          type="primary_default"
          label={{key: primaryButtonText}}
          onPress={handlePrimaryButton}
          disabled={amendInProgress}
          appearance="button_medium"
        />
      </View>
    );
  }, [secondaryButtonText, handleSecondaryButton, primaryButtonText, handlePrimaryButton, amendInProgress, viewStyle]);

  return (
    <BottomSheet
      ref={modalRef}
      snapPoint={450}
      closeClickOutSide={true}
      panGestureEnabled={true}
      footerComponent={footer}>
      <View style={viewStyle.container}>
        <View style={viewStyle.content}>
          <Text
            weight="bold"
            align="center"
            textSize="XXL"
            style={viewStyle.title}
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

export default React.memo(H2HAmendTransactionAlertModal);
