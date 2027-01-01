import {
  ConfigurationBuilder,
  Dynatrace,
  LogLevel,
} from '@dynatrace/react-native-plugin';
import { AnalyticsProvider } from './AnalyticsProvider';

export class DynatraceAnalyticsProvider implements AnalyticsProvider {
  private screenWithReporting: Record<string, any> = {};
  private subActionReporting: Record<string, any> = {};
  private lastScreenName: string | null = null;
  private dynatraceStarted = false;

  startSession(): void {
    if (this.dynatraceStarted) {
      return;
    }

    const start = async () => {
      const builder = new ConfigurationBuilder(
        'https://ffn236.dynatrace-managed.com:9999/mbeacon/d992db30-3ea1-44bc-9577-3a3a0be6f997',
        '22b7c1d9-ac55-41f5-a837-4de946afc6d3'
      )
        .withCrashReporting(true)
        .withErrorHandler(true)
        .withReportFatalErrorAsCrash(true)
        .withLogLevel(LogLevel.Debug)
        .withLifecycleUpdate(false)
        .withUserOptIn(false)
        .withActionNamePrivacy(false)
        .withActionNamePreference('any')
        .withActionNameAlgorithm('depth-first');

      await Dynatrace.start(builder.buildConfiguration());
      this.dynatraceStarted = true;
    };

    start().catch((error) => {
      console.error('tamimi==>Failed to start Dynatrace:', error);
    });
  }

  logError(error: Error, params?: Record<string, any>): void {
    if (!this.dynatraceStarted) {
      return;
    }

    try {
      const reported = Dynatrace.enterAutoAction('AppError');
      reported?.reportStringValue('message', error?.message || 'Unknown Error');

      if (params) {
        Object.keys(params).forEach((key) => {
          const value = params[key];
          if (value !== null && value !== undefined) {
            reported?.reportStringValue(key, String(value));
          }
        });
      }

      reported?.leaveAction();
    } catch (err) {
      console.error('Dynatrace error logging failed:', err);
    }
  }

  trackEvent(eventName: string, params?: Record<string, any>): void {
    if (!this.dynatraceStarted) {
      return;
    }

    try {
      // Use enterAutoAction instead of enterAction (deprecated)
      const reported = Dynatrace.enterAutoAction(eventName);

      if (params && reported) {
        // Add parameters as string values
        Object.keys(params).forEach((key) => {
          const value = params[key];
          if (value !== null && value !== undefined) {
            reported.reportStringValue(key, String(value));
          }
        });
      }

      reported?.leaveAction();
    } catch (error) {
      console.error('Dynatrace event logging failed:', error);
    }
  }

  setUserId(userId: string): void {
    if (!this.dynatraceStarted) {
      return;
    }

    try {
      Dynatrace.identifyUser(userId);
    } catch (error) {
      console.error('Dynatrace user identification failed:', error);
    }
  }

  setUserProperties(properties: Record<string, any>): void {}

  // Additional Dynatrace-specific methods
  logScreenView(screenName: string): void {
    if (!this.dynatraceStarted) {
      return;
    }

    if (this.lastScreenName) {
      this.onScreenViewEnd(this.lastScreenName);
    }
    this.lastScreenName = screenName;
    this.onScreenViewStart(screenName);
  }

  onScreenViewStart(screenName: string): void {
    if (!this.dynatraceStarted) {
      return;
    }

    try {
      const reported = Dynatrace.enterManualAction(`${screenName}`);

      this.screenWithReporting[screenName] = reported;
    } catch (error) {
      console.error('Dynatrace screen view logging failed:', error);
    }
  }

  onScreenViewEnd(screenName: string): void {
    if (!this.dynatraceStarted) {
      return;
    }

    try {
      const reported = this.screenWithReporting[screenName];
      if (reported) {
        reported?.leaveAction();
        delete this.screenWithReporting[screenName];
      }
    } catch (error) {
      console.error('Dynatrace screen view logging failed:', error);
    }
  }

  onApiCallingStart(apiName: string): string | null {
    if (!this.dynatraceStarted) {
      return null;
    }

    try {
      const screenName = this.lastScreenName;
      if (!screenName) {
        return null;
      }
      const reported = this.screenWithReporting[screenName];
      const subAction = reported.enterAction(`${apiName}`);
      this.subActionReporting[apiName] = subAction;
      return apiName; // Return the apiName for caller to use
    } catch (error) {
      console.error('call logging failed:', error);
      return null;
    }
  }

  onApiCallingEnd(
    apiName: string,
    error?: { errorCode?: string; description?: string }
  ): void {
    if (!this.dynatraceStarted) {
      return;
    }

    try {
      const subAction = this.subActionReporting[apiName]; // ✅ Now apiName is available
      if (subAction) {
        if (error && error.errorCode) {
          subAction?.reportStringValue?.('api', apiName);
          subAction?.reportStringValue?.(
            'errorCode',
            error.errorCode || 'unknown'
          );
          subAction?.reportStringValue?.(
            'errorMessage',
            error.description || 'Unknown Error'
          );
          subAction?.reportStringValue?.(
            'ERROR',
            `${error.description || 'Unknown Error'}-${error?.errorCode}`
          );

          subAction?.reportError(
            `${error.description || 'Unknown Error'}-${error?.errorCode}`,
            0
          );
        }
        subAction?.leaveAction();
        delete this.subActionReporting[apiName]; // Clean up
      }
    } catch (err) {
      console.error('Dynatrace API call logging failed:', err);
    }
  }

  onButtonPress(buttonLabel: string): void {
    if (!this.dynatraceStarted || !buttonLabel) {
      return;
    }

    try {
      const actionName = this.lastScreenName
        ? `${this.lastScreenName}.${buttonLabel}`
        : buttonLabel;

      const reported = Dynatrace.enterAutoAction(actionName);
      reported?.leaveAction();
    } catch (error) {
      console.error('Dynatrace button press logging failed:', error);
    }
  }

  endSession(): void {
    if (!this.dynatraceStarted) {
      return;
    }

    try {
      Dynatrace.endSession();
    } catch (error) {
      console.error('Dynatrace session end failed:', error);
    }
  }
}
