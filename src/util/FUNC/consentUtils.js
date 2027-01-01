import {Util} from '../';
import moment from 'moment';

export const isConsentFeatureEnabled = () => {
  const isEnabled = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.CONSENT_MANAGEMENT
  ).entitled;

  return isEnabled;
};

export const getFormatedTimeStamp = (format = 'YYYY-MM-DDTHH:mm:ss+03:00') => {
  // don't change locale because Api don't acccept date in arabic (create consent api)
  return moment().locale('en').format(format);
};

export const getTimeStamp = () =>
  moment().locale('en').format('YYYY-MM-DDTHH:mm:ssZ');
