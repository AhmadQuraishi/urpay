
import * as React from 'react';
import {useCallback, useMemo, useState} from 'react';
import type {
  DigitalProductDetailsParams,
  MixedPriceType,
  ProductDetailsMapping,
  UseProductDetailsController,
  ZainVoiceType,
} from './types';

import useCartButton from 'src/v2/features/marketplace/hooks/useCartButton';
import {useRoute} from '@react-navigation/core';
import {
  DigitalProductCustomAttribute,
  MarketplaceProductType,
  ProductSourceType,
  type MarketplaceProductFullDetails,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';

import type {HeaderAction} from 'src/v2/features/marketplace/digital/components/ScreenContainer/types';
import api from 'urpay/api';
import {SetToast} from 'src/redux/redux.actions/setToast';
import {
  addOrIncrementItemQuantity,
  getCart,
  addItemToCart,
} from 'src/v2/features/marketplace/digital/util/cartUtil';
import {
  MarketPlaceErrorCode,
  CartType,
} from 'src/v2/features/marketplace/util/types';
import {
  getDigitalProductAttribute,
  getProductImageFullPath,
} from 'src/v2/features/marketplace/digital/util';
import {useNavigation} from '@react-navigation/core';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import useDefaultDeliveryAddress from 'src/v2/features/marketplace/physical/hooks/useDefaultDeliveryAddress';
import branchIo from 'urpay/utils/branchIo';
import {Util} from 'urpay/utils/index';
import {Platform} from 'react-native';
import {getDMPGiftModeProps} from 'urpay/redux/redux.selectors';

const useController = (): UseProductDetailsController => {
  const {params} = useRoute();
  const cartButton = useCartButton();
  const {
    sku: initialProductSku,
    productSourceType: initialProductSourceType,
    childSku,
  } = params ?? ({} as DigitalProductDetailsParams);
  const navigation = useNavigation();
  const lottieRef = React.useRef(null);
  const giftMode = useSelector(getDMPGiftModeProps);
  const focusedProductSku = React.useRef(initialProductSku ?? childSku);
  const {hasDefaultDeliveryAddress} = useDefaultDeliveryAddress();
  const [productDetails, setProductDetails] =
    React.useState<MarketplaceProductFullDetails | void>(undefined);

  const [productDetailsMapping, setProductDetailsMapping] =
    React.useState<ProductDetailsMapping>({});
  // const [zainProducts, setZainProducts] = useState([]);
  // const [zainCatalog, setZainCatalog] = useState([]);
  // const [zainVoicePrice, setZainVoicePrice] = useState(0);
  const [quantity, setQuantity] = React.useState<number>(1);

  const [screenTitle, setScreenTitle] = React.useState<string | null>(null);
  const [addToCartLoading, setAddToCartLoading] = useState(false);
  const [notifyMeStatus, setNotifyMeStatus] = React.useState<
    Record<string, boolean>
  >({});

  const [notifyMeLoading, setNotifyMeLoading] = React.useState<boolean>(false);
  const [price, setPrice] = useState<MixedPriceType>();
  const [zainVoice, setZainVoice] = useState<ZainVoiceType>({
    isZainVoice: false,
    isZainTopUpTab: false,
  });
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const {sku, extension_attributes} = productDetails ?? {};
  const {is_in_stock} = extension_attributes ?? {};

  const productSourceType = useMemo(() => {
    let typeId = '';
    if (productDetails?.type_id) {
      typeId = productDetails?.type_id;
    }
    if (initialProductSourceType) {
      return initialProductSourceType;
    }
    if (productDetailsMapping?.[initialProductSku ?? childSku]?.type_id) {
      typeId = productDetailsMapping[initialProductSku ?? childSku].type_id;
    }
    if (typeId) {
      return typeId === MarketplaceProductType.Virtual
        ? ProductSourceType.Digital
        : ProductSourceType.Physical;
    }
    return null;
  }, [
    productDetails?.type_id,
    initialProductSourceType,
    productDetailsMapping,
    initialProductSku,
    childSku,
  ]);
  //getTelecomProductsList

  const getProductDetails = useCallback(
    async (productSku: string) => {
      const response = await api.API_Calls.Store.getProductDetail(
        {
          sku: productSku,
        },
        {
          invalidateCache: productDetailsMapping?.[productSku] ? false : true,
        }
      ).catch((e) => e);

      const {body: product, withError, errorCode} = response ?? {};
      if (withError === true || !product) {
        dispatch(
          SetToast(
            errorCode
              ? api.getErrorMessage(errorCode)
              : t('errorCodes.somethingWrong'),
            'danger'
          )
        );
        return null;
      }

      setProductDetailsMapping((prevValue) => ({
        ...(prevValue ?? {}),
        [product.sku]: product,
      }));

      return product;
    },
    [dispatch, productDetailsMapping, t]
  );

  const updateCurrentProductDetails = useCallback(
    async (productSku: string) => {
      focusedProductSku.current = productSku;
      const product = await getProductDetails(productSku).catch((e) => e);
      if (focusedProductSku.current === productSku) {
        //in case user switch fast from product A to B then back to A, response of B will
        //be delivered after A so it will override product details = B, but user on A
        setProductDetails(product);
      }
      return product;
    },
    [setProductDetails, getProductDetails, focusedProductSku]
  );
  // React.useEffect(() => {
  //   if (zainVoice?.isZainTopUpTab && productDetails) {
  //     const productPrice = zainProducts.find(
  //       (item) => item.barcode === sku
  //     )?.priceWithVat;
  //     setZainVoicePrice(productPrice);
  //   }
  // }, [productDetails, zainProducts]);
  // find offer_ in custom_attributes.attribute_code
  const offerDetails = useMemo(() => {
    let offers: Offer = {
      images: [],
      title: '',
      description: '',
      isOffer: false,
    };
    productDetails?.custom_attributes
      ?.filter?.((attribute) => attribute.attribute_code.includes('offer_'))
      ?.map((attribute) => {
        if (Array.isArray(attribute.value)) {
          const _offer = attribute.value.find((value) => !!value.title) ?? {};
          const _isImage = String(attribute.attribute_code).includes(
            'offer_image'
          );
          const _attributeCode = attribute.attribute_code?.toString?.();
          const isVisible =
            _offer?.visible_on_storefront === '1' ? true : false;
          if (_isImage && isVisible) {
            offers = {
              ...offers,
              images: [
                ...offers.images,
                getProductImageFullPath(_offer?.label),
              ],
              isOffer: true,
            };
          } else if (_attributeCode === 'offer_label') {
            offers = {
              ...offers,
              title: _offer?.label ?? '',
              isOffer: true,
            };
          } else if (_attributeCode === 'offer_description') {
            offers = {
              ...offers,
              description: _offer?.label ?? '',
              isOffer: true,
            };
          }
          return;
        }
      });
    return offers;
  }, [productDetails]);
  const updateNotifyMeStatusForSku = React.useCallback(
    (inquiryForSku: string, status: boolean) => {
      setNotifyMeStatus((prevNotifyMeStatus) => {
        return {
          ...prevNotifyMeStatus,
          [inquiryForSku]: status,
        };
      });
    },
    []
  );

  const inquiryOutOfStockProductNotificationStatus = React.useCallback(
    async (inquiryForSku: string) => {
      try {
        if (Object.keys(notifyMeStatus).includes(inquiryForSku)) {
          setNotifyMeLoading(false);
          return;
        }
        setNotifyMeLoading(true);
        const response =
          await api.API_Calls.Store.productNotificationStatusInquiry({
            sku: inquiryForSku,
          });

        if (response?.withError && response?.errorCode) {
          dispatch(
            SetToast(
              response?.errorCode
                ? api.getErrorMessage(response?.errorCode)
                : t('errorCodes.somethingWrong'),
              'danger'
            )
          );
          return;
        }

        updateNotifyMeStatusForSku(inquiryForSku, response.body?.status === 1);
      } finally {
        setNotifyMeLoading(false);
      }
    },
    [dispatch, notifyMeStatus, updateNotifyMeStatusForSku]
  );

  const onNotifyMePressed = React.useCallback(async () => {
    try {
      if (notifyMeLoading) {
        return;
      }
      setNotifyMeLoading(true);
      const response =
        await api.API_Calls.Store.productNotifyMeForStockStatusUpdate({
          sku: sku,
        }).catch((e) => e);

      if (response?.withError && response?.errorCode) {
        dispatch(
          SetToast(
            api.getErrorMessage(MarketPlaceErrorCode.NOTIFY_ME_REQUEST_FAILED),
            'danger'
          )
        );
        return;
      }
      updateNotifyMeStatusForSku(sku, true);
    } finally {
      setNotifyMeLoading(false);
    }
  }, [notifyMeLoading, sku, updateNotifyMeStatusForSku, dispatch]);
  // const getZainData = async () => {
  //   const catalog = await api.API_Calls.SawaRecharge.getTelecomCatalogsList({
  //     providerCode: '2', // Zain Provider
  //   }).then((data) => data.body?.catalogs[0]);
  //   const products = await api.API_Calls.SawaRecharge.getTelecomProductsList({
  //     catalogId: catalog?.id,
  //   }).then((data) => data?.body?.products);
  //   setZainCatalog(catalog);
  //   setZainProducts(products);
  // };

  // React.useEffect(() => {
  //   if (
  //     zainVoice?.isZainVoice &&
  //     zainVoice?.isZainTopUpTab &&
  //     sku &&
  //     zainProducts?.length === 0
  //   ) {
  //     getZainData();
  //   }
  // }, [zainVoice, sku]);
  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    if (!initialProductSourceType) {
      getProductDetails(initialProductSku ?? childSku);
    }
  }, [dispatch, initialProductSku, childSku, initialProductSourceType]);

  React.useEffect(() => {
    setQuantity(1);
    const isProductOutOfStock = !(is_in_stock ?? true);
    if (isProductOutOfStock) {
      inquiryOutOfStockProductNotificationStatus(sku);
    }
  }, [sku, is_in_stock, inquiryOutOfStockProductNotificationStatus]);

  const endActions: HeaderAction[] = React.useMemo(
    () => [cartButton],
    [cartButton]
  );

  const onAddToCartPressed = React.useCallback(async () => {
    try {
      giftMode?.isGiftMode && setAddToCartLoading(true);
      lottieRef.current?.play?.();
      await addOrIncrementItemQuantity(sku, quantity);
      setQuantity(1);
      giftMode?.isGiftMode && setAddToCartLoading(false);
    } catch (e) {
      dispatch(SetToast(api.getErrorMessage(e.errorCode), 'danger'));
      giftMode?.isGiftMode && setAddToCartLoading(false);
    }
  }, [sku, quantity, dispatch, giftMode?.isGiftMode]);

  // const onSelectAndProceedZainVoice = useCallback(async () => {
  //   setAddToCartLoading(true);
  //   const selectedZainProduct = zainProducts?.find(
  //     (item) => item?.barcode === sku
  //   );
  //   if (!selectedZainProduct) {
  //     dispatch(SetToast(api.getErrorMessage(), 'danger'));
  //     setAddToCartLoading(false);
  //     return;
  //   }

  //   const paramsObject = {
  //     provider: {
  //       id: '2',
  //       providerNameEn: 'Zain',
  //       isActive: true,
  //     },
  //     catalog: zainCatalog,
  //     fromMarketplace: true,
  //     product: {
  //       totalAmount: selectedZainProduct?.priceWithVat,
  //       productId: selectedZainProduct?.id,
  //       productType: selectedZainProduct?.type,
  //       priceWithoutVat: selectedZainProduct?.priceWithoutVat,
  //       transactionRequestType: selectedZainProduct?.transactionRequestType,
  //       productName: languageUtil.isRTL()
  //         ? selectedZainProduct?.productNameAr
  //         : selectedZainProduct?.productNameEn,
  //     },
  //   };
  //   setAddToCartLoading(false);
  //   navigation.navigate(PrivateRoutes.TELECOM.TELECOM, {
  //     screen: PrivateRoutes.TELECOM.LOCAL.NUMBER,
  //     params: paramsObject,
  //   });
  // }, [navigation, sku, quantity, zainProducts, zainCatalog, zainVoice]);
  const onBuyNowClick = useCallback(async () => {
    try {
      setAddToCartLoading(true);
      const addItemResult = await addItemToCart({
        sku: productDetails?.sku,
        quantity: quantity,
        cartType: CartType.BuyNow,
      }).catch((e) => {
        return e;
      });
      if (addItemResult?.withError === true) {
        setAddToCartLoading(false);
        return;
      }
      const cartData = await getCart(CartType.BuyNow);

      setQuantity(1);
      if (productSourceType === ProductSourceType.Physical) {
        if (hasDefaultDeliveryAddress) {
          navigation.navigate(
            MarketPlaceRoutesList.PHYSICAL.PHYSICAL_MANAGE_DELIVERY_ADDRESSES,
            {
              products: cartData?.items,
              cartTotal: {total: 0},
              buyNow: true,
            }
          );
        } else {
          navigation.navigate(
            MarketPlaceRoutesList.PHYSICAL.PHYSICAL_ADD_DELIVERY_ADDRESS,
            {
              products: cartData?.items,
              cartTotal: {total: 0},
              buyNow: true,
            }
          );
        }
      } else {
        navigation.push(MarketPlaceRoutesList.MARKETPLACE_CHECKOUT, {
          products: cartData?.items,
          cartTotal: {total: 0},
          buyNow: true,
        });
      }

      setAddToCartLoading(false);
    } catch (e) {
      setAddToCartLoading(false);
      dispatch(SetToast(api.getErrorMessage(e.errorCode), 'danger'));
    }
  }, [
    navigation,
    productDetails?.sku,
    quantity,
    productSourceType,
    hasDefaultDeliveryAddress,
  ]);

  const addQuantity = React.useCallback(
    (valueToAdd: number) => {
      setQuantity(quantity + valueToAdd);
    },
    [quantity]
  );
  const categoryName = React.useMemo(() => {
    return (
      productDetails?.extension_attributes?.product_categories?.[0] ??
      getDigitalProductAttribute(
        productDetails ?? null,
        DigitalProductCustomAttribute.Categories,
        'label'
      ) ??
      null
    );
  }, [
    productDetails?.extension_attributes?.product_categories,
    productDetails,
  ]);
  // const { specialPrice, price, isSpecialPrice, storeFrontName } = useMemo(() => {
  //   if (productDetails) {
  //     const productDiscount = calculateDiscount(productDetails);
  //     //   const { finalPrice } = Util.Functions.calculatePrice(
  //     //     productDetails?.special_from_date,
  //     //     productDetails?.special_to_date,
  //     //     productDetails?.special_price,
  //     //     productDetails?.price,
  //     //   );
  //     const isSpecialPrice = Boolean(productDiscount?.specialPrice && productDiscount?.specialPrice !== productDiscount?.price);
  //     const storeFrontName = tryParseJsonString<ProductCustomAttributeValue>(
  //       productDetails?.vendor_country ?? '',
  //     )?.label;
  //     return {
  //       ...productDiscount,
  //       isSpecialPrice,
  //       storeFrontName
  //     };
  //   }
  //   return {
  //     price: 0,
  //     discount: undefined,
  //     discountPercentage: undefined,
  //     specialPrice: undefined,
  //     isSpecialPrice: false,
  //     storeFrontName: undefined
  //   };
  // }, [productDetails]);

  // const amounts = React.useMemo(() => {
  //   const { finalPrice } = Util.Functions.calculatePrice(
  //     productDetails?.special_from_date,
  //     productDetails?.special_to_date,
  //     productDetails?.special_price,
  //     productDetails?.price,
  //   );
  //   // const storeFrontName = tryParseJsonString<ProductCustomAttributeValue>(
  //   //   item?.vendor_country ?? '',
  //   // )?.label;

  //   // const priceToRender = getPriceToRenderOverCard(
  //   //   finalPrice ?? item?.price ?? null,
  //   // );
  //   // const isItemOutOfStock = !(item?.is_in_stock ?? true);

  //   // const isSpecialPrice = Boolean(item?.special_price && item?.special_price !== item?.price);
  //   // const data: IChoiceChipProps<AmountsPayload> & IChipProps = {
  //   //   label: String(Number(priceToRender).toFixed(2)),
  //   //   payload: { productSku: item?.sku ?? '', isItemOutOfStock, storeFrontName, isSpecialPrice },
  //   //   amountLabelProps: {
  //   //     amount: Number(priceToRender).toFixed(2),
  //   //     amountSize: 'S',
  //   //     currencySize: 'S',
  //   //     decimalSize: 'S',
  //   //   },
  //   // };
  //   // return data;
  //   return {};
  // }, [productDetails]);
  const onSharePressed = useCallback(() => {
    branchIo
      .generateBranchLink({
        canonicalIdentifier: `marketplace/product/${productDetails?.sku ?? ''}`,
        customMetadata: {
          deep_link_value: `urpay://MarketPlace/ProductDetails?initial=false&sku=${sku}&productSourceType=${productDetails?.type_id ?? ''}`,
          navigateToDeepLink: Platform.OS === 'android' ? String(true) : true,
        },
        linkProperty: {
          feature: 'share',
          channel: 'app',
        },
      })
      .then((shareLink) => {
        Util.Functions.Share(
          `${t('UrpayStore.Market.Description', 'Check out this product on UrPay Marketplace!')}\n${productDetails?.name ?? ''} - ${t('general.sar')} ${Util.Functions.MoneyFormat(price?.isSpecialPrice ? price?.specialPrice : (price?.price ?? 0)) ?? ''}!\n${shareLink}`
        );
      });
  }, [productDetails]);

  return {
    screenTitle,
    endActions,
    productDetails,
    quantity,
    addToCartLoading,
    notifyMeStatus,
    isFocusedProductInStock: is_in_stock ?? true,
    notifyMeLoading,
    productSourceType,
    productDetailsMapping,
    lottieRef,
    price,
    offerDetails,
    zainVoice,
    categoryName,
    // zainProducts,
    // zainCatalog,
    // zainVoicePrice,
    onBuyNowClick,
    onAddToCartPressed,
    addQuantity,
    t,
    onNotifyMePressed,
    updateCurrentProductDetails,
    getProductDetails,
    setScreenTitle,
    onSharePressed,
    setZainVoice,
    // onSelectAndProceedZainVoice,
    setPrice,
  };
};

export default useController;
