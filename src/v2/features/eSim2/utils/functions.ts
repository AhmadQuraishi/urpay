import languageUtil from 'src/util/languageUtil';
import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions';
import { ESimCountryType, ESimPackageType } from '../../eSim2/types';
import { ESIM_REGIONS } from './constants';
import { AppStylesV2 } from 'src/AppV2.style';
import { Platform, Linking } from 'react-native';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import DeviceInfo from "react-native-device-info";
import {UNSUPPORTED_ESIM_DEVISES} from "src/v2/features/telecom/util/constants";

/**
 * Format country data for display
 */
export const formatCountryForDisplay = (country: {
  countryCode: string;
  countryName: string;
}): ESimCountryType => {
  const { countryCode, countryName } = country;
  const text = languageUtil.GetCountryValue(countryCode, countryName);
  const icon = {
    name: `flags#${countryCode}`,
    type: 'icon',
    bgColor: 'transparent',
    asIconWithNoBG: true,
  };

  return {
    ...country,
    icon,
    text,
    id: countryCode,
  };
};


export const groupItemsAlphabetically = <T>(
  items: T[],
  nameExtractor: (item: T) => string,
  keyExtractor: (item: T) => string
): Array<{ title: string; data: T[] }> => {
  const filtered = items.filter((item) => keyExtractor(item) !== 'Unknown');
  const grouped = filtered.reduce(
    (acc, item) => {
      const itemName = nameExtractor(item);
      // Translate the name if it's a translation key, then get first character
      const translatedName = languageUtil.t(itemName) || itemName;
      const firstLetter = translatedName.charAt(0).toUpperCase();
      if (!acc[firstLetter]) {
        acc[firstLetter] = [];
      }
      acc[firstLetter].push(item);
      return acc;
    },
    {} as Record<string, T[]>
  );

  return Object.keys(grouped)
    .sort()
    .map((letter) => ({
      title: letter,
      data: grouped[letter],
    }));
};

/**
 * Get region code from region name
 * @param name - Package name or region name
 * @returns Region code (e.g., 'eu', 'af') or undefined if not found
 *
 * @example
 * getRegionCodeByName('Europe') // 'eu'
 * getRegionCodeByName('AfriConnect') // 'af'
 * getRegionCodeByName('Asia Pacific') // 'as'
 */
export const getRegionCodeByName = (name: string): string | undefined => {
  const lowerName = name.toLowerCase();

  // First try exact match
  const exactMatch = Object.values(ESIM_REGIONS).find(region => region.name === lowerName);
  if (exactMatch) return exactMatch.code;

  // Then try partial match (e.g., "AfriConnect" contains "afri" from "africa")
  const partialMatch = Object.values(ESIM_REGIONS).find(region => {
    // Get first word of region name (e.g., "africa" from "africa", "middle" from "middle east")
    const regionFirstWord = region.name.split(' ')[0];
    // Check if package name starts with region name or contains it
    return lowerName.startsWith(regionFirstWord.substring(0, 4)) || lowerName.includes(regionFirstWord);
  });

  return partialMatch?.code;
};

/**
 * Get region title from package name
 * @param packageName - Package name
 * @returns Region title translation key or empty string
 */
export const getRegionTitleByName = (packageName: string): string => {
  const regionCode = getRegionCodeByName(packageName);
  return regionCode ? ESIM_REGIONS[regionCode]?.titleCountry || '' : '';
};

export const getPackageDisplayName = (orderData: any) => {
  if (!orderData) return '';

  let category = orderData?.packageCategory?.toLowerCase();
  const name = orderData?.packageName || orderData?.counterpartBeneficiaryName || '';

  // 1. Try to infer category if missing using data shape
  if (!category) {
      if (orderData?.countryCode || (Array.isArray(orderData?.countryCodes) && orderData.countryCodes.length > 0)) {
          category = 'country';
      } else if (orderData?.regionCode) {
          category = 'region';
      }
  }

  // 2. Handle based on Category (Explicit or Inferred)
  if (category === 'region') {
      return languageUtil.t(getRegionTitleByName(name)) || name;
  }
  
  if (category === 'country') {
      const code = Array.isArray(orderData?.countryCode) ? orderData.countryCode[0] :
                   Array.isArray(orderData?.countryCodes) ? orderData.countryCodes[0] : 
                   orderData?.countryCode;
                   
      // If we have a code, use it. If not, try name. 
      // Note: GetCountryValue(code, name) handles code lookup.
      return languageUtil.GetCountryValue(code, name) || name;
  }
  
  // 3. Fallback: Try to guess from name (like getESimAvatarProps)
  if (name) {
      // Check if it's a country
      const country = languageUtil.SearchCountry(name);
      if (country) {
          return languageUtil.GetCountryValue(country.code, name);
      }
      
      // Check if it's a region
      const regionCode = getRegionCodeByName(name);
      if (regionCode) {
           return languageUtil.t(ESIM_REGIONS[regionCode]?.titleCountry);
      }
      
      // Check if it's Global
      if (name.toLowerCase() === 'global') {
          return languageUtil.t('Global.Button');
      }

      // 4. Final Fallback: Return raw name
      return name;
  }

  // If absolutely nothing
  return languageUtil.t('Global.Button');
};

/**
 * Get localized name for Country or Region item.
 * For Countries, returns translated string.
 * For Regions, returns translation key (to be translated by consumer or grouping).
 */
