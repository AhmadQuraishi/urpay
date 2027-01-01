import {
  getCrashlytics,
  log,
  recordError,
  setAttribute,
} from '@react-native-firebase/crashlytics';

const crashlyticsInstance = getCrashlytics();

export const crashlyticsRecordError = (
  error: unknown,
  jsErrorName?: string,
) => {
  try {
    const errorInstance =
      error instanceof Error ? error : new Error(String(error));
    recordError(crashlyticsInstance, errorInstance, jsErrorName);
  } catch (e) {
    console.error('crashlyticsRecordError', e);
  }
};

export const crashlyticsLogs = (message: string) => {
  try {
    log(crashlyticsInstance, message);
  } catch (e) {
    console.error('crashlyticsLogs', e);
  }
};

export const setCrashlyticsAttribute = (key: string, value: any): void => {
  if (!key || !value) return;
  try {
    setAttribute(crashlyticsInstance, key, value);
    console.log(`Crashlytics attribute set: ${key} = ${value}`);
  } catch (error) {
    console.error('Failed to set Crashlytics attribute:', error);
  }
};
