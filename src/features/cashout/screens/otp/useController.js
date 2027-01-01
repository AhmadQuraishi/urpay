//@flow
import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import moment from 'moment';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {PrivateRoutes} from 'src/routes/RoutesList';

//$FlowFixMe
const useController = () => {
  const [executing, setExecuting] = useState(false);

  const dispatch = useDispatch();
  const navigation = useNavigation();

  const onExecute = async (otp: string) => {
    try {
      setExecuting(true);
      const response = await API.API_Calls.CashOut.executeQRCashOut({
        otp,
        clientTimestamp: moment().format('YYYY-MM-DDTHH:mm:ss.SSSZ'),
      });
      if (response.withError) {
        throw response;
      }
      navigation.navigate(PrivateRoutes.CASHOUT.SUCCESS);
    } catch (e) {
      console.error({onValidateAmountError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      navigation.popToTop();
    } finally {
      setExecuting(false);
    }
  };
  return {
    executing,
    onExecute,
  };
};

export default useController;
