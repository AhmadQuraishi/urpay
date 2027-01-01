import { NativeModules, Platform } from 'react-native';

/**
 * JS bridge for the iOS `AppIconModule` (ios/Custom Modules/AppIcon).
 * Android is a no-op for now.
 */

type AppIconNativeModule = {
  setIcon(iconName: string | null): Promise<string | null>;
};

/**
 * Changes the app icon, e.g. `setAppIcon('AppIconSaudi')`.
 * Pass nothing (or an empty name) to restore the primary icon.
 * Never throws — returns `true` on success, `false` otherwise.
 */
export const setAppIcon = async (
  iconName?: string | null
): Promise<boolean> => {
  const native: AppIconNativeModule | undefined =
    Platform.OS === 'ios' ? NativeModules.AppIconModule : undefined;

  if (!native) {
    return false;
  }

  try {
    await native.setIcon(iconName || null);
    return true;
  } catch (error) {
    if (__DEV__) {
      console.warn('[AppIcon] Failed to set app icon', error);
    }
    return false;
  }
};
