// @flow
import * as React from 'react';
import {View, TouchableOpacity, Vibration} from 'react-native';
import styles from './style';
import {Camera, useCameraDevice, useCameraPermission} from 'react-native-vision-camera';
import {useBarcodeScannerOutput} from 'react-native-vision-camera-barcode-scanner';
import Icon from '../Icons';
import Text from '../Text';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {PageSpace} from 'urpay/components';
import LottieView from '../LottieView';

import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import getTestId from 'urpay/utils/getTestId';
import {IOSCameraPermission} from 'urpay/utils/permission';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  scannedQRCode: (code: string) => void,
  scanningType: 'qrCode' | 'card',
  enableQRScanning: boolean,
  showQRCode: () => void,
  style: any,
  scannedCardInfo: (cardNumber: string) => void,
};

export const Pages_ScanQR = ({scanningType = 'qrCode', ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  let timeout = null;

  const device = useCameraDevice('back');
  const {hasPermission, requestPermission} = useCameraPermission();

  const scannerOutput = useBarcodeScannerOutput({
    barcodeFormats: ['qr-code'],
    onBarcodeScanned: (barcodes) => {
      if (barcodes && barcodes.length > 0 && scanningType === 'qrCode') {
        onScan({data: barcodes[0].rawValue});
      }
    },
    onError: (error) => {
      console.error('Barcode scanner error:', error);
    },
  });

  React.useEffect(() => {
    //check camera permission
    dispatch(SetIsTabsShowing(false));
    setTimeout(() => {
      IOSCameraPermission();
    }, 1000);

    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  const onTextRead = (d) => {
    console.log(d);
    const regex = /^[0-9\s]*$/;
    if (d.textBlocks.length > 0) {
      for (let i = 0; i < d.textBlocks.length; i++) {
        if (
          d.textBlocks[i].value.length > 18 &&
          regex.test(d.textBlocks[i].value)
        ) {
          const element = d.textBlocks[i].value;
          const cardNumberWithoutSpaces = element.replace(/\s+/g, '').trim();
          props.scannedCardInfo(cardNumberWithoutSpaces);
        }
      }
    }
  };

  const onScan = ({data}) => {
    console.log(props.scannedQRCode(data), data);
    if (props.enableQRScanning === false) {
      return;
    }
    if (data) {
      Vibration.vibrate([400]);
      props.scannedQRCode(data);
    }
  };

  return (
    <View style={[style.mainContainer, props.style]}>
      {device && (
        <Camera
          device={device}
          isActive={props.enableQRScanning !== false}
          outputs={scanningType === 'qrCode' ? [scannerOutput] : []}
          style={{width: '100%', height: '100%'}}
        />
      )}
      <View style={style.overlay} />
      <Icon
        name={'Scanning'}
        width={300}
        height={300}
        fill={AppStylesV2.background_light_50}
        style={{position: 'absolute'}}
      />
      {scanningType === 'qrCode' && <View />}
      {scanningType === 'card' && (
        <View style={style.centerIcon}>
          <LottieView
            name={'Animation_Scanning'}
            fill={AppStylesV2.content_inverted}
            style={{width: '100%', height: '100%', position: 'absolute'}}
          />
          <View style={{width: 30, height: 30}}>
            <Icon name={'ScanQR'} fill={AppStylesV2.content_inverted} />
          </View>
          <Text size={4} weight={'light'} style={style.scanText}>
            {t('general.scanCard')}
          </Text>
        </View>
      )}

      <TouchableOpacity
        {...getTestId('TouchableOpacity.9d29db74-819f-453e-a4ad-2180dc4c66f3')}
        style={style.footerContainer}
        onPress={props.showQRCode}>
        <View style={style.footerBarcodeSection}>
          <View style={{alignItems: 'center', marginBottom: 36}}>
            <Icon
              name={'QRIcon'}
              width={30}
              height={30}
              fill={AppStylesV2.new_color_6}
            />
            <PageSpace size={6} />
            <Text
              {...getTestId('Text.9d29db74-819f-453e-a4ad-2180dc4asvc')}
              size={3}
              weight={'light'}
              style={style.showQRCodeLabel}>
              {t('general.showMyQrCode')}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
      {props.children}
    </View>
  );
};
