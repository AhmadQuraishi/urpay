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

const formatShareAmount = (shareData) =>
  `${Util.Functions.MoneyFormat(shareData?.amount)} ${shareData?.amountCurrency}`;

const buildShareImageList = (shareData, t) => {
  if (shareData?.isIncoming) {
    return [
      {label: t('LocalTrans.TransDetail.Label1'), value: shareData?.title},
      {label: t('W2W.SharePDF.Label5'), value: formatShareAmount(shareData)},
      {label: t('LocalTrans.TransDetail.Label7'), value: shareData?.formattedDate},
    ];
  }
  return [
    {label: t('LocalTrans.TransDetail.Label11'), value: shareData?.bankName},
    {label: t('W2W.SharePDF.Label5'), value: formatShareAmount(shareData)},
    {label: t('LocalTrans.TransDetail.Label4'), value: shareData?.receiverName},
    {label: t('LocalTrans.TransDetail.Label5'), value: shareData?.ibanNumber},
    {label: t('LocalTrans.TransDetail.Label7'), value: shareData?.formattedDate},
  ];
};

export const useShareLocalTransaction = (ref, shareData, onShareText) => {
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
    setTimeout(() => setShareImageFlag(true), 350);
  }, [close]);

  const onCaptureImage = useCallback(
    (uri) => {
      Util.Functions.ShareImage(t('AccountDetails.PDF.Title'), uri, 'urpay');
      setShareImageFlag(false);
    },
    [t]
  );

  const imageList = useMemo(
    () => (shareData ? buildShareImageList(shareData, t) : []),
    [shareData, t]
  );

  const topSectionLabel = t('LocalTrans.TransDetail.Label3');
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
