import { useState } from 'react';
import { useSelector } from 'react-redux';
import { IModalController } from 'src/features/dashboard/interface/modal.interface';
import { getUserConsumerStatus } from 'urpay/redux/redux.selectors';
import { Util } from 'urpay/utils/index';
import AppContext from 'urpay/utils/AppContext';

interface KidBlockedModal extends IModalController {
  hide: () => void;
  isOpen: boolean;
  reset: () => void;
}

const useController = (): KidBlockedModal => {
  const [isCanShow, setCanShow] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const consumerStatus = useSelector(getUserConsumerStatus);

  const loadData = async () => {
    if (
      AppContext.isKidMode() &&
      consumerStatus === Util.Constants.USER_STATUS.BLOCKED
    ) {
      setCanShow(true);
    }
  };

  const canShow = () => {
    return isCanShow;
  };

  const show = () => setIsOpen(true);

  const hide = () => {
    setIsOpen(false);
  };

  const reset = () => {
    setCanShow(true);
    setIsOpen(false);
  };

  return {
    loadData,
    canShow,
    show,
    hide,
    isOpen,
    reset
  };
};

export default useController;
