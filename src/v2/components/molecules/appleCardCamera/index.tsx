import React, { forwardRef, useImperativeHandle, useRef } from "react";
import { NativeModules, findNodeHandle, View } from "react-native";
import { CardScannerView } from '@neoleap/urpay-components';
import { useStyle } from "src/Theme/useStyle";
import styles from "./style";

const CardScannerManager = NativeModules.CardScannerView;

export interface IAppleCardCameraProps {
  onCardScanned: (event: any) => void;
}
export interface IAppleCardCameraRef {
  startScanning: () => void;
  retryScanning: () => void;
  finshedScanning: () => void;
  stopScanning: () => void;
}
const AppleCardCamera = forwardRef<IAppleCardCameraRef, IAppleCardCameraProps>(({ onCardScanned }, ref) => {

  const scannerRef = useRef(null);
  const viewStyle = useStyle(styles);

  useImperativeHandle(ref, () => ({
    startScanning: () => {
      const nodeHandle = findNodeHandle(scannerRef.current);
      if (nodeHandle != null && CardScannerManager) {
        CardScannerManager.startScanning(nodeHandle);
      }
    },
    retryScanning: () => {
      const nodeHandle = findNodeHandle(scannerRef.current);
      if (nodeHandle != null && CardScannerManager) {
        CardScannerManager.retryScanning(nodeHandle);
      }
    },
    finshedScanning: () => {
      const nodeHandle = findNodeHandle(scannerRef.current);
      if (nodeHandle != null && CardScannerManager) {
        CardScannerManager.finshedScanning(nodeHandle);
      }
    },
    stopScanning: () => {
      const nodeHandle = findNodeHandle(scannerRef.current);
      if (nodeHandle != null && CardScannerManager) {
        CardScannerManager.stopScanning(nodeHandle);
      }
    },
  }));


  return (
    <View style={viewStyle.camera}>
      <CardScannerView
        ref={scannerRef}
        style={viewStyle.content}
        onCardScanned={onCardScanned}
      />
    </View>
  );
});

export default React.memo(AppleCardCamera);