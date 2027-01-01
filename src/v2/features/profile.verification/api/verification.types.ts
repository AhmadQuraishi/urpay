export interface INafathVerificationRequest {
  purpose: string;
}

export interface INafathVerificationResponse {
  withError: boolean;
  errorCode?: string;
  body: {
    random: string;
  };
}

export interface ITahaqoqVerificationRequest {
  mobileNumber: string;
  poiNumber: string;
  poiType: string;
}

export interface ITahaqoqVerificationResponse {
  withError: boolean;
  errorCode?: string;
}

export interface IPreLoginRequest {
  mobile: string;
  poiNum: string;
}

export interface IPreLoginResponse {
  body: {
    isMobileChanged: boolean;
  };
}
