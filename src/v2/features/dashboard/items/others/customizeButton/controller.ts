import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const useController = () => {
  const navigation = useNavigation<any>();

  const navCusomizeScreen = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.CUSTOMIZE_DASHBOARD);
  };
  return {navCusomizeScreen};
};

export default useController;
