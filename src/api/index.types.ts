import type {APIResponseHeaderType} from '../util/types';

export type ErrorResponseT = {
  withError: true;
  errorCode?: string;
};

export type SuccessResponseT<ResponseT> = {
  body: ResponseT;
  withError: false;
  http_header?: APIResponseHeaderType;
};

export type APIResponseT<ResponseT> = Promise<
  SuccessResponseT<ResponseT> | ErrorResponseT
>;
