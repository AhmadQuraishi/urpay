import getTestId from 'urpay/utils/getTestId';
import {
  StackActions,
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/core';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {View, Vibration, PermissionsAndroid, Platform} from 'react-native';
import Permissions from 'react-native-permissions';
import {Camera, useCameraDevice, useCameraPermission} from 'react-native-vision-camera';
import {useBarcodeScannerOutput} from 'react-native-vision-camera-barcode-scanner';
import {AppHeader} from 'src/components/AppHeaderV2';
import PageContainer from 'src/components/PageContainer';
import {styles, scannerStyles} from './style';
import Button from 'src/components/ButtonV2';
import Text from 'src/components/TextV2/TextV2';
import {Util} from 'urpay/utils/index';
import QRcodeFinder from './components/QrCodeFinder';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useDispatch, useSelector} from 'react-redux';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';
import {
  getContactsList,
  getOptimizedContacts,
  getUserMobile,
  getUserTierDetails,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import API from '../../api';
import GalleryActionSheet from './components/GalleryActionSheet';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {QRCodeRedirectionPath} from './MyQRCodePage';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const ScanQRCode = () => {
  const {AppStylesV2} = useTheme();
  const scannerStyle = useStyle(scannerStyles);
  const {i18n, t} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const tierDetails = useSelector(getUserTierDetails);
  const OptimizedContacts = useSelector(getOptimizedContacts);
  const userMobile = useSelector(getUserMobile);
  const scannedQRCodeDetails = React.useRef(null);
  const cameraRef = React.useRef(null);
  const actionSheetRef = React.useRef(null);
  const [warning, setWarning] = React.useState(null);
  const [enableQRScanning, setEnableQRScanning] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [cameraReady, setCameraReady] = React.useState(false);
  const reduxContactList = useSelector(getContactsList);
  const [notAllowed, setNotAllowed] = useState(false);
  const userWallets = useSelector(getUserWallets);

  // Vision Camera setup
  const device = useCameraDevice('back');
  const {hasPermission, requestPermission} = useCameraPermission();
  const [isActive, setIsActive] = React.useState(true);

  const scannerOutput = useBarcodeScannerOutput({
    barcodeFormats: ['qr-code'],
    onBarcodeScanned: (barcodes) => {
      if (barcodes && barcodes.length > 0 && enableQRScanning) {
        onScan({data: barcodes[0].rawValue});
      }
    },
    onError: (error) => {
      console.error('Barcode scanner error:', error);
    },
  });

  React.useEffect(() => {
    if (Platform.OS === 'android') {
      requestCameraPermission();
    } else if (!hasPermission) {
      requestPermission();
    }
  }, [hasPermission, requestPermission]);

  // Delay camera initialization to ensure React Native bridge is ready
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setCameraReady(true);
      setEnableQRScanning(true);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      // Only enable scanning if camera is ready
      if (cameraReady) {
        setEnableQRScanning(true);
      }
      return () => {
        setEnableQRScanning(false);
      };
    }, [cameraReady])
  );

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  React.useEffect(() => {
    //check camera permission
    setTimeout(() => {
      try {
        if (Util.Functions.IsIOS()) {
          Permissions.check(Permissions.PERMISSIONS.IOS.CAMERA).then(
            (result) => {
              if ([Permissions.RESULTS.BLOCKED].indexOf(result) > -1) {
                setWarning(t('QRNew.Scan.Hint'));
              }
            }
          );
        }
      } catch (error) {}
    }, 1000);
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

  const goBack = () => {
    navigation.goBack();
  };

  const uploadQRCodeImageFromLocal = () => {
    actionSheetRef.current?.open();
  };

  const fetchQrCodeUser = React.useCallback(
    async (phoneNumber) => {
      if (phoneNumber.length < 8) {
        dispatch(SetToast(t('general.messages.14'), 'danger'));
        return;
      }
      const mobileWithOutCode = '05' + phoneNumber;
      const finalMobile = `${
        Util.Constants.COUNTRY_CODE
      }${mobileWithOutCode.substring(1)}`;
      try {
        //check if the user has URPay account
        const response =
          await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
            mobile: finalMobile,
          });
        setLoading(false);
        if (response.withError) {
          Util.Functions.isRateLimitExceeded(response.errorCode) &&
            setNotAllowed(true);
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        } else {
          // both undefined and null scenarios handled for OptimizedContacts
          let name = OptimizedContacts?.[finalMobile] ?? undefined;
          if (name === undefined) {
            //   name =
            //     i18n.language === 'en'
            //       ? response.body.name.en
            //       : response.body.name.ar;
            name = {...response?.body?.name};
          }

          return {
            isURPay: true,
            mobile: finalMobile,
            formattedMobile: mobileWithOutCode,
            name,
            backendName: languageUtil.translate(response.body.name),
            // i18n.language === 'en'
            //   ? response.body.name.en
            //   : response.body.name.ar,
            userImg: response.body.img,
          };
        }
      } catch (e) {
        setLoading(false);
        Util.Functions.isRateLimitExceeded(e.errorCode) && setNotAllowed(true);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        return null;
      }
    },
    [OptimizedContacts, i18n.language, t, dispatch]
  );

  const onScan = async ({data}) => {
    try {
      if (enableQRScanning === false || loading) {
        return;
      }
      if (data) {
        Vibration.vibrate([400]);
        QRCodeScanned(extractQRCodeData(data));
      }
    } catch (error) {
      console.warn('Error in onScan:', error);
      setEnableQRScanning(true);
    }
  };

  const extractQRCodeData = (qrRawData) => {
    if (qrRawData?.includes(QRCodeRedirectionPath)) {
      return qrRawData?.replace(QRCodeRedirectionPath, '');
    }
    return qrRawData;
  };

  const QRCodeScanned = React.useCallback(async (code) => {
    setLoading(true);
    setEnableQRScanning(false);
    const regExpress = /merchant_([0-9]+)/;
    const isMerchant = regExpress.exec(code);
    if (isMerchant?.length > 1) {
      const merchantID = isMerchant[1];
      await AsyncStorage.setItem(
        Util.Constants.ASYNC_STORAGE_KEYS.MARKETPLACE_MERCHANT_ID,
        merchantID
      );
      return;
    }

    const result = Util.Functions.GetDataFromQRLatest(code);
    if (result) {
      scannedQRCodeDetails.current = result;
      if (result?.type === Util.Constants.QR_CODE_TYPES.REQUEST_MONEY) {
        setLoading(false);
        handleRequestMoneyFlow(result);
        return;
      }
      const contact = await fetchQrCodeUser(
        result?.mobileNo?.slice(5)
        // result?.additionalData?.mobileNo?.slice(5),
      );
      if (contact) {
        setLoading(false);
        if (
          contact?.formattedMobile ===
          userMobile?.toString()?.replace('+966', '0')
        ) {
          dispatch(SetToast(API.getErrorMessage('E430040'), 'danger'));
          enableQRCodeScanning();
          return;
        }
        const filteredContacts = reduxContactList?.filter(
          (el) => el?.mobile?.replace('+966', '0') === contact?.formattedMobile
        )?.[0];
        const routeProps = {
          contact: filteredContacts
            ? {
                ...contact,
                fullName: filteredContacts?.fullName,
              }
            : {
                ...contact,
                name: null,
              },
          initialStep: 1,
        };
        if (tierDetails.code === 'FAMILY') {
          naviagetToRoute(
            route?.params?.qrcode,
            PrivateRoutes.TRANSFERS.SEND_MONEY_URPAY,
            routeProps
          );
        } else {
          naviagetToRoute(
            route?.params?.qrcode,
            PrivateRoutes.TRANSFERS.SEND_MONEY_URPAY_PROCESS,
            routeProps
          );
        }
      }
    } else if (!!result && code?.length >= 10) {
      scannedQRCodeDetails.current = code.replace(/\s/g, '');
      navigation.navigate(PrivateRoutes.DASHBOARD.TOPUP_SELA_CARD, {
        item: {selaQRGuid: code.replace(/\s/g, '')},
        publicRoute: true,
      });
      setLoading(false);
    } else {
      dispatch(SetToast(t('general.messages.6'), 'warning'));
      setLoading(false);
      enableQRCodeScanning();
      scannedQRCodeDetails.current = null;
    }
  }, []);

  const handleRequestMoneyFlow = (requestData) => {
    if (requestData?.walletNumber === userWallets?.[0].id) {
      dispatch(SetToast(t('MoneyReq.NoPay.ErrorMsg'), 'danger'));
      enableQRCodeScanning();
      return;
    }
    navigation.dispatch(
      StackActions.replace(
        PrivateRoutes.REQUEST_MONEY_QR.SEND_REQUEST_MONEY_CONFIRMATION,
        {
          qrData: requestData,
        }
      )
    );
  };

  const enableQRCodeScanning = () => {
    setTimeout(() => {
      setEnableQRScanning(true);
    }, 1000);
  };

  const naviagetToRoute = React.useCallback((qrcode, path, data) => {
    if (qrcode) {
      navigation.dispatch(StackActions.replace(path, data));
    } else {
      navigation.navigate(path, data);
    }
  }, []);

  React.useEffect(() => {
    if (route?.params?.screen) {
      QRCodeScanned(extractQRCodeData(route?.params?.screen));
    }
  }, [route?.params?.screen]);

  const handlePickerImageData = (imgData) => {
    if (imgData) {
      QRCodeScanned(extractQRCodeData(imgData));
    } else {
      console.log('No data Found');
    }
  };

  const clickCancel = () => {
    if (route?.params?.screen) {
      goBack();
    } else {
      navigation.pop(2);
    }
  };

  return (
    <>
      {route?.params?.qrcode ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <PageContainer
          {...getTestId('PageContainer.2fd2896f-994f-4dab-9680-b3031e0d5274')}
          withPadding={false}
          withScroll={false}
          withBottomPadding={false}
          bgColor={AppStylesV2.background_default}>
          <AppHeader
            headerText={t('QRFlow.Code.Header')}
            leftIcon={{
              icon: 'ArrowLeft',
              action: goBack,
            }}
            rightIcon={[
              {
                icon: 'Cancel',
                fill: AppStylesV2.primary,
                action: clickCancel,
              },
            ]}
          />
          <View
            {...getTestId('View.0445bf91-a4cd-4d6b-b4b6-407001c7768f')}
            style={styles.contentContainer}>
            <View
              {...getTestId('View.38176783-db49-4b4e-ac0b-3d0b5fabd6dc')}
              style={scannerStyle.contentBox}>
              <View
                {...getTestId('View.90165722-129f-4a9a-8bc0-1c68201a7977')}
                style={[
                  scannerStyle.cameraContainer,
                  warning && {borderWidth: 0},
                ]}>
                {!warning && cameraReady && device && (
                  <>
                    <Camera
                      {...getTestId(
                        'Camera.9d44f727-28c1-4138-b76f-9ce406bcbc17'
                      )}
                      ref={cameraRef}
                      device={device}
                      isActive={isActive && enableQRScanning}
                      outputs={[scannerOutput]}
                      style={scannerStyle.cameraBox}
                    />
                    <QRcodeFinder
                      {...getTestId(
                        'QRcodeFinder.5af7071c-6128-482d-a3f4-7bbc4587226d'
                      )}
                      width={180}
                      height={180}
                      borderColor={AppStylesV2.border_default}
                      borderWidth={3.6}
                    />
                  </>
                )}
                {!warning && !cameraReady && (
                  <View
                    {...getTestId('View.camera-loading')}
                    style={[scannerStyle.cameraBox, {justifyContent: 'center', alignItems: 'center'}]}>
                    <ActivityIndicator size="large" />
                  </View>
                )}
                {warning && (
                  <View
                    {...getTestId('View.6d6b2ecb-a107-43c1-ab22-e5b7a667919e')}
                    style={scannerStyle.warningContainer}>
                    <View style={scannerStyle.shadowBox} />
                    <Text
                      {...getTestId(
                        'Text.7a8a8772-1094-4472-9081-7dbea5828e59'
                      )}
                      size={11}
                      color={AppStylesV2.content_paragraph}
                      align={'center'}
                      style={scannerStyle.warningText}>
                      {warning}
                    </Text>
                  </View>
                )}
                {warning && (
                  <QRcodeFinder
                    {...getTestId(
                      'BarcodeFinder.4f9a59f2-947f-4c0a-8fdb-ae94278977de'
                    )}
                    width={180}
                    height={180}
                    borderColor={AppStylesV2.border_default}
                    borderWidth={3.6}
                  />
                )}
              </View>
              <Text
                {...getTestId('Text.374e127f-fdbf-46d3-afa6-8f36d5dfd06b')}
                size={24}
                weight={'bold'}
                color={AppStylesV2.content_heading}
                align={'center'}
                style={scannerStyle.title}>
                {t('QRNew.Scan.Title')}
              </Text>
              <Text
                {...getTestId('Text.fe2966d1-0595-40d1-95d6-b5612467e0c0')}
                size={16}
                color={AppStylesV2.content_paragraph}
                weight={'regular'}
                align={'center'}
                style={scannerStyle.description}>
                {t('QRNew.Scan.Description')}
              </Text>
            </View>
            <View
              {...getTestId('View.daae670b-436b-4997-8e19-ac54cf8264bf')}
              style={scannerStyle.buttonContainer}>
              <Button
                type={'secondary'}
                disabled={loading || notAllowed}
                label={t('UploadQRCodeImage.Button')}
                action={uploadQRCodeImageFromLocal}
                fontStyle={scannerStyle.scanButtonStyle}
              />
            </View>
          </View>
          <GalleryActionSheet
            {...getTestId(
              'GalleryActionSheet.5ab3ea15-abb9-4fce-8e72-58e9a6560e93'
            )}
            modalRef={actionSheetRef}
            onGetImageData={handlePickerImageData}
          />
        </PageContainer>
      )}
    </>
  );
};

export default ScanQRCode;
