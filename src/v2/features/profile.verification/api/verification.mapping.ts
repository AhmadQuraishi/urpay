import {
  INafathVerificationResponse,
  ITahaqoqVerificationResponse,
  IPreLoginResponse,
} from './verification.types';

export const mapNafathVerificationResponse = (
  response: any
): INafathVerificationResponse => ({
  withError: response.withError,
  errorCode: response.errorCode,
  body: {
    random: response.body?.random || '',
  },
});

export const mapTahaqoqVerificationResponse = (
  response: any
): ITahaqoqVerificationResponse => ({
  withError: response.withError,
  errorCode: response.errorCode,
});

export const mapPreLoginResponse = (response: any): IPreLoginResponse => ({
  body: {
    isMobileChanged: response.body?.isMobileChanged || false,
  },
});
