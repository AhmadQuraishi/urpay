import {useNavigation} from '@react-navigation/native';
import {useCallback, useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {useMoneyRequestContext} from '../../context';
import moment from 'moment';
import AppContext from 'urpay/utils/AppContext';
import {QRCodeRedirectionPath} from 'src/container/SacnQR/MyQRCodePage';

const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {i18n, t} = useTranslation();
  const userWallets = useSelector(getUserWallets);
  const {requestAmount} = useMoneyRequestContext();

  const [loading, setLoading] = useState(false);
  const [qrData, setQrData] = useState<string | null>(null);

  // QR expiry date - 2 days from now
  const qrExpiryDate = moment(new Date())
    .add(2, 'd')
    .format('DD/MM/YYYY hh:mm A');

  // Generate QR code on mount if amount is present
  useEffect(() => {
    if (requestAmount) {
      generateQRCode();
    }
  }, [requestAmount]);

  const generateQRCode = useCallback(async () => {
    try {
      setLoading(true);
      const amount = Number(requestAmount);

      // Call API to create money request by QR
      const response = await API.API_Calls.MoneyRequest.moneyRequestByQR({
        amount: amount,
        walletNumber: userWallets?.[0]?.id,
      } as any);

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setLoading(false);
        return;
      }

      const requestId = response?.body?.qrMoneyRequestId?.toString();
      if (requestId && requestId.length > 0) {
        // Generate QR code data
        let userName = AppContext.get(
          Util.Constants.ASYNC_STORAGE_KEYS.NAME,
          true
        );
        userName = i18n.language === 'ar' ? userName.ar : userName.en;

        const qr = Util.Functions.GenerateQRCodeDataLatest({
          to: 'consumer',
          amount: amount.toFixed(2),
          mobileNo: '',
          type: Util.Constants.QR_CODE_TYPES.REQUEST_MONEY,
          walletNumber: userWallets?.[0]?.id,
          requestId: requestId.trim(),
          name: userName,
        });

        setQrData(`${QRCodeRedirectionPath}${qr}`);
      }

      setLoading(false);
    } catch (e: any) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  }, [requestAmount, userWallets, i18n.language, dispatch]);

  const handleCancel = useCallback(() => {
    navigation.popToTop();
  }, [navigation]);

  const handleShare = useCallback(
    async (uri: string) => {
      if (uri) {
        Util.Functions.ShareImage(t('MoneyReq.ShareCode.Title'), uri, 'urpay');
      }
    },
    [t]
  );

  return {
    qrData,
    qrExpiryDate,
    requestAmount,
    handleCancel,
    handleShare,
  };
};

export default useController;
