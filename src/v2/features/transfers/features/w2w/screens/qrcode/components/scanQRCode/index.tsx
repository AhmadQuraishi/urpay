import React from 'react';
import {Vibration} from 'react-native';
import {Camera, useCameraDevice, useCameraPermission} from 'react-native-vision-camera';
import {useBarcodeScannerOutput} from 'react-native-vision-camera-barcode-scanner';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';
import View from 'src/v2/components/atoms/view';
import QrCodeFinder from '../qrCodeFinder';
import styles from './styles';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';

export interface ScanQRCodeProps {
  onScan: (data: string) => void;
  onUpload: () => void;
  onEnableCamera: () => void;
  enableScanning: boolean;
  loading: boolean;
  disabled: boolean;
  warning: string | null;
}

const ScanQRCode: React.FC<ScanQRCodeProps> = ({
  onScan,
  onUpload,
  enableScanning,
  loading,
  disabled,
  warning,
  onEnableCamera,
}) => {
  const viewStyle = useStyle(styles);
  const cameraRef = React.useRef<any>(null);
  const device = useCameraDevice('back');
  const {hasPermission, requestPermission} = useCameraPermission();

  const handleScan = ({data}: {data: string}) => {
    if (!enableScanning || loading) {
      return;
    }
    if (data) {
      Vibration.vibrate([400]);
      onScan(data);
    }
  };

  const scannerOutput = useBarcodeScannerOutput({
    barcodeFormats: ['qr-code'],
    onBarcodeScanned: (barcodes) => {
      if (barcodes && barcodes.length > 0) {
        handleScan({data: barcodes[0].rawValue});
      }
    },
    onError: (error) => {
      console.error('Barcode scanner error:', error);
    },
  });

  return (
    <View style={viewStyle.container}>
      <View style={viewStyle.cameraContainer}>
        {!warning && device && (
          <>
            <Camera
              ref={cameraRef}
              device={device}
              isActive={enableScanning}
              outputs={[scannerOutput]}
              style={viewStyle.camera}
            />
            <QrCodeFinder
              width={getScaleSize(240)}
              height={getScaleSize(240)}
            />
          </>
        )}
        {warning && onEnableCamera && (
          <QrCodeFinder
            width={getScaleSize(240)}
            height={getScaleSize(240)}
            onEnableCamera={onEnableCamera}
            warning={warning}
          />
        )}
      </View>

      <Text
        label={{key: 'neopRemitt.ScanQR.Title'}}
        textSize="M"
        align="center"
        style={viewStyle.scanText}
        color={viewStyle.content_inverted}
      />

      <Button
        label={{key: 'UploadQRCodeImage.Button'}}
        onPress={onUpload}
        loading={loading}
        disabled={disabled}
        type="secondary_default"
        iconName="ArrowUploadQrCode"
        iconFill={viewStyle.button_action}
        style={viewStyle.uploadButton}
      />
    </View>
  );
};

export default React.memo(ScanQRCode);
