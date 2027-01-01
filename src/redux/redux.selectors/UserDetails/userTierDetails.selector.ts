export const getUserTierDetails = (state) => state.UserTierDetails;

export const getUserIncomingMonthlyLimit = (state) =>
  state.UserTierDetails?.incomingMonthlyLimit;

export const getUserTierCode = (state) => state.UserTierDetails?.code;

export const getUserTierId = (state) => state.UserTierDetails?.id;

export const getUserAllowedTransactionRequestTypes = (state) =>
  state.UserTierDetails?.allowedTransactionRequestTypes;

export const getUserAllowedTransactionGroups = (state) =>
  state.UserTierDetails?.allowedTransactionGroups;

export const getUserOutgoingMonthlyLimit = (state) =>
  state.UserTierDetails?.outgoingMonthlyLimit;
