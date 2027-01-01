import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import ConfirmSheet, { ConfirmSheetRef } from 'src/v2/components/templates/sheets/confirmSheet';

export interface ClearAllSheetRef {
  open: () => void;
  close: () => void;
}

interface ClearAllSheetProps {
  visible: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

/**
 * Clear-all confirmation sheet. Always mounted so ref is stable; open/close driven by visible.
 * Matches old ClearAllModal: open when visible, call onClose when dismissed (cancel or overlay).
 */
const ClearAllSheet = forwardRef<ClearAllSheetRef, ClearAllSheetProps>(
  ({ visible, onConfirm, onClose }, ref) => {
    const { t } = useTranslation();
    const sheetRef = useRef<ConfirmSheetRef>(null);

    useEffect(() => {
      if (visible) {
        sheetRef.current?.open();
      } else {
        sheetRef.current?.close();
      }
    }, [visible]);

    useImperativeHandle(ref, () => ({
      open: () => sheetRef.current?.open(),
      close: () => sheetRef.current?.close(),
    }));

    const handleConfirm = () => {
      onConfirm();
      sheetRef.current?.close();
      onClose();
    };

    const handleCancel = () => {
      sheetRef.current?.close();
      onClose();
    };

    return (
      <ConfirmSheet
        ref={sheetRef}
        titleLabel={t('Notification.Clear.Title')}
        descriptionLabel={t('Notification.Clear.Description')}
        confirmButtonLabel={t('ClearAll.Button')}
        cancelButtonLabel={t('NoThanks.Button')}
        iconName="InfoCircleRed"
        iconFill="transparent"
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        closeClickOutSide={true}
      />
    );
  }
);

ClearAllSheet.displayName = 'ClearAllSheet';

export default ClearAllSheet;
