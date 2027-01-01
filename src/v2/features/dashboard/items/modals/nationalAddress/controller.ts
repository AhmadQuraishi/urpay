import {useNavigation} from '@react-navigation/core';
import {useEffect, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import type {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {IModalController} from 'src/v2/features/dashboard/interface/modal.interface';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {getUserIsAddressFilled} from 'urpay/redux/redux.selectors';
import AppContext from 'urpay/utils/AppContext';

interface NationalAddressModal extends IModalController {
  actionButton: () => void;
  isOpen: boolean;
  modalRef: React.RefObject<BottomSheetRef>;
}

const ADDRESS_MODAL_LAST_SEEN = 'address_modal_last_seen';

const useController = (): NationalAddressModal => {
  const [isOpen, setIsOpen] = useState(false);
  const navigation = useNavigation<any>();
  const isAddressFilled = useSelector(getUserIsAddressFilled);
  const modalRef = useRef<BottomSheetRef>(null);

  useEffect(() => {
    if (isOpen) {
      modalRef.current?.open();
    }
  }, [isOpen]);

  const isAddressFilledVisible = () => {
    const lastSeen = AppContext.get(ADDRESS_MODAL_LAST_SEEN, true);
    return !lastSeen || Date.now() - lastSeen > 60000 * 5;
  };

  const actionButton = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.ADD_NEW_ADDRESS);
  };

  const loadData = async () => {};

  const canShow = () => {
    if (
      !isAddressFilled &&
      isAddressFilledVisible() &&
      !AppContext.isKidMode()
    ) {
      return true;
    }
    return false;
  };

  const show = () => {
    AppContext.put(ADDRESS_MODAL_LAST_SEEN, Date.now(), true);

    setIsOpen(true);
  };
  const reset = () => {
    AppContext.delete(ADDRESS_MODAL_LAST_SEEN, true);
    setIsOpen(false);
  };
  return {
    loadData,
    canShow,
    show,
    actionButton,
    isOpen,
    reset,
    modalRef,
    setIsOpen
  };
};

export default useController;
