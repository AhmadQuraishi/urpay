//@flow

import React from 'react';

import type {FamilyMemberType} from '../../api/family.types';

export type ParentDashboardContextType = {
  member: FamilyMemberType,
  updateMember: () => void,
  members: [FamilyMemberType],
  refreshMembers: () => void,
};
export const ParentDashboardContext = React.createContext({
  member: null,
  updateMember: () => {},
  members: [],
  refreshMembers: () => {},
});
