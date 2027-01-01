import {ERROR_CODES} from 'src/constants/errorCodes';
import {PublicRoutes} from 'src/routes/RoutesList';
import API from 'urpay/api';
import {ClearToast, SetToast} from 'urpay/redux/redux.actions';

export const handleError = (e: any, dispatch: any, navigate: any) => {
  try {
    dispatch?.(ClearToast());
    if (e.errorCode === ERROR_CODES.CHECK_CODE_VIOLATION) {
      navigate.navigate(PublicRoutes.AUTHENTICATION.LOGIN);
    }
    dispatch?.(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
  } catch (error) {}
};
