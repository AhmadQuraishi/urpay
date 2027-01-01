import React, {forwardRef, useImperativeHandle} from 'react';
import {useController} from './controller';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';

const BiometricsModal = forwardRef((props: {onDismiss: () => {}}, ref) => {
  const {loadData, canShow, show, enableBio, isSupported, isOpen} =
    useController();

  useImperativeHandle(ref, () => ({
    loadData: loadData,
    canShow: canShow,
    show: show,
  }));

  return (
    <InfoModal
      icon={isSupported ? {name:'FaceID2' ,
        color: 'transparent'
      } : {name: 'FingerPrint'}}
      onClose={props.onDismiss}
      titleLabel={
        isSupported
          ? {key: 'neopDashboard.Face.Title'}
          : {key: 'neopDashboard.Touch.Title'}
      }
      messageLabel={
        isSupported
          ? {key: 'neopDashboard.Face.Description'}
          : {key: 'neopDashboard.Touch.Description'}
      }
      primaryButton={{
        label: {key: 'Enable.Button'},
        action: enableBio,
        type: 'primary_default',
      }}
      isOpen={isOpen}
      sheetSize='S'
    />
  );
});

export default BiometricsModal;
