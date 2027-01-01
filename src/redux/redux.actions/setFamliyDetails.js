// @flow
import {FamilyProfileDetailsInquiryResType} from '../../api/family.types';
import {SET_FAMILY_DETAILS} from 'urpay/redux/redux.actions';

/**
 * Set user details, can pass all the data or partial
 * @param FamilyProfileDetails
 * @returns {{payload: {mobile: string, id: string}, type: string}}
 * @function
 */
function SetFamilyDetails(
  FamilyProfileDetails: FamilyProfileDetailsInquiryResType
): {
  type: string,
  payload: any,
} {
  const newFamilyDetails = {...FamilyProfileDetails};
  return {type: SET_FAMILY_DETAILS, payload: newFamilyDetails};
}

export default SetFamilyDetails;
