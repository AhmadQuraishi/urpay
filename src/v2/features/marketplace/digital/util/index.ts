import moment from 'moment';
import type {
  DMPWishlistItem,
  MarketplaceProduct,
  ProductMediaGalleryEntry,
  RAW_MarketplaceProduct,
  DigitalProductPlaceholder,
  DMPOrderHistoryProduct,
  DMPLandscapeProductType,
  DigitalStoreFront,
  SearchItem,
} from 'src/v2/features/marketplace/api/marketplace.types';
import Geocoder from 'react-native-geocoding';

import { DigitalProductCustomAttribute } from 'src/v2/features/marketplace/api/marketplace.types';

import type { ProductCardInfo } from 'src/v2/features/marketplace/components/ProductCard/types';

import Env from 'urpay/env';
import { Util } from 'src/util';

import i18n from 'src/i18next/i18n';
import {
  MediaGalleryEntryRole,
  MarketplaceProductType,
} from 'src/v2/features/marketplace/api/marketplace.types';
import type {
  DigitalCartProduct,
  ProductCustomAttributeValue,
} from 'src/v2/features/marketplace/api/marketplace.types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MarketplaceListingTemplate } from './types';
import { CommonActions, type NavigationProp } from '@react-navigation/core';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import AppContext from 'urpay/utils/AppContext';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { Dimensions, I18nManager } from 'react-native';
import { marketplaceNavigate } from 'src/v2/features/marketplace/util';

export const getProductImageFullPath = (imagePathName: string): string => {
  return imagePathName
    ? `${Env.BASE_URL_DMP}/media/catalog/product${imagePathName}`
    : '';
};

export const getImageFullPath = (imagePathName: string): string => {
  return `${Env.BASE_URL_DMP}${
    imagePathName.startsWith('/') ? '' : '/'
  }${imagePathName}`;
};

export const trimTextToLength = (text: string, length: number = 21): string => {
  return text?.length >= length ? `${text?.substring(0, length)}..` : text;
};

export const digitalOrderHistoryToCardInfo = (
  item: DMPOrderHistoryProduct | DigitalProductPlaceholder
): ProductCardInfo => {
  if (!item || item?.placeholder) {
    return {
      isSkeltonPlaceholder: true,
    };
  }

  const {
    name,
    price,
    media_gallery_entries,
    categories,
    cashback_value,
    cashback_type,
    discount_rate,
  } = item;
  const imageUrl = getProductImageFullPath(
    getProductMediaGalleryEntry(
      media_gallery_entries,
      MediaGalleryEntryRole.Auxiliary
    )?.file ?? ''
  );

  const categoryName = categories?.[0]?.name;
  return {
    sku: item?.sku,
    imageUrl,
    name: name ?? '',
    category: categoryName,
    price: price?.toString() ?? '',
    isSkeltonPlaceholder: false,
    storeFrontName: item?.vendor_country?.label,
    cashback_value,
    cashback_type,
    discount_rate,
    inStock: item.is_in_stock ?? true,
  };
};

export const digitalSearchItemToCardInfo = (
  item: SearchItem | DigitalProductPlaceholder
): any => {
  if (item?.placeholder) {
    return {
      isSkeltonPlaceholder: true,
    };
  }

  const imageUrl = getProductImageFullPath(
    getProductMediaGalleryEntry(
      item?.media_gallery_entries,
      item?.type_id === MarketplaceProductType.Configurable
        ? MediaGalleryEntryRole.GalleryImage
        : MediaGalleryEntryRole.Auxiliary
    )?.file ?? ''
  );
  const categoryName = item?.categories?.[0]?.name;

  const { finalPrice } = Util.Functions.calculatePrice(
    item?.special_from_date,
    item?.special_to_date,
    item?.special_price,
    item?.price
  );

  const vendorCountry = tryParseJsonString<ProductCustomAttributeValue>(
    item?.vendor_country ?? ''
  );

  const sku =
    item?.type_id === MarketplaceProductType.Configurable
      ? item?.child_sku
      : item?.sku;

  return {
    ...item,
    special_price: finalPrice,
    category: categoryName,
    isSkeltonPlaceholder: false,
    imageUrl,
    storeFrontName: vendorCountry?.label,
    inStock: item?.is_in_stock ?? true,
    sku,
  };
};
export const formatToISODate = (dateString) => {
  const date = new Date(dateString);
  return isNaN(date.getTime())
    ? dateString
    : date.toISOString().replace(/\.\d{3}Z$/, '');
};

