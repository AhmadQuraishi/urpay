import {StackActions, useNavigation} from '@react-navigation/core';
import {useFamilyMember} from 'src/v2/features/familyWallet/routes/context/familyMemberContext';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {frequencyMap, timeSlotMap} from '../scheduleAutoTopup/controller';
import {useCallback, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import {getUserConsumerFirstName} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';
import {formatDateTimeWithDot} from 'urpay/utils/dateUtil';
import languageUtil from 'urpay/utils/languageUtil';

const useController = () => {
  const navigate = useNavigation<any>();
  const {t} = useTranslation();
  const consumerFirstName = useSelector(getUserConsumerFirstName);
  const {
    data: {autoTopup},
    resetData,
  } = useFamilyMember();

  const {amount, user} = autoTopup || {};
  const referenceNumber = autoTopup?.referenceNumber || '';

  const [shareImageUri, setShareImageUri] = useState<string | undefined>(
    undefined
  );

  const userName = languageUtil.translate({
    ar: user?.nameAr?.firstName,
    en: user?.nameEn?.firstName,
  });

  const txnTime = useMemo(
    () => formatDateTimeWithDot(autoTopup?.date || new Date()),
    [autoTopup?.date]
  );

  const scheduleButton = useCallback(() => {
    resetData();
    navigate.dispatch(StackActions.popToTop());
    navigate.dispatch(StackActions.popToTop());
  }, [navigate]);
  const navToHome = useCallback(() => {
    resetData();
    navigate.dispatch(StackActions.popToTop());
    navigate.dispatch(StackActions.popToTop());
  }, [navigate]);

  const key = Object.keys(timeSlotMap).find(
    (k) => timeSlotMap[k] === autoTopup?.timeSlot
  );
  const timeKey = Number(key) - 1 || 0;
  const frequencykey = Number(frequencyMap[autoTopup?.durationType!]) - 1 || 0;

  const frequencyLabel = Util.Constants.AUTO_TOPUP_FREQUENCY[frequencykey]?.label;
  const timeLabel = Util.Constants.AUTO_TOPUP_TIME[timeKey]?.label;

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
        Util.Functions.MoneyFormat(amount || 0) +
        ` ${t('general.currencies.sar')}`,
      reference: referenceNumber,
      message: [
        `${t('Transactions.ReceiverName')}: ${userName || user?.mobileNumber || '-'}`,
        `${t('FamilyW.Edit.Label2')}: ${frequencyLabel}`,
        `${t('FamilyW.Edit.Label3')}: ${timeLabel}`,
      ].join('\n'),
    });
    Util.Functions.Share(message);
  }, [
    txnTime,
    consumerFirstName,
    t,
    amount,
    referenceNumber,
    userName,
    user?.mobileNumber,
    frequencyLabel,
    timeLabel,
  ]);

  const shareImage = useCallback(() => {
    if (!shareImageUri) {
      return;
    }
    Util.Functions.ShareImage(t('W2W.SharePDF.Title'), shareImageUri, 'urpay');
  }, [shareImageUri, t]);

  return {
    scheduleButton,
    amount,
    timeKey,
    frequencykey,
    mobile: user?.mobileNumber,
    userName,
    referenceNumber,
    txnTime,
    frequencyLabel,
    timeLabel,
    navToHome,
    shareText,
    shareImage,
    onCaptureImage,
    shareImageUri,
  };
};

export default useController;
