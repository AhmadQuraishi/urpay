import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useCallback,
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
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

type ISliderModalCancelTransferProps = {
  id?: string;
  getTransactionDetail: () => void;
};

export const SliderModalCancelTransfer = forwardRef<
  BottomSheetRef,
  ISliderModalCancelTransferProps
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
    open,
    close,
    scrollTop: () => modalRef.current?.scrollTop(),
    scrollTo: (y: number) => modalRef.current?.scrollTo(y),
  }));

  const handleCancelTransfer = useCallback(() => {
    close();
    navigation.navigate(PrivateRoutes.DASHBOARD.MONEYGRAM_CANCEL, {
      id: props.id,
      onSuccess: props.getTransactionDetail,
    });
  }, [close, navigation, props.id, props.getTransactionDetail]);

  const footer = useMemo(() => {
    return (
      <View style={viewStyle.actions}>
        <Button
          type="secondary_default"
          label={{key: 'No.SecondaryButton'}}
          onPress={close}
          appearance="button_medium"
        />

        <View style={viewStyle.spacer} />

        <Button
          type="primary_default"
          label={{key: 'CancelTransfer.Button'}}
          onPress={handleCancelTransfer}
          appearance="button_medium"
        />
      </View>
    );
  }, [close, handleCancelTransfer, viewStyle]);

  return (
    <BottomSheet
      ref={modalRef}
      snapPoint={600}
      closeClickOutSide={true}
      panGestureEnabled={true}
      footerComponent={footer}>
      <View style={viewStyle.container}>
        <Icon
          name="info"
          width={130}
          height={130}
          fill={viewStyle.content_negative}
          style={viewStyle.icon}
        />

        <View style={viewStyle.content}>
          <Text
            weight="bold"
            align="center"
            textSize="XXL"
            style={viewStyle.title}
            label={{key: 'InTransfer.CancelTra1.Title'}}
          />

          <Text
            weight="light"
            align="center"
            textSize="M"
            style={viewStyle.description}
            label={{key: 'InTransfer.CancelTra1.Des'}}
          />
        </View>
      </View>
    </BottomSheet>
  );
});

export default React.memo(SliderModalCancelTransfer);
