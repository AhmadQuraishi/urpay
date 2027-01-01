import React, {
  useRef,
  useImperativeHandle,
  forwardRef,
  useCallback,
  useMemo,
} from 'react';
import { View, StyleProp, ViewStyle, Keyboard, StyleSheet } from 'react-native';
import { Portal } from 'react-native-portalize';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Modalize } from 'react-native-modalize';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from './styles.js';
import { useStyle } from 'src/Theme/useStyle';
import Title from 'src/v2/components/atoms/title';
import { LabelTranslationType } from '../../atoms/text/index.js';
import SubTitle from 'src/v2/components/atoms/subTitle';
import { BOTTOM_SHEET_SIZES, BottomSheetSize } from './constants';
import { BottomSheetContext } from './BottomSheetContext';

export interface BottomSheetProps {
  children?: React.ReactNode;
  title?: LabelTranslationType;
  subtitle?: LabelTranslationType;
  closeButton?: boolean;
  onClose?: () => void;
  withDragHandle?: boolean;
  snapPoint?: number;
  maxHeight?: number;
  closeClickOutSide?: boolean;
  panGestureEnabled?: boolean;
  avoidKeyboard?: boolean;
  scrollEnabled?: boolean;
  alwaysRendered?: boolean;
  onOpened?: () => void;
  onOverlayPress?: () => void;
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  overlayStyle?: StyleProp<ViewStyle>;
  footerComponent?: React.ReactNode;
  adjustToContentHeight?: boolean;
  sheetSize?: BottomSheetSize;
}

export interface BottomSheetRef {
  open: () => void;
  close: () => void;
  scrollTop: () => void;
  scrollTo: (y: number) => void;
}

export const BottomSheet = forwardRef<BottomSheetRef, BottomSheetProps>(
  (props, ref) => {
    const {
      children,
      title,
      subtitle,
      closeButton,
      onClose,
      withDragHandle = true,
      closeClickOutSide = true,
      panGestureEnabled = true,
      scrollEnabled = false,
      alwaysRendered = true,
      onOpened,
      onOverlayPress,
      footerComponent,
      style,
      sheetSize = 'S',
      containerStyle,
    } = props;

    const { top } = useSafeAreaInsets();
    const viewStyle = useStyle(styles);

    const modalRef = useRef<Modalize>(null);
    const modalContentRef = useRef<any>(null);

    const modalStyle = useMemo(() => {
      return [viewStyle.modalStyle, style];
    }, [viewStyle.modalStyle, style]);

    const compinedContainerStyle = useMemo(() => {
      return [viewStyle.containerStyle, containerStyle];
    }, [viewStyle.containerStyle, containerStyle]);

    const handleClose = useCallback(() => {
      onClose && onClose();
    }, [onClose, alwaysRendered]);

    const handleOpened = useCallback(() => {
      onOpened && onOpened();
    }, [onOpened]);

    const handleOverlayPress = useCallback(() => {
      onOverlayPress && onOverlayPress();
    }, [onOverlayPress]);

    const open = useCallback(() => {
      Keyboard.dismiss();
      modalRef.current?.open();
    }, [alwaysRendered]);

    const close = useCallback(() => {
      modalRef.current?.close();
    }, [alwaysRendered]);

    useImperativeHandle(ref, () => ({
      open,
      close,
      scrollTop: () => {
        modalContentRef.current?.scrollTo({ x: 0, y: 0, animated: true });
      },
      scrollTo: (y: number) => {
        modalContentRef.current?.scrollTo({ y, animated: true });
      },
    }));

    const FooterWrapper = useMemo(() => {
      if (!footerComponent) {
        return null;
      }
      return <View style={viewStyle.footerWrapper}>{footerComponent}</View>;
    }, [footerComponent, viewStyle.footerWrapper]);

    const headerComponent = useMemo(() => {
      return (
        <>
          {withDragHandle && (
            <View style={viewStyle.dragHandle}>
              <View style={viewStyle.dragHandleBar} />
            </View>
          )}

          {/* {sheetSize === 'L' && (
            <Button
              iconName="Close"
              appearance="button_large"
              type={'icon_secondary'}
              onPress={close}
              style={viewStyle.closeButtonAbsolute}
            />
          )
          } */}

          {(title || subtitle || closeButton) && (
            <View style={viewStyle.headerContainerWrapper}>
              {(title || subtitle) && (
                <View style={viewStyle.headerContainer}>
                  {title && (
                    <View style={viewStyle.titleContainer}>
                      <Title label={title} textSize="XXL" weight="bold" />
                    </View>
                  )}
                  {subtitle && (
                    <View style={viewStyle.subtitleContainer}>
                      <SubTitle label={subtitle} textSize="S" />
                    </View>
                  )}
                </View>
              )}
              {/* {closeButton && (
                <View style={viewStyle.closeButtonContainer}>
                  <Button
                    style={{paddingVertical: 0}}
                    onPress={close}
                    iconName="close"
                    type={BUTTON_TYPES.ICON_ACTION}
                    appearance={BUTTON_APPEARANCE.SMALL}
                    iconFill={viewStyle.closeButtonIconFill}
                  />
                </View>
              )} */}
            </View>
          )}
        </>
      );
    }, [
      title,
      subtitle,
      viewStyle.headerContainer,
      withDragHandle,
      closeButton,
    ]);

    const scrollViewProps = useMemo(
      () => ({
        scrollEnabled,
        keyboardDismissMode: 'on-drag' as const,
        keyboardShouldPersistTaps: 'always' as const,
        bounces: true,
      }),
      [scrollEnabled]
    );

    const size = useMemo(() => BOTTOM_SHEET_SIZES[sheetSize], [sheetSize]);

    return (
      <Portal>
        <BottomSheetContext.Provider value={true}>
          <Modalize
            HeaderComponent={headerComponent}
            ref={modalRef}
            contentRef={modalContentRef}
            withHandle={false}
            onClosed={handleClose}
            onOpened={handleOpened}
            onOverlayPress={handleOverlayPress}
            closeOnOverlayTap={closeClickOutSide}
            panGestureEnabled={panGestureEnabled}
            adjustToContentHeight={sheetSize === 'S' ? true : false}
            modalHeight={sheetSize === 'S' ? undefined : size}
            modalTopOffset={top}
            scrollViewProps={scrollViewProps}
            openAnimationConfig={{
              timing: { duration: 100 },
            }}
            modalStyle={modalStyle}
            overlayStyle={viewStyle.overlayStyle}
            FooterComponent={FooterWrapper}
            snapPoint={size}
          >
            <View style={compinedContainerStyle}>{children}</View>
          </Modalize>
        </BottomSheetContext.Provider>
      </Portal>
    );
  }
);

export default React.memo(BottomSheet);
