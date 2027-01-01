import {useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import API from 'urpay/api';
import {SetToast} from 'src/redux/redux.actions';
import {Util} from 'urpay/utils';
import {PublicRoutes} from 'src/routes/RoutesList';

export const useController = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const checkNotifcationRedirection = async () => {
    let redirectionError = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.CHECK_NOTIFICATION
    );

    if (redirectionError) {
      redirectionError = JSON.parse(redirectionError);
      dispatch(
        SetToast(
          API.getErrorMessage(
            (redirectionError as any)?.errorCode,
            redirectionError as any
          ),
          'danger'
        )
      );
    }

    await AsyncStorage.removeItem(
      Util.Constants.ASYNC_STORAGE_KEYS.CHECK_NOTIFICATION
    );
  };

  useEffect(() => {
    Util.Extension.ClearData();
    checkNotifcationRedirection();
  }, []);

  const login = () => {
    // navigate to login process
    navigation.navigate(PublicRoutes.AUTHENTICATION.LOGIN as never);
  };

  const register = () => {
    // navigate to registration
    navigation.navigate(PublicRoutes.AUTHENTICATION.REGISTRATION as never);
  };

  return {
    login,
    register,
  };
};
