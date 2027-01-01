import {RootReducer} from 'src/../App';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {CartType} from 'src/v2/features/marketplace/util/types';

type GetCouponsDataParams = {
  status?: 'applicable' | 'expired' | 'active';
  cartType?: CartType;
  pageSize?: number;
  currentPage?: number;
  used?: boolean;
};

export const getCouponsData = async ({
  status = 'applicable',
  cartType = CartType.Normal,
  pageSize = 10,
  currentPage = 1,
  used = false,
}: GetCouponsDataParams = {}) => {
  try {
    const response = await API.API_Calls.Store.getDMPInquiry({
      status,
      buy_now: cartType,
      used,
      pageSize,
      currentPage,
    });
    if (response.withError === true) {
      RootReducer.dispatch(
        SetToast(API.getErrorMessage(response.errorCode), 'danger')
      );
      return null;
    } else {
      return response?.body || [];
    }
  } catch (error: any) {
    RootReducer.dispatch(
      SetToast(API.getErrorMessage(error.errorCode), 'danger')
    );
    return null;
  }
};
