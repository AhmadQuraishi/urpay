import {useEffect} from 'react';
import {analytics} from '../index';
import {AnalyticsEvents} from '../constants/analyticsEvents';
import AppContext from 'urpay/utils/AppContext';
import {hasClickedBannerForJourney} from '../utils';

export function useSuccessScreenAnalytics(screenName?: string) {
  const routeName = screenName || AppContext.getCurrentRoute();
  useEffect(() => {
    analytics.trackEvent(AnalyticsEvents.SCREEN_SUCCESS, {
      journey: routeName,
    });

    // Check if the user has clicked on a banner for the success screen
    const clickedBanner = hasClickedBannerForJourney(routeName as string);
    if (clickedBanner?.journey) {
      analytics.trackEvent(AnalyticsEvents.MARKET_BANNER_COMPLETED, {
        journey: routeName,
        name: clickedBanner.name,
        index: clickedBanner.index,
      });
    }
  }, [routeName]);
}
