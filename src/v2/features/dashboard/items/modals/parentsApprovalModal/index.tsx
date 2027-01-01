import React, {forwardRef, useImperativeHandle} from 'react';
import useController from './controller';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';

const ParentModal = forwardRef((props: {onDismiss: () => {}}, ref) => {
  const {loadData, canShow, show, primaryAction, isARBPendingAccount, isOpen} =
    useController();

  useImperativeHandle(ref, () => ({
    loadData: loadData,
    canShow: canShow,
    show: show,
  }));

  const handlePrimary = async () => {
    props.onDismiss();
    primaryAction();
  };

  return (
    <InfoModal
      sheetSize='S'
      icon={{name: 'CircleWarning'}}
      onClose={props.onDismiss}
      titleLabel={{key: 'FamilyWallets.ParentApproval.Title'}}
      messageLabel={{key: 'FamilyWallets.ParentApproval.Description'}}
      primaryButton={{
        label: {key: isARBPendingAccount ? 'general.ok' : 'ViewReques.Button'},
        action: handlePrimary,
        type: 'primary_default',
      }}
      isOpen={isOpen}
    />
  );
});

export default ParentModal;
