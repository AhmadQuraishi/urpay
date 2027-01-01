import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useCallback,
  useMemo,
} from 'react';
import {View, StyleSheet} from 'react-native';
import BottomSheet from 'src/v2/components/organisms/bottomSheet';
import {useStyle} from 'src/Theme/useStyle';
import IconButton from 'src/v2/components/molecules/iconButton';
import Card from 'src/v2/components/atoms/card';
import { useTheme } from 'src/Theme/useTheme';

export interface MoneyRequestOptionsSheetRef {
  open: () => void;
  close: () => void;
}

interface IMoneyRequestOptionsSheetProps {
  onQRCodePress: () => void;
  onMobileNumberPress: () => void;
}

const MoneyRequestOptionsSheet = forwardRef<
  MoneyRequestOptionsSheetRef,
  IMoneyRequestOptionsSheetProps
>(({onQRCodePress, onMobileNumberPress}, ref) => {
  const bottomSheetRef = useRef<any>(null);
    const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);

  useImperativeHandle(ref, () => ({
    open: () => {
      bottomSheetRef.current?.open();
    },
    close: () => {
      bottomSheetRef.current?.close();
    },
  }));

  const handleQRCodePress = useCallback(() => {
    bottomSheetRef.current?.close();
    setTimeout(() => {
      onQRCodePress();
    }, 300);
  }, [onQRCodePress]);

  const handleMobileNumberPress = useCallback(() => {
    bottomSheetRef.current?.close();
    setTimeout(() => {
      onMobileNumberPress();
    }, 300);
  }, [onMobileNumberPress]);

  const footer = useMemo(
    () => (
      <View style={style.optionsContainer}>
        <Card style={style.optionWrapper}>
          <IconButton
            label={{key: 'QRCode.Button'}}
            iconName="QRIcon"
            onPress={handleQRCodePress}
            appearance="button_large"
            type="icon_secondary"
            textColor={AppStylesV2.content_paragraph}
          />
        </Card>
        <Card style={style.optionWrapper}>
          <IconButton
            label={{key: 'MobileNumber.Button'}}
            iconName="Mobile"
            onPress={handleMobileNumberPress}
            appearance="button_large"
            type="icon_secondary"
            textColor={AppStylesV2.content_paragraph}
          />
        </Card>
      </View>
    ),
    [
      style.optionsContainer,
      style.optionWrapper,
      handleQRCodePress,
      handleMobileNumberPress,
    ]
  );

  return (
    <BottomSheet ref={bottomSheetRef} sheetSize="S" footerComponent={footer} />
  );
});

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    optionsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      gap: 16,
    },
    optionWrapper: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
  });

export default React.memo(MoneyRequestOptionsSheet);
