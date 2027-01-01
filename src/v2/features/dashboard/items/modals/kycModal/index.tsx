import {forwardRef, useImperativeHandle} from 'react';
import useController from './controller';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';

const KycModal = forwardRef((props: {onDismiss: () => {}}, ref) => {
  const {
    title,
    message,
    buttonLabel,
    isOpen,
    loadData,
    canShow,
    show,
    primaryAction,
  } = useController();

  useImperativeHandle(ref, () => ({
    loadData: loadData,
    canShow: canShow,
    show: show,
  }));

  return (
    <InfoModal
      onClose={props.onDismiss}
      titleLabel={{ key: title }}
      messageLabel={{ key: message }}
      icon={{ name: 'Warning' }}
      primaryButton={{
        label: { key: buttonLabel },
        action: () => {
          primaryAction();
          props.onDismiss();
        },
        type: 'primary_default',
      }}
      secondaryButton={{
        label: { key: 'Cancel.Button' },
        action: () => {
          props.onDismiss();
        },
        type: 'secondary_default',
      }}
      isOpen={isOpen}
      sheetSize="S"
    />
  );
});

export default KycModal;
