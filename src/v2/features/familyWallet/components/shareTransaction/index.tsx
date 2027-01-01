
import React, {
  useRef,
  useImperativeHandle,
  useCallback,
  useState,
  useMemo,
  forwardRef,
} from 'react';
import {useTranslation} from 'react-i18next';
import ShareOptionsSheet, {
  ShareOptionsSheetRef,
} from 'src/v2/components/templates/sheets/shareOptionsSheet';
import AccountViewShot, {
  AccountViewShotProps,
} from 'src/v2/features/transactions/components/molecules/AccountViewShot';
import {Util} from 'src/util';

type ShareField = AccountViewShotProps['list'][number];

export interface IShareFamilyTopUpProps {
  displayName: string;
  mobileNumber: string;
  amount: string;
  shareText: () => void;
  extraFields?: Array<{label: string; value: string}>;
}

export interface IShareFamilyTopUpRef {
  open: () => void;
  close: () => void;
}

const ShareTransaction = forwardRef<
  IShareFamilyTopUpRef,
  IShareFamilyTopUpProps
>((props, ref) => {
  const {t} = useTranslation();
  const modalRef = useRef<ShareOptionsSheetRef>(null);
  const [shareImageFlag, setShareImageFlag] = useState(false);

  const open = useCallback(() => {
    modalRef.current?.open();
  }, []);

  const close = useCallback(() => {
    modalRef.current?.close();
  }, []);

  useImperativeHandle(ref, () => ({
    open,
    close,
  }));

  const list: ShareField[] = useMemo(
    () => [
      {
        label: 'neopLocal.TeansferComp.Label1',
        value: props.displayName,
      },
      {
        label: 'neopLocal.TeansferComp.Label2',
        value: props.mobileNumber,
      },
      ...(props.extraFields ?? []),
      {
        label: 'neopLocal.TeansferComp.Label3',
        value: props.amount,
      },
    ],
    [
      props.displayName,
      props.mobileNumber,
      props.amount,
      props.extraFields,
    ],
  );

  const handleShareText = useCallback(() => {
    close();
    props.shareText();
  }, [close, props.shareText]);

  const handleShareImage = useCallback(() => {
    close();
    setShareImageFlag(true);
  }, [close]);

  const onCaptureImage = useCallback(
    async (uri: string) => {
      try {
        await Util.Functions.ShareImage(
          t('neopLocal.TeansferComp.ShareHint'),
          uri,
          'urpay',
        );
      } catch (error) {
        console.error('Share image failed:', error);
      } finally {
        setShareImageFlag(false);
      }
    },
    [t],
  );

  return (
    <>
      {shareImageFlag && (
        <AccountViewShot
          onCaptureImage={onCaptureImage}
          list={list}
          title="TransferSuccess.Title"
          logo="ThumbsUp"
        />
      )}

      <ShareOptionsSheet
        ref={modalRef}
        onShareText={handleShareText}
        onShareImage={handleShareImage}
        showPDFOption={false}
      />
    </>
  );
});

ShareTransaction.displayName = 'ShareFamilyTopUpTransaction';

export default React.memo(ShareTransaction);