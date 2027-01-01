import * as React from 'react';
import {
  useNavigation,
  useRoute,
  RouteProp,
  CommonActions,
} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {Util} from 'urpay/utils';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import i18n from 'src/i18next/i18n';
import {checkIsUserHasNPSSurvey} from 'src/v2/features/hive/utils';
import {getUserTierCode, getUserConsumerFirstName} from 'urpay/redux/redux.selectors';

export type SuccessSharedParams = {
  amount?: number;
  purpose?: string;
  note?: string;
  mobile?: string;
  formattedMobile?: string;
  beneficiaryName?: string;
  txnId?: string;
  referenceNumber?: string;
  contact?: any;
  txnTime?: string;
};

export const useController = () => {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<Record<string, SuccessSharedParams>, string>>();
  const {t} = useTranslation();
  const tierDetailsCode = useSelector(getUserTierCode);
  const consumerFirstName = useSelector(getUserConsumerFirstName);
  const [shareImageUri, setShareImageUri] = React.useState<string | undefined>(
    undefined
  );

  const params = React.useMemo(
    () => (route.params || {}) as SuccessSharedParams,
    [route.params]
  );

  const onDone = React.useCallback(() => {
    try {
      // navigation.dispatch(
      // setTimeout(() => {
      //   (navigation as any).navigate(PrivateRoutes.MAIN_TABS.TRANSFER);
      // }, 100);
    } catch (error) {
      // (navigation as any).navigate(PrivateRoutes.MAIN_TABS.TRANSFER);
    }
  }, [navigation]);

  const onCaptureImage = React.useCallback(
    (uri: string) => {
      if (!shareImageUri) {
        setShareImageUri(uri);
      }
    },
    [shareImageUri]
  );

  const displayName = params.beneficiaryName || params.formattedMobile || '';

  const userId = useSelector(getUserConsumerId);
  const [isSurveyVisible, setIsSurveyVisible] = React.useState(false);
  const isHiveEnabled = !!Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.HIVE_SURVEY
  )?.entitled;

  const requestInAppReview = React.useCallback(() => {
    Util.Functions.RatingPopup();
  }, []);

  const handleSurvey = React.useCallback(async () => {
    if (!isHiveEnabled) {
      requestInAppReview();
      return;
    }
    try {
      const hasSurvey = await checkIsUserHasNPSSurvey(userId, i18n?.language, [
        Util.Constants.HIVE_SURVEY_CODES.HIVE_NPS_W2W_TRANSFER_SURVEY,
      ]);
      if (hasSurvey) {
        setIsSurveyVisible(true);
      } else {
        requestInAppReview();
      }
    } catch (e) {
      requestInAppReview();
    }
  }, [isHiveEnabled, userId, requestInAppReview]);

  React.useEffect(() => {
    const timer = setTimeout(handleSurvey, 2000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const closeSurvey = React.useCallback(
    (response?: any) => {
      setIsSurveyVisible(false);
      const rating = response?.filter?.((el: any) => el?.NumberResponse)?.[0]
        ?.NumberResponse;
      if (rating && Number(rating) >= 9) {
        setTimeout(requestInAppReview, 500);
      }
    },
    [requestInAppReview]
  );

  const initials = React.useMemo(() => {
    if (!displayName) return '?';
    const parts = displayName.trim().split(/\s+/);
    const first = parts[0]?.[0] || '';
    const last = parts.length > 1 ? parts[parts.length - 1][0] || '' : '';
    return `${first}${last}`.toUpperCase();
  }, [displayName]);

  const txnTime = React.useMemo(() => {
    if (params.txnTime) {
      return params.txnTime;
    }
    // Format current date/time similar to old code
    const now = new Date();
    return now.toLocaleString();
  }, [params.txnTime]);

  const shareText = React.useCallback(() => {
    const receiver = params.beneficiaryName || params.formattedMobile || '';
    const message = Util.Functions.ShareTransaction({
      date: txnTime,
      name: consumerFirstName,
      type: t('general.transactionRequestType.PAY_WALLET'),
      amount:
        Util.Functions.MoneyFormat(params?.amount!) +
        ` ${t('general.currencies.sar')}`,
      reference: params.referenceNumber || params.txnId || '',
      message: [
        `${t('beneficiaries.internationalCreation.deliveryOption')}: ${t('general.transactionRequestType.PAY_WALLET')}`,
        `${t('Transactions.ReceiverName')}: ${receiver}`,
        `${t('transactions.status')}: ${t('Completed.Status')}`,
      ].join('\n'),
    });
    Util.Functions.Share(message);
  }, [params, consumerFirstName, t, txnTime]);

  const shareImageFn = React.useCallback(() => {
    if (!shareImageUri) {
      return;
    }

    Util.Functions.ShareImage(
      t('W2W.SharePDF.Title'),
      shareImageUri,
      'urpay'
    );
  }, [shareImageUri, t]);

  return {
    onDone,
    shareText,
    shareImage: shareImageFn,
    displayName,
    referenceNumber: params.referenceNumber || params.txnId || '',
    amount: params.amount || 0,
    mobile: params.mobile,
    formattedMobile: params.formattedMobile,
    contact: params.contact,
    initials,
    beneficiaryName: params.beneficiaryName,
    onCaptureImage,
    shareImageUri,
    tierDetailsCode,
    txnTime,
    userId,
    isHiveEnabled,
    isSurveyVisible,
    closeSurvey,
  };
};

export default useController;
