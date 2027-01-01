import { useCallback, useRef, useState } from 'react';
import type { IModalController } from 'src/features/dashboard/interface/modal.interface';
import { useNavigation } from '@react-navigation/core';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

interface IInactiveCardModal extends IModalController {
  isOpen: boolean;
  navigateToIssuance: () => void;
  onDismiss: () => void;
}

const useController = (): IInactiveCardModal => {
  const [isOpen, setIsOpen] = useState(false);
  const canShowRef = useRef(false);

  const navigation = useNavigation<any>();

  const loadData = useCallback(async () => {
    canShowRef.current = true;
  }, []);

  const canShow = useCallback(() => {
    return canShowRef.current;
  }, []);

  const show = useCallback(async () => {
    setIsOpen(true);
    canShowRef.current = true;
  }, []);

  const onDismiss = useCallback(() => {
    setIsOpen(false);
  }, []);

  const navigateToIssuance = useCallback(() => {
    setIsOpen(false);
    navigation.navigate(PrivateRoutes.CARDS.CARDS_DASHBOARD, {
      screen: PrivateRoutes.CARDS.CARDS_DASHBOARD,
    });
  }, [navigation]);

  return {
    loadData,
    canShow,
    show,
    isOpen,
    navigateToIssuance,
    onDismiss,
  };
};

export default useController;
