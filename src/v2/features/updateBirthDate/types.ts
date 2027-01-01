export type TranslationFunction = (key: string, options?: object) => string;

export interface KidDetails {
  consumerId: string;
  isIdRenewalEnabled?: boolean;
  [key: string]: any;
}

export interface UpdateBirthDateRouteParams {
  kidDetails?: KidDetails;
  isIdRenewalEnabled?: boolean;
}

export interface RenewalResponseBody {
  status?: string;
  idStatus?: string;
  renewalAttemptsCycle?: number;
  remainingAttempts?: number;
  remainingHours?: number;
}

export interface RenewalResponse {
  withError?: boolean;
  errorCode?: string;
  body?: RenewalResponseBody;
}
