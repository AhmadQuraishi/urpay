import React, {useRef, useImperativeHandle, useCallback, useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';

type Props = {
  nextStep: () => void;
};

const CancelTransactionAlertModal = React.forwardRef<BottomSheetRef, Props>(
  (props, ref) => {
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

    const handleCancel = useCallback(() => {
      close();
      props.nextStep();
    }, [close, props.nextStep]);

    const footer = useMemo(() => {
      return (
        <View style={viewStyle.actions}>
          <Button
            type="secondary_default"
            label={{key: 'NoThanks.Button'}}
            onPress={close}
            appearance="button_medium"
          />
          <PageSpace size={8} />

          <Button
            type="primary_default"
            label={{key: 'CancelTransfer.Button'}}
            onPress={handleCancel}
            appearance="button_medium"
          />
        </View>
      );
    }, [close, handleCancel, viewStyle]);

    return (
      <BottomSheet
        ref={modalRef}
        snapPoint={470}
        closeClickOutSide={true}
        panGestureEnabled={true}
        footerComponent={footer}>
        <View style={viewStyle.container}>
          <Icon
            name="info"
            width={90}
            height={90}
            fill={viewStyle.content_negative}
            style={viewStyle.icon}
          />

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
              style={viewStyle.description}
              textSize="M"
              label={{key: 'InTransfer.CancelTra1.Des'}}
            />
          </View>
        </View>
      </BottomSheet>
    );
  }
);

export default React.memo(CancelTransactionAlertModal);
