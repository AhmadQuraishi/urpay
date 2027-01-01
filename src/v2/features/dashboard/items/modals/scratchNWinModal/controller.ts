import {useNavigation} from '@react-navigation/core';
import {useCallback, useRef, useState} from 'react';
import {IModalController} from 'src/features/dashboard/interface/modal.interface';
import API from 'urpay/api';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

interface IScratchNWin extends IModalController {
  isOpen: boolean;
  onClick: () => void;
}

const useController = (): IScratchNWin => {
  const navigation = useNavigation<any>();
  const [isOpen, setIsOpen] = useState(false);
  const canShowRef = useRef(false);

  const checkRewardsList = useCallback(async () => {
    const responseRewards = await API.API_Calls.Games.getRewardList();
    canShowRef.current = (responseRewards.body?.count ?? 0) > 0;
  }, []);

  const loadData = useCallback(async () => {
    return checkRewardsList();
  }, [checkRewardsList]);

  const canShow = useCallback(() => {
    return canShowRef.current;
  }, []);

  const show = useCallback(() => {
    setIsOpen(true);
  }, []);

  const onClick = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.AllTransactionList);
  }, [navigation]);

  return {
    loadData,
    canShow,
    show,
    onClick,
    isOpen,
  };
};

export default useController;
