//@flow
import * as React from 'react';
import {useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {View, Vibration, PermissionsAndroid, Platform} from 'react-native';
import Permissions from 'react-native-permissions';
import {Camera, useCameraDevice, useCameraPermission} from 'react-native-vision-camera';
import {useBarcodeScannerOutput} from 'react-native-vision-camera-barcode-scanner';
import {scannerStyles} from './style';
import Text from 'src/components/TextV2/TextV2';
import QRCodeFinder from './components/QrCodeFinder';
import GalleryActionSheet from './components/GalleryActionSheet';
import {QRCodeRedirectionPath} from './MyQRCodePage';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import BottomStickyButton from 'src/features/sadad/components/bottomStickyButton';

type Props = {
  title?: string,
  description?: string,
  onScanQR: (any) => any,
  withGallery?: boolean,
  enabled: boolean,
};

const QRCodeScanner = (props: Props): React.Node => {
  const [warning, setWarning] = useState(null);

  const cameraRef = useRef<any>(null);
  const actionSheetRef = useRef<any>(null);

  const {AppStylesV2} = useTheme();
  const scannerStyle = useStyle(scannerStyles);
  const {t} = useTranslation();

  const {withGallery, onScanQR, title, description, enabled} = props;

  // Vision Camera v5 hooks
  const device = useCameraDevice('back');
  const {hasPermission, requestPermission} = useCameraPermission();

  const scannerOutput = useBarcodeScannerOutput({
    barcodeFormats: ['qr-code'],
    onBarcodeScanned: (barcodes) => {
      if (barcodes && barcodes.length > 0 && enabled) {
        onScan({data: barcodes[0].rawValue});
      }
    },
    onError: (error) => {
      console.error('Barcode scanner error:', error);
    },
  });

  useEffect(() => {
    if (Platform.OS === 'android') {
      requestCameraPermission();
    } else {
      Permissions.check(Permissions.PERMISSIONS.IOS.CAMERA).then((result) => {
        if ([Permissions.RESULTS.BLOCKED].indexOf(result) > -1) {
          setWarning(t('QRNew.Scan.Hint'));
        }
      });
    }
  }, []);

  const requestCameraPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'App Camera Permission',
          message: 'App needs access to your camera ',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        setWarning(null);
      } else {
        setWarning(t('QRNew.Scan.Hint'));
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const uploadQRCodeImageFromLocal = () => {
    actionSheetRef.current?.open();
  };

  const onScan = async ({data}: Object) => {
    if (data && enabled) {
      Vibration.vibrate([400]);
      onScanQR(extractQRCodeData(data));
    }
  };

  const extractQRCodeData = (qrRawData: any) => {
    if (qrRawData?.includes(QRCodeRedirectionPath)) {
      return qrRawData?.replace(QRCodeRedirectionPath, '');
    }
    return qrRawData;
  };

  const handlePickerImageData = (imgData: any) => {
    if (imgData) {
      onScanQR(extractQRCodeData(imgData));
    } else {
      console.log('No data Found');
    }
  };

  return (
    <>
      <View style={scannerStyle.contentBox}>
        <View
          style={[scannerStyle.cameraContainer, warning && {borderWidth: 0}]}>
          {!warning && device && (
            <>
              <Camera
                ref={cameraRef}
                device={device}
                isActive={enabled}
                outputs={[scannerOutput]}
                style={scannerStyle.cameraBox}
              />
              <QRCodeFinder
                width={180}
                height={180}
                borderColor={AppStylesV2.border_default}
                borderWidth={3.6}
              />
            </>
          )}
          {warning && (
            <View style={scannerStyle.warningContainer}>
              <View style={scannerStyle.shadowBox} />
              <Text
                size={11}
                color={AppStylesV2.content_paragraph}
                align={'center'}
                style={scannerStyle.warningText}>
                {warning}
              </Text>
            </View>
          )}
          {warning && (
            <QRCodeFinder
              width={180}
              height={180}
              borderColor={AppStylesV2.border_default}
              borderWidth={3.6}
            />
          )}
        </View>
        <Text
          size={24}
          weight={'regular'}
          color={AppStylesV2.content_heading}
          align={'center'}
          style={scannerStyle.title}>
          {title || t('QRNew.Scan.Title')}
        </Text>
        <Text
          size={16}
          color={AppStylesV2.content_paragraph}
          weight={'light'}
          align={'center'}
          style={scannerStyle.description}>
          {description || t('QRNew.Scan.Description')}
        </Text>
      </View>
      {withGallery && (
        <>
          <BottomStickyButton
            onPress={uploadQRCodeImageFromLocal}
            label={t('UploadQRCodeImage.Button')}
          />
          <GalleryActionSheet
            modalRef={actionSheetRef}
            onGetImageData={handlePickerImageData}
          />
        </>
      )}
    </>
  );
};

export default QRCodeScanner;
