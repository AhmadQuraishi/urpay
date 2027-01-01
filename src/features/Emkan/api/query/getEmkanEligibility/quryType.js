//@flow

export type GetEmkanEligibilityReqType = {};
export type EmkanEligibilityStatus =
  | 'ELIGIBLE'
  | 'INELIGIBLE'
  | 'EMKAN_CUSTOMER_NOT_FOUND';
export type GetEmkanEligibilityResType = {
  eligibilityStatus: EmkanEligibilityStatus,
  ineligibilityReasons: Array<{
    ineligibilityCode: string,
    ineligibilityReason: string,
  }>,
};
