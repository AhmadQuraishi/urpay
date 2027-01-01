import type {FamilyMemberType} from 'src/api/family.types';
import {RootReducer} from 'urpay/App';
import {getFamilyMembers} from 'urpay/redux/redux.selectors';

export type FamilyMemberResult = {
  isKid: boolean;
  kid?: FamilyMemberType;
};

export const isFamilyMember = (mobile?: string): FamilyMemberResult => {
  const familyMembers: FamilyMemberType[] | undefined = getFamilyMembers(
    RootReducer.getState()
  );

  if (!mobile || !Array.isArray(familyMembers) || familyMembers.length === 0) {
    return {isKid: false};
  }

  const kid = familyMembers.find((member) => member?.mobileNumber === mobile);

  if (!kid || !kid.wallets || kid.wallets.length === 0) {
    return {isKid: false};
  }

  return {isKid: true, kid};
};
