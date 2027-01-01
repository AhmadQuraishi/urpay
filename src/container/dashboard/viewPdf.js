// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {forwardRef, useLayoutEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {ActivityIndicator, Platform, View} from 'react-native';
import Pdf from 'react-native-pdf';
import {Util} from 'urpay/utils';
import style from './taxInvoice.style';
import RNFS from 'react-native-fs';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import {Avatar} from '../../components/Avatar';
import Text from '../../components/TextV2';
import Button from '../../components/ButtonV2';
import {useNavigation} from '@react-navigation/core';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Share from 'react-native-share';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const width = Util.Functions.GetDeviceDimensions().width;
const bottomViewHeight = 56 + 2 * 24;

export type ViewPDFPropType = {
  autoScaleHeight?: boolean,
  pdfHeight?: number,
  footerHeight?: number,
  containerStyle?: ViewStyle,
  onDownloadSuccess?: () => any,
  onPressHome?: () => any,
  onPressRetry?: () => any,
  loading?: boolean,
  isError?: boolean,
  pdfUri: string,
  onSetError?: () => any,
  fileName: string,
};

export type ComponentRefType = {
  downloadPDF: () => Promise<void>,
};

const ViewPDF: React.AbstractComponent<ViewPDFPropType, ComponentRefType> =
  forwardRef((props, ref): React.Node => {
    const {AppStylesV2} = useTheme();
    const styles = useStyle(style);
    const {
      loading,
      isError,
      fileName,
      pdfUri,
      containerStyle,
      onDownloadSuccess,
      autoScaleHeight = true,
      footerHeight = bottomViewHeight,
      onSetError,
    } = props;
    const [pdfHeight, setPdfHeight] = useState(props.pdfHeight || 530);
    const viewRef = useRef<any>();

    const dispatch = useDispatch();
    const navigation = useNavigation();
    const {t, i18n} = useTranslation();
    const {bottom = 10} = useSafeAreaInsets();

    const parentStyle = [styles.pdfContainer, containerStyle];

    useLayoutEffect(() => {
      viewRef.current?.measure?.((x, y, w, viewHeight) => {
        if (autoScaleHeight) {
          const newHeight = width / (375 / pdfHeight);
          const adjustedHeight =
            newHeight > viewHeight - footerHeight
              ? viewHeight - footerHeight
              : newHeight;
          Util.Functions.LayoutAnimation('easeInEaseOut');
          setPdfHeight(adjustedHeight || pdfHeight);
        }
      });
    }, [pdfUri, loading, footerHeight]);

    React.useImperativeHandle(ref, () => ({
      downloadPDF: onDownloadPress,
    }));

    const onDownloadPress = async () => {
      try {
        if (Platform.OS === 'ios') {
          const options = {
            url: pdfUri,
            type: 'application/pdf',
            saveToFiles: true,
          };
          await Share.open(options);
        } else {
          const path = `${RNFS.DownloadDirectoryPath}/${fileName}`;
          await RNFS.copyFile(pdfUri, path);
        }
        dispatch(SetToast(t('Zatca.Download.SuccessMsg'), 'success'));
        if (typeof onDownloadSuccess === 'function') {
          onDownloadSuccess();
        }
      } catch (e) {
        console.error('onDownloadPress', e);
      }
    };

    const onPressHome = () => {
      if (typeof props.onPressHome === 'function') {
        return props.onPressHome();
      }
      navigation.goBack();
    };

    if (loading) {
      return (
        <View
          {...getTestId('View.f1b2dcbe-8601-4fd8-9693-dc30f9f1dc68')}
          style={parentStyle}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.a17aa69f-935f-4dc3-9234-e492d755eb28'
            )}
            size={'large'}
            color={AppStylesV2.background_action}
          />
          <Text
            {...getTestId('Text.db0dad76-00d2-4906-9229-e1efe3a912bf')}
            size={14}
            color={AppStylesV2.content_paragraph}
            weight={'light'}
            align={'center'}
            style={{marginTop: 8}}>
            {'Loading...'}
          </Text>
        </View>
      );
    }

    if (!pdfUri || isError) {
      return (
        <>
          <View
            {...getTestId('View.1a93d03f-c9ab-4fa8-9e5f-c4db00132023')}
            style={parentStyle}>
            <View
              {...getTestId('View.e0e68445-e081-4a5d-950f-7f244c4bf015')}
              style={styles.errorContainer}>
              <Avatar
                bgColor={AppStylesV2.skeleton_secondary}
                size={120}
                name={'NoteRemove'}
                color={AppStylesV2.content_paragraph}
              />
              <Text
                {...getTestId('Text.83927c92-2f2d-4d80-80df-5474e8a6db79')}
                style={{marginTop: 24, marginBottom: 8}}
                size={24}
                color={AppStylesV2.content_paragraph}
                weight={'regular'}
                align={'center'}>
                {t('Zatca.Invoice.Title')}
              </Text>
              <Text
                {...getTestId('Text.ba13bd34-c33d-4394-9fda-a02a87ec7843')}
                size={14}
                color={AppStylesV2.content_paragraph}
                weight={'light'}
                align={'center'}>
                {t('Zatca.Invioce.Description')}
              </Text>
            </View>
          </View>
          <View
            {...getTestId('View.8bba8be6-308e-4c7b-9364-f8782d8eb05e')}
            style={[styles.errorButtonContainer, {paddingBottom: bottom + 8}]}>
            <Button
              label={t('General.Done')}
              action={onPressHome}
              type={'primary'}
            />
          </View>
        </>
      );
    }

    return (
      <View
        {...getTestId('View.256bd605-de2c-4ce8-8e70-25fea7eb0dcf')}
        collapsable={false}
        ref={viewRef}
        style={[{flex: 1}, containerStyle]}>
        <Pdf
          {...getTestId('Pdf.a7f98b68-0bab-4c71-aada-b1a90d208273')}
          onError={(onError) => {
            onSetError?.(true);
            console.error('PDF', onError);
          }}
          style={{width, height: pdfHeight}}
          source={{
            uri: Platform.OS === 'android' ? 'file://' + pdfUri : pdfUri,
          }}
        />
        {footerHeight > 0 && (
          <View
            {...getTestId('View.aa3aafd0-7657-4092-8a2f-991e989cf37c')}
            style={[styles.bottomView, {height: footerHeight}]}>
            <Avatar
              style={{marginVertical: 12}}
              name={'DownloadPDF'}
              size={56}
              bgColor={AppStylesV2.background_light}
              type={'icon'}
              onPress={onDownloadPress}
            />
          </View>
        )}
      </View>
    );
  });

export default ViewPDF;
