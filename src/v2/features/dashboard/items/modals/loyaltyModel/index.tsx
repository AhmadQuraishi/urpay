// @flow

import React, {forwardRef, useImperativeHandle} from 'react';
import useController from './controller';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';

const LoyaltyModal = forwardRef((props: {onDismiss: () => {}}, ref) => {
  const {show, loadData, canShow, hide, isOpen} = useController();

  useImperativeHandle(ref, () => ({
    loadData: loadData,
    canShow: canShow,
    show: show,
  }));

  const close = () => {
    props.onDismiss();
    hide();
  };

  return (
    <InfoModal
      onClose={props.onDismiss}
      titleLabel={{key: 'Mokafaa.FaildEnroll.Title'}}
      messageLabel={{key: 'Mokafaa.FaildEnroll.Description'}}
      icon={{name: 'CircleInfo'}}
      primaryButton={{
        label: {key: 'General.Done'},
        action: close,
        type: 'primary_default',
      }}
      isOpen={isOpen}
      sheetSize='S'
    />
  );
});

export default LoyaltyModal;
