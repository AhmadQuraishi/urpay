import moment from 'moment';
import {Share, Platform, Linking, Alert} from 'react-native';
import {Offer} from '../types';
import Geolocation from 'react-native-geolocation-service';
import {PERMISSIONS, request} from 'react-native-permissions';
import {LOCATION_TIMEOUT} from './constants';
import {Util} from 'urpay/utils';
import BranchIO from 'src/util/branchIo';
import {dateFormatter} from 'src/util/dateUtil';

/**
 * Calculate the count of offers for each category
 * @param offers - Array of all offers
 * @param categories - Array of categories to count
 * @returns Updated categories array with counts (including "Other" for unmatched)
 */
export const addCountsToCategories = (offers: any[], categories: any[]): any[] => {
  // First calculate counts
  const counts: Record<string, number> = {};
  const categoryKeys = new Set(
    categories.map(cat => cat.value.trim().toLowerCase())
  );
  
  let unmatchedCount = 0;
  
  offers.forEach((offer) => {
    const categoryValue = offer.offerCategoryValue;
    if (categoryValue) {
      // Normalize: trim spaces and lowercase for consistent matching
      const normalizedKey = categoryValue.trim().toLowerCase();
      
      // Check if this category exists in our configured categories
      if (categoryKeys.has(normalizedKey)) {
        counts[normalizedKey] = (counts[normalizedKey] || 0) + 1;
      } else {
        // Count offers that don't match any configured category
        unmatchedCount++;
      }
    }
  });
  
  // Add counts to categories
  const categoriesWithCounts = categories.map((category) => {
    const normalizedValue = category.value.trim().toLowerCase();
    const count = counts[normalizedValue] || 0;
    
    return {
      ...category,
      count,
    };
  });
  
  // Add "Other" category with unmatched count if there are any
  if (unmatchedCount > 0) {
    const otherCategory = categoriesWithCounts.find(
      cat => cat.value.toLowerCase() === 'other'
    );
    
    if (otherCategory) {
      // Update existing "Other" category count
      otherCategory.count = (otherCategory.count || 0) + unmatchedCount;
    }
  }
  
  return categoriesWithCounts;
};

export const shareOffer = async (offer: Offer, t: any) => {
  const merchantName = offer.merchantName;
  const offerDescription = offer.shortDescription || offer.description || offer.offerTitle;
  
  // Determine availability
  const hasLocation = Boolean(offer.location?.lat && offer.location?.long);
  const hasWebsite = Boolean(offer.website && offer.website.trim().length > 0);
  
  let availability = '';
  if (hasLocation && hasWebsite) {
    availability = t('offers.share.availableOnlineAndInStore') || 'Available Online & In-Store';
  } else if (hasWebsite) {
    availability = t('offers.share.availableOnline') || 'Available Online';
  } else if (hasLocation) {
    availability = t('offers.share.availableInStore') || 'Available In-Store';
  }
  
  // Format expiry date
  const validUntil = dateFormatter(offer.to);
  
  // Build the share message
  let message = `🎉 ${merchantName}\n\n`;
  
  if (availability) {
    message += `${availability}\n`;
  }
  
  message += `${t('offers.validTo') || 'Valid Until'}: ${validUntil}\n\n`;
  message += `${offerDescription}\n\n`;
  message += t('offers.share.callToAction') || 'Grab the deal through the urpay app!';
  
  // Generate deep link and append to message
  try {
    const branchLink = await BranchIO.generateBranchLink({
      canonicalIdentifier: `offer/${offer.id}`,
      title: `${offerDescription} - ${merchantName}`,
      contentDescription: offerDescription,
      customMetadata: {
        offerId: offer.id,
        $deeplink_path: `urpay://w/offers/${offer.id}`,
        // iOS: Open offer in app if installed, else redirect to App Store
        $ios_url: `https://apps.apple.com/us/app/urpay/id1585778338`,
        // Android: Open offer in app if installed, else redirect to Play Store  
        $android_url: `https://play.google.com/store/apps/details?id=com.urpay.consumer`,
      },
      linkProperty: {
        feature: 'offer_share',
        channel: 'user_share',
      },
    });
    
    if (branchLink) {
      message += `\n\n${branchLink}`;
    }
  } catch (branchError) {
    console.error('Error generating Branch link:', branchError);
    // Continue without deep link if it fails
  }

  try {
    await Share.share({
      message,
      title: `${offerDescription} - ${merchantName}`,
    });
  } catch (error) {
    console.error('Error sharing offer:', error);
    const errorTitle = t('Error.Title') || 'Error';
    const errorMessage = t('offers.share.error') || 'Failed to share offer. Please try again.';
    Alert.alert(errorTitle, errorMessage);
  }
};

export const openMaps = (lat: number, long: number) => {
  const url = Platform.select({
    ios: `comgooglemaps://?daddr=${lat},${long}&directionsmode=driving`,
    android: `google.navigation:q=${lat},${long}`,
  });

  if (url) {
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        return Linking.openURL(url);
      } else {
        // Fallback: Google Maps web
        const browser_url = `https://www.google.de/maps/dir/?api=1&destination=${lat},${long}`;
        Linking.openURL(browser_url).catch((e) => {
          console.error('Failed to open Google Maps web:', e);
          // Final fallback: Apple Maps (iOS only)
          if (Platform.OS === 'ios') {
            const appleMapsUrl = `http://maps.apple.com/?daddr=${lat},${long}`;
            Linking.openURL(appleMapsUrl).catch((appleError) => {
              console.error('Failed to open Apple Maps:', appleError);
            });
          }
        });
      }
    }).catch((e) => {
      console.error('Error checking maps URL support:', e);
    });
  }
};

