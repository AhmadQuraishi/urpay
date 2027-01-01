//@flow

import getTestId from 'urpay/utils/getTestId';
import axios from 'axios';
import {GetAdsReqType} from './APIType';
import APIMapping from './APIMapping';
import {crashlyticsRecordError} from 'src/util';
import Const from 'src/v2/features/advertisements/constant';

class API extends APIMapping {
  constructor() {
    super();
    this.initializeInterceptors();
  }

  initializeInterceptors() {
    axios.interceptors.request.use((request) => {
      // console.log(
      //   `=========== REQUEST ==============\n${request.url}\n${JSON.stringify(
      //     request,
      //   )}`,
      // );
      return request;
    });

    axios.interceptors.response.use((response) => {
      // console.log(
      //   `=========== RESPONSE ==============\n${
      //     response.request.responseURL
      //   }\n${JSON.stringify(response)}`,
      // );
      return response;
    });

    axios.interceptors.response.use(
      (response) => {
        return response;
      },
      (error) => {
        console.error('Error Response:', error);
        return Promise.reject(error);
      }
    );
  }
  /**
   * A lighter version of the API handler that handles a single URI type and GET HTTP method.
   *
   * @returns {Promise} - A promise that resolves with the API response data.
   * @param req {GetAdsReqType}
   */
  async getAds(req: GetAdsReqType) {
    const requestData = this.getAdsReq(req);
    try {
      const url = Const.FUNCTION_URL(requestData);
      const response = await axios.get(url);
      return this.getAdsRes(response.data);
    } catch (e) {
      console.error('useAdController.response', e);
      crashlyticsRecordError(e);
      await Promise.reject({
        withError: true,
        errorCode: 'API - Generic Error',
      });
      console.error('API', e);
    }
  }
}

export default new API();