export const digitalWishlistItemToCardInfo = (
  item: DMPWishlistItem | DigitalProductPlaceholder
): ProductCardInfo => {
  if (item?.placeholder) {
    return {
      isSkeltonPlaceholder: true,
    };
  }
  const imageUrl = getProductImageFullPath(
    getProductMediaGalleryEntry(
      item?.media_gallery_entries,
      MediaGalleryEntryRole.Auxiliary
    )?.file ?? ''
  );

  const categoryName = item?.categories?.[0]?.name ?? null;

  const { finalPrice } = Util.Functions.calculatePrice(
    item?.special_from_date,
    item?.special_to_date,
    item?.special_price,
    item?.price
  );

  return {
    ...item,
    category: categoryName,
    isSkeltonPlaceholder: false,
    imageUrl,
    storeFrontName: item?.vendor_country?.label,
    special_price: finalPrice,
    inStock: item?.is_in_stock ?? true,
  };
};

export const getProductMediaGalleryEntry = (
  itemMediaGallery: ProductMediaGalleryEntry[] | null | void,
  imageType: MediaGalleryEntryRole
): void | ProductMediaGalleryEntry => {
  const galleryEntry = itemMediaGallery?.find((itemGallery) =>
    itemGallery?.types?.includes?.(imageType)
  );
  return galleryEntry;
};

export const getDigitalProductAttribute = (
  product: MarketplaceProduct | RAW_MarketplaceProduct | SearchItem | null,
  attributeKey: DigitalProductCustomAttribute,
  key: 'code' | 'title' | 'label' | 'all' = 'code'
) => {
  if (!product) {
    return null;
  }
  const attribute = (
    product?.customAttributes ?? product?.custom_attributes
  )?.find((attr) => attr.attribute_code === attributeKey)?.value;
  return Array.isArray(attribute)
    ? attribute?.[0]?.[key] ?? attribute?.[0]
    : attribute;
};

export const calculateDiscount = (
  product
): {
  product: MarketplaceProduct | RAW_MarketplaceProduct;
} => {
  const specialFromDate = getDigitalProductAttribute(
    product,
    DigitalProductCustomAttribute.SpecialFromDate
  );

  const specialToDate = getDigitalProductAttribute(
    product,
    DigitalProductCustomAttribute.SpecialToDate
  );

  const specialPrice = parseFloat(
    getDigitalProductAttribute(
      product,
      DigitalProductCustomAttribute.SpecialPrice
    ) ?? '0'
  );

  const price = product?.price;
  const { finalPrice } = Util.Functions.calculatePrice(
    specialFromDate,
    specialToDate,
    specialPrice,
    price
  );
  const discount = price - finalPrice;
  if (finalPrice) {
    return {
      price,
      specialPrice: finalPrice,
      discount,
      discountPercentage: Math.round((discount / price) * 100),
    };
  }
  return {
    price,
    specialPrice: undefined,
    discount: undefined,
    discountPercentage: undefined,
  };
};

export const getProductImageFromMedia = ({
  media_gallery_entries,
}: {
  media_gallery_entries: ProductMediaGalleryEntry[];
}): string => {
  const imagePath =
    media_gallery_entries.find((entry) =>
      entry.types.some((type) =>
        Util.Constants.IMAGE_MEDIA_TYPES.GENERAL.includes(type)
      )
    )?.file ?? '';
  return getProductImageFullPath(imagePath);
};

export const productToWishlistItem = (
  wishlistItemId: number,
  item: MarketplaceProduct | RAW_MarketplaceProduct
): DMPWishlistItem => {
  const { name, price, sku, media_gallery_entries, extension_attributes } =
    item ?? {};
  const { website_ids, category_links, ...rest } = Array.isArray(
    extension_attributes
  )
    ? extension_attributes?.[0] ?? {}
    : extension_attributes ?? {};
  const image = getDigitalProductAttribute(
    item,
    DigitalProductCustomAttribute.Image
  );
  const specialPrice = getDigitalProductAttribute(
    item,
    DigitalProductCustomAttribute.SpecialPrice
  );
  const specialFromDate = getDigitalProductAttribute(
    item,
    DigitalProductCustomAttribute.SpecialFromDate
  );
  const specialToDate = getDigitalProductAttribute(
    item,
    DigitalProductCustomAttribute.SpecialToDate
  );

  const category = getDigitalProductAttribute(
    item,
    DigitalProductCustomAttribute.Categories
  );

  const vendor_country = getDigitalProductAttribute(
    item,
    DigitalProductCustomAttribute.VendorCountry,
    'all'
  );

  const wishlistItem: DMPWishlistItem = {
    ...item,
    item_id: wishlistItemId,
    name: name ?? '',
    price: price?.toString?.() ?? '',
    special_price: specialPrice ?? null,
    merchant_name: null,
    merchant_id: null,
    sku: sku ?? '',
    image: image ?? '',
    option_data: null,
    special_from_date: specialFromDate ?? null,
    special_to_date: specialToDate ?? null,
    categories: category ? [{ id: 0, name: category }] : null,
    media_gallery_entries: media_gallery_entries ?? [],
    vendor_country: vendor_country as any,
  };
  return wishlistItem;
};

