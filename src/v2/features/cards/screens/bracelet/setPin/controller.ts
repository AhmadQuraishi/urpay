import {useNavigation} from '@react-navigation/native';
import {useCallback} from 'react';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
const useBraceletSetPinController = () => {
  const navigation = useNavigation();

  const onSubmit = useCallback((pin: string) => {
    (navigation as any).navigate(PrivateRoutes.CARDS.BRACELET.CONFIRM_PIN, {
      pin: pin,
    });
  }, []);

  return {
    onSubmit,
  };
};

export default useBraceletSetPinController;
