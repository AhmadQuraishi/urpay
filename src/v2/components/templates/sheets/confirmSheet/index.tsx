import React, {forwardRef, useImperativeHandle, useMemo, useRef} from 'react';
import {View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {
  BottomSheet,
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import Button from 'src/v2/components/atoms/button';
import Icon from 'src/v2/components/atoms/media/icon';
import _ from 'lodash';
import styles from './styles';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {BottomSheetSize} from 'src/v2/components/organisms/bottomSheet/constants';

interface ConfirmSheetProps {
  onConfirm: () => void;
  onCancel?: () => void;
  titleLabel: LabelTranslationType;
  descriptionLabel: LabelTranslationType;
  confirmButtonLabel: LabelTranslationType;
  cancelButtonLabel?: LabelTranslationType;
  iconName?: string;
  iconWidth?: number;
  iconHeight?: number;
  iconFill?: string;
  iconBackgroundColor?: string;
  isCheckAccount?: boolean;
  closeClickOutSide?: boolean;
  adjustToContentHeight?: boolean;
  avoidKeyboard?: boolean;
  scrollEnabled?: boolean;
  sheetSize?: BottomSheetSize;
}

export interface ConfirmSheetRef {
  open: () => void;
  close: () => void;
}

const ConfirmSheet = forwardRef<ConfirmSheetRef, ConfirmSheetProps>(
  (
    {
      onConfirm,
      onCancel,

      titleLabel,
      descriptionLabel,
      confirmButtonLabel,
      cancelButtonLabel = 'NoThanks.Button',
      iconName,
      iconWidth = 30,
      iconHeight = 42,
      iconFill,
      iconBackgroundColor,
      closeClickOutSide = false,
      adjustToContentHeight = true,
      avoidKeyboard = true,
      scrollEnabled = false,
      sheetSize = 'S',
    },
    ref
  ) => {
    const {AppStylesV2} = useTheme();
    const viewStyles = useStyle(styles);
    const bottomSheetRef = useRef<BottomSheetRef>(null);
    const insets = useSafeAreaInsets();

    useImperativeHandle(ref, () => ({
      open: () => {
        bottomSheetRef.current?.open();
      },
      close: () => {
        bottomSheetRef.current?.close();
      },
    }));

    const handleConfirm = () => {
      onConfirm();
      bottomSheetRef.current?.close();
    };

    const handleCancel = () => {
      onCancel?.();
      bottomSheetRef.current?.close();
    };

    const footerComponent = useMemo(
      () => (
        <View
          style={[
            viewStyles.footerContainer,
            {marginBottom: insets.bottom + AppStylesV2.page_padding},
          ]}>
          <Button
            type="secondary_default"
            appearance="button_medium"
            label={cancelButtonLabel}
            onPress={handleCancel}
            style={viewStyles.cancelButton}
          />
          <Button
            type="primary_default"
            appearance="button_medium"
            label={confirmButtonLabel}
            onPress={handleConfirm}
            style={viewStyles.confirmButton}
          />
        </View>
      ),
      [
        handleConfirm,
        handleCancel,
        cancelButtonLabel,
        confirmButtonLabel,
        insets,
      ]
    );

    return (
      <BottomSheet
        ref={bottomSheetRef}
        sheetSize={sheetSize}
        closeClickOutSide={closeClickOutSide}
        adjustToContentHeight={adjustToContentHeight}
        avoidKeyboard={avoidKeyboard}
        scrollEnabled={scrollEnabled}
        footerComponent={footerComponent}
        style={viewStyles.bottomSheet}>
        {iconName && (
          <View
            style={[
              viewStyles.iconContainer,
              iconBackgroundColor && {backgroundColor: iconBackgroundColor},
            ]}>
            <Icon
              name={iconName}
              width={iconWidth}
              height={iconHeight}
              fill={iconFill || AppStylesV2.primary}
            />
          </View>
        )}

        <Title textSize="XXL" label={titleLabel} style={viewStyles.title} />

        <SubTitle
          textSize="M"
          label={descriptionLabel}
          style={viewStyles.description}
          align={'center'}
        />
      </BottomSheet>
    );
  }
);

ConfirmSheet.displayName = 'ConfirmSheet';

export default ConfirmSheet;
