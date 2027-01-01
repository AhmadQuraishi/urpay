import {logEvent} from '../utils';
import {useCallback, useEffect} from 'react';
import Constant from '../constant';
import moment from 'moment/moment';
import AppContext from 'src/util/AppContext';
import {crashlyticsRecordError} from 'src/util';
export const useCtaActionLog = (screenName) => {
  const route = screenName || AppContext.getCurrentRoute();
  const CTA_KEY = 'pendingCta.' + route;
  const ctaDetails = AppContext.get(CTA_KEY, true);

  if (ctaDetails) {
    AppContext.delete(CTA_KEY,true);
  }
  
  const completeCtaJourney = useCallback(
    async (ctaDetails) => {
      try {
        const {
          ad_id,
          click_date,
          source_route,
          destination_route,
          ad_name,
          campaign_id,
        } = ctaDetails;
        const duration_in_days = moment().diff(moment(click_date), 'days');
        const completeData = {
          ad_id: ad_id,
          ad_name: ad_name,
          ad_id_dur_in_days: `${ad_id}_${duration_in_days}`,
          campaign_id: campaign_id,
          ad_id_src_dest: `${ad_id}_${source_route}_${destination_route}`,
        };
        await logEvent(Constant.CTA_EVENTS.COMPLETE, completeData);
      } catch (e) {
        console.log(`useCtaActionLog: ${e}`);
        crashlyticsRecordError(new Error(`useCtaActionLog: ${e}`));
      }
    },
    [ctaDetails],
  );

  useEffect(() => {
    if (ctaDetails) {
      completeCtaJourney(ctaDetails).then(() => {
        AppContext.delete(CTA_KEY,true);
      });
    }
  }, [ctaDetails]);
  return {
    completeCtaJourney,
  };
};
