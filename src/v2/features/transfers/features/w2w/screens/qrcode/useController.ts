import {useState, useCallback, useEffect} from 'react';
import {
  useNavigation,
  useRoute,
  StackActions,
  RouteProp,
} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {Linking, Platform, PermissionsAndroid} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {CameraRoll} from '@react-native-camera-roll/camera-roll';
import Permissions from 'react-native-permissions';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getContactsList,
  getOptimizedContacts,
  getUserMobile,
  getUserTierDetails,
  getUserWallets,
  getUserFirstNameAndLastNameBasedOnLang,
  getUserVirtualIBAN,
} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {urpayPermission} from 'urpay/utils/permission';
import {Util} from 'urpay/utils';
import API from 'src/api';
import languageUtil from 'urpay/utils/languageUtil';
import AppContext from 'urpay/utils/AppContext';

type ActionType = 'receive' | 'pay';

type QRCodeRouteParams = {
  screen?: string;
  qrcode?: string;
  initialTab?: ActionType;
};

type QRCodeRouteProp = RouteProp<Record<string, QRCodeRouteParams>, string>;

const QRCodeRedirectionPath = 'urpay://ScanQrCodeScreen/';

export function useController() {
  const navigation = useNavigation();
  const route = useRoute<QRCodeRouteProp>();
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const [loading, setLoading] = useState(false);
  const [actionType, setActionType] = useState<ActionType>(
    route?.params?.initialTab || 'pay'
  );
  const [enableQRScanning, setEnableQRScanning] = useState(true);
  const [notAllowed, setNotAllowed] = useState(false);
  const [warning, setWarning] = useState<string | null>(null);
  const [qrCodeComp, setQRCodeComp] = useState<{
    qr: string;
    userName: string;
  } | null>(null);
  const [didShareQRCode, setShareQRCode] = useState(false);
  const [shareType, setShareType] = useState<string>('');

  const tierDetails = useSelector(getUserTierDetails);
  const OptimizedContacts = useSelector(getOptimizedContacts);
  const userMobile = useSelector(getUserMobile);
  const reduxContactList = useSelector(getContactsList);
  const userWallets = useSelector(getUserWallets);
  const firstNameAndLastNameBasedOnLang = useSelector(
    getUserFirstNameAndLastNameBasedOnLang
  );
  const userVirtualIBAN = useSelector(getUserVirtualIBAN);

  useEffect(() => {
    checkCameraPermission();
  }, []);

  useEffect(() => {
    if (actionType === 'receive') {
      getMyQRCode();
    }
  }, [actionType]);

  useEffect(() => {
    if (actionType === 'receive') {
      urpayPermission.photoLibraryWrite();
    }
  }, [actionType]);

  const checkCameraPermission = async () => {
    try {
      const CAMERA_PERMISSION = Util.Functions.IsIOS()
        ? Permissions.PERMISSIONS.IOS.CAMERA
        : Permissions.PERMISSIONS.ANDROID.CAMERA;

      const status = await Permissions.check(CAMERA_PERMISSION);
      console.log('Initial camera permission check:', status);
      if (
        status === Permissions.RESULTS.BLOCKED ||
        status === Permissions.RESULTS.DENIED
      ) {
        setWarning(t('QRNew.Scan.Hint'));
      } else if (
        status === Permissions.RESULTS.GRANTED ||
        (Util.Functions.IsIOS() && status === Permissions.RESULTS.LIMITED)
      ) {
        setWarning(null);
      }
    } catch (error) {
      console.warn('Error checking camera permission:', error);
    }
  };

  const requestCameraPermission = useCallback(async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'App Camera Permission',
            message: 'App needs access to your camera',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          setWarning(null);
        } else if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
          setWarning(t('QRNew.Scan.Hint'));
          Util.Functions.Alert(
            t('general.cameraPerm'),
            t('general.messages.13'),
            'camera',
            t('general.settings'),
            t('general.cancel'),
            (id: string, isAccept: boolean) => {
              if (isAccept) {
                Linking.openSettings();
              }
            }
          );
        } else {
          setWarning(t('QRNew.Scan.Hint'));
        }
      } else {
        // iOS: Check if blocked, then request
        const status = await Permissions.check(
          Permissions.PERMISSIONS.IOS.CAMERA
        );

        if (status === Permissions.RESULTS.BLOCKED) {
          // Permission is permanently blocked, must open settings
          setWarning(t('QRNew.Scan.Hint'));
          Util.Functions.Alert(
            t('general.cameraPerm'),
            t('general.messages.13'),
            'camera',
            t('general.settings'),
            t('general.cancel'),
            (id: string, isAccept: boolean) => {
              if (isAccept) {
                Linking.openSettings();
              }
            }
          );
          return;
        }
        // Request permission
        const requestStatus = await Permissions.request(
          Permissions.PERMISSIONS.IOS.CAMERA
        );

        if (
          requestStatus === Permissions.RESULTS.GRANTED ||
          requestStatus === Permissions.RESULTS.LIMITED
        ) {
          setWarning(null);
        } else {
          setWarning(t('QRNew.Scan.Hint'));
        }
      }
    } catch (error) {
      setWarning(t('QRNew.Scan.Hint'));
    }
  }, [t]);

  const getMyQRCode = useCallback(async () => {
    let userName = AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.NAME, true);
    userName = i18n.language === 'ar' ? userName.ar : userName.en;
    const qr = Util.Functions.GenerateQRCodeDataLatest({
      to: 'consumer',
      amount: '0',
      mobileNo: userMobile,
      type: Util.Constants.QR_CODE_TYPES.SEND_MONEY,
      name: userName,
    });
    setQRCodeComp({qr: qr, userName: userName});
  }, [userMobile, i18n.language]);

  const downloadImage = async (imageUrl: string) => {
    try {

      await urpayPermission.photoLibraryWrite();
      await CameraRoll.saveAsset(imageUrl, 'photo');
      dispatch(SetToast(t('QRcodeSavedSuccessMsg.Des'), 'success'));
    } catch (error) {
      dispatch(SetToast(t('RNew.Download.Error.Message'), 'danger'));
    }
  };

  const generateQRFormatedData = (qrData: string) => {
    return `${QRCodeRedirectionPath}${qrData}`;
  };

  const onDownloadImage = useCallback(
    async (type: string, imageUri: string) => {
      if (type === 'Save') {
        await downloadImage(imageUri);
        setShareQRCode(false);
      } else {
        Util.Functions.ShareImage(t('Share.QRCode.Title'), imageUri, 'urpay');
        setShareType('');
        setShareQRCode(false);
      }
    },
    [t, dispatch]
  );

  const onCaptureImage = useCallback(
    async (uri: string) => {
      onDownloadImage(shareType, uri);
      setShareQRCode(false);
    },
    [shareType, onDownloadImage]
  );

  useEffect(() => {
    if (shareType) {
       setShareQRCode(true);
    }
  }, [shareType]);

  const extractQRCodeData = (qrRawData: string) => {
    if (qrRawData?.includes(QRCodeRedirectionPath)) {
      return qrRawData?.replace(QRCodeRedirectionPath, '');
    }
    return qrRawData;
  };

  const isMerchantQRCode = (code: string) => {
    const regExpress = /merchant_([0-9]+)/;
    const isMerchant = regExpress.exec(code);
    if (isMerchant && isMerchant.length > 1) {
      return isMerchant[1];
    }
    return null;
  };

  const processQRCodeData = (code: string) => {
    return Util.Functions.GetDataFromQRLatest(code);
  };

  const fetchQRCodeUser = async (phoneNumber: string) => {
    if (phoneNumber.length < 8) {
      dispatch(SetToast(t('general.messages.14'), 'danger'));
      setLoading(false);
      enableQRCodeScanning();
      return null;
    }
    const mobileWithOutCode = '05' + phoneNumber;
    const finalMobile = `${
      Util.Constants.COUNTRY_CODE
    }${mobileWithOutCode.substring(1)}`;

    try {
      const response =
        await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
          mobile: finalMobile,
        });

      if (response.withError) {
        // Handle error
        if (Util.Functions.isRateLimitExceeded(response.errorCode)) {
          setNotAllowed(true);
        }
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setLoading(false);
        enableQRCodeScanning();
        return null;
      } else {
        let name = OptimizedContacts?.[finalMobile] ?? undefined;
        if (name === undefined) {
          name = {...response?.body?.name};
        }

        return {
          isURPay: true,
          mobile: finalMobile,
          formattedMobile: mobileWithOutCode,
          name,
          backendName: languageUtil.translate(response.body.name),
          userImg: response.body.img,
        };
      }
    } catch (e: any) {
      if (Util.Functions.isRateLimitExceeded(e.errorCode)) {
        setNotAllowed(true);
      }
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      setLoading(false);
      enableQRCodeScanning();
      return null;
    }
  };

  const enableQRCodeScanning = useCallback(() => {
    setTimeout(() => {
      setEnableQRScanning(true);
    }, 1000);
  }, []);

  // Reset QR scanning immediately (used when screen comes into focus)
  const resetQRScanning = useCallback(() => {
    setEnableQRScanning(true);
  }, []);

  const naviagetToRoute = useCallback(
    (qrcode, path, data) => {
      if (qrcode) {
        navigation.dispatch(StackActions.replace(path, data));
      } else {
        (navigation as any).navigate(path, data);
      }
    },
    [navigation]
  );

  const handleQRScan = useCallback(
    async (data: string, action: ActionType) => {
      if (enableQRScanning === false || loading) {
        return;
      }

      setLoading(true);
      setEnableQRScanning(false);
      const code = extractQRCodeData(data);

      // Check for merchant QR codes first
      const merchantID = isMerchantQRCode(code);
      if (merchantID) {
        await AsyncStorage.setItem(
          Util.Constants.ASYNC_STORAGE_KEYS.MARKETPLACE_MERCHANT_ID,
          merchantID
        );
        setLoading(false);
        return;
      }

      const result = processQRCodeData(code);

      if (result) {
        // Handle REQUEST_MONEY QR codes
        if (result?.type === Util.Constants.QR_CODE_TYPES.REQUEST_MONEY) {
          if (result?.walletNumber === userWallets?.[0].id) {
            dispatch(SetToast(t('MoneyReq.NoPay.ErrorMsg'), 'danger'));
            setLoading(false);
            enableQRCodeScanning();
            return;
          }
          navigation.dispatch(
            StackActions.replace(
              PrivateRoutes.REQUEST_MONEY_QR.SEND_REQUEST_MONEY_CONFIRMATION,
              {
                qrData: result,
              }
            )
          );
          setLoading(false);
          return;
        }

        // Handle pay action (receive mode doesn't scan)
        if (action === 'pay') {
          const contact = await fetchQRCodeUser(result?.mobileNo?.slice(5));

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
              (el) =>
                el?.mobile?.replace('+966', '0') === contact?.formattedMobile
            )?.[0];

            // Prepare route params for W2W transfer flow
            const contactData = filteredContacts
              ? {
                  ...contact,
                  fullName: filteredContacts?.fullName,
                }
              : {
                  ...contact,
                  name: null,
                };

            const routeParams = {
              contact: contactData,
              mobile: contact?.mobile || contact?.formattedMobile,
              beneficiaryName:
                (contactData as any).fullName || contactData.backendName || '',
            };

            // Navigate to new v2 w2w transfer flow
            if (route?.params?.qrcode) {
              navigation.dispatch(
                StackActions.replace(
                  PrivateRoutes.TRANSFERS.W2W_TRANSFER.W2W_TRANSFER,
                  {
                    screen: PrivateRoutes.TRANSFERS.W2W_TRANSFER.AMOUNT,
                    params: routeParams,
                  }
                )
              );
            } else {
              (navigation as any).navigate(
                PrivateRoutes.TRANSFERS.W2W_TRANSFER.W2W_TRANSFER,
                {
                  screen: PrivateRoutes.TRANSFERS.W2W_TRANSFER.AMOUNT,
                  params: routeParams,
                }
              );
            }
          }
        }
      } else if (!result && code?.length >= 10) {
        // Handle SELA card QR codes
        (navigation as any).navigate(PrivateRoutes.DASHBOARD.TOPUP_SELA_CARD, {
          item: {selaQRGuid: code.replace(/\s/g, '')},
          publicRoute: true,
        });
        setLoading(false);
      } else {
        dispatch(SetToast(t('general.messages.6'), 'warning'));
        setLoading(false);
        enableQRCodeScanning();
      }
    },
    [
      enableQRScanning,
      loading,
      userWallets,
      navigation,
      dispatch,
      t,
      userMobile,
      reduxContactList,
      tierDetails.code,
      route?.params?.qrcode,
      naviagetToRoute,
      enableQRCodeScanning,
      OptimizedContacts,
      i18n.language,
    ]
  );

  return {
    handleQRScan,
    loading,
    actionType,
    setActionType,
    enableQRScanning,
    notAllowed,
    extractQRCodeData,
    resetQRScanning,
    warning,
    requestCameraPermission,
    // Receive QR code related
    qrCodeComp,
    didShareQRCode,
    shareType,
    setShareType,
    generateQRFormatedData,
    onCaptureImage,
    firstNameAndLastNameBasedOnLang,
    userMobile,
    userVirtualIBAN,
  };
}
