import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useEffect,
  useMemo,
  useCallback,
} from 'react';
import {View, StyleProp, ViewStyle} from 'react-native';
import {
  BottomSheet,
  BottomSheetRef,
} from '../../../organisms/bottomSheet/index';
import Button, {ButtonType} from 'src/v2/components/atoms/button';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {
  IconSize,
  InfoModalType,
  SheetSuccessView,
} from '../../../molecules/sheetSuccessView';
import {
  BUTTON_APPEARANCE,
  BUTTON_TYPES,
} from 'src/v2/components/atoms/button/constants';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {BottomSheetSize} from 'src/v2/components/organisms/bottomSheet/constants';
interface IInfoModalProps {
  // Core props
  isOpen: boolean;
  onClose?: () => void;

  // Content props
  titleLabel: LabelTranslationType;
  messageLabel: LabelTranslationType;

  icon: {
    name: string;
    color?: string;
    style?: StyleProp<ViewStyle>;
    backgroundColor?: string;
    iconSize?: IconSize | undefined;
  };

  headerComponent?: React.ReactNode;

  primaryButton: {
    label: LabelTranslationType;
    action: () => void;
    disable?: boolean;
    type: ButtonType;
    loading?: boolean;
    preventAutoClose?: boolean;
  };

  secondaryButton?: {
    label: LabelTranslationType;
    action: () => void;
    type: ButtonType;
    disable?: boolean;
  };
  snapPoint?: number;
  // Styling
  style?: StyleProp<ViewStyle>;
  sheetSize?: BottomSheetSize;
  children?: React.ReactNode;
  modalType?: InfoModalType;
}

export interface InfoModelRef {
  open: () => void;
  close: () => void;
}

const InfoModal = forwardRef<InfoModelRef, IInfoModalProps>(
  (
    {
      isOpen,
      onClose,
      titleLabel,
      messageLabel,
      icon,
      primaryButton,
      secondaryButton,
      snapPoint,
      style,
      sheetSize,
      children,
      modalType,
      headerComponent,
    },
    ref
  ) => {
    const bottomSheetRef = useRef<BottomSheetRef>(null);
    const viewStyle = useStyle(styles);

    useEffect(() => {
      if (isOpen) {
        bottomSheetRef.current?.open();
      } else {
        bottomSheetRef.current?.close();
      }
    }, [isOpen, bottomSheetRef]);

    useImperativeHandle(ref, () => ({
      open: () => bottomSheetRef.current?.open(),
      close: () => bottomSheetRef.current?.close(),
    }));

    const handlePrimaryAction = useCallback(() => {
      primaryButton?.action?.();
      if (!primaryButton?.preventAutoClose) {
        bottomSheetRef.current?.close();
      }
    }, [primaryButton]);

    const handleSecondaryAction = useCallback(() => {
      secondaryButton?.action?.();
      bottomSheetRef.current?.close();
    }, [secondaryButton]);

    const footerComponent = useMemo(() => {
      return (
        <View style={viewStyle.footerContainer}>
          {secondaryButton && (
            <Button
              label={secondaryButton.label}
              onPress={handleSecondaryAction}
              type={secondaryButton.type || BUTTON_TYPES.SECONDARY_DEFAULT}
              appearance={BUTTON_APPEARANCE.MEDIUM}
              disabled={secondaryButton.disable}
              style={viewStyle.secondaryButton}
            />
          )}

          <Button
            label={primaryButton.label}
            onPress={handlePrimaryAction}
            disabled={primaryButton.disable}
            type={primaryButton.type}
            appearance={BUTTON_APPEARANCE.MEDIUM}
            style={viewStyle.primaryButton}
            loading={primaryButton.loading}
          />
        </View>
      );
    }, [secondaryButton, primaryButton]);

    return (
      <BottomSheet
        ref={bottomSheetRef}
        onClose={onClose}
        snapPoint={snapPoint}
        style={style}
        footerComponent={footerComponent}
        withDragHandle={true}
        sheetSize={sheetSize}>
        <SheetSuccessView
          titleLabel={titleLabel}
          messageLabel={messageLabel}
          modalType={modalType}
          headerComponent={headerComponent}
          icon={{
            name: icon.name,
            color: icon.color,
            style: icon.style,
            backgroundColor: icon.backgroundColor,
            iconSize: icon.iconSize,
          }}
        />
        {children}
      </BottomSheet>
    );
  }
);

export default React.memo(InfoModal);
