// @flow

import getTestId from 'urpay/utils/getTestId';
import {Modal, View} from 'react-native';
import React from 'react';
import {useCallback, useEffect, useState} from 'react';
import {AdContainer} from '../index';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import {usePreloadAd} from '../hooks/useAdController';
import StyleSheet from 'react-native/Libraries/StyleSheet/StyleSheet';
import CircleButton from 'src/components/CircleButton';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import RegistrationAdView from './RegistrationAdView';
import {Util} from 'urpay/utils/index';

export type Props = {
  onLoadAd: (success: boolean) => void,
  screenName: string,
  onDismiss?: () => {},
};

const Interstitial = ({
  onLoadAd,
  screenName,
  onDismiss,
  AdView,
}: Props): any => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const {responseData} = usePreloadAd(screenName, false);
  const BANNER_WIDTH = getScreenWidth() - 2 * AppStylesV2.page_padding;

  useEffect(() => {
    if (!responseData?.withError && responseData?.body?.length > 0) {
      setModalVisible(true);
    }
  }, [responseData]);

  const dismissModal = useCallback(() => {
    setModalVisible(false);
    onDismiss?.();
  }, []);

  const resolveNativeAdComponent = useCallback(() => {
    if (AdView) {
      return AdView;
    }

    switch (screenName) {
      case Util.Constants.SCREENS_NAMES.FIRST_TIME_REGISTRATION:
        return RegistrationAdView;

      default:
        return null;
    }
  }, []);

  return (
    <Modal
      {...getTestId('Modal.662631be-0e15-48d7-bb69-d52aedc87ea6')}
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}>
      <SafeAreaView
        {...getTestId('SafeAreaView.9a4bd48b-b51a-4c3e-832c-519a9a64d332')}
        style={styles.safeArea}>
        <View
          {...getTestId('View.d90ce32e-5391-4047-a3c3-6a8257a0a546')}
          style={styles.contentWrapper}>
          <View {...getTestId('View.5e2833aa-66ab-45c5-bb55-b2b0a43e600e')}>
            <AdContainer
              {...getTestId('AdContainer.32d379a6-df0f-4450-bc1a-de3c69a377d3')}
              screenName={screenName}
              bannerWidth={BANNER_WIDTH}
              onLoadAd={onLoadAd}
              onAdClick={dismissModal}
              nativeView={resolveNativeAdComponent()}
            />
            <CircleButton
              {...getTestId(
                'CircleButton.a4e5aa7e-1320-4cce-8f6a-c4e13794506a'
              )}
              label=""
              size={32}
              icon={'CrossV3'}
              iconSize={16}
              action={dismissModal}
              iconFill={AppStylesV2.content_inverted}
              iconViewStyles={styles.closeButton}
              style={styles.closeView}
            />
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

export default Interstitial;

const style = (AppStylesV2) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: AppStylesV2.background_dark_20,
    },
    contentWrapper: {
      width: '100%',
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',
    },
    content: {
      width: '100%',
      borderRadius: 24,
    },
    fill: {
      flex: 1,
    },
    overlay: {
      width: '100%',
      height: '100%',
      paddingHorizontal: AppStylesV2.page_padding,
      paddingBottom: 24,
    },
    flexRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    closeButton: {
      backgroundColor: AppStylesV2.background_dark_30,
    },
    closeView: {
      position: 'absolute',
      top: 16,
      right: 16,
      zIndex: 1000010,
    },
  });
