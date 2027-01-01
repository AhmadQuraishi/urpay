import React, {forwardRef, useImperativeHandle} from 'react';
import useController from './controller';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';

const ScratchNWinModal = forwardRef((props: {onDismiss: () => {}}, ref) => {
  const {loadData, canShow, show, onClick, isOpen} = useController();

  useImperativeHandle(ref, () => ({
    loadData,
    canShow,
    show,
  }));

  return (
    <InfoModal
      sheetSize='S'
      onClose={props.onDismiss}
      titleLabel={{key: 'InteGame.GamePopup.Title'}}
      messageLabel={{key: 'InteGame.GamePopup2.Des'}}
      icon={{name: 'GiftScratchGame'}}
      primaryButton={{
        label: {key: 'ViewTransactionDetails.Button'},
        action: () => {
          onClick();
          props.onDismiss();
        },
        type: 'primary_default',
      }}
      secondaryButton={{
        label: {key: 'Later.Button'},
        action: props.onDismiss,
        type: 'secondary_default',
      }}
      isOpen={isOpen}
    />
  );
});

export default ScratchNWinModal;