export const getLocalizedName = (item: any): string => {
    // Country Logic
    if (item.countryCode || item.code) {
        const code = item.countryCode || item.code;
        const name = item.countryName || item.name;
        return languageUtil.GetCountryValue(code, name) || name || '';
    }
    
    // Region Logic
    if (item.regionCode) {
        const config = ESIM_REGIONS[item.regionCode] || ESIM_REGIONS[item.regionCode?.toLowerCase()];
        return config?.titleCountry || item.regionName || '';
    }

    // Fallback
    return item.name || item.displayName || item.packageName || '';
};

export const getESimAvatarProps = (
  input: string | any
) => {
  let iconName = '';
  let regionCode: string | null = null;
  let regionConfig: typeof ESIM_REGIONS[keyof typeof ESIM_REGIONS] | null = null;
  let countryCode: string | null = null;
  let beneficiaryName = '';

  // 1. Determine input type and extract details
  if (typeof input === 'string') {
      beneficiaryName = input;
  } else if (typeof input === 'object' && input !== null) {
      // It's an order or transaction object
      beneficiaryName = input.counterpartBeneficiaryName || input.packageName || '';
      
      // Use explicit details if available
      if (input.packageCategory) {
        const category = input.packageCategory.toLowerCase();

        if (category === 'country') {
            // Check for countryCode (single string) or countryCodes (array) or countryCode (array)
            const code = Array.isArray(input.countryCode) ? input.countryCode[0] :
                         Array.isArray(input.countryCodes) ? input.countryCodes[0] : 
                         input.countryCode;
            
            if (code) {
                countryCode = code.toLowerCase();
                iconName = `flags#${countryCode}`;
            }
        } else if (category === 'region') {
            regionCode = input.regionCode?.toLowerCase() || 
                         getRegionCodeByName(input.packageName || beneficiaryName) || null;
            
            if (regionCode) {
                iconName = `regionV2#${regionCode}`;
                regionConfig = ESIM_REGIONS?.[regionCode as keyof typeof ESIM_REGIONS] || null;
            }
        }
      }
  }

  // 2. If no icon determined yet (fallback to name guessing)
  if (!iconName) {
    const country = languageUtil.SearchCountry(beneficiaryName);
    
    if (country) {
       countryCode = country.code.toLowerCase();
       iconName = `flags#${countryCode}`;
    } else {
       regionCode = getRegionCodeByName(beneficiaryName) || null;
       regionConfig = regionCode ? ESIM_REGIONS?.[regionCode as keyof typeof ESIM_REGIONS] : null;
       iconName = `regionV2#${regionCode || 'global'}`;
    }
  }

  // Determine configuration based on what we found (if resolved via name guessing or details)
  if (!regionConfig && regionCode) {
     regionConfig = ESIM_REGIONS?.[regionCode as keyof typeof ESIM_REGIONS] || null;
  }

  return {
    iconName,
    backgroundColor: regionConfig?.bgColor || AppStylesV2.content_positive,
    iconInCenter: !!regionConfig || iconName?.includes('global'),
    fill: 'transparent'
  };
};

export default {
  formatCountryForDisplay,
  groupItemsAlphabetically,
  getRegionCodeByName,
  getPackageDisplayName,
  getESimAvatarProps
};

/**
 * Install eSIM logic (Platform specific)
 */
export const installESim = async (activationCode: string, dispatch: any) => {
  try {
     if (Platform.OS === 'ios') {
          const iosLink = `https://esimsetup.apple.com/esim_qrcode_provisioning?carddata=${activationCode}`;
          const canOpen = await Linking.canOpenURL(iosLink);
          if (canOpen) {
              await Linking.openURL(iosLink);
          } else {
             dispatch(SetToast('Cannot open eSIM settings', 'danger'));
          }
      } else if (Platform.OS === 'android') {
           await Linking.openURL('android.settings.DATA_ROAMING_SETTINGS');
      }
  } catch (error) {
      console.error(error);
       dispatch(SetToast('Failed to install eSIM', 'danger'));
  }
};

/**
 * Recharge eSIM navigation logic
 */
export const rechargeESim = (navigation: any, order: any) => {
  if (!order) return;

  const isGlobal = order.packageCategory?.toLowerCase() === 'global';
  // Handle different potential field names for country codes/names
  const countryCode = Array.isArray(order.countryCode) ? order.countryCode[0] : 
                      Array.isArray(order.countryCodes) ? order.countryCodes[0] : 
                      order.countryCode;
                      
  const countryName = Array.isArray(order.countryName) ? order.countryName[0] : 
                      Array.isArray(order.countryNames) ? order.countryNames[0] : 
                      order.countryName;

  const isRegion = (order.packageCategory?.toLowerCase() === 'regional' || order.packageCategory?.toLowerCase() === 'region');
  
  // Navigation logic for recharge
  navigation.navigate(PrivateRoutes.ESIM2.PACKAGE_SELECTOR, {
      isRecharge: true,
      transactionReferenceId: order.transactionReferenceId,
      orderId: order.orderId || order.externalTransactionId, // Important for AddOns API
      packageCode: order.packageCode, // Important for AddOns API
      isGlobal,
      countryCode: !isGlobal && !isRegion ? countryCode : undefined,
      countryName: !isGlobal && !isRegion ? countryName : undefined,
      regionCode: order.regionCode, 
      screenTitle: order.packageName
  });
};





export const checkIfESIMSupport = (): boolean => {
    if (Platform.OS === 'ios') {
        return !isIOSESIMSupported();
    }
    return false;
};

export const isIOSESIMSupported = (): boolean => {
    const model = DeviceInfo.getModel();
    const brand = DeviceInfo.getBrand();
    return UNSUPPORTED_ESIM_DEVISES[brand]?.includes(model) || false;
};