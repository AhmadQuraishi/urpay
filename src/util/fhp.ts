import {Platform} from 'react-native';
import {
  FP,
  Capability,
  AndroidCapability,
  FPAttributeFormat,
} from 'group-ib-fp';
import Env from 'urpay/env';

/**
 * Adapter around the Group-IB Fraud Protection SDK (`group-ib-fp`).
 *
 * The previous SDK (`react-native-module-fhp-ios@1.3.0`) shipped the
 * `initFhp` / `loginFhp` helpers and exposed its API as free functions.
 * The new SDK exposes a `FP` singleton and no longer bundles those helpers,
 * so they are re-implemented here to keep the app call sites unchanged.
 *
 * SECURITY SENSITIVE: touches fraud-protection instrumentation. Any change to
 * customer IDs, target URLs, enabled capabilities or attributes must be
 * reviewed by the security lead. Do not log PII or tokens here.
 */

const fp = FP.getInstance();

const TARGET_URL = 'https://smart.alrajhibank.com.sa/api/fl';

const errorCallback = (error: string) => {
  if (error) {
    console.error('FHP:', error);
  }
};

const capabilityErrorCallback = (error: string, isRun: boolean) => {
  if (error) {
    console.error('FHP capability:', error);
  }
  console.log('FHP capability run status ' + isRun);
};

const iosCapabilities: Capability[] = [
  Capability.BatteryStatus,
  Capability.Swizzle,
  Capability.Cellular,
  Capability.Call,
  Capability.Passcode,
  Capability.Network,
  Capability.Behavior,
  Capability.Motion,
  Capability.Location,
  Capability.CloudIdentifier,
  Capability.DeviceStatus,
  Capability.Capture,
  Capability.Proxy,
];

const androidCapabilities: AndroidCapability[] = [
  AndroidCapability.CellsCollection,
  AndroidCapability.AccessPointsCollection,
  AndroidCapability.Location,
  AndroidCapability.ActivityCollection,
  AndroidCapability.MotionCollection,
  AndroidCapability.GlobalIdentification,
  AndroidCapability.CloudIdentification,
];

const enableCapabilities = () => {
  if (Platform.OS === 'android') {
    androidCapabilities.forEach((capability) => {
      fp.enableAndroidCapability(capability, capabilityErrorCallback);
    });
    return;
  }

  iosCapabilities.forEach((capability) => {
    fp.enableCapability(capability, capabilityErrorCallback);
  });
};

const uniqueId = () => {
  const dateString = Date.now().toString(36);
  const randomness = Math.random().toString(36).slice(2);
  return dateString + randomness;
};

export const initFhp = () => {
  const customerSuffix =  'prod';
  const iosCustomerId = `gib-i-urpay-${customerSuffix}`;
  const androidCustomerId = `gib-a-urpay-${customerSuffix}`;

  if (__DEV__) {
    fp.enableDebugLogs();
  }

  fp.setLogURL(`${TARGET_URL}/logs`, errorCallback);
  fp.setCustomerId(iosCustomerId, androidCustomerId, errorCallback);
  fp.setTargetURL(TARGET_URL, errorCallback);
  enableCapabilities();
  fp.run(errorCallback);
};

export const loginFhp = (cic: string) => {
  const loginValue = `User Unique Id = ${cic}`;

  fp.setAttributeTitle(
    'user_id',
    cic,
    FPAttributeFormat.ClearText,
    false,
    errorCallback,
  );
  fp.setSessionId(uniqueId(), errorCallback);
  fp.setAttributeTitle(
    'hashed_login',
    loginValue,
    FPAttributeFormat.Hashed,
    false,
    errorCallback,
  );
};

export const setSessionId = (
  sessionId: string,
  callback: (error: string) => void,
) => {
  return fp.setSessionId(sessionId, callback);
};
