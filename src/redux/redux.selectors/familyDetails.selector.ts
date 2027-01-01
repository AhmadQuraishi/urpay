export const getFamilyDetails = (state) => state?.FamilyDetails;

export const getFamilyMembers = (state) => state?.FamilyDetails?.familyMembers;

export const getFamilyDependentProspects = (state) =>
  state?.FamilyDetails?.dependentProspects;
