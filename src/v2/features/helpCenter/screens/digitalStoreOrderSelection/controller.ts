import { useCallback, useRef } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { HELP_CENTER_ROUTES } from '../../routes/constants';
import { InfoModelRef } from 'src/v2/components/templates/sheets/infoModal';

type OrderSelectionRouteParams = {
  ticketDigitalStore: {
    classificationCode?: string;
  };
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<OrderSelectionRouteParams, 'ticketDigitalStore'>>();
  const modalRef = useRef<InfoModelRef>(null);

  const { classificationCode = '' } = route.params ?? {};

  const handleCancel = useCallback(() => {
    modalRef.current?.open();
  }, []);

  const backAfterCheck = useCallback(() => {
    navigation.popToTop();
    modalRef.current?.close();
  }, [navigation]);

  const handleOrderSelected = useCallback(
    (order: any) => {
      navigation.navigate(HELP_CENTER_ROUTES.digitalStoreItemSelection, {
        selectedOrder: order,
        classificationCode,
      });
    },
    [navigation, classificationCode]
  );

  return {
    classificationCode,
    modalRef,
    handleCancel,
    backAfterCheck,
    handleOrderSelected,
  };
};

export default useController;