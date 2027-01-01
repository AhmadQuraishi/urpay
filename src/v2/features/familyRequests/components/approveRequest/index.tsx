import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react';
import {BottomSheet, BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import ScreenFooter from 'src/v2/components/molecules/screenFooter';
import {FamilyRequestItem} from '../../api/types';
import {approveRequestContent} from '../../utils/approveRequestContent';
import {username} from '../../utils/requestName';

export interface ApproveRequestRef {
  open: () => void;
  close: () => void;
}

type ApproveFamilyRequestProps = {
  selectedItem: FamilyRequestItem | null;
  onConfirm: (item: FamilyRequestItem | null) => void;
  closeResult?: () => void;
};

const ApproveFamilyRequest = forwardRef<
  ApproveRequestRef,
  ApproveFamilyRequestProps
>(({selectedItem, onConfirm, closeResult}, ref) => {
  const bottomSheetRef = useRef<BottomSheetRef>(null);

  const open = useCallback(() => bottomSheetRef.current?.open(), []);
  const close = useCallback(() => bottomSheetRef.current?.close(), []);

  useImperativeHandle(ref, () => ({
    open,
    close: () => {
      close();
      closeResult?.();
    },
  }));

  const name = useMemo(() => username(selectedItem), [selectedItem]);

  const {title, message} = useMemo(
    () =>
      approveRequestContent(
        selectedItem?.type,
        selectedItem?.mobileNumber,
        name,
      ),
    [selectedItem?.type, selectedItem?.mobileNumber, name],
  );

  const handleConfirm = useCallback(() => {
    onConfirm(selectedItem);
  }, [onConfirm, selectedItem]);

  const footerComponent = useMemo(
    () => (
      <ScreenFooter
        primaryButton={{
          label: {key: 'Confirm.Button'},
          onPress: handleConfirm,
        }}
        secondaryButton={{
          label: {key: 'Back.Button'},
          onPress: close,
        }}
      />
    ),
    [handleConfirm, close],
  );

  return (
    <BottomSheet
      ref={bottomSheetRef}
      sheetSize="M"
      title={title}
      subtitle={message}
      footerComponent={footerComponent}
    />
  );
});

ApproveFamilyRequest.displayName = 'ApproveFamilyRequest';

export default ApproveFamilyRequest;
