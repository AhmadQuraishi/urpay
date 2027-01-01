import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useState,
} from 'react';
import {useTheme} from 'src/Theme/useTheme';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import {useInternationalTransferContext} from '../../context/useInternationalTransferContext';
import {InternationalTransferScreenNames} from '../../types';
import {
  DeliveryOption,
  getDeliveryOptionConstant,
} from 'src/v2/features/transfers/business/constants';

export interface ITFPRIModalProps {
  deliveryOption?: string;
  onAction?: () => void;
}

export interface ITFPRIModalRef {
  open: () => void;
  close: () => void;
}

const TFPRIModal = forwardRef<ITFPRIModalRef, ITFPRIModalProps>(
  ({deliveryOption, onAction}, ref) => {
    const {AppStylesV2} = useTheme();
    const context = useInternationalTransferContext();
    const [isOpen, setIsOpen] = useState(false);

    const handleClose = useCallback(() => {
      setIsOpen(false);
    }, [onAction, context]);
    
    const handlePrimaryAction = useCallback(() => {
      setIsOpen(false);
      context?.goToPrev();
    }, [onAction]);

    const handleSecondaryAction = useCallback(() => {
      setIsOpen(false);
      context?.exitFlow();
    }, []);

    useImperativeHandle(ref, () => ({
      open: () => {
        setIsOpen(true);
      },
      close: () => {
        setIsOpen(false);
        onAction?.();
      },
    }));

    const modalProps = useMemo(() => {
      const isCashPickup =
        deliveryOption ===
          getDeliveryOptionConstant(DeliveryOption.CASH_PICKUP) ||
        deliveryOption === DeliveryOption.WILL_CALL;

      return {
        titleLabel: {key: 'InTransfer.DpROVIDE.Title1'},
        messageLabel: {
          key: isCashPickup
            ? 'InTransfer.DpROVIDE.Des1'
            : 'InTransfer.DpROVIDE.Des2',
        },
        icon: {
          name: 'Info',
          color: AppStylesV2.primary,
          backgroundColor: AppStylesV2.primary_50,
        },
        primaryButton: {
          label: {key: 'SelectAnotherProvider.Button'},
          action: handlePrimaryAction,
          type: BUTTON_TYPES.PRIMARY_DEFAULT,
        },
        secondaryButton: {
          label: {key: 'MaybeLater.Button'},
          action: handleSecondaryAction,
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
        },
      };
    }, [deliveryOption, AppStylesV2, handlePrimaryAction, handleSecondaryAction]);

    return (
      <InfoModal
        isOpen={isOpen}
        onClose={handleClose}
        titleLabel={modalProps.titleLabel}
        messageLabel={modalProps.messageLabel}
        icon={modalProps.icon}
        primaryButton={modalProps.primaryButton}
        secondaryButton={modalProps.secondaryButton}
        snapPoint={600}
      />
    );
  }
);

TFPRIModal.displayName = 'TFPRIModal';

export default React.memo(TFPRIModal);
