import branch, {BranchEvent} from 'react-native-branch';
import {AnalyticsProvider} from './AnalyticsProvider';
import {AnalyticsEvents} from '../constants/analyticsEvents';
import {Util} from 'src/util';

export class BranchAnalyticsProvider implements AnalyticsProvider {
  private lastScreenName: string | null = null;

  startSession(): void {}

  endSession(): void {}

  logError(): void {}

  trackEvent(eventName: string, params?: Record<string, any>): void {
    if (!Util.Functions.isBranchIOEntitled()) {
      return;
    }
    try {
      const _params = {
        alias: params?.journey,
        customData: params,
      };
      // Create event and pass null if no BranchUniversalObject is used
      let event = new BranchEvent(eventName, undefined, _params);
      // Log event
      event.logEvent();
    } catch (error) {
      console.error('Failed to create Branch.io event:', error);
    }
  }
  setUserId(userId: string): void {
    if (!Util.Functions.isBranchIOEntitled()) {
      return;
    }
    branch.setIdentity(userId);
  }
  setUserProperties(properties: Record<string, any>): void {
    // consumerID
  }

  onButtonPress(buttonLabel: string): void {
    if (!buttonLabel || !Util.Functions.isBranchIOEntitled()) {
      return;
    }

    try {
      const event = new BranchEvent(buttonLabel, undefined, {
        customData: {screen_name: this.lastScreenName ?? 'unknown'},
      });
      
      event.logEvent();
    } catch (error) {
      console.error('Failed to create Branch.io event:', error);
    }
  }

  logScreenView(screenName: string): void {
    this.lastScreenName = screenName;
    if (!Util.Functions.isBranchIOEntitled()) {
      return;
    }
    try {
      // Get event name from screenEventMapping in remote config
      const screenEventMapping = Util.RemoteConfig.getScreenEventMapping();
      const eventName = screenEventMapping[screenName];
      if (!eventName) return;
      const _params = {
        alias: screenName,
        customData: {screen_name: screenName},
      };
      // Create a BranchEvent instance
      const event = new BranchEvent(eventName, undefined, _params);

      // Log the event
      event.logEvent().catch((error) => {
        console.error('Branch.io event logging failed:', error);
      });
    } catch (error) {
      console.error('Failed to create Branch.io event:', error);
    }
  }
}
