import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {
  View,
  //Platform,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation, useRoute} from '@react-navigation/core';
import Text from 'src/components/TextV2/TextV2';
import PageContainer from 'src/components/PageContainer';
import {AppStylesV2} from 'src/AppV2.style';
import {AppHeader} from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2';
import QRCode from 'src/components/QRCodeV2';
import {Util} from 'urpay/utils/index';
import QRCodeViewShot from 'src/components/QRCodeViewShot';
import {
  getUserFirstNameAndLastNameBasedOnLang,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {qrStyles} from './style';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {QRCodeRedirectionPath} from 'src/container/SacnQR/MyQRCodePage';
import moment from 'moment';
import API from '../../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import AppContext from 'urpay/utils/AppContext';

const RequestMoneyQR = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(qrStyles);
  const {i18n, t} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const [qrCodeComp, setQRCodeComp] = React.useState(null);
  const [didShareQRCode, setShareQRCode] = React.useState(false);
  const userWallets = useSelector(getUserWallets);
  const firstNameAndLastNameBasedOnLang = useSelector(
    getUserFirstNameAndLastNameBasedOnLang
  );
  const dispatch = useDispatch();
  const [loading, setLoading] = React.useState(false);
  const requestingAmount = Number(route?.params?.amount)?.toFixed(2);

  const qrExpiryDate = moment(new Date())
    .add(2, 'd')
    .format('DD/MM/YYYY hh:mm A');

  React.useEffect(() => {
    if (requestingAmount) {
      getMOneyRequestId();
    }
  }, []);

  const getMOneyRequestId = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.MoneyRequest.moneyRequestByQR({
        amount: Number(requestingAmount),
        walletNumber: userWallets?.[0].id,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        const reqId = response?.body?.qrMoneyRequestId?.toString();
        if (reqId && reqId?.length > 0) {
          getMyQRCode(reqId?.trim());
        }
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const getMyQRCode = React.useCallback(
    async (requestId) => {
      let userName = AppContext.get(
        Util.Constants.ASYNC_STORAGE_KEYS.NAME,
        true
      );
      userName = i18n.language === 'ar' ? userName.ar : userName.en;
      const qr = Util.Functions.GenerateQRCodeDataLatest({
        to: 'consumer',
        amount: requestingAmount || '0.00',
        mobileNo: '',
        type: Util.Constants.QR_CODE_TYPES.REQUEST_MONEY,
        walletNumber: userWallets?.[0].id,
        requestId: requestId || '--',
        name: userName,
      });
      setQRCodeComp({qr: qr, userName: userName});
    },
    [userWallets, i18n.language, requestingAmount]
  );

  const goBack = React.useCallback(() => {
    navigation.goBack();
  }, []);

  const onCaptureImage = React.useCallback(async (uri) => {
    // if (__DEV__ && Platform.OS === 'android') {
    //   SaveImage(uri);
    //   setShareQRCode(false);
    //   return;
    // }
    Util.Functions.ShareImage(t('MoneyReq.ShareCode.Title'), uri, 'urpay');
    setShareQRCode(false);
  }, []);

  const generateQRFormatedData = (qrData) => {
    return `${QRCodeRedirectionPath}${qrData}`;
  };

  const onPressDone = () => {
    navigation.popToTop();
  };

  const onPressShare = () => {
    setShareQRCode(true);
  };

  // const SaveImage = async (imageUrl) => {
  //   try {
  //     await CameraRoll.saveAsset(imageUrl, 'photo');
  //     dispatch(SetToast(t('QRcodeSavedSuccessMsg.Des'), 'success'));
  //   } catch (error) {
  //     dispatch(SetToast(t('sawaRecharge.rechargeStatus.failed'), 'danger'));
  //   }
  // };

  return (
    <>
      {!loading && qrCodeComp?.qr && didShareQRCode && (
        <QRCodeViewShot
          type={Util.Constants.QR_CODE_TYPES.REQUEST_MONEY}
          {...getTestId('QRCodeViewShot.22df3530-ea40-4a4b-8174-7a20d44e0c3e')}
          onCaptureImage={onCaptureImage}
          qrData={generateQRFormatedData(qrCodeComp?.qr)}
          userName={firstNameAndLastNameBasedOnLang}
          pageTitle={t('MoneyReq.ShareQR.Title')}
          amount={requestingAmount}
          pieceSize={4}
          logoPositionX={25}
          logoPositionY={25}
          expDate={qrExpiryDate}
          containerStyle={{
            paddingTop: Util.Functions.GetDeviceDimensions().width / 4.5,
          }}
          qrContainerStyle={{paddingBottom: 20}}
          nameStyle={{marginBottom: 20, marginTop: 10}}
          urpayLogoTextStyle={{marginTop: 48}}
          titleStyle={{marginBottom: 70, fontWeight: '700'}}
          cornerRadius={10}
          innerCornerRadius={4}
          pieceBorderRadius={2}
          topSpace={Util.Functions.IsIOS() ? 30 : 40}
        />
      )}
      <PageContainer
        {...getTestId('PageContainer.eb618d9e-9428-4c8d-84dd-e5bedd6e2dbc')}
        withPadding={false}
        withScroll={false}
        withBottomPadding={false}
        bgColor={AppStylesV2.bg_color_1}>
        <AppHeader
          headerText={t('QRFlow.Code.Header')}
          leftIcon={{
            icon: 'ArrowLeft',
            action: goBack,
          }}
          rightIcon={[
            {
              icon: 'Cancel',
              fill: AppStylesV2.content_action,
              action: onPressDone,
            },
          ]}
        />
        <View
          {...getTestId('View.3e1a5122-f231-4abf-a3f4-82291dac2aad')}
          style={styles.contentContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size={'large'} color={'lightgrey'} />
            </View>
          ) : (
            <View {...getTestId('View.02ef43d9-576c-4c9c-beee-8c768a7c63ea')}>
              <Text
                {...getTestId('Text.d4050933-5cc9-44e7-a116-607c3f972573')}
                size={24}
                weight={'light'}
                color={AppStylesV2.content_heading}
                align={'center'}
                style={styles.title}>
                {t('MoneyReq.TheCode.Title')}
              </Text>
              {qrCodeComp?.qr && (
                <QRCode
                  {...getTestId('QRCode.26b776c9-bcc9-4c4d-9ba8-147887cd316a')}
                  containerStyle={styles.qrContainer}
                  data={generateQRFormatedData(qrCodeComp?.qr)}
                  pieceSize={4.5}
                  logoPositionX={28}
                  logoPositionY={23}
                  cornerRadius={10}
                  innerCornerRadius={4}
                  pieceBorderRadius={2}
                />
              )}
              <Text
                {...getTestId('Text.c3cec4fd-70ba-4c67-8a33-64a8e46a5622')}
                size={10}
                weight={'regular'}
                color={AppStylesV2.content_paragraph}
                align={'center'}
                style={styles.hint}>
                {t('MoneyReq.TheCode.Hint')} {qrExpiryDate}
              </Text>
              <Text
                {...getTestId('Text.c3cec4fd-70ba-4c67-8a33-64a8e46a5622')}
                size={14}
                weight={'regular'}
                color={AppStylesV2.content_paragraph}
                align={'center'}
                style={styles.description}>
                {t('MoneyReq.TheCode.Des')}
              </Text>
            </View>
          )}
          <View
            {...getTestId('View.c9a6052d-b436-44cd-b9d4-849bb41f5807')}
            style={styles.buttonContainer}>
            <Button
              type={'primary'}
              label={t('Share.Button')}
              action={onPressShare}
              disabled={loading}
            />
          </View>
        </View>
      </PageContainer>
    </>
  );
};

export default RequestMoneyQR;
