import {AnalyticsProvider} from '../providers/AnalyticsProvider';

export class AnalyticsAdapter implements AnalyticsProvider {
  constructor(private providers: AnalyticsProvider[]) {}

  trackEvent(eventName: string, params?: Record<string, any>) {
    this.providers.forEach((provider) =>
      provider.trackEvent(eventName, params)
    );
  }

  setUserId(userId: string) {
    this.providers.forEach((provider) => provider.setUserId(userId));
  }

  startSession() {
    this.providers.forEach((provider) => {
      if (typeof provider.startSession === 'function') {
        provider.startSession();
      }
    });
  }

  endSession() {
    this.providers.forEach((provider) => {
      if (typeof provider.endSession === 'function') {
        provider.endSession();
      }
    });
  }

  setUserProperties(properties: Record<string, any>) {
    this.providers.forEach((provider) =>
      provider.setUserProperties(properties)
    );
  }

  logScreenView(screenName: string) {
    this.providers.forEach((provider) => provider.logScreenView(screenName));
  }
  logError(error: Error, params?: Record<string, any>) {
    this.providers.forEach((provider) => provider.logError?.(error, params));
  }

  onApiCallingStart(apiName: string): any {
    return this.providers.map((provider) =>
      provider.onApiCallingStart ? provider.onApiCallingStart(apiName) : null
    );
  }

  onApiCallingEnd(apiName: string, error?: object): any {
    return this.providers.map((provider) =>
      provider.onApiCallingEnd ? provider.onApiCallingEnd(apiName, error) : null
    );
  }

  onButtonPress(buttonLabel: string): void {
    this.providers.forEach((provider) => {
      try {
        provider.onButtonPress?.(buttonLabel);
      } catch {}
    });
  }
}
