export interface AnalyticsProvider {
  trackEvent(eventName: string, params?: Record<string, any>): void;
  logScreenView(screenName: string): void;
  logError(error: Error, params?: Record<string, any>): void;
  onApiCallingStart?(apiName: string): any;
  onApiCallingEnd?(apiName: string, error?: object): void;
  onButtonPress?(buttonLabel: string): void;
  setUserId(userId: string): void;
  setUserProperties(properties: Record<string, any>): void;
  endSession(): void;
  startSession(): void;
}
