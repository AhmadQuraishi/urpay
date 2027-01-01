import Clipboard from '@react-native-clipboard/clipboard';
import { t } from 'i18next';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import i18n from 'src/i18next/i18n';
import { SetIsTabsShowing, SetToast } from 'urpay/redux/redux.actions';
import {
  getUserFirstNameAndLastNameBasedOnLang,
  getUserMobile,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import { Util } from 'urpay/utils';
import AppContext from 'urpay/utils/AppContext';
import { useNavigation } from '@react-navigation/core';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { QRViewShotRef } from './components/qrViewShot';
import { IKeyValViewProps } from 'src/v2/components/molecules/KeyValCellView';
import SharedProcess from 'src/util/sharedProcess.ts';

const useController = (generateIBANLetter: () => Promise<void>) => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const viewShotRef = useRef<QRViewShotRef>(null);
  const userMobile = useSelector(getUserMobile);
  const userName = useSelector(getUserFirstNameAndLastNameBasedOnLang);
  const walletDetails = useSelector(getUserWallets);

  useEffect(() => {
    SharedProcess.GetWalletDetails(walletDetails?.[0]?.id, false);
  }, []);

  const qrName = useMemo(() => {
    const storedName = AppContext.get(
      Util.Constants.ASYNC_STORAGE_KEYS.NAME,
      true
    );
    return i18n.language === 'ar' ? storedName?.ar : storedName?.en;
  }, []);

  const {iban, currentBalance} = useMemo(() => {
    const wallet = walletDetails?.[0];
    return {
      iban: wallet?.virtualIBAN ?? '',
      currentBalance: wallet?.availableBalance ?? 0,
      walletNumber: wallet?.walletNumber ?? '',
    };
  }, [walletDetails]);

  const qrCode = useMemo(
    () =>
      Util.Functions.GenerateQRCodeDataLatest({
        to: 'consumer',
        amount: '0',
        mobileNo: userMobile,
        type: 'SendMoney',
        name: qrName,
      }),
    [userMobile, qrName]
  );


  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }
  , [dispatch]);
  const copyData = useCallback(
    (data: string) => {
      if (!data) return;

      Clipboard.setString(data);
      dispatch(SetToast(t('Digitals.CodeCopied'), 'success'));
    },
    [dispatch]
  );

  const copyMobileNumber = useCallback(() => {
    copyData(userMobile);
  }, [copyData, userMobile]);

  const copyIBan = useCallback(() => {
    copyData(iban);
  }, [copyData, iban]);

  const accountStatementButton = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.ACCOUNT_DETAILS);
  }, []);

  const shareButton = useCallback(async () => {
    const uri = await viewShotRef.current?.capture();
    if (uri) {
      console.log('Captured image:', uri);
      Util.Functions.ShareImage(t('Share.QRCode.Title'), uri, 'urpay');
    }
  }, []);

  const actionItems = useMemo(
    () => [
      {
        label: {key: 'Share.Button'},
        iconName: 'Share#revamp',
        onPress: shareButton,
      },
      {
        label: {key: 'IBANLetter.Button'},
        iconName: 'ibanLetter_revamp',
        onPress: generateIBANLetter,
      },
      {
        label: {key: 'neopAccDets.AccountDate.Header'},
        iconName: 'account_revamp',
        onPress: accountStatementButton,
      },
    ],
    [shareButton, generateIBANLetter, accountStatementButton]
  );

  const cardDetailsData = useMemo(
    () =>
      [
        {
          id: '1',
          title: {key: 'neopWalletVas.WalletDets.Label1'},
          button: {
            id: 'copy_mobile_number',
            iconName: 'CopyOutlineTransaction',
            type: 'text_action',
            label: userMobile,
            onPress: copyMobileNumber,
          },
        },
        {
          id: '2',
          title: {key: 'neopWalletVas.WalletDets.Label2'},
          button: {
            id: 'copy_iban',
            iconName: 'CopyOutlineTransaction',
            type: 'text_action',
            label: iban,
            onPress: copyIBan,
          },
        },
        {
          id: '3',
          title: {key: 'neopWalletVas.WalletDets.Label3'},
          amount: `${currentBalance}`,
        },
      ] as IKeyValViewProps[],
    [userMobile, iban, currentBalance, copyMobileNumber, copyIBan]
  );

  return {
    qrCode,
    iban,
    userName,
    actionItems,
    cardDetailsData,
    viewShotRef,
  };
};

export default useController;
