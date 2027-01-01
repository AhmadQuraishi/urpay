import useController from './controller';
import {forwardRef, useImperativeHandle} from 'react';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';

export const KidBlockedModal = forwardRef(
  (props: {onDismiss: () => {}}, ref) => {
    const {loadData, canShow, show, hide, reset, isOpen} = useController();

    useImperativeHandle(ref, () => ({
      loadData,
      canShow,
      show,
      reset
    }));

    return (
      <InfoModal
        sheetSize='S'
        icon={{name: 'infoCircle#Revamp'}}
        onClose={props.onDismiss}
        titleLabel={{key: 'Blocked.Status'}}
        messageLabel={{key: 'errorCodes.E800722'}}
        primaryButton={{
          label: {key: 'GotIt.Button'},
          action: () => {
            hide();
            props.onDismiss();
          },
          type: 'primary_default',
        }}
        isOpen={isOpen}
      />
    );
  }
);
