//@flow
import {useNavigation} from '@react-navigation/core';

import {PrivateRoutes} from 'src/routes/RoutesList';

//$FlowFixMe
const useController = () => {
  const navigation = useNavigation();

  const onPressDone = async () => {
    navigation.reset({
      index: 0,
      routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}],
    });
  };

  return {
    onPressDone,
  };
};

export default useController;
