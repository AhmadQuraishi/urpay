import { PrivateRoutes } from 'src/routes/RoutesList';
import { Util } from '.';
import { mmkvStorage } from 'urpay/hooks';
import { DeviceEventEmitter } from 'react-native';
import { NavigationContainerRefWithCurrent } from '@react-navigation/core';

export const DESTINATION_ROUTE_ADD_MONEY_FLOW = 'destinationRouteAddMoneyFlow';
export const NEW_MOBILE_NUMBER = 'newMobileNumber';
export const IS_WHITE_LIST_ENABLED = 'isWhiteListEnabled';
export const DISABLED_POST_BALANCE = 'disabledPostBalanceAPI';
export const LOGIN_DOB = 'loginDOB';
export const USER_MOBILE_NO = 'user_mobile_no';
export const USER_UPGRADE_CONSUMER_RULES = 'userUpgradeConsumerRules';

export const LOGIN_DATA = 'loginData';
export const HIVE_FEATURE = 'hiveFeature';
export const UPGRADE_RULES = 'upgrade_rules';
export const WALKING_RESULTS = 'WalkingResults';
export const THIRTY_MIN_GAME = 'ThirtyMinGame';
export const DASHBOARD_ITEMS_KEY = 'DashboardItemsKey';
export const DASHBOARD_SERVICES_KEY = 'DashboardServicesKey';

export const GAME_CONTAINER = 'GameContainer';
export const GAME_CONTAINER_ONBOARDING = 'GameContainerOnboarding';
export const OPEN_BANKING_ONBOARDING_SEEN = 'openBankingOnboardingSeen';
export const MARK_PLACE_DEFAULT_DELIVERY_ADDRESS =
  'markPlaceDefaultDeliveryAddress';
export const APPLICATION_VERSION = 'applicationVersion';

export const IVR_RETRY_COUNT = 'ivrRetryCount';
export const USER_PRE_LOGIN_DETAILS = 'UserPreLoginDetails';

export const IS_GIFT_MODE = 'isGiftMode';
export const CARD_PRODUCT_CODES = 'cardProductCodes';
export const IS_FIRST_TIME = 'isFirstTime';
export const JUST_FINISHED_REGISTRATION = 'justFinishedRegistration';
export const FIRST_LOGIN_AFTER_REGISTRATION_SKIP_CONSENT =
  'firstLoginAfterRegistrationSkipConsent';
export const PROMOTIONAL_CONSENT_OPTED_IN = 'promotionalConsentOptedIn';
export const SCHEDULE_BIL = 'ScheduleBill';
export const QATTA_SELECTED_TRANSACTION = 'qattaSelectedTransaction';
export const IS_SESSION_OUT = 'isSessionOut';
export const CASH_MOBILE_FILTER ="cashMobileFilter"

class AppContext {
  private currentRouteName: String;
  private stateMap: Record<string, any>;
  private navigationRef: NavigationContainerRefWithCurrent<ReactNavigation.RootParamList> | null;

  constructor() {
    this.currentRouteName = '';
    this.stateMap = {};
    this.navigationRef = null;
  }
  put(
    key: string,
    value: any,
    storage: boolean = false,
    notify: boolean = false
  ): void {
    this.stateMap[key] = value;
    if (notify) {
      DeviceEventEmitter.emit(key, value);
    }
    if (storage) {
      try {
        mmkvStorage.set(
          key,
          typeof value === 'string' ? value : JSON.stringify(value)
        );
      } catch (err) {
        console.error('AppContext', err);
      }
    }
  }

  get(key: string, storage: boolean = false): any {
    if (storage && !this.stateMap[key]) {
      try {
        const value = mmkvStorage.getString(key);
        if (value) {
          this.put(key, JSON.parse(value));
        }
      } catch (err) {
        console.error('AppContext', err);
      }
    }
    return this.stateMap[key];
  }

  delete(key: string, storage: boolean = false): any {
    if (storage) {
      try {
        mmkvStorage.remove(key);
      } catch (err) {
        console.error('AppContext', err);
      }
    }
    this.stateMap[key] = undefined;
  }

  setCurrentRoute(routeName: string) {
    this.currentRouteName = routeName;
  }
  getCurrentRoute() {
    return this.currentRouteName;
  }

  getUserAddress() {
    return this.get('UserAddress');
  }

  getUserDetails() {
    return this.get('UserDetails');
  }

  getUserLocation() {
    return this.get('UserLocation');
  }

  getDMPAuthorization() {
    return this.get('DMPAuthorization');
  }

  setDMPAuthorization(token) {
    return this.put(
      'DMPAuthorization',
      token.includes('Bearer') ? token : 'Bearer ' + token
    );
  }

  getNGOAuthorization() {
    return this.get('NGOAuthorization');
  }

  setNGOAuthorization(token) {
    return this.put(
      'NGOAuthorization',
      token.includes('Bearer') ? token : 'Bearer ' + token
    );
  }
  isCurrentRouteDashboard() {
    return this.currentRouteName === PrivateRoutes.MAIN_TABS.DASHBOARD_HOME;
  }

  getRemoteSplash() {
    return this.get(
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.SPLASH_CONFIG,
      true
    );
  }

  getUserUpgradeConsumerRules() {
    return this.get(USER_UPGRADE_CONSUMER_RULES, true);
  }

  isKidMode() {
    try {
      const rules = this.getUserUpgradeConsumerRules();
      const tierID =
        this.get(Util.Constants.THEME.TIER_CODE, true)?.tierID || '';
      const TIERS = Util.Constants.TIER_CODES;
      return (
        [TIERS.EXTERNAL_FAMILY, TIERS.FAMILY].includes(tierID) ||
        rules?.hasPendingLinkToFamilyRequest ||
        rules?.requiresParentVerification
      );
    } catch (e) {}
    return false;
  }

  clearAll(persistKeys: string[] = []) {
    this.currentRouteName = '';
    if (persistKeys.length > 0) {
      this.stateMap = Object.keys(this.stateMap)
        .filter((key) => persistKeys.includes(key))
        .reduce((acc, key) => {
          acc[key] = this.stateMap[key];
          return acc;
        }, {});
    } else {
      this.stateMap = {};
    }
  }
  translate(
    key: string | TemplateStringsArray | (string | TemplateStringsArray)[],
    options: Record<string, unknown>
  ): string {
    return this.get('t')?.(key, options) || '---';
  }

  setNavigationRef(
    navigationRef: NavigationContainerRefWithCurrent<ReactNavigation.RootParamList>
  ) {
    this.navigationRef = navigationRef;
    Util.Functions.setNavigation(navigationRef);
  }

  getNavigationRef() {
    return this.navigationRef;
  }
}
// const AppContext = new AppContext();

export default new AppContext();
