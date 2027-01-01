//@flow

import type {Node} from 'react';

import {AppHeader} from '../../../components/AppHeaderV2/index.js';
import Button from '../../../components/ButtonV2/index.js';
import {PinchZoomImage} from '../../../components/PinchZoomImage';

import * as React from 'react';
import {forwardRef, useCallback, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  I18nManager,
  Modal,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import Pdf from 'react-native-pdf';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useStyle} from 'src/Theme/useStyle';

const {width, height} = Dimensions.get('window');

let deviceHeight = Dimensions.get('screen').height;
let windowHeight = Dimensions.get('window').height;
let bottomNavBarHeight =
  deviceHeight - windowHeight - (StatusBar.currentHeight || 0) || 34;

type Props = {
  onRetakePhoto?: () => void,
  uri?: string,
};

export const FileViewerModal: React$AbstractComponent<Props, Object> =
  forwardRef((props, ref): Node => {
    const {t} = useTranslation();
    const styles = useStyle(style);

    const {uri, onRetakePhoto} = props;

    const type = useMemo(() => {
      if (uri?.startsWith('data:application/pdf')) {
        return 'PDF';
      }
      return 'IMAGE';
    }, [uri]);

    const {bottom} = useSafeAreaInsets();
    const [isPreviewVisible, setIsPreviewVisible] = useState(false);

    const togglePreviewModal = useCallback(
      () => setIsPreviewVisible((value) => !value),
      []
    );

    React.useImperativeHandle(ref, () => ({
      open: togglePreviewModal,
      close: togglePreviewModal,
    }));

    if (!uri) {
      return null;
    }

    return (
      <Modal visible={isPreviewVisible} transparent animationType="slide">
        <View style={styles.container}>
          <AppHeader
            rightIcon={[{icon: 'Cancel', action: togglePreviewModal}]}
            headerText={t('Emkan.Retake.Header')}
            headerTextStyle={styles.headerTextStyle}
            style={styles.headerStyle}
          />
          <View
            style={[
              styles.contentContainer,
              {marginBottom: bottom || bottomNavBarHeight},
            ]}>
            <View style={styles.imageContainer}>
              {type === 'IMAGE' ? (
                <PinchZoomImage image={uri} />
              ) : (
                <Pdf source={{uri, cache: true}} style={styles.pdf} />
              )}
            </View>

            <Button action={onRetakePhoto} label={t('RetakePhoto.Button')} />
          </View>
        </View>
      </Modal>
    );
  });

const style = (AppStylesV2) =>
  StyleSheet.create({
    pdf: {flex: 1, width: '100%', height: '100%'},
    imageContainer: {flex: 1, marginVertical: 50},
    contentContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
      flex: 1,
    },
    headerStyle: {paddingTop: 0, backgroundColor: AppStylesV2.light},
    headerLeftIcon: {paddingVertical: 0},
    headerTextStyle: {
      color: AppStylesV2.dark,
      fontWeight: 'normal',
      fontSize: 16,
    },
    hintText: {maxWidth: '90%'},
    hintContainer: {flexDirection: 'row', gap: 6},
    listStyle: {backgroundColor: 'transparent'},
    listHeaderText: {marginBottom: 20},
    itemContainer: {
      backgroundColor: AppStylesV2.light,
      borderRadius: 10,
      marginTop: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    inputTextFieldStyle: {
      marginLeft: I18nManager.isRTL ? 4 : 0,
      marginRight: I18nManager.isRTL ? 0 : 4,
      marginTop: 16,
    },
    container: {flex: 1, backgroundColor: AppStylesV2.light},
  });
