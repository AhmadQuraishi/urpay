import React, {
  useRef,
  useImperativeHandle,
  useCallback,
  useState,
  memo,
  useMemo,
} from 'react';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'src/redux/redux.selectors';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useStyle} from 'src/Theme/useStyle';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import {useImageFieldList} from './hooks/useImageFieldList';
import {useSharePDFHelper} from './hooks/useSharePDFHelper';
import {useShareTextHelper} from './hooks/useShareTextHelper';
import {Util} from 'src/util';
import styles from './styles';
import {IPdfShareData} from '../../utils/transferUtils';
import {ITransactionDetails} from 'src/v2/features/transfers/business/types';
import {useTheme} from 'src/Theme/useTheme';
import AccountViewShot from 'src/v2/features/transactions/components/molecules/AccountViewShot';
import ShareOptionsSheet, {
  ShareOptionsSheetRef,
} from 'src/v2/components/templates/sheets/shareOptionsSheet';
import ViewShot from 'react-native-view-shot';

export interface IShareTransactionProps {
  transactionDetails: ITransactionDetails | Record<string, unknown>;
  pdfShareData?: IPdfShareData;
  share?: () => void;
}

export interface IShareTransactionRef {
  open: () => void;
  close: () => void;
}

const ShareTransaction = React.forwardRef<
  IShareTransactionRef,
  IShareTransactionProps
>((props, ref) => {
  const {t} = useTranslation();
  const {bottom} = useSafeAreaInsets();
  const modalRef = useRef<ShareOptionsSheetRef>(null);
  const accountViewShotRef = useRef<ViewShot>(null);
  const [shareImageFlag, setShareImageFlag] = useState(false);
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const userWallets = useSelector(getUserWallets);
  const walletNumber = userWallets?.[0]?.id;

  const open = useCallback(() => {
    modalRef.current?.open();
  }, []);

  const close = useCallback(() => {
    modalRef.current?.close();
  }, []);

  useImperativeHandle(ref, () => ({
    close,
    open,
  }));

  const {topSectionLabel, list, title, logo, topSectionValue} =
    useImageFieldList(
      props.transactionDetails,
      props.transactionDetails?.transactionRequestType ===
        Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER
        ? Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER
        : 'INTERNATIONAL'
    );

  const shareTextValue = useShareTextHelper(props.transactionDetails);
  const pdfClick = useSharePDFHelper(
    props.transactionDetails,
    props.pdfShareData,
    walletNumber
  );

  const handleShareTextProp = useCallback(() => {
    close();
    props.share?.();
  }, [close, props.share]);

  const handleSharePDF = useCallback(async () => {
    close();
    await pdfClick();
  }, [close, pdfClick]);

  const handleShareText = useCallback(() => {
    close();
    Util.Functions.Share(shareTextValue ?? '');
  }, [close, shareTextValue]);

  const handleShareImage = useCallback(() => {
    close();
    setShareImageFlag(true);
  }, [close]);

  const onCaptureImage = useCallback(
    async (uri: string) => {
      try {
        await Util.Functions.ShareImage(
          t('IntTransfer.ShareTrans.Hint'),
          uri,
          'urpay'
        );
      } catch (error) {
        console.error('Share image failed:', error);
      } finally {
        setShareImageFlag(false);
      }
    },
    [t]
  );

  return (
    <>
      {shareImageFlag && (
        <AccountViewShot
          onCaptureImage={onCaptureImage}
          list={list || []}
          topSectionLabel={topSectionLabel}
          topSectionValue={topSectionValue}
          title={title}
          logo={logo}
        />
      )}

      <ShareOptionsSheet
        ref={modalRef}
        onShareText={props.share ? handleShareTextProp : handleShareText}
        onShareImage={handleShareImage}
        onSharePDF={handleSharePDF}
      />
    </>
  );
});

ShareTransaction.displayName = 'ShareTransaction';

export default memo(ShareTransaction);
