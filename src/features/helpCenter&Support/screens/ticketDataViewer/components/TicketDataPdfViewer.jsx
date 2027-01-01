import React, {useState, useRef, useLayoutEffect} from 'react';
import {
  View,
  ActivityIndicator,
  Platform,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Pdf from 'react-native-pdf';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import {SetToast} from 'urpay/redux/redux.actions';
import {Avatar} from 'src/components/Avatar';
import Button from 'src/components/ButtonV2';
import {useStyle} from 'src/Theme/useStyle';
import {Util} from 'urpay/utils';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';

const width = Util.Functions.GetDeviceDimensions().width;
const bottomViewHeight = 56 + 2 * 24;

export const TicketDataPdfViewer = ({
  loading = false,
  isError = false,
  pdfUri = '',
  fileName = 'ticket-data.pdf',
  onDownloadSuccess,
  onPressRetry,
  containerStyle,
}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const {bottom = 10} = useSafeAreaInsets();

  const [pdfHeight, setPdfHeight] = useState(530);
  const viewRef = useRef();

  const parentStyle = [styles.pdfContainer, containerStyle];

  useLayoutEffect(() => {
    viewRef.current?.measure?.((x, y, w, viewHeight) => {
      const newHeight = width / (375 / pdfHeight);
      const adjustedHeight = Math.min(newHeight, viewHeight - bottomViewHeight);
      Util.Functions.LayoutAnimation('easeInEaseOut');
      setPdfHeight(adjustedHeight || pdfHeight);
    });
  }, [pdfUri, loading]);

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
      dispatch(SetToast(t('General.DownloadSuccess'), 'success'));
      if (typeof onDownloadSuccess === 'function') {
        onDownloadSuccess();
      }
    } catch (e) {
      dispatch(SetToast(t('Consent.Secrvice.ErrorMsg'), 'danger'));
    }
  };

  const handlePressRetry = () => {
    if (typeof onPressRetry === 'function') {
      return onPressRetry();
    }
  };

  if (loading) {
    return (
      <View {...getTestId('View.ticket-data-loading')} style={parentStyle}>
        <ActivityIndicator
          {...getTestId('ActivityIndicator.ticket-data-loading')}
          size={'large'}
          color={AppStylesV2.background_action}
        />
      </View>
    );
  }

  if (!pdfUri || isError) {
    return (
      <>
        <View {...getTestId('View.ticket-data-error')} style={parentStyle}>
          <View
            {...getTestId('View.ticket-data-error-container')}
            style={styles.errorContainer}>
            <Avatar
              bgColor={AppStylesV2.skeleton_secondary}
              size={120}
              name={'NoteRemove'}
              color={AppStylesV2.content_paragraph}
            />
          </View>
        </View>
        <View
          {...getTestId('View.ticket-data-error-buttons')}
          style={[styles.errorButtonContainer, {paddingBottom: bottom + 8}]}>
          <Button
            label={t('General.Done')}
            action={navigation.goBack}
            type={'primary'}
          />
          <View style={{height: 12}} />
          <Button
            icon={'Refresh'}
            action={handlePressRetry}
            type={'secondary'}
          />
        </View>
      </>
    );
  }

  return (
    <View
      {...getTestId('View.ticket-data-pdf')}
      collapsable={false}
      ref={viewRef}
      style={[{flex: 1}, containerStyle]}>
      <Pdf
        {...getTestId('Pdf.ticket-data-pdf')}
        onError={(onError) => {
          console.error('PDF Error', onError);
        }}
        style={{width, height: pdfHeight}}
        source={{
          uri: Platform.OS === 'android' ? 'file://' + pdfUri : pdfUri,
        }}
      />
      <View
        {...getTestId('View.ticket-data-footer')}
        style={[styles.bottomView, {height: bottomViewHeight}]}>
        <TouchableOpacity
          style={styles.downloadButton}
          onPress={onDownloadPress}>
          <Avatar
            style={{marginVertical: 12}}
            name={'DownloadPDF'}
            size={56}
            bgColor={AppStylesV2.background_light}
            type={'icon'}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    pdfContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    errorContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 24,
    },
    errorButtonContainer: {
      paddingHorizontal: 24,
      paddingTop: 24,
    },
    bottomView: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: AppStylesV2?.background_default || '#FFFFFF',
      justifyContent: 'center',
      alignItems: 'center',
      borderTopWidth: 1,
      borderTopColor: AppStylesV2?.border_light || '#E5E5E5',
    },
    downloadButton: {
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

export default TicketDataPdfViewer;
