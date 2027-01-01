import {StackActions, useNavigation} from '@react-navigation/core';
import {useCallback, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import {AUTO_TOPUP} from 'src/v2/features/familyWallet/routes/context/familyConstants';
import {useFamilyMember} from 'src/v2/features/familyWallet/routes/context/familyMemberContext';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {getUserConsumerFirstName} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';
import {formatDateTimeWithDot} from 'urpay/utils/dateUtil';
import languageUtil from 'urpay/utils/languageUtil';

const useController = () => {
  const navigate = useNavigation<any>();
  const {t} = useTranslation();
  const consumerFirstName = useSelector(getUserConsumerFirstName);

  const {
    data: {topup},
    dispatch,
  } = useFamilyMember();

  const [shareImageUri, setShareImageUri] = useState<string | undefined>(
    undefined
  );

  const mobileNumber = topup?.userDetails?.mobileNumber;
  const topupAmount = topup?.topupDetails?.topupAmount;
  const referenceNumber = topup?.topupDetails?.referenceNumber || '';
  const userName = languageUtil.translate({
    ar: topup?.userDetails?.nameAr.firstName,
    en: topup?.userDetails?.nameEn.firstName,
  });

  const txnTime = useMemo(
    () => formatDateTimeWithDot(topup?.topupDetails?.date || new Date()),
    [topup?.topupDetails?.date]
  );

  const scheduleButton = () => {
    dispatch({
      type: AUTO_TOPUP,
      payload: {
        user: topup?.userDetails,
      },
    });
    navigate.navigate(PrivateRoutes.FAMILY_ROUTES.SCHEDULE_AUTO_TOPUP);
  };

  const navToHome = useCallback(() => {
    navigate.dispatch(StackActions.popToTop());
  }, [navigate]);

  const onCaptureImage = useCallback(
    (uri: string) => {
      if (!shareImageUri) {
        setShareImageUri(uri);
      }
    },
    [shareImageUri]
  );

  const shareText = useCallback(() => {
    const message = Util.Functions.ShareTransaction({
      date: txnTime,
      name: consumerFirstName,
      type: t('general.transactionRequestType.FAMILY_TOPUP'),
      amount:
        Util.Functions.MoneyFormat(topupAmount || 0) +
        ` ${t('general.currencies.sar')}`,
      reference: referenceNumber,
      message: [
        `${t('Transactions.ReceiverName')}: ${userName}`,
        `${t('transactions.status')}: ${t('Completed.Status')}`,
      ].join('\n'),
    });
    Util.Functions.Share(message);
  }, [txnTime, consumerFirstName, t, topupAmount, referenceNumber, userName]);

  const shareImage = useCallback(() => {
    if (!shareImageUri) {
      return;
    }
    Util.Functions.ShareImage(t('W2W.SharePDF.Title'), shareImageUri, 'urpay');
  }, [shareImageUri, t]);

  return {
    scheduleButton,
    mobileNumber,
    topupAmount,
    userName,
    referenceNumber,
    txnTime,
    navToHome,
    shareText,
    shareImage,
    onCaptureImage,
    shareImageUri,
  };
};

export default useController;
