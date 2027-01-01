//@flow

import {forwardRef, useImperativeHandle} from 'react';
import useController from './controller';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';

const SPayModal = forwardRef((props: {onDismiss: () => {}}, ref) => {
  const {loadData, canShow, show, executeSPay, isOpen, content} = useController();

  useImperativeHandle(ref, () => ({
    loadData,
    canShow,
    show,
  }));

  return (
    <InfoModal
      sheetSize='S'
      onClose={props.onDismiss}
      titleLabel={{key: 'Cards.Popups.Title'}}
      messageLabel={content.description}
      icon={{name: content.icon}}
      primaryButton={{
        label: {key: 'Approve.Button'},
        action: () => {
          executeSPay('APPROVED');
          props.onDismiss();
        },
        type: 'primary_default',
      }}
      secondaryButton={{
        label: {key: 'Declines.Button'},
        action: () => {
          executeSPay('REJECTED');
          props.onDismiss();
        },
        type:'negative_dark_state'
      }}
      isOpen={isOpen}
    />
  );
});

export default SPayModal;
