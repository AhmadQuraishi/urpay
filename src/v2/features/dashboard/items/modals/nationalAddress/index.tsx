import React, {forwardRef, useImperativeHandle} from 'react';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import useController from './controller';
const NationalAddressModal = forwardRef((props: {onDismiss: () => {}}, ref) => {
  const {loadData, canShow, show, actionButton, isOpen, reset, modalRef, setIsOpen} =
    useController();

  useImperativeHandle(ref, () => ({
    loadData,
    canShow,
    show,
    reset,
  }));

  return (
    <InfoModal
      ref={modalRef}
      onClose={() => {
        props.onDismiss();
        setIsOpen(false);
      }}
      titleLabel={{ key: 'neopDashboard.Address.Title' }}
      messageLabel={{ key: 'neopDashboard.Address.Description' }}
      icon={{ name: 'nationalAddress' }}
      primaryButton={{
        label: { key: 'Update.Button' },
        action: () => {
          actionButton();
          props.onDismiss();
        },
        type: 'primary_default',
      }}
      isOpen={isOpen}
      sheetSize="S"
    />
  );
});

export default NationalAddressModal;
