import React, {useEffect, useRef} from 'react';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import ManageDelivaryAdresses from 'src/v2/features/marketplace/components/manageDeliveryAddresses';
import {useTheme} from 'src/Theme/useTheme';

const ManageDelivaryAdressesSheet = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}) => {
  const {AppStylesV2} = useTheme();
  const manageDeliveryAddressessBottomSheetRef = useRef<BottomSheetRef>(null);
  useEffect(() => {
    if (isOpen) {
      manageDeliveryAddressessBottomSheetRef.current?.open();
    } else {
      manageDeliveryAddressessBottomSheetRef.current?.close();
    }
  }, [isOpen]);

  const onClose = () => {
    setIsOpen(false);
  };
  return (
    <BottomSheet
      ref={manageDeliveryAddressessBottomSheetRef}
      onClose={onClose}
      title={{key: 'neopStore.Saved.Header'}} // TODO: translate
      sheetSize="L">
      <ManageDelivaryAdresses handleClose={onClose} />
    </BottomSheet>
  );
};

export default ManageDelivaryAdressesSheet;
