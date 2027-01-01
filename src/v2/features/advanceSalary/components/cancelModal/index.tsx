import React, {useImperativeHandle, useRef} from 'react';

import ConfirmSheet, {
  ConfirmSheetRef,
} from 'src/v2/components/templates/sheets/confirmSheet';
import type {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';

export type CancelModalProps = {
  modalRef: React.RefObject<BottomSheetRef>;
  onCancel?: () => void;
};

const CancelModal = ({modalRef, onCancel}: CancelModalProps) => {
  const confirmSheetRef = useRef<ConfirmSheetRef>(null);

  useImperativeHandle(
    modalRef,
    () => ({
      open: () => confirmSheetRef.current?.open(),
      close: () => confirmSheetRef.current?.close(),
    }),
    []
  );

  return (
    <ConfirmSheet
      ref={confirmSheetRef}
      onConfirm={() => onCancel?.()}
      onCancel={() => confirmSheetRef.current?.close()}
      titleLabel={{key: 'Emkan.RegIn.Title3'}}
      descriptionLabel={{key: 'Emkan.RegIn.Description3'}}
      confirmButtonLabel={{key: 'Cancel.Button'}}
      cancelButtonLabel={{key: 'NoThanks.Button'}}
      iconName="CrossV4"
      sheetSize="S"
    />
  );
};

export default React.memo(CancelModal);
