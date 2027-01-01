import AppContext from 'urpay/utils/AppContext';
import {MMKV_STORAGE_KEYS} from './constants/storage';

export type AnalyticsLabel = string | {key: string} | null | undefined;


export const getAnalyticsLabel = (label?: AnalyticsLabel): string | undefined => {
  try {
    if (!label) {
      return undefined;
    }
    return typeof label === 'string' ? label : label.key;
  } catch {
    return undefined;
  }
};


export const getSafeAnalyticsLabel = (
  analyticsLabel?: AnalyticsLabel,
  title?: AnalyticsLabel
): string | undefined =>
  getAnalyticsLabel(
    analyticsLabel ?? (title && typeof title === 'object' ? title : undefined)
  );

export const hasClickedBannerForJourney = (
  journey: string
): BannerParams | null => {
  try {
    const clickedRaw = AppContext.get(
      MMKV_STORAGE_KEYS.MARKET_BANNERS_CLIKED,
      true
    );
    const clicked: BannerParams[] = clickedRaw || [];
    const index = clicked.findIndex((item) => item.journey === journey);
    if (index !== -1) {
      const clickedBanner = clicked[index];
      clicked.splice(index, 1); // remove the matched item
      AppContext.put(MMKV_STORAGE_KEYS.MARKET_BANNERS_CLIKED, clicked, true);
      return clickedBanner;
    }

    return null;
  } catch (e) {
    console.error('Failed to read or update banner clicks from storage:', e);
    return null;
  }
};

export const storeBannerClickParam = (param: BannerParams) => {
  try {
    if (!param?.journey) return null;
    const existingRaw = AppContext.get(
      MMKV_STORAGE_KEYS.MARKET_BANNERS_CLIKED,
      true
    );
    const existing: BannerParams[] = existingRaw || [];
    const exists = existing.find((item) => item.journey === param.journey);
    if (!exists) {
      const updated = [...existing, param];
      AppContext.put(MMKV_STORAGE_KEYS.MARKET_BANNERS_CLIKED, updated);

      const clickedRaw = AppContext.get(
        MMKV_STORAGE_KEYS.MARKET_BANNERS_CLIKED,
        true
      );
    }
  } catch (e) {
    // Handle error if needed
    console.error('Failed to store banner param:', e);
  }
};
