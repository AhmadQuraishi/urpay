import {analytics} from '../index';
import {AnalyticsEvents} from '../constants/analyticsEvents';
import {storeBannerClickParam} from '../utils';

export function useMarketBannersAnalytics() {
  const onBannerClickAnalytics = (params: BannerParams) => {
    analytics.trackEvent(AnalyticsEvents.MARKET_BANNER_CLICK, params);
    storeBannerClickParam(params);
  };

  const onBannerViewAnalytics = (params: BannerParams) => {
    analytics.trackEvent(AnalyticsEvents.MARKET_BANNER_VIEW, params);
  };

  return {onBannerClickAnalytics, onBannerViewAnalytics};
}
