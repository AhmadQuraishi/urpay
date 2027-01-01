import {forwardRef, useImperativeHandle} from 'react';
import {useController} from './controller';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';

const BlockedUserModal = forwardRef((props: {onDismiss: () => {}}, ref) => {
  const {callNumber, loadData, canShow, show, isOpen} = useController();

  useImperativeHandle(ref, () => ({
    loadData: loadData,
    canShow: canShow,
    show: show,
  }));

  return (
    <InfoModal
      titleLabel={{key: 'Login.WalletBlocked.Ttile'}}
      messageLabel={{key: 'Login.WalletBlocked.Description'}}
      icon={{name: 'infoCircle#Revamp'}}
      onClose={props.onDismiss}
      primaryButton={{
        label: {key: 'CallCustomerService.Button'},
        action: callNumber,
        type: 'primary_default',
      }}
      isOpen={isOpen}
      sheetSize='S'
    />
  );
});

export default BlockedUserModal;
