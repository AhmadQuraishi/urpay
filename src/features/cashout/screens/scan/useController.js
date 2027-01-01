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
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigation = useNavigation();

  const onScanCode = async (data: string) => {
    try {
      setLoading(true);
      const response = await API.API_Calls.CashOut.initiateQRCashOut({
        qrCode: data,
        clientTimestamp: moment().format('YYYY-MM-DDTHH:mm:ss.SSSZ'),
      });
      if (response.withError) {
        throw response;
      }
      API.setHeaderData({ATMQRToken: response.http_header?.atmQRToken});
      navigation.navigate(PrivateRoutes.CASHOUT.OTP);
    } catch (e) {
      console.error({onScanCodeError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setTimeout(setLoading, 5000, false);
    }
  };

  return {
    loading,
    onScanCode,
  };
};

export default useController;
