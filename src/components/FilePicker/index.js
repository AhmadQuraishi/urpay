//@flow

import type {Node} from 'react';

import * as React from 'react';
import {forwardRef, useCallback, useImperativeHandle, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, TouchableOpacity, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useDispatch} from 'react-redux';
import type {SliderRefProps} from '../../container/transactions.list/accountListDetails/index.type';
import {PageSpace} from '../PageSpace';
import {SliderModalV2} from '../SliderModalV2/sliderModalV2.js';
import Text from '../TextV2/TextV2';
import {SetToast} from '../../redux/redux.actions';
import {chooseImage, openCamera, chooseFile} from './utils';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const {width, height} = Dimensions.get('window');

type Props = {
  fileSizeExceedErrorMsg?: string,
  onChooseFile?: (
    image: Record<string, number | string>
  ) => Promise<void> | void,
};

export const FilePickerSheet: React$AbstractComponent<Props, Object> =
  forwardRef((props, ref): Node => {
    const {t} = useTranslation();

    const {bottom} = useSafeAreaInsets();
    const dispatch = useDispatch();
    const {AppStylesV2} = useTheme();
    const styles = useStyle(style);

    const modalRef = useRef<SliderRefProps>(null);

    const openModal = () => modalRef.current?.open();
    const closeModal = () => modalRef.current?.close();

    useImperativeHandle(ref, () => ({
      open: openModal,
      close: closeModal,
    }));

    const handleFileSizeExceeded = useCallback(() => {
      closeModal();
      if (props.fileSizeExceedErrorMsg) {
        dispatch(SetToast(props.fileSizeExceedErrorMsg, 'danger'));
      }
    }, [dispatch, props?.fileSizeExceedErrorMsg]);

    const selectImageFromGallery = useCallback(async () => {
      const result = await chooseImage();
      if (result === 'FILE_SIZE_EXCEEDED') {
        handleFileSizeExceeded();
        return;
      }
      if (result) {
        await props.onChooseFile?.(result);
      }
    }, [props.onChooseFile, dispatch, handleFileSizeExceeded]);

    const selectImageFromCamera = useCallback(async () => {
      const result = await openCamera();
      if (result === 'FILE_SIZE_EXCEEDED') {
        handleFileSizeExceeded();
        return;
      }
      if (result) {
        await props.onChooseFile?.(result);
      }
    }, [props.onChooseFile, dispatch, handleFileSizeExceeded]);

    const selectFile = useCallback(async () => {
      const result = await chooseFile();
      if (result === 'FILE_SIZE_EXCEEDED') {
        handleFileSizeExceeded();
        return;
      }
      if (result) {
        await props.onChooseFile?.(result);
      }
    }, [props.onChooseFile, dispatch, handleFileSizeExceeded]);

    return (
      <SliderModalV2
        ref={modalRef}
        onClose={() => {}}
        withHeader={false}
        autoCalculateHeight
        snapPoint={height * 0.4}
        bgColor={'transparent'}>
        <View style={styles.container}>
          <View style={styles.contentContainer}>
            <Text
              size="12"
              weight="light"
              color={AppStylesV2.content_paragraph}
              align="center">
              {t('imagePicker.title')}
            </Text>

            <PageSpace />
            <View style={styles.line} />

            <PageSpace />
            <TouchableOpacity onPress={selectImageFromCamera}>
              <Text size="20" color={AppStylesV2.content_accent} align="center">
                {t('imagePicker.camera')}
              </Text>
            </TouchableOpacity>

            <PageSpace />
            <View style={styles.line} />
            <PageSpace />
            <TouchableOpacity onPress={selectImageFromGallery}>
              <Text size="20" color={AppStylesV2.content_accent} align="center">
                {t('imagePicker.library')}
              </Text>
            </TouchableOpacity>

            <PageSpace />
            <View style={styles.line} />
            <PageSpace />
            <TouchableOpacity onPress={selectFile}>
              <Text size="20" color={AppStylesV2.content_accent} align="center">
                {t('imagePicker.ChooseFilesChooseFiles')}
              </Text>
            </TouchableOpacity>
          </View>

          <PageSpace />
          <TouchableOpacity onPress={closeModal} style={styles.cancelContainer}>
            <Text size="20" color={AppStylesV2.content_accent} align="center">
              {t('Cancel.Button')}
            </Text>
          </TouchableOpacity>
        </View>
      </SliderModalV2>
    );
  });

const style = (AppStylesV2) =>
  StyleSheet.create({
    cancelContainer: {
      height: 50,
      backgroundColor: AppStylesV2.background_dark,
      borderRadius: 10,
      justifyContent: 'center',
    },
    line: {
      height: 1,
      width,
      backgroundColor: AppStylesV2.content_inverted,
      opacity: 0.1,
    },
    contentContainer: {
      backgroundColor: AppStylesV2.background_dark,
      paddingVertical: AppStylesV2.page_padding,
      borderRadius: 10,
    },
    container: {
      marginHorizontal: AppStylesV2.page_padding,
    },
  });