export const openWebsite = (url: string) => {
  Linking.canOpenURL(url).then((supported) => {
    if (supported) {
      Linking.openURL(url).catch((e) => {
        console.error('Failed to open URL:', e);
      });
    }
  }).catch((e) => {
    console.error('Error checking URL support:', e);
  });
};

export const requestLocationPermission = async (): Promise<boolean> => {
  try {
    if (Platform.OS === 'ios') {
      const response = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
      return response === 'granted';
    } else {
      const response = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
      return response === 'granted';
    }
  } catch (error) {
    console.error('Location permission error:', error);
    return false;
  }
};

export const getCurrentLocation = (): Promise<{
  latitude: number;
  longitude: number;
} | null> => {
  return new Promise((resolve) => {
    Geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        console.error('Get location error:', error);
        resolve(null);
      },
      {enableHighAccuracy: true, timeout: LOCATION_TIMEOUT}
    );
  });
};

export const sortOffersByDate = (offers: Offer[]): Offer[] => {
  return offers.sort((a, b) => {
    return new Date(a.to).getTime() - new Date(b.to).getTime();
  });
};

export const filterOffersByType = (
  offers: Offer[],
  filterType: string
): Offer[] => {
  // Map filter values to API values
  const typeMapping: {[key: string]: string[]} = {
    'online': ['online', 'ecom'],
    'instore': ['instore', 'physical'],
    'subscription': ['subscription'],
    'percentageDiscount': ['percentageDiscount'],
  };
  
  const acceptedTypes = typeMapping[filterType] || [filterType];
  
  return offers.filter((item) => 
    acceptedTypes.includes(item.offerType || '')
  );
};

export const filterOffersByCategory = (
  offers: Offer[],
  category: string
): Offer[] => {
  const categoryKey = category.toLowerCase();
  return offers.filter(
    (item) =>
      item.offerCategoryValue?.toLowerCase() === categoryKey
  );
};

/**
 * Extracts promo code from howToRedeem text using Firebase Remote Config regex patterns
 * Handles patterns like:
 * - "promo code (UP20)"
 * - "promo code "urpay20""
 * - "promo code \"urpay\""
 * - "code: urpay10"
 * - "كود الخصم UP20"
 */
export const extractPromoCode = (howToRedeem?: string): string | null => {
  if (!howToRedeem) return null;

  try {
    // Get regex patterns from Firebase Remote Config
    const regexConfig = Util.RemoteConfig.getRegexConfig();
    
    // Define fallback patterns in case remote config is unavailable
    const fallbackPatterns = [
      // Match: using the promo code "urpay" (most specific first)
      {pattern: 'using\\s+the\\s+promo\\s+code\\s+[\\"\u201C\u201D]+([A-Za-z0-9]+)[\\"\u201C\u201D]+', flags: 'i'},
      // Match: using promo code ARG15 (without "the")
      {pattern: 'using\\s+promo\\s+code\\s+[\\"\u201C\u201D]*([A-Za-z0-9]+)[\\"\u201C\u201D]*', flags: 'i'},
      // Match: use the promo code "ARG15"
      {pattern: 'use\\s+the\\s+promo\\s+code\\s+[\\"\u201C\u201D]+([A-Za-z0-9]+)[\\"\u201C\u201D]+', flags: 'i'},
      // Match: promo code "urpay" or promo code (UP20) or promo code "urpay20"
      {pattern: 'promo\\s+code[\\s:]*[\\(\\"\u201C\u201D]*\\s*([A-Za-z0-9]+)\\s*[\\)\\"\u201C\u201D]*', flags: 'i'},
      // Match: code: urpay10 or code ARB or code "BF50"
      {pattern: 'code[\\s:]+[\\"\u201C\u201D]*([A-Za-z0-9]+)[\\"\u201C\u201D]*', flags: 'i'},
      // Match: كود الخصم UP20 (Arabic)
      {pattern: 'كود\\s*(?:ال)?خصم[\\s:]*([A-Za-z0-9]+)', flags: ''},
    ];
    
    // Get patterns from remote config (it's an array like ["/pattern/flags", ...])
    let patterns = fallbackPatterns;
    
    if (regexConfig?.offersPromoCode && Array.isArray(regexConfig.offersPromoCode)) {
      // Parse regex patterns from remote config format: "/pattern/flags"
      patterns = regexConfig.offersPromoCode.map((regexStr: string) => {
        // Extract pattern and flags from format: /pattern/flags
        const match = regexStr.match(/^\/(.+)\/([gimuy]*)$/);
        if (match) {
          return {pattern: match[1], flags: match[2]};
        }
        // If not in /pattern/flags format, use as-is
        return {pattern: regexStr, flags: 'i'};
      });
    }
    
    // Try each pattern
    for (const {pattern: patternStr, flags} of patterns) {
      if (!patternStr) continue;
      
      try {
        const regex = new RegExp(patternStr, flags);
        const match = howToRedeem.match(regex);
        if (match && match[1]) {
          return match[1];
        }
      } catch (regexError) {
        console.error('Invalid regex pattern:', patternStr, regexError);
        // Continue to next pattern
      }
    }
  } catch (error) {
    console.error('Error extracting promo code:', error);
  }
  
  return null;
};

