import {
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import {Util} from 'urpay/utils';
import {getUserTierCode} from 'urpay/redux/redux.selectors';
import {formatDateTimeWithDot} from 'src/util/dateUtil';
import {IMAGE_CAPTURE_DELAY_MS} from './constants';

const formatShareAmount = (shareData) =>
  `${Util.Functions.MoneyFormat(shareData?.amount)} ${shareData?.amountCurrency}`;

const getShareDateTime = (shareData) => {
  const date = shareData?.transactionDateAndTime ?? shareData?.txnTime;
  return date ? formatDateTimeWithDot(date) : '';
};

const buildShareImageList = (shareData, t, excludeReference = false) => {
  const list = [];

  if (!excludeReference) {
    list.push({label: t('W2W.SharePDF.Label1'), value: shareData?.txnId});
  }

  list.push(
    {label: t('W2W.SharePDF.Label2'), value: shareData?.receiverName},
    {label: t('W2W.SharePDF.Label3'), value: shareData?.transactionType},
    {label: t('W2W.SharePDF.Label4'), value: getShareDateTime(shareData)},
    {label: t('W2W.SharePDF.Label5'), value: formatShareAmount(shareData)}
  );

  return list;
};

export const buildShareTextMessage = ({
  senderName,
  shareData,
  walletTransferType,
}) =>
  Util.Functions.ShareTransaction({
    name: senderName,
    reference: shareData?.txnId,
    amount: shareData?.amount + shareData?.amountCurrency,
    date: getShareDateTime(shareData),
    type: walletTransferType,
  });

export const useShareW2WTransaction = (ref, shareData, onShareText) => {
  const {t} = useTranslation();
  const tierDetailsCode = useSelector(getUserTierCode);
  const modalRef = useRef(null);
  const [shareImageFlag, setShareImageFlag] = useState(false);

  const open = useCallback(() => {
    modalRef.current?.open();
  }, []);

  const close = useCallback(() => {
    modalRef.current?.close();
  }, []);

  useImperativeHandle(ref, () => ({open, close}), [open, close]);

  const shareText = useCallback(() => {
    close();
    onShareText?.();
  }, [close, onShareText]);

  const shareImage = useCallback(() => {
    close();
    setTimeout(() => setShareImageFlag(true), IMAGE_CAPTURE_DELAY_MS);
  }, [close]);

  const onCaptureImage = useCallback(
    (uri) => {
      Util.Functions.ShareImage(t('AccountDetails.PDF.Title'), uri, 'urpay');
      setShareImageFlag(false);
    },
    [t]
  );

  const imageList = useMemo(
    () => (shareData ? buildShareImageList(shareData, t, true) : []),
    [shareData, t]
  );

  const topSectionLabel = t('W2W.SharePDF.Label1');
  const topSectionValue = shareData?.txnId ?? '';

  return {
    modalRef,
    shareImageFlag,
    tierDetailsCode,
    shareText,
    shareImage,
    onCaptureImage,
    imageList,
    topSectionLabel,
    topSectionValue,
  };
};
