// @flow

import {useCallback, useState} from 'react';
import {IModalController} from 'src/features/dashboard/interface/modal.interface';

interface ILoyaltyModel extends IModalController {
  isOpen: boolean;
  hide: () => void;
}

const useController = (): ILoyaltyModel => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCanShow, setCanShow] = useState(false);

  const fetchData = useCallback(async () => {
    setCanShow(true);
  }, []);
  const loadData = async () => {
    return fetchData();
  };

  const canShow = () => {
    return isCanShow;
  };

  const show = () => {
    setIsOpen(true);
  };

  const hide = () => {
    setIsOpen(false);
  };

  return {
    show,
    loadData,
    canShow,
    hide,
    isOpen,
  };
};

export default useController;
