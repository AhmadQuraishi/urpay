import getTestId from 'urpay/utils/getTestId';
import {stringifyQueryParams} from 'src/v2/features/advertisements/utils';
import Env from 'urpay/env';

export class Constants {
  FUNCTION_URL = (requestData) =>
    `${Env.CTA_URL}?${stringifyQueryParams(requestData)}`;
  CTA_EVENTS = {
    CLICK: 'cta_click',
    CLICK_FAIL: 'cta_click_fail',
    VIEW: 'cta_view',
    COMPLETE: 'cta_complete',
    VIDEO_AD_VIEW: 'video_ad_view',
    VIDEO_AD_IMPRESSION: 'video_ad_impression',
    VIDEO_AD_FIRST_QUARTILE: 'video_ad_first_quartile',
    VIDEO_AD_MIDDLE_QUARTILE: 'video_ad_middle_quartile',
    VIDEO_AD_THIRD_QUARTILE: 'video_ad_third_quartile',
    VIDEO_AD_COMPLETED: 'video_ad_completed',
  };
}

const Const = new Constants();
export default Const;
