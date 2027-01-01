import React, {forwardRef, useCallback, useImperativeHandle, useState} from 'react';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import {useTheme} from 'src/Theme/useTheme';

export interface ISanctionCheckModalRef {
  open: () => void;
  close: () => void;
}

interface ISanctionCheckModalProps {
  errorCode?: string;
  onClose?: () => void;
}

const SanctionCheckModal = forwardRef<
  ISanctionCheckModalRef,
  ISanctionCheckModalProps
>(({errorCode, onClose}, ref) => {
  const {AppStylesV2} = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    onClose?.();
  }, [onClose]);

  useImperativeHandle(ref, () => ({
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  }));

  return (
    <InfoModal
      isOpen={isOpen}
      onClose={handleClose}
      titleLabel={{
        key:
          errorCode === 'E570017'
            ? 'MoneyReq.Currency.Title'
            : 'MoneyReq.Trans2Count.Title',
      }}
      messageLabel={{key: 'MoneyReq.Service2Country.Description'}}
      icon={{
        name: 'Info',
        color: AppStylesV2.primary,
      }}
      primaryButton={{
        label: {key: 'Done.Button'},
        action: handleClose,
        type: BUTTON_TYPES.SECONDARY_DEFAULT,
      }}
      snapPoint={520}
    />
  );
});

SanctionCheckModal.displayName = 'SanctionCheckModal';

// Export the forwardRef component directly so parent refs always work.
export default SanctionCheckModal;
