import React, {forwardRef, useImperativeHandle, useRef} from 'react';
import ConfirmSheet, {
  ConfirmSheetRef,
} from 'src/v2/components/templates/sheets/confirmSheet';

interface ChangeMobileSheetProps {
  onConfirm: () => void;
  onClose?: () => void;
  onCancel?: () => void;
  isCheckAccount?: boolean;
}

export interface ChangeMobileSheetRef {
  open: () => void;
  close: () => void;
}

const ChangeMobileSheet = forwardRef<
  ChangeMobileSheetRef,
  ChangeMobileSheetProps
>(({onConfirm, onClose, onCancel, isCheckAccount = false}, ref) => {
  const confirmSheetRef = useRef<ConfirmSheetRef>(null);

  useImperativeHandle(ref, () => ({
    open: () => {
      confirmSheetRef.current?.open();
    },
    close: () => {
      confirmSheetRef.current?.close();
    },
  }));

  return (
    <ConfirmSheet
      ref={confirmSheetRef}
      onConfirm={onConfirm}
      onCancel={onCancel}
      titleLabel={{key: 'Login.UpdateNumber.Title'}}
      descriptionLabel={
        isCheckAccount
          ? {key: 'Login.UpdateNumber.Description2'}
          : {key: 'Login.UpdateNumber.Description'}
      }
      confirmButtonLabel={
        isCheckAccount
          ? {key: 'SendRequest.Button'}
          : {key: 'UpdateMyNumber.Button'}
      }
      cancelButtonLabel={
        isCheckAccount ? {key: 'No.Button'} : {key: 'NoThanks.Button'}
      }
      iconName="smartphone"
      iconWidth={30}
      iconHeight={42}
      closeClickOutSide={false}
      adjustToContentHeight={true}
      avoidKeyboard={true}
      scrollEnabled={false}
      sheetSize="M"
    />
  );
});

ChangeMobileSheet.displayName = 'ChangeMobileSheet';

export default ChangeMobileSheet;
