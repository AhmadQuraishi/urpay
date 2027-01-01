import {SET_USER_ADDRESS} from 'urpay/redux/redux.actions';
import {UserAddressType} from 'urpay/redux/types';

const initialState: UserAddressType = {
  additionalNumber: '',
  buildingNumber: '',
  buildingType: '',
  city: '',
  country: '',
  createAddressDate: '',
  district: '',
  isAddressFilled: false,
  locationX: 0,
  locationY: 0,
  postalCode: '',
  region: '',
  shortAddress: '',
  streetName: '',
  unitNumber: '',
  updateAddressDate: '',
};

const UserAddress = (state = initialState, {type, payload}) => {
  switch (type) {
    case SET_USER_ADDRESS:
      return {
        ...state,
        ...payload,
      };
    default:
      return state;
  }
};

export default UserAddress;