export const formateDate = (date: string, format: string = 'promo'): string => {
  switch (format) {
    case 'promo':
    case 'order':
      return i18n.language === 'ar'
        ? moment(date, 'YYYY-MM-DD').format('YYYY.MM.DD')
        : moment(date, 'YYYY-MM-DD').format('DD.MM.YYYY');
    default:
      return i18n.language === 'ar'
        ? moment(date, 'YYYY-MM-DD').format('YYYY.MM.DD')
        : moment(date, 'YYYY-MM-DD').format('DD.MM.YYYY');
  }
};

export const getFormattedAddress = async (lat, lng) => {
  try {
    Geocoder.init(Env.USER_LOCATION, { language: i18n.language });
    const response = await Geocoder.from(lat, lng);
    const addressComponents = response.results[0]?.address_components || [];

    const addressParts = [
      addressComponents.find((c) => c.types.includes('street_number'))
        ?.long_name,
      addressComponents.find((c) => c.types.includes('route'))?.long_name,
      addressComponents.find((c) => c.types.includes('locality'))?.long_name,
      addressComponents.find((c) =>
        c.types.includes('administrative_area_level_1')
      )?.long_name,
    ].filter(Boolean);

    return {
      address: addressParts.join(I18nManager.isRTL ? '، ' : ', '),
    };
  } catch (error) {
    console.error('Geocoding error:', error);
    return {
      address: '',
    };
  }
};

export const getUserAddress = async (lat, lng) => {
  const { address } = await getFormattedAddress(lat, lng);
  return address;
};

export const canReorderOldOrder = (oldOrder: any): boolean => {
  return ['canceled', 'complete', 'refunded'].includes(oldOrder.status);
};

export const getImagePathForType = (
  mediaGalleryEntries: ProductMediaGalleryEntry[],
  imageType: MediaGalleryEntryRole
): string => {
  const imagePath =
    mediaGalleryEntries?.find((entry) =>
      entry.types.some((type) => type === imageType)
    )?.file ?? '';
  return imagePath;
};

const tryParse = (value: string | void) => {
  try {
    const parsedValue = parseFloat(value);
    return parsedValue;
  } catch {
    return null;
  }
};
export const checkPricesAreEqual = (
  price: string | void,
  secondPrice: string | void
): any => tryParse(price)?.toFixed(2) === tryParse(secondPrice)?.toFixed(2);

export const digitalCartProductToLandscapeProductType = (
  product: DigitalCartProduct
): DMPLandscapeProductType => {
  const { item_id, qty, name, price, extension_attributes, sku } =
    product ?? {};
  const {
    original_price = null,
    media_gallery_entries = [],
    categories,
    product_name,
  } = extension_attributes ?? {};
  const imagePathName = getImagePathForType(
    media_gallery_entries,
    MediaGalleryEntryRole.Thumbnail
  );

  const image_url = getProductImageFullPath(imagePathName);
  const categoryName = categories?.[0]?.name ?? '';
  return {
    id: item_id,
    sku,
    qty,
    name: product_name ?? name,
    price,
    original_price: original_price,
    image_url,
    category: categoryName,
  };
};

export const initialPlaceHolders = [
  { placeholder: true },
  { placeholder: true },
  { placeholder: true },
  { placeholder: true },
  { placeholder: true },
  { placeholder: true },
];

export const isAlphanumericWithArabic = (text: string): boolean => {
  // English letters, numbers, spaces, and Arabic characters
  const alphanumericWithArabicRegex = /^[a-zA-Z0-9 \u0600-\u06FF,\.]*$/;
  return alphanumericWithArabicRegex.test(text);
};

export const RECEIVED_GIFT_CARD_HEIGHT = 294;
export const GIFT_CARD_HEIGHT = 352;
export const GIFT_CARD_WIDTH = 253;

export const Gift_CARD_GAP = 24;

export const isRejected = (input): boolean => input?.status === 'rejected';

