import { getAnalytics, logEvent } from '@react-native-firebase/analytics';
import { getUserAge } from 'src/features/walkingThirtyMinGame/utils';
import AppContext from 'urpay/utils/AppContext';
import { Util } from 'urpay/utils/index';
import { EVENTS_NAME } from './constants';

const analyticsInstance = getAnalytics();

class GameCenterAnalyticsService {
  private sharedData: Record<string, any> = {};

  private prepareData() {
    const userDetails = AppContext.getUserDetails();
    const age = getUserAge(userDetails?.dateOfBirth);
    const tier_id = AppContext.get(
      Util.Constants.THEME.TIER_CODE,
      true
    )?.tierID;
    this.sharedData.nationality = userDetails?.nationality;
    this.sharedData.gender = userDetails?.gender;
    this.sharedData.tier_id = tier_id;
    this.sharedData.age = `${age}`;
    this.sharedData.screen_name = AppContext.getCurrentRoute();
  }

  async logEvent(event: string, params: Record<string, any> = {}) {
    try {
      this.prepareData();
      const combinedParams = { ...this.sharedData, ...params };
      await logEvent(analyticsInstance, event.toLowerCase(), combinedParams);
    } catch {}
  }

  logMoreAttemptsEvent(isFromGame: boolean, serviceName?: string) {
    this.logEvent(EVENTS_NAME.MORE_ITEM_ATTEPTS_EXCUTED, {
      source: isFromGame ? 'game' : 'other',
      ...(isFromGame && serviceName ? { service_name: serviceName } : {}),
    });
  }
}

const gameCenterAnalytics = new GameCenterAnalyticsService();
export default gameCenterAnalytics;
