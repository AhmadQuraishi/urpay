import {
  getAnalytics,
  logEvent,
  setUserId,
  setUserProperties,
} from '@react-native-firebase/analytics';
import { AnalyticsProvider } from './AnalyticsProvider';
import { AnalyticsEvents } from '../constants/analyticsEvents';
import {Util} from 'src/util';

const analyticsInstance = getAnalytics();

export class FirebaseAnalyticsProvider implements AnalyticsProvider {
  private lastScreenName: string | null = null;

  startSession(): void {}

  endSession(): void {}

  logError(error: Error, params?: Record<string, any>): void {
    this.trackEvent('app_error', {
      error_name: error?.name || 'Error',
      error_message: error?.message || 'unknown',
      ...(params || {}),
    });
  }

  trackEvent(eventName: string, params?: Record<string, any>) {
    const filteredParams: Record<string, any> = {};

    if (params) {
      Object.keys(params).forEach((key) => {
        filteredParams[key] = `${
          typeof params[key] === 'undefined' ? 'none' : params[key]
        }`;
      });
    }

    logEvent(analyticsInstance, eventName, filteredParams);
  }

  logScreenView(screenName: string) {
    this.lastScreenName = screenName;
    logEvent(analyticsInstance, AnalyticsEvents.SCREEN_VIEW, {
      screen_name: screenName,
      screen_class: screenName,
    });
  }

  onButtonPress(buttonLabel: string): void {
    if (!buttonLabel) {
      return;
    }

    try {
      logEvent(analyticsInstance, AnalyticsEvents.BUTTON_PRESS, {
        action_name: this.lastScreenName
          ? `${this.lastScreenName}.${buttonLabel}`
          : buttonLabel,
      }).catch((error) => {
        console.error('Firebase button press logging failed:', error);
      });
    } catch (error) {
      console.error('Firebase button press logging failed:', error);
    }
  }

  onApiCallingEnd(
    apiName: string,
    error?: { statusCode?: number; errorCode?: string; description?: string }
  ): void {
    try {
      if (!apiName) return;

      // Managed via Firebase Remote Config key "blockedApiPatterns"
      const generalConfig = Util.RemoteConfig.getGeneralConfig() ;
      const blockedApiPatterns: string[] =
        generalConfig?.blockedApiPatterns || [];

      const apiPath = apiName.split('?')[0].toLowerCase();

      const sanitizedApiName = apiPath
        .replace(
          /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi,
          'id'
        )
        .replace(/\//g, '_')
        .replace(/[^a-zA-Z0-9_]/g, '')
        .replace(/(?<!v)\d+/g, 'x')
        .trim()
        .slice(0, 40); // Firebase event names have a max length of 40 characters
      const isBlocked = blockedApiPatterns.some((pattern) => {
        const normalizedPattern = pattern.toLowerCase().replace(/\*/g, '.*');
        return new RegExp(normalizedPattern).test(sanitizedApiName);
      });
      if (isBlocked) return;
      const statusCode = `${error?.statusCode || 200}`;
      const errorCode = `${error?.errorCode || 'I000000'}`;
      const errorMessage = `${errorCode}-${
        error?.description?.replace(/(?<!v)\d+/g, 'x') || 'success'
      }`;

      logEvent(analyticsInstance, `${sanitizedApiName}`, {
        status_code: `${statusCode}`,
        error_code: `${errorCode}`,
        error_message: `${errorMessage.slice(0, 100)}`,
      });
    } catch (err) {
      console.error('Firebase onApiCallingEnd logging failed:', err);
    }
  }

  setUserId(userId: string) {
    setUserId(analyticsInstance, userId);
  }

  setUserProperties(properties: Record<string, any>) {
    setUserProperties(analyticsInstance, properties);
  }
}