export const isFulfilled = (input): boolean => input?.status === 'fulfilled';
export const CART_ASYNC_STORAGE_KEY = {
  REORDER_INSUFFICIENT_ITEMS: 'dmp_reorder_insufficient_items',
  REORDER_UNAVAILABLE_ITEMS: 'dmp_reorder_unavailable_items',
};

export const getUnavailableAndInsufficientItemsFromStorage = async (): Promise<{
  insufficientItems: null | Array<any>;
  unavailableItems: null | Array<any>;
}> => {
  const unavailableItemsFromMmkv =
    AppContext.get(CART_ASYNC_STORAGE_KEY.REORDER_UNAVAILABLE_ITEMS, true) ??
    [];
  const insufficientItemsFromMmkv =
    AppContext.get(CART_ASYNC_STORAGE_KEY.REORDER_INSUFFICIENT_ITEMS, true) ??
    [];

  let [unavailableItemsFromStorage, insufficientItemsStorage] =
    await Promise.all([
      AsyncStorage.getItem('reorder_unavailable_items'),
      AsyncStorage.getItem('reorder_insufficient_items'),
    ]);

  const unavailableItemsFromAsyncStorage = tryParseJsonString<any[]>(
    unavailableItemsFromStorage
  );
  if (
    Array.isArray(unavailableItemsFromAsyncStorage) &&
    unavailableItemsFromAsyncStorage.length > 0
  ) {
    AppContext.put(
      CART_ASYNC_STORAGE_KEY.REORDER_UNAVAILABLE_ITEMS,
      JSON.stringify(unavailableItemsFromAsyncStorage),
      true
    );
    await AsyncStorage.removeItem('reorder_unavailable_items');
  }
  const insufficientItemsFromAsyncStorage = tryParseJsonString<any[]>(
    insufficientItemsStorage
  );
  if (
    Array.isArray(insufficientItemsFromAsyncStorage) &&
    insufficientItemsFromAsyncStorage.length > 0
  ) {
    AppContext.put(
      CART_ASYNC_STORAGE_KEY.REORDER_INSUFFICIENT_ITEMS,
      JSON.stringify(insufficientItemsFromAsyncStorage),
      true
    );
    await AsyncStorage.removeItem('reorder_insufficient_items');
  }

  return {
    unavailableItems: [
      ...(unavailableItemsFromAsyncStorage ?? []),
      ...unavailableItemsFromMmkv,
    ],
    insufficientItems: [
      ...(insufficientItemsFromAsyncStorage ?? []),
      ...insufficientItemsFromMmkv,
    ],
  };
};

const sortStoreFrontProductsOnPrice = (storeFronts: DigitalStoreFront[]) => {
  const sortedFronts = storeFronts.map((storeFront) => {
    if (
      storeFront &&
      Array.isArray(storeFront.products) &&
      storeFront.products?.length > 0
    ) {
      storeFront.products.sort((a, b) => (a?.price ?? 0) - (b?.price ?? 0));
    }
    return storeFront;
  });

  return sortedFronts;
};

