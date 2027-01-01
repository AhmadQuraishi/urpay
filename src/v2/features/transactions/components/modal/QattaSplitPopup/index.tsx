import React, {
  useRef,
  useImperativeHandle,
  useCallback,
  useMemo,
  useState,
} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import {Util} from 'src/util';
import QattaCard from 'src/v2/features/transactions/components/molecules/QattaCard';
import Button from 'src/v2/components/atoms/button';
import {QATTA_CARD_VARIANTS} from './constants';

type IQattaSplitPopupProps = {
  onIconPressed: (
    value: 'INDIVIDUAL' | 'GROUP',
    onSuccess?: () => void
  ) => void;
  onSuccess?: () => void;
};

type QattaType = 'INDIVIDUAL' | 'GROUP';

export const QattaSplitPopup = React.forwardRef<
  BottomSheetRef,
  IQattaSplitPopupProps
>((props, ref) => {
  const modalRef = useRef<BottomSheetRef>(null);
  const viewStyle = useStyle(styles);
  const [selectedType, setSelectedType] = useState<QattaType | null>(null);

  const open = useCallback(() => {
    setSelectedType(null);
    modalRef.current?.open();
  }, []);

  const close = useCallback(() => {
    setSelectedType(null);
    modalRef.current?.close();
  }, []);

  useImperativeHandle(ref, () => ({
    open,
    close,
    scrollTop: () => modalRef.current?.scrollTop(),
    scrollTo: (y: number) => modalRef.current?.scrollTo(y),
  }));

  const snapPoint = useCallback(() => {
    return Util.Functions.GetDeviceDimensions().height / 3;
  }, []);

  const handleSelect = useCallback((value: QattaType) => {
    setSelectedType(value);
  }, []);

  const handleCancel = useCallback(() => {
    close();
  }, [close]);

  const handleNext = useCallback(() => {
    if (!selectedType) {
      return;
    }
    props.onIconPressed(selectedType, props.onSuccess);
  }, [props, selectedType]);

  const getCardColors = useCallback(
    (type: QattaType) => {
      const isSelected = selectedType === type;
      const variant = isSelected
        ? QATTA_CARD_VARIANTS.SELECTED
        : QATTA_CARD_VARIANTS.DEFAULT;
      const variantStyle = viewStyle[variant];
      return {
        cardStyle: variantStyle,
        iconColor: variantStyle.color,
        textColor: variantStyle.color,
      };
    },
    [selectedType, viewStyle]
  );

  const footer = useMemo(() => {
    return (
      <View style={viewStyle.footerContainer}>
        <Button
          style={viewStyle.footerButton}
          label={{key: 'Cancel.Button'}}
          appearance="button_large"
          type="secondary_default"
          onPress={handleCancel}
        />
        <Button
          style={viewStyle.footerButton}
          label={{key: 'Next.Button'}}
          appearance="button_large"
          type="primary_default"
          onPress={handleNext}
          disabled={!selectedType}
        />
      </View>
    );
  }, [
    handleCancel,
    handleNext,
    selectedType,
    viewStyle.footerButton,
    viewStyle.footerContainer,
  ]);

  return (
    <BottomSheet
      ref={modalRef}
      snapPoint={snapPoint()}
      closeClickOutSide={true}
      panGestureEnabled={true}
      footerComponent={footer}>
      <View style={viewStyle.container}>
        <Text
          weight="regular"
          align="center"
          style={viewStyle.title}
          textSize="XXL"
          label={{key: 'QattaN.Entry.Title'}}
        />

        <View style={viewStyle.cardContainer}>
          <QattaCard
            icon="SplitTransactionDetail"
            label={'QattaN.Entry.IconicButton1'}
            onPress={() => handleSelect('INDIVIDUAL')}
            {...getCardColors('INDIVIDUAL')}
          />

          <QattaCard
            icon="twoUsersClose"
            label={'QattaN.Entry.IconicButton2'}
            onPress={() => handleSelect('GROUP')}
            {...getCardColors('GROUP')}
          />
        </View>
      </View>
    </BottomSheet>
  );
});

export default React.memo(QattaSplitPopup);
