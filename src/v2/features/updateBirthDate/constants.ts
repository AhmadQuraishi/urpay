export const FLOW_STEPS = Object.freeze({
  LOADING: 0,
  SUCCESS: 1,
  ERROR: 2,
});

export const ID_STATUS = Object.freeze({
  ID_RENEWED: 'ID_RENEWED',
  ID_NOT_RENEWED: 'ID_NOT_RENEWED',
  NOT_ALLOWED: 'NOT_ALLOWED',
});

export const RENEWAL_CYCLES = Object.freeze({
  DAILY: 'DAILY',
  WEEKLY: 'WEEKLY',
  MONTHLY: 'MONTHLY',
});

export const ERROR_MESSAGES = Object.freeze({
  RENEWAL_NOT_ENABLED: 'LoginReg.Renew.ErrorMsg',
  KID_UPDATE_FAILED: 'Family.Birthdate.ErrorMsg1',
  ADULT_UPDATE_FAILED: 'Family.Birthdate.ErrorMsg',
  USED_ATTEMPT: 'WMV.UsedAttempt.ErrorMsg',
  USED_ATTEMPT_ALT: 'WMV.UsedAttempt.ErrorMsg1',
});

export const SUCCESS_MESSAGES = Object.freeze({
  KID_RENEWAL: 'LoginReg.Renew.Description',
  ADULT_RENEWAL: 'LoginReg.Prenew.Description',
});

export const UNKNOWN_ERROR = 'Unknown error occurred';
