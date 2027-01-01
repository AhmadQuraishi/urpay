import React, {useCallback, useState, useRef, useImperativeHandle} from 'react';
import {useSharePDFHelper} from 'src/container/transfer/component/shareTranasaction/pdfShareHelper';
import {useShareTextHelper} from 'src/container/transfer/component/shareTranasaction/textShareHelper';
import {useImageFieldList} from 'src/container/transfer/component/shareTranasaction/imageHelper';
import {Util} from 'src/util';
import {useTranslation} from 'react-i18next';
import ShareOptionsSheet, {
  ShareOptionsSheetRef,
} from 'src/v2/components/templates/sheets/shareOptionsSheet';
import AccountViewShot from 'src/v2/features/transactions/components/molecules/AccountViewShot';

const LOCAL_TRANSFER_TYPES = [
  Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
  Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_IPS,
  Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_BANK,
  Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_BANK,
  Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_SARIE,
  Util.Constants.TRANSACTION_REQUEST_TYPES.BANK_TOPUP,
];
const W2W_TYPES = [Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE];

interface TransactionShareSheetProps {
  transactionDetails: any;
}

export interface TransactionShareSheetRef {
  open: () => void;
  close: () => void;
}

const TransactionShareSheet = React.forwardRef<
  TransactionShareSheetRef,
  TransactionShareSheetProps
>(({transactionDetails}, ref) => {
  const {t} = useTranslation();
  const shareInternationalRef = useRef<ShareOptionsSheetRef>(null);
  const [shareImageFlag, setShareImageFlag] = useState(false);

  useImperativeHandle(ref, () => ({
    open: () => shareInternationalRef.current?.open(),
    close: () => shareInternationalRef.current?.close(),
  }));

  // These hooks are now called inside this component which only renders when transactionDetails exists
  const shareTextValue = useShareTextHelper(transactionDetails);
  const pdfClick = useSharePDFHelper(transactionDetails);

  const requestType = transactionDetails?.transactionRequestType;
  let shareMode = 'INTERNATIONAL';
  if (requestType === Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER) {
    shareMode = Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER;
  } else if (LOCAL_TRANSFER_TYPES.includes(requestType)) {
    shareMode = 'LOCAL';
  } else if (W2W_TYPES.includes(requestType)) {
    shareMode = 'W2W';
  }

  const {list, topSectionLabel, topSectionValue, title, logo} = useImageFieldList(
    transactionDetails,
    shareMode
  );

  const isLocalOrW2W = shareMode === 'LOCAL' || shareMode === 'W2W';

  const handleSharePDF = useCallback(async () => {
    await pdfClick();
  }, [pdfClick]);

  const handleShareImage = useCallback(() => {
    setShareImageFlag(true);
  }, []);

  const handleShareText = useCallback(() => {
    Util.Functions.Share(shareTextValue ?? '');
  }, [shareTextValue]);

  const onCaptureImage = useCallback(
    (uri: string) => {
      Util.Functions.ShareImage(t('IntTransfer.ShareTrans.Hint'), uri, 'urpay');
      setShareImageFlag(false);
    },
    [t]
  );

  return (
    <>
      <AccountViewShot
        onCaptureImage={shareImageFlag ? onCaptureImage : undefined}
        list={list || []}
        topSectionLabel={topSectionLabel}
        topSectionValue={topSectionValue}
        title={title}
        logo={logo}
      />
      <ShareOptionsSheet
        ref={shareInternationalRef}
        onSharePDF={handleSharePDF}
        onShareImage={handleShareImage}
        onShareText={handleShareText}
        showPDFOption={!isLocalOrW2W}
      />
    </>
  );
});

TransactionShareSheet.displayName = 'TransactionShareSheet';

export default TransactionShareSheet;
