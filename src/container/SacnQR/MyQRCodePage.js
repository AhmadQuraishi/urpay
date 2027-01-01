import getTestId from 'urpay/utils/getTestId';
import {Platform, Share, View} from 'react-native';
import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {styles} from './style';
import Text from 'src/components/TextV2/TextV2';
import PageContainer from 'src/components/PageContainer';
import {AppHeader} from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2';
import ShareOption from './components/shareOption';
import QRCode from 'src/components/QRCodeV2';
import {Util} from 'urpay/utils/index';
import {
  getUserFirstNameAndLastNameBasedOnLang,
  getUserMobile,
} from 'urpay/redux/redux.selectors';
import QRCodeViewShot from 'src/components/QRCodeViewShot';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';
import {request, PERMISSIONS} from 'react-native-permissions';
// import {CameraRoll} from '@react-native-camera-roll/camera-roll';
import {urpayPermission} from 'urpay/utils/permission';
import {useTheme} from 'src/Theme/useTheme';
import AppContext from 'urpay/utils/AppContext';
import RNFS from 'react-native-fs';
export const QRCodeRedirectionPath = 'urpay://ScanQrCodeScreen/';

const MyQRCodePage = () => {
  const {AppStylesV2} = useTheme();
  const {i18n, t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const userMobile = useSelector(getUserMobile);
  const [qrCodeComp, setQRCodeComp] = React.useState(null);
  const [didShareQRCode, setShareQRCode] = React.useState(false);
  const [shareType, setShareType] = React.useState('');
  const firstNameAndLastNameBasedOnLang = useSelector(
    getUserFirstNameAndLastNameBasedOnLang
  );

  React.useEffect(() => {
    getMyQRCode().then();
  }, [getMyQRCode]);

  React.useEffect(() => {
    urpayPermission.photoLibraryWrite();
  }, []);

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  const requestPermissions = async () => {
    try {
      if (Platform.OS === 'ios') {
        await request(PERMISSIONS.IOS.PHOTO_LIBRARY);
      } else {
        // await request(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);
        // await request(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
      }
    } catch (error) {}
  };

  const downloadImage = async (imagePath) => {
    try {
      // Normalize path
      const localPath = imagePath.startsWith('file://')
        ? imagePath.replace('file://', '')
        : imagePath;

      if (Platform.OS === 'ios') {
        await Share.share({
          url: `file://${localPath}`,
          type: 'image/png',
          failOnCancel: false,
        });
      } else {
        // Android: copy to Downloads (NO permission needed)
        const destPath = `${RNFS.DownloadDirectoryPath}/qr_${Date.now()}.png`;

        await RNFS.copyFile(localPath, destPath);
        await RNFS.scanFile(destPath);

        dispatch(SetToast('QRcodeSavedSuccessMsg.Des', 'success'));
      }
    } catch (error) {
      console.error('downloadImage error:', error);
      dispatch(SetToast('sawaRecharge.rechargeStatus.failed', 'danger'));
    }
  };

  const getMyQRCode = React.useCallback(async () => {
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

  const goBack = () => {
    navigation.goBack();
  };

  const scanQrCode = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.SCAN_QR_CODE_SCREEN);
  };

  React.useEffect(() => {
    if (shareType) {
      setShareQRCode(true);
    }
  }, [shareType]);

  const onCaptureImage = React.useCallback(
    async (uri) => {
      onDownloadImage(shareType, uri);
      setShareQRCode(false);
    },
    [shareType, onDownloadImage]
  );

  const onDownloadImage = React.useCallback(async (type, imageUri) => {
    if (type === 'Save') {
      await downloadImage(imageUri);
      setShareQRCode(false);
    } else {
      Util.Functions.ShareImage(t('Share.QRCode.Title'), imageUri, 'urpay');
      setShareType(null);
      setShareQRCode(false);
    }
  }, []);

  const generateQRFormatedData = (qrData) => {
    return `${QRCodeRedirectionPath}${qrData}`;
  };

  return (
    <>
      {qrCodeComp && didShareQRCode && (
        <QRCodeViewShot
          {...getTestId('QRCodeViewShot.22df3530-ea40-4a4b-8174-7a20d44e0c3e')}
          onCaptureImage={onCaptureImage}
          qrData={generateQRFormatedData(qrCodeComp?.qr)}
          userName={firstNameAndLastNameBasedOnLang}
        />
      )}
      <PageContainer
        {...getTestId('PageContainer.eb618d9e-9428-4c8d-84dd-e5bedd6e2dbc')}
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
        />
        <View
          {...getTestId('View.3e1a5122-f231-4abf-a3f4-82291dac2aad')}
          style={styles.contentContainer}>
          <View {...getTestId('View.02ef43d9-576c-4c9c-beee-8c768a7c63ea')}>
            <Text
              {...getTestId('Text.d4050933-5cc9-44e7-a116-607c3f972573')}
              size={24}
              weight={'light'}
              color={AppStylesV2.content_heading}
              align={'center'}
              style={styles.title}>
              {t('QRFlow.Code.Title')}
            </Text>
            {qrCodeComp?.qr && (
              <QRCode
                {...getTestId('QRCode.26b776c9-bcc9-4c4d-9ba8-147887cd316a')}
                containerStyle={styles.qrContainer}
                data={generateQRFormatedData(qrCodeComp?.qr)}
                pieceSize={6.5}
              />
            )}
            <Text
              {...getTestId('Text.c3cec4fd-70ba-4c67-8a33-64a8e46a5622')}
              size={14}
              weight={'regular'}
              color={AppStylesV2.content_paragraph}
              align={'center'}
              style={styles.description}>
              {t('QRFlow.Code.Description')}
            </Text>
            <View
              {...getTestId('View.9876444a-4f4a-4ac3-a787-c12f0097a44f')}
              style={styles.shareOptionContainer}>
              <ShareOption
                {...getTestId(
                  'ShareOption.38be4239-42dc-4820-90ef-6ac24fce6f77'
                )}
                title={t('Share.Button')}
                icon={'ShareReferralLink'}
                size={24}
                onPress={() => setShareType('Share')}
                containerStyle={{marginRight: 16}}
              />
              <ShareOption
                {...getTestId(
                  'ShareOption.3073457e-c4b4-4444-8834-535a381634bd'
                )}
                title={t('Save.Button')}
                icon={'DownloadV2'}
                fill={AppStylesV2.content_action}
                size={24}
                onPress={() => setShareType('Save')}
              />
            </View>
          </View>
          <View
            {...getTestId('View.c9a6052d-b436-44cd-b9d4-849bb41f5807')}
            style={styles.buttonContainer}>
            <Button
              type={'primary'}
              label={t('ScanQRCode.Button')}
              action={scanQrCode}
            />
          </View>
        </View>
      </PageContainer>
    </>
  );
};

export default MyQRCodePage;
