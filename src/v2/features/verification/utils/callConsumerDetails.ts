import {crashlyticsRecordError, Util} from 'urpay/utils';

export const callConsumerDetails = async (userConsumerId: string) => {
  try {
    await Util.SharedProcess.GetConsumerDetails(userConsumerId, false, true);
  } catch {
    crashlyticsRecordError(
      new Error('NafathVerification, callConsumerDetails Failed,')
    );
  }
};
