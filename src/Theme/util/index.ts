import { Util } from '../../util/index';
import type { ThemeDataType } from './types';
import { Appearance } from 'react-native';
import AppContext, { USER_UPGRADE_CONSUMER_RULES } from 'urpay/utils/AppContext';
import { fetchAppThemeCollection } from 'src/database/firestore/managers/Theme';
import { AppStylesV2 } from 'src/AppV2.style';
import remoteConfig from 'urpay/utils/remoteConfig';

const colorScheme = Appearance.getColorScheme();

const getStoredThemeByName = (title: string) => {
  try {
    const jsonThemes = getStoredThemes() ?? [];
    const filteredTheme = jsonThemes.find(
      (themeItems) => themeItems.titleKey === title
    );
    return filteredTheme;
  } catch (e) {
    throw null;
  }
};
const getStoredThemes = () => {
  try {
    const storedThemes: ThemeDataType[] = AppContext.get(
      Util.Constants.THEME.APP_THEMES,
      true
    );

    return storedThemes;
  } catch (e) {
    throw [];
  }
};
const getStoredThemeById = (id: string) =>
  (getStoredThemes() ?? []).find((theme) => theme.id === id);

const getLightTheme = () => {
  try {
    const lightTheme = getStoredThemeById(Util.Constants.THEME.LIGHT_THEME_ID);
    return lightTheme?.json
      ? { ...AppStylesV2, ...JSON.parse(lightTheme.json) }
      : AppStylesV2;
  } catch (e) {
    return AppStylesV2;
  }
};

const deleteStoredThemes = () => {
  try {
    AppContext.delete(Util.Constants.THEME.APP_THEMES, true);
    AppContext.delete(Util.Constants.THEME.APP_THEME, true);
    const themeConfig = remoteConfig.getThemeConfig();
    AppContext.put(
      Util.Constants.THEME.VERSION,
      themeConfig?.version || '0',
      true
    );
    return true;
  } catch (e) {
    throw false;
  }
};
const setCurrentAppTheme = (jsonObject) => {
  try {
    AppContext.put(Util.Constants.THEME.APP_THEME, jsonObject, true, true);
    Appearance.setColorScheme(jsonObject?.isDark ? 'dark' : 'light');
    AppContext.put(
      Util.Constants.THEME.IS_DARK,
      { isDark: jsonObject?.isDark },
      true
    );
    AppStylesV2.isDark = jsonObject?.isDark;
    AppContext.delete(Util.Constants.THEME.APP_STYLE);
    return true;
  } catch (e) {
    return false;
  }
};
const getCurrentAppTheme = () => {
  try {
    const themeData: ThemeDataType = AppContext.get(
      Util.Constants.THEME.APP_THEME,
      true
    );
    return themeData;
  } catch (e) {
    return null;
  }
};

const getAppStyle = () => {
  try {
    let appStyle = AppContext.get(Util.Constants.THEME.APP_STYLE);

    if (!appStyle) {
      const themeData: ThemeDataType = AppContext.get(
        Util.Constants.THEME.APP_THEME,
        true
      );

      appStyle = JSON.parse(themeData.json);
      AppContext.put(Util.Constants.THEME.APP_STYLE, appStyle);
    }
    return appStyle;
  } catch (e) {
    return null;
  }
};

const getFilteredThemes = (tierID: string = '') => {
  const storedThemes = getStoredThemes() ?? [];
  const dark = AppContext.get(Util.Constants.THEME.IS_DARK, true);
  const isDark = dark ? dark.isDark : colorScheme === 'dark';
  const themes = storedThemes
    .filter((item) => item.isVisible === true)
    .filter((filteredItems) =>
      filteredItems.tiers ? filteredItems.tiers.includes(tierID) : filteredItems
    )
    .sort((a, b) =>
      a.priority === b.priority
        ? isDark === a.isDark
          ? -1
          : 1
        : b.priority < a.priority
          ? 1
          : -1
    ).map(theme => ({
      ...theme,
      data: JSON.parse(theme.json || '{}')
    }));
  return themes;
};

