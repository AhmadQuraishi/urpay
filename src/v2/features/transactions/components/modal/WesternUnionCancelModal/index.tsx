import React, {useRef, useImperativeHandle, useCallback, useMemo} from 'react';
import {useNavigation} from '@react-navigation/core';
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

type IWesternUnionCancelModalProps = {
  transactionDetails: Transaction;
  onSuccess?: () => void;
};

export const WesternUnionCancelModal = React.forwardRef<
  BottomSheetRef,
  IWesternUnionCancelModalProps
>((props, ref) => {
  const navigation = useNavigation<any>();
  const modalRef = useRef<BottomSheetRef>(null);
  const viewStyle = useStyle(styles);

  const open = useCallback(() => {
    modalRef.current?.open();
  }, []);

  const close = useCallback(() => {
    modalRef.current?.close();
  }, []);

  useImperativeHandle(ref, () => ({
    close,
    open,
    scrollTop: () => modalRef.current?.scrollTop(),
    scrollTo: (y: number) => modalRef.current?.scrollTo(y),
  }));

  const cancelWUTransaction = useCallback(() => {
    close();
    navigation.navigate(PrivateRoutes.DASHBOARD.MONEYGRAM_CANCEL, {
      id: props.transactionDetails.transactionReferenceId,
      onSuccess: props.onSuccess,
      mto: Util.Constants.TRANSFER_OPTIONS.WU,
      externalTransactionReferenceId:
        props.transactionDetails.externalTransactionId,
    });
  }, [
    close,
    navigation,
    props.transactionDetails.transactionReferenceId,
    props.transactionDetails.externalTransactionId,
    props.onSuccess,
  ]);

  const footer = useMemo(() => {
    return (
      <View style={viewStyle.actions}>
        <Button
          type="secondary_default"
          label={{key: 'NoThanks.Button'}}
          onPress={close}
          appearance="button_medium"
        />

        <View style={viewStyle.spacer} />

        <Button
          type="primary_default"
          label={{key: 'CancelTransfer.Button'}}
          onPress={cancelWUTransaction}
          appearance="button_medium"
        />
      </View>
    );
  }, [close, cancelWUTransaction, viewStyle]);

  return (
    <BottomSheet
      ref={modalRef}
      snapPoint={500}
      closeClickOutSide={true}
      panGestureEnabled={true}
      footerComponent={footer}>
      <View style={viewStyle.container}>
        <View style={viewStyle.content}>
          <Text
            weight="bold"
            align="center"
            style={viewStyle.title}
            textSize="XXL"
            label={{key: 'InTransfer.CancelTra1.Title'}}
          />

          <Text
            weight="light"
            align="center"
            textSize="M"
            style={viewStyle.description}
            label={{key: 'InTransfer.CancelTra2.Des'}}
          />
        </View>
      </View>
    </BottomSheet>
  );
});

export default React.memo(WesternUnionCancelModal);
