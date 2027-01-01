import {SET_FAMILY_PERMISSIONS} from 'urpay/redux/redux.actions';
import {FamilyPermissionsType} from 'urpay/redux/types';

const FamilyPermissions = (state: FamilyPermissionsType, {type, payload}) => {
  switch (type) {
    case SET_FAMILY_PERMISSIONS:
      return payload;
    default:
      return state || {};
  }
};

export default FamilyPermissions;