const getAllThemes = (tierID: string = '') => {
  const storedThemes = getStoredThemes() ?? [];
  const dark = AppContext.get(Util.Constants.THEME.IS_DARK, true);
  const isDark = dark ? dark.isDark : colorScheme === 'dark';
  const themes = storedThemes
    .filter((item) => item.isVisible === true)
    // Filter by eligibility - only show themes the user is eligible to see
    .filter((item) => {
      // If eligibility array is empty or undefined, all users can see it
      if (!item.eligibility || item.eligibility.length === 0) {
        return true;
      }
      // Check if user's tierID is in the eligibility array
      return item.eligibility.includes(tierID);
    })
    .sort((a, b) =>
      a.priority === b.priority
        ? isDark === a.isDark
          ? -1
          : 1
        : b.priority < a.priority
          ? 1
          : -1
    ).map(theme => ({
      ...theme,
      data: JSON.parse(theme.json || '{}')
    }));
  return themes;
};

const getPreferredAppThemeBySystem = (tierID: string = '') => {
  if (tierID === Util.Constants.TIER_CODES.DEFAULT && AppContext.isKidMode()) {
    tierID = Util.Constants.TIER_CODES.FAMILY;
  }
  const preferredTheme = getFilteredThemes(tierID)[0];
  return preferredTheme;
};

const initTheme = async (
  tierID: string = Util.Constants.TIER_CODES.DEFAULT
) => {
  try {
    if (tierID !== Util.Constants.TIER_CODES.DEFAULT) {
      AppContext.put(Util.Constants.THEME.TIER_CODE, { tierID }, true);
    } else {
      tierID =
        AppContext.get(Util.Constants.THEME.TIER_CODE, true)?.tierID ||
        Util.Constants.TIER_CODES.DEFAULT;
    }

    //check if the user is in kid mode and the theme is not set to kid mode in registration
    //the kids and reqular users have the same tier before the registration DEFAULT
    if (tierID == Util.Constants.TIER_CODES.DEFAULT) {
      const isKids = AppContext.get(Util.Constants.THEME.IS_KIDS, true);
      if (isKids !== AppContext.isKidMode()) {
        AppContext.put(
          Util.Constants.THEME.IS_KIDS,
          AppContext.isKidMode(),
          true
        );
        AppContext.delete(Util.Constants.THEME.APP_THEME, true);
      }
    }

    await fetchAppThemeCollection();
    const currentStoredTheme = getCurrentAppTheme();
    if (currentStoredTheme) {
      setCurrentAppTheme(currentStoredTheme);
    } else {
      const preferredTheme = getPreferredAppThemeBySystem(tierID);
      setCurrentAppTheme(preferredTheme);
    }
  } catch (e) {
    return null;
  }
};

const shouldRefreshTheme = () => {
  try {
    const themeConfig = remoteConfig.getThemeConfig();
    if (themeConfig) {
      const currentVersion =
        AppContext.get(Util.Constants.THEME.VERSION, true) ?? '0';
      return currentVersion != themeConfig.version;
    }
  } catch (e) { }

  return false;
};
const resetTheme = (tierID: string = Util.Constants.TIER_CODES.DEFAULT) => {
  AppContext.delete(Util.Constants.THEME.IS_KIDS, true);
  AppContext.delete(Util.Constants.THEME.TIER_CODE, true);
  AppContext.delete(Util.Constants.THEME.APP_THEME, true);
  AppContext.delete(Util.Constants.THEME.APP_STYLE);
  deleteStoredThemes();
  initTheme(tierID);
};

export {
  initTheme,
  getPreferredAppThemeBySystem,
  getCurrentAppTheme,
  getStoredThemeByName,
  getStoredThemeById,
  getLightTheme,
  setCurrentAppTheme,
  getStoredThemes,
  resetTheme,
  getFilteredThemes,
  shouldRefreshTheme,
  deleteStoredThemes,
  getAppStyle,
  getAllThemes,
};
