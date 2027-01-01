import { useTranslation } from "react-i18next";
import { useNavigation } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { useCallback, useState } from "react";
import { useRef } from "react";
import { useEffect } from "react";
import { Util } from "urpay/utils/index";
import Permissions from "react-native-permissions";
import { SetToast } from "urpay/redux/redux.actions";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { Linking, Platform, Vibration } from "react-native";
import API from "src/api";
import { Camera, useCameraDevice, useCameraPermission, usePhotoOutput } from "react-native-vision-camera";
import RNFS from "react-native-fs";
import { IAppleCardCameraRef } from "src/v2/components/molecules/appleCardCamera";

const useScreenWithScanCardController = (onSuccess: (data: any) => void) => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [scannedAlready, setScannedAlready] = useState(false);
  const [processing, setProcessing] = useState(false);
  const cameraRef = useRef<any>(null);
  const scannerRef = useRef<IAppleCardCameraRef>(null);
  const scanIntervalRef = useRef<any>(null);
  const cameraReady = useRef(false);

  const device = useCameraDevice('back');
  const photoOutput = usePhotoOutput({quality: 0.5});

  const onCameraReady = useCallback(() => {
    console.log('[ScanCard] Camera preview started - ready to capture');
    cameraReady.current = true;
  }, []);
  
  useEffect(() => {
    setTimeout(() => {
      if (Util.Functions.IsIOS()) {
        Permissions.check(Permissions.PERMISSIONS.IOS.CAMERA).then((result) => {
          if (result == Permissions.RESULTS.BLOCKED) {
            Util.Functions.Alert(
              t('general.cameraPerm'),
              t('general.messages.13'),
              'camera',
              t('general.settings'),
              t('general.cancel'),
              (id, isAccept) => {
                if (isAccept) {
                  Linking.openSettings();
                }
              }
            );
          }
        });
      } else {
        // Android camera permission check
        Permissions.check(Permissions.PERMISSIONS.ANDROID.CAMERA).then((result) => {
          if (result == Permissions.RESULTS.BLOCKED || result == Permissions.RESULTS.DENIED) {
            Util.Functions.Alert(
              t('general.cameraPerm'),
              t('general.messages.13'),
              'camera',
              t('general.settings'),
              t('general.cancel'),
              (id, isAccept) => {
                if (isAccept) {
                  Linking.openSettings();
                }
              }
            );
          }
        });
      }
    }, 1000);
  }, []);


  useEffect(() => {
    if (Platform.OS === 'ios') {
      // Small delay to ensure the component is mounted
      const timer = setTimeout(() => {
        scannerRef.current?.startScanning();
      }, 100);

      return () => {
        clearTimeout(timer);
        scannerRef.current?.stopScanning();
      };
    }
  }, []);



  const onSubmitScanned = useCallback((values) => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    const cardType = Util.Functions.GetCreditCardType(values.cardNumber);
    let data = {
      cardNumber: values?.cardNumber?.match(/.{1,4}/g)?.join(' ') || '',
      cardHolderName: values.cardHolderName,
      expiry: values.expireDate,
    };
    if (cardType.length === 0) {
      dispatch(SetToast(t('topUp.messages.5'), 'warning'));
      return Promise.resolve();
    } else {

      onSuccess(data);
      setScannedAlready(false);
      return Promise.resolve();
    }
  }, [onSuccess, setScannedAlready]);


  const handleCardScanned = useCallback((event) => {
    const nativeData = event.nativeEvent;
    const finalCardNumber = (nativeData?.cardNumber || '').replace(/\D/g, '');
    const finalCardHolderName = (nativeData?.cardholderName || '').trim();
    const expireDate = (nativeData?.expiryDate || '').trim();

    if (!finalCardNumber || !expireDate) {
      return;
    }

    const formattedDetails = {
      cardNumber: finalCardNumber,
      cardHolderName: finalCardHolderName,
      expireDate: expireDate,
    };
    
    onSubmitScanned(formattedDetails);
  }, [onSubmitScanned]); // ✅ Add dependency

  const onTextRead = useCallback(async () => {
    if (scannedAlready || processing) {
      return;
    }
    if (!cameraReady.current) {
      console.log('[ScanCard] Camera not ready yet, skipping capture');
      return;
    }
    try {
      console.log('[ScanCard] Capturing photo...');
      const photoFile = await photoOutput.capturePhotoToFile({}, {});
      const tempPath = photoFile.filePath;
      console.log('[ScanCard] Photo captured at:', tempPath);

      const base64Data = await RNFS.readFile(tempPath, 'base64');
      await RNFS.unlink(tempPath);
      console.log('[ScanCard] Base64 length:', base64Data.length);

      Util.Functions.LayoutAnimation('easeInEaseOut');
      setProcessing(true);
      setScannedAlready(true);
      Vibration.vibrate([400]);

      // Call Google Vision API via centralized API service
      const results = await API.API_Calls.CardScanning.scanCardWithGoogleVision(
        base64Data
      );
      console.log('[ScanCard] Vision API response received');

      // Parse the card details from the response
      const parsedDetails = API.API_Calls.CardScanning.parseCardDetails(results);
      console.log('[ScanCard] Parsed details:', JSON.stringify(parsedDetails));

      if (parsedDetails.cardNumber) {
        setProcessing(false);
        if (scanIntervalRef.current) {
          clearInterval(scanIntervalRef.current);
        }
        onSubmitScanned({
          cardNumber: parsedDetails.cardNumber,
          cardHolderName: parsedDetails.cardHolderName || '',
          expireDate: parsedDetails.expireDate || '',
        });
      } else {
        // No card found, retry
        setProcessing(false);
        setScannedAlready(false);
      }
    } catch (e) {
      setProcessing(false);
      setScannedAlready(false);
      console.error('[ScanCard] Error:', e);
    }
  }, [scannedAlready, processing, photoOutput, onSubmitScanned]);

  // Keep latest onTextRead in a ref to avoid stale closures in interval
  const onTextReadRef = useRef(onTextRead);
  onTextReadRef.current = onTextRead;

  // Start periodic scanning on Android
  useEffect(() => {
    if (Platform.OS === 'android') {
      const startDelay = setTimeout(() => {
        scanIntervalRef.current = setInterval(() => {
          onTextReadRef.current();
        }, 3000);
      }, 2000);

      return () => {
        clearTimeout(startDelay);
        if (scanIntervalRef.current) {
          clearInterval(scanIntervalRef.current);
        }
      };
    }
  }, []);

  const goBack = useCallback(() => {
    navigation.goBack();
    setScannedAlready(false);
  }, []);

  const navigationAction = useCallback(() => {
    (navigation as any).navigate(PrivateRoutes.TOPUP.ADD_NEW_CARD);
  }, []);


  return {
    handleCardScanned,
    onTextRead,
    processing,
    scannedAlready,
    cameraRef,
    device,
    photoOutput,
    navigationAction,
    goBack,
    scannerRef,
    onCameraReady,
  };
};

export default useScreenWithScanCardController;