import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useState,
} from 'react';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import { useTheme } from 'src/Theme/useTheme';
import { useInternationalTransferContext } from '../../context';
import { useTransferValidation } from '../../hooks/useTransferValidation';
import { useSelector } from 'react-redux';
import { getUserAvailableBalance } from 'urpay/redux/redux.selectors';
import { proceedToValidation } from '../../utils/proceedToValidation';

export interface WUDeclarationPopUpRef {
  open: (value?: unknown) => void;
  close: () => void;
}

export interface WUDeclarationPopUpProps {}

const WUDeclarationPopUp = forwardRef<
  WUDeclarationPopUpRef,
  WUDeclarationPopUpProps
>(({}, ref) => {
  const { AppStylesV2 } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const context = useInternationalTransferContext();
  const { performValidation, isValidating } = useTransferValidation({
    context,
  });
  const userAvailableBalance = useSelector(getUserAvailableBalance);

  const onWUDeclarationConfirm = useCallback(async () => {
    context?.setLoading(true);
    try {
      // Use shared utility to proceed to validation
      // Skip WU declaration check since user just confirmed it
      await proceedToValidation({
        context,
        userAvailableBalance: userAvailableBalance || 0,
        performValidation,
        skipWUDeclarationCheck: true, // Skip WU check since already confirmed
      });
    } finally {
      context?.setLoading(false);
    }
  }, [performValidation, context, userAvailableBalance]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const gotItButtonClick = useCallback(async () => {
    await onWUDeclarationConfirm?.();
    setIsOpen(false);
  }, [onWUDeclarationConfirm]);

  useImperativeHandle(ref, () => ({
    open: (value?: unknown) => {
      setIsOpen(true);
    },
    close: () => {
      setIsOpen(false);
    },
  }));

  return (
    <InfoModal
      isOpen={isOpen}
      onClose={handleClose}
      titleLabel={{ key: 'InTransfer.Declaration.Title' }}
      messageLabel={{ key: 'InTransfer.Declaration.Des' }}
      icon={{
        name: 'CircleInfo',
        color: AppStylesV2.primary,
      }}
      primaryButton={{
        label: { key: 'Agree&Continue.Button' },
        action: gotItButtonClick,
        type: BUTTON_TYPES.PRIMARY_DEFAULT,
        loading: isValidating,
      }}
      secondaryButton={{
        label: { key: 'Discard.Button' },
        action: handleClose,
        type: BUTTON_TYPES.SECONDARY_DEFAULT,
      }}
    />

  );
});

export default React.memo(WUDeclarationPopUp);
