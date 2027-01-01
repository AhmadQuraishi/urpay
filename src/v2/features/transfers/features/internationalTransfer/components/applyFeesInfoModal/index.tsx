import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';

export interface IApplyFeesInfoModalProps {
  mto?: string;
}

export interface IApplyFeesInfoModalRef {
  open: () => void;
  close: () => void;
}

interface IInfoModalRef {
  open: () => void;
  close: () => void;
}

const ApplyFeesInfoModal = forwardRef<
  IApplyFeesInfoModalRef,
  IApplyFeesInfoModalProps
>(({mto}, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const modalRef = useRef<IInfoModalRef>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  useImperativeHandle(ref, () => ({
    open: () => {
      setIsOpen(true);
    },
    close: () => {
      setIsOpen(false);
    },
  }));

  const modalProps = useMemo(() => {
    const title =
      mto === Util.Constants.TRANSFER_OPTIONS.WU
        ? {key: 'IntTransfer.FeesApp.Title'}
        : mto === Util.Constants.TRANSFER_OPTIONS.MONEYGRAM
          ? {key: 'IntTransfer.ConfPakis.Title'}
          : {key: 'IntTransfer.FeesApp.Title'};

    const description =
      mto === Util.Constants.TRANSFER_OPTIONS.WU
        ? {key: 'IntTransfer.FeesApp.WestrenUnion'}
        : mto === Util.Constants.TRANSFER_OPTIONS.MONEYGRAM
          ? {key: 'IntTransfer.ConfPakis.Des'}
          : {key: 'IntTransfer.FeesApp.WestrenUnion'};

    return {
      titleLabel: title,
      messageLabel: description,
      icon: {
        name: 'CircleInfo',
        color: AppStylesV2.primary,
      },
      primaryButton: {
        label: {key: 'GotIt.Button'},
        action: handleClose,
        type: BUTTON_TYPES.PRIMARY_DEFAULT,
      },
    };
  }, [mto, AppStylesV2, handleClose]);

  return (
    <InfoModal
      ref={modalRef}
      isOpen={isOpen}
      onClose={handleClose}
      titleLabel={modalProps.titleLabel}
      messageLabel={modalProps.messageLabel}
      icon={modalProps.icon}
      primaryButton={modalProps.primaryButton}
      snapPoint={450}
    />
  );
});

ApplyFeesInfoModal.displayName = 'ApplyFeesInfoModal';

export default React.memo(ApplyFeesInfoModal);
