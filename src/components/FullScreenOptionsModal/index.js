// @flow

import type {Node} from 'react';

import React, {useCallback, useRef, useState} from 'react';
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Button from 'src/components/ButtonV2';
import Text from 'src/components/TextV2/TextV2';
import IconsV2 from 'src/components/IconsV2';
import {RadioButton} from 'src/components/InputFieldsV2';
import KeyboardAvoidingView from 'src/components/KeyboardAvoidingView';
import getTestId from 'urpay/utils/getTestId';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {useTranslation} from 'react-i18next';

type OptionType = {
  label: string,
  value: string,
};

type Props = {
  visible: boolean,
  title: string,
  options?: Array<OptionType>,
  selectedValue?: string | null,
  onSelect?: (value: string) => void,
  onCancel: () => void,
  onSave: () => void,
  saveDisabled?: boolean,
  saveLoading?: boolean,
  cancelLabel?: string,
  saveLabel?: string,
  infoText?: string,
  showOptions?: boolean,
  optionsComponent?: Node,
  showFooter?: boolean,
  footerComponent?: Node,
  headerRight?: Node,
  contentContainerStyle?: any,
  scrollEnabled?: boolean,
  children?: Node,
};

const FullScreenOptionsModal = (props: Props): Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(createStyles);
  const infoRef = useRef(null);
  const contentRef = useRef(null);
  const modalRef = useRef();
  const [showInfo, setShowInfo] = useState(false);
  const [infoAnchor, setInfoAnchor] = useState<?{
    x: number,
    y: number,
    width: number,
    height: number,
  }>(null);
  const [contentFrame, setContentFrame] = useState<?{
    x: number,
    y: number,
    width: number,
    height: number,
  }>(null);
  const [infoPopoverWidth, setInfoPopoverWidth] = useState<?number>(null);

  const {t} = useTranslation();

  const toggleInfo = useCallback(() => {
    if (!props.infoText) return;
    const measureInfo = () => {
      if (infoRef.current?.measureInWindow) {
        infoRef.current.measureInWindow(
          (x: number, y: number, width: number, height: number) => {
            setInfoAnchor({x, y, width, height});
            setShowInfo(true);
          }
        );
        return;
      }
      setShowInfo(true);
    };

    if (contentRef.current?.measureInWindow) {
      contentRef.current.measureInWindow(
        (x: number, y: number, width: number, height: number) => {
          setContentFrame({x, y, width, height});
          measureInfo();
        }
      );
      return;
    }
    measureInfo();
  }, [props.infoText]);

  const closeInfo = useCallback(() => {
    setShowInfo(false);
  }, []);

  const getInfoPopoverLeft = useCallback(() => {
    if (!infoAnchor) return AppStylesV2.page_padding;
    const windowWidth = Dimensions.get('window').width;
    const maxWidth = windowWidth - AppStylesV2.page_padding * 2;
    const popoverWidth = infoPopoverWidth || maxWidth;
    const anchorCenter = infoAnchor.x + infoAnchor.width / 2;
    const minLeft = AppStylesV2.page_padding;
    const maxLeft = windowWidth - AppStylesV2.page_padding - popoverWidth;
    const left = anchorCenter - popoverWidth / 2;
    return Math.max(minLeft, Math.min(left, maxLeft));
  }, [AppStylesV2.page_padding, infoAnchor, infoPopoverWidth]);

  const getInfoPopoverTop = useCallback(() => {
    if (!infoAnchor) return 0;
    if (contentFrame) {
      return infoAnchor.y - contentFrame.y + infoAnchor.height + 6;
    }
    return infoAnchor.y + infoAnchor.height + 6;
  }, [contentFrame, infoAnchor]);

  React.useEffect(() => {
    if (props.visible) {
      modalRef.current?.open('top');
    } else {
      modalRef.current?.close();
    }
  }, [props.visible]);

  return (
    <SliderModalV2
      ref={modalRef}
      closeClickOutSide={true}
      scrollEnabled={false}
      panGestureEnabled={true}
      onClose={props.onCancel}
      maxHeight={Platform.select({
        ios: AppStylesV2.modalHeight,
        android: Dimensions.get('window').height,
      })}>
      <View ref={contentRef} style={styles.content} collapsable={false}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}>
          <ScrollView contentContainerStyle={styles.scroll}>
            <View style={styles.headerRow}>
              <Text
                size="16"
                weight="bold"
                color={AppStylesV2.content_heading}
                style={styles.title}>
                {props.title}
              </Text>
              {props.headerRight ? (
                props.headerRight
              ) : props.infoText ? (
                <TouchableOpacity
                  ref={infoRef}
                  collapsable={false}
                  onPress={toggleInfo}
                  style={styles.infoButton}
                  activeOpacity={0.7}>
                  <IconsV2
                    name="CircleInfo"
                    width={16}
                    height={16}
                    fill={AppStylesV2.content_action}
                  />
                </TouchableOpacity>
              ) : null}
            </View>
            <View
              {...getTestId('View.f6f0b3e2-43f2-4aa7-bbc1-5b76a880e2fe')}
              style={[styles.scrollContent, props.contentContainerStyle]}>
              {props.showOptions !== false ? (
                props.optionsComponent ? (
                  props.optionsComponent
                ) : (
                  <RadioButton
                    {...getTestId(
                      'RadioButton.8f2f78d8-1c3c-4c9a-8b21-5b9f0f3a4417'
                    )}
                    options={props.options || []}
                    value={props.selectedValue}
                    onChange={props.onSelect}
                    withShadow={false}
                    color={AppStylesV2.secondary_yellow}
                    style={styles.options}
                  />
                )
              ) : null}
              {props.children}
            </View>
            <View style={styles.footer}>
              <Button
                label={t('Cancel.Button')}
                type={'secondary'}
                action={props.onCancel}
              />
              <View style={styles.footerSpacer} />
              <Button
                label={t('Save.Button')}
                action={props.onSave}
                disabled={props.saveDisabled}
                loading={props.saveLoading}
              />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
        {showInfo && props.infoText && infoAnchor ? (
          <TouchableOpacity
            activeOpacity={1}
            onPress={closeInfo}
            style={styles.infoOverlay}>
            <View
              style={[
                styles.infoPopover,
                {
                  top: getInfoPopoverTop(),
                  left: getInfoPopoverLeft(),
                  maxWidth:
                    Dimensions.get('window').width -
                    AppStylesV2.page_padding * 2,
                },
              ]}
              onLayout={(event) => {
                const width = event?.nativeEvent?.layout?.width;
                if (width && width !== infoPopoverWidth) {
                  setInfoPopoverWidth(width);
                }
              }}>
              <IconsV2
                name="CircleInfo"
                width={16}
                height={16}
                fill={AppStylesV2.content_action}
              />
              <Text
                size="12"
                weight="light"
                color={AppStylesV2.content_paragraph}
                style={styles.infoText}>
                {props.infoText}
              </Text>
            </View>
          </TouchableOpacity>
        ) : null}
      </View>
    </SliderModalV2>
  );
};

const createStyles = (AppStylesV2) =>
  StyleSheet.create({
    scroll: {
      flexGrow: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    content: {
      height:
        Platform.select({
          ios: AppStylesV2.modalHeight,
          android: Dimensions.get('window').height,
        }) * 0.95,
      paddingTop: 16,
      backgroundColor: AppStylesV2.background_default,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: AppStylesV2.page_padding,
      marginBottom: 8,
    },
    title: {
      flex: 1,
      marginRight: 8,
    },
    infoButton: {
      width: 28,
      height: 28,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
    },
    scrollContent: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingBottom: 24,
    },
    options: {
      marginBottom: 10,
    },
    footer: {
      flexGrow: 1,
      justifyContent: 'flex-end',
      paddingHorizontal: AppStylesV2.page_padding,
      paddingBottom: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_default,
    },
    footerSpacer: {
      height: 12,
    },
    infoOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
    infoPopover: {
      position: 'absolute',
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
      paddingHorizontal: 12,
      paddingVertical: 10,
      borderRadius: 12,
      backgroundColor: AppStylesV2.background_default,
      borderWidth: 1,
      borderColor: AppStylesV2.border_action,
      shadowColor: AppStylesV2.content_heading,
      shadowOpacity: 0.12,
      shadowRadius: 8,
      shadowOffset: {width: 0, height: 4},
      elevation: 4,
    },
    infoText: {
      flex: 1,
      lineHeight: 16,
    },
  });

export default FullScreenOptionsModal;
