import API from 'src/api';

export const verificationApi = {
  initiateNafathConsumerVerification: (purpose: string) =>
    API.API_Calls.Authentication.initiateNafathConsumerVerification({purpose}),

  updateConsumerMobileTahaqoq: (
    mobileNumber: string,
    poiNumber: string,
    poiType: string
  ) =>
    API.API_Calls.ConsumerMng.updateConsumerMobileTahaqoq({
      mobileNumber,
      poiNumber,
      poiType,
    } as any),

  preLogin: (mobile: string, poiNum: string) =>
    API.API_Calls.Authentication.preLogin({
      mobile,
      poiNum,
    }),
};