export const navigateToProductListing = (
  navigation: NavigationProp<any>,
  template: MarketplaceListingTemplate,
  payload?: Record<string, any>,
  usePush: boolean = false
) => {
  const getNavigationParams = () => {
    switch (template) {
      case MarketplaceListingTemplate.YOU_MAY_ALSO_LIKE:
        return {
          ...(payload ?? {}),
          screenTitle: i18n.t('DigitalPro.Like.Header'),
          productType: payload?.productType || [
            MarketplaceProductType.Virtual,
            MarketplaceProductType.Simple,
          ],
          bestSellerRankFrom: '1',
          sourceScreen: MarketplaceListingTemplate.YOU_MAY_ALSO_LIKE,
          maxItemCount: 20,
        };
      case MarketplaceListingTemplate.TOP_SELLING:
        return {
          ...(payload ?? {}),
          screenTitle: i18n.t('DigitalPro.Top.Header'),
          productType: payload?.productType || [
            MarketplaceProductType.Virtual,
            MarketplaceProductType.Simple,
          ],
          bestSellerRankFrom: '1',
          sourceScreen: MarketplaceListingTemplate.TOP_SELLING,
          maxItemCount: 20,
        };
      case MarketplaceListingTemplate.CATEGORY_SEARCH:
        return {
          ...(payload ?? {}),
          screenTitle:
            payload?.screenTitle ?? i18n.t('DigitalPro.AllCard.Header'),
          productType:
            payload?.productType ?? MarketplaceProductType.Configurable,
          sourceScreen:
            payload?.sourceScreen ?? MarketplaceListingTemplate.CATEGORY_SEARCH,
        };
      case MarketplaceListingTemplate.SEARCH:
        return {
          ...(payload ?? {}),
          screenTitle: payload?.screenTitle,
          productType: MarketplaceProductType.Configurable,
          sourceScreen: MarketplaceListingTemplate.SEARCH,
        };
    }
  };

  const getNavigationScreenName = () => {
    switch (template) {
      case MarketplaceListingTemplate.TOP_SELLING:
      case MarketplaceListingTemplate.YOU_MAY_ALSO_LIKE:
        return MarketPlaceRoutesList.PROMOTIONAL_PRODUCT_SEARCH;
      case MarketplaceListingTemplate.SEARCH:
        return MarketPlaceRoutesList.SEARCH;
      case MarketplaceListingTemplate.CATEGORY_SEARCH:
      default:
        return MarketPlaceRoutesList.CATEGORY_SEARCH;
    }
  };

  const navigationParams = getNavigationParams();
  const screenName = getNavigationScreenName();
  if (usePush) {
    navigation.push(screenName, navigationParams);
  } else {
    marketplaceNavigate(screenName, navigationParams);
  }
};
//GiftDashboard
export const navigateToDMPLanding = (
  navigationParam?: NavigationProp<any>,
  params?: Record<string, any>
) => {
  const navigation = navigationParam ?? AppContext.getNavigationRef();
  if (params?.isGift) {
    navigation?.dispatch(
      CommonActions.reset({
        index: 0, // The index of the active route in the new routes array
        routes: [
          {
            name: PrivateRoutes.SENDGIFT.SEND_GIFT, // The name of the new stack navigator
            state: {
              routes: [
                { name: PrivateRoutes.SENDGIFT.GIFT_DASHBOARD }, // The initial screen of the new stack
                // Add more routes here if you want to pre-populate the new stack
              ],
            },
          },
        ],
      })
    );
  } else {
    navigation?.navigate?.(PrivateRoutes.DASHBOARD.DASHBOARD, {
      screen: PrivateRoutes.MAIN_TABS.MARKET_PLACE,
    });
  }
};

export const placeStoreFrontTopPriceProductAtFirst = (
  storeFronts: DigitalStoreFront[]
): DigitalStoreFront[] => {
  const sortedFronts = sortStoreFrontProductsOnPrice(storeFronts);

  const topPriceProductAdFront = sortedFronts.map((storeFront) => {
    if (
      storeFront &&
      Array.isArray(storeFront.products) &&
      storeFront.products.length > 0
    ) {
      storeFront.products.sort((a, b) => (a?.price ?? 0) - (b?.price ?? 0));
      const topPricedProduct =
        storeFront.products?.[(storeFront?.products?.length ?? 1) - 1];
      storeFront.products = [
        topPricedProduct,
        ...(storeFront.products?.slice?.(0, storeFront.products?.length - 1) ??
          []),
      ].map((item, index) => ({
        ...item,
        index,
      }));
    }
    return storeFront;
  });

  return topPriceProductAdFront;
};

export const getPriceToRenderOverCard = (
  price: string | number | null | void
): string | null => {
  const priceToRender = tryParseFloat(price ?? '');
  if (priceToRender || priceToRender === 0) {
    return priceToRender?.toFixed?.(priceToRender % 1 === 0 ? 0 : 2);
  }
  return null;
};
export const tryParseFloat = (
  value: string | number | void
): number | null | void => {
  try {
    if (!value) {
      return value as any;
    }
    const parsedValue = parseFloat(value);
    return parsedValue;
  } catch {
    return null;
  }
};
export const { width, height } = Dimensions.get('window');
export const { width: screenWidth, height: screenHeight } =
  Dimensions.get('screen');

export const guidelineBaseWidth = 375; // the width should be equal to the device located in design system
export const guidelineBaseHeight = 812; // the height should be equal to the device located in design system

const widthRatio = width / guidelineBaseWidth;
export const heightRatio = height / guidelineBaseHeight;

export type SizeType = number;

export const scale = (size: SizeType) => widthRatio * size;
export const verticalScale = (size: SizeType) => heightRatio * size;

const defaultModerateFactor = width > guidelineBaseWidth ? 0.5 : 1.25;

export const moderateScale = (size: SizeType, factor = defaultModerateFactor) =>
  size + (scale(size) - size) * factor;

export const tryParseJsonString = <T>(jsonString: string | null): T | null => {
  try {
    if (!jsonString) {
      return null;
    }
    const obj: T = JSON.parse(jsonString);
    return obj;
  } catch (e) {
    return null;
  }
};
