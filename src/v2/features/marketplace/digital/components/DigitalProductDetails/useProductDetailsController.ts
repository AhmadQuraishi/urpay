import * as React from 'react';
import { DigitalProductDetailsProps } from './types';
import type { AmountItem } from 'src/v2/features/marketplace/digital/components/AmountChip/types';

import {
  DigitalStoreFront,
  MarketplaceProductFullDetails,
} from 'src/v2/features/marketplace/api/marketplace.types';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import {
  getDigitalProductAttribute,
  getImageFullPath,
  getPriceToRenderOverCard,
  getProductImageFullPath,
  getProductMediaGalleryEntry,
} from 'src/v2/features/marketplace/digital/util';
import {
  DigitalProductCustomAttribute,
  MarketplaceProductType,
  MediaGalleryEntryRole,
} from 'src/v2/features/marketplace/api/marketplace.types';
import api from 'urpay/api';
import { SetToast } from 'src/redux/redux.actions/setToast';
import { IChoiceChipProps } from 'src/v2/components/organisms/choiceBar';
import { Util } from 'src/util';
import { useState } from 'react';
const useProductDetailsController = ({
  updateQuantity,
  updateCurrentProductDetails,
  productDetails,
  setScreenTitle,
  getProductDetails,
  setZainVoice,
  zainVoice,
  setPrice,
  sku: initialProductSku,
  childSku,
}: Omit<DigitalProductDetailsProps, 'onSharePressed'>) => {
  const [storeFronts, setStoreFronts] = React.useState<
    IChoiceChipProps<string>[] | void
  >(undefined);

  const [selectedStoreFrontCode, setSelectedStoreFrontCode] = React.useState<
    string | void
  >(undefined);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [zainProducts, setZainProducts] = useState([]);
  const [, setZainCatalog] = useState([]);
  const [zainVoicePrice, setZainVoicePrice] = useState(0);
  const { sku } = productDetails ?? {};
  const focusedProductSku = React.useRef(null);

  const storeFrontProducts = React.useMemo(() => {
    if (!Array.isArray(storeFronts) || !selectedStoreFrontCode) {
      return [];
    }
    const _selectedStoreFrontProducts = storeFronts.find(
      (storeFront) => storeFront?.payload === selectedStoreFrontCode
    );
    if (!Array.isArray(_selectedStoreFrontProducts?.products)) {
      return [];
    }
    setZainVoice((prev) => {
      return {
        ...prev,
        isZainTopUpTab:
          prev?.isZainVoice === true &&
          _selectedStoreFrontProducts?.payload === '5441',
      };
    });

    return _selectedStoreFrontProducts?.products;
  }, [selectedStoreFrontCode, storeFronts]);

  const getZainData = async () => {
    const catalog = await api.API_Calls.SawaRechargeV2.getTelecomCatalogsList({
      providerCode: '2', // Zain Provider
    }).then((data) => data.body?.catalogs[0]);
    const products = await api.API_Calls.SawaRechargeV2.getTelecomProductsList({
      catalogId: catalog?.id,
    }).then((data) => data?.body?.products);
    setZainCatalog(catalog);
    setZainProducts(products);
    setPrice((prev) => ({
      ...prev,
      digital: {
        ...prev.digital,
        zainCatalog: catalog,
        zainProducts: products,
      },
    }));
  };

  React.useEffect(() => {
    if (zainVoice?.isZainTopUpTab && productDetails) {
      const productPrice = zainProducts.find(
        (item) => item?.barcode === sku
      )?.priceWithVat;
      setZainVoicePrice(productPrice);
    }
  }, [productDetails, zainProducts]);

  React.useEffect(() => {
    if (
      zainVoice?.isZainVoice &&
      zainVoice?.isZainTopUpTab &&
      sku &&
      zainProducts?.length === 0
    ) {
      getZainData();
    }
  }, [zainVoice, sku]);

  React.useEffect(() => {
    const isItemOutOfStock = !(
      productDetails?.extension_attributes?.is_in_stock ?? true
    );

    const isSpecialPrice = Boolean(
      productDetails?.specialPrice &&
        productDetails?.specialPrice !== productDetails?.price
    );
    if (zainVoice?.isZainVoice && zainVoice?.isZainTopUpTab) {
      setPrice({
        digital: {
          price: zainVoicePrice,
          isSpecialPrice: false,
          originalPrice: zainVoicePrice,
          specialPrice: zainVoicePrice,
          isItemOutOfStock: false,
        },
      });
      return;
    }
    setPrice({
      digital: {
        price: isSpecialPrice
          ? productDetails?.specialPrice ?? 0
          : productDetails?.price ?? 0,
        isSpecialPrice,
        originalPrice: productDetails?.price ?? 0,
        specialPrice: productDetails?.specialPrice ?? 0,
        isItemOutOfStock,
      },
    });
  }, [productDetails, setPrice, zainVoice, zainVoicePrice]);

  const amounts = React.useMemo(() => {
    const storeFrontsAmounts = storeFrontProducts?.map((item) => {
      const { finalPrice, discount: originalPrice } =
        Util.Functions.calculatePrice(
          item?.special_from_date,
          item?.special_to_date,
          item?.special_price,
          item?.price
        );

      let priceToRender = Number(
        getPriceToRenderOverCard(finalPrice ?? item?.price ?? null)
      );

      const data: AmountItem = {
        productSku: item?.sku ?? '',
        amount: Number(priceToRender).toFixed(2),
        oldAmount: originalPrice
          ? String(Number(Number(originalPrice).toFixed(2)))
          : undefined,
      };
      return data;
    });

    return storeFrontsAmounts;
  }, [storeFrontProducts, zainVoice, zainVoicePrice, selectedStoreFrontCode]);
  const getMainImageUrl = React.useCallback(() => {
    if (!storeFrontProducts) {
      return '';
    }

    const firstProductWithImages = storeFrontProducts.find(
      (product) => product?.media_gallery_entries?.length > 0
    );

    if (!firstProductWithImages?.media_gallery_entries) {
      return '';
    }

    const productImageUrl =
      getProductImageFullPath(
        getProductMediaGalleryEntry(
          firstProductWithImages.media_gallery_entries,
          firstProductWithImages.type_id === MarketplaceProductType.Configurable
            ? MediaGalleryEntryRole.GalleryImage
            : MediaGalleryEntryRole.Auxiliary
        )?.file ?? ''
      ) ?? '';

    return productImageUrl;
  }, [storeFrontProducts, selectedStoreFrontCode]);

  const productImageUrl = getMainImageUrl();

  const focusedProductIndex = React.useMemo(() => {
    if (!productDetails?.sku) {
      return 1;
    }
    const index = storeFrontProducts?.findIndex(
      (storeFrontProduct) => storeFrontProduct?.sku === productDetails?.sku
    );
    if (index && index < 0) {
      return 1;
    }
    return index ?? 1;
  }, [productDetails?.sku, storeFrontProducts]);

  const isItemOutOfStock = React.useMemo(() => {
    return !(productDetails?.extension_attributes?.is_in_stock ?? true);
  }, [productDetails?.extension_attributes?.is_in_stock]);

  const getProductStoreFronts = React.useCallback(
    async (forProduct: MarketplaceProductFullDetails) => {
      try {
        const familyCode = getDigitalProductAttribute(
          forProduct,

          DigitalProductCustomAttribute.Family
        );
        if (!familyCode) {
          return;
        }

        const productId = forProduct.id;

        const callStoreFrontApi = !Array.isArray(storeFronts)
          ? true
          : storeFronts?.some(
              (storeFront: DigitalStoreFront) =>
                storeFront?.products?.find(
                  (storeFrontProduct) =>
                    storeFrontProduct?.id?.toString() === productId?.toString()
                )?.is_in_stock === false &&
                forProduct?.extension_attributes?.is_in_stock
            ) ?? false;

        if (!callStoreFrontApi) {
          return;
        }
        const response = await api.API_Calls.Store.getStoreFronts(
          {
            code: familyCode,
          },

          {
            invalidateCache: callStoreFrontApi,
          }
        );

        const { withError, errorCode, body } = response ?? {};

        if (withError === true) {
          dispatch(SetToast(api.getErrorMessage(errorCode), 'danger'));

          return;
        }

        let sortedStoreFronts = body?.sort((a, b) => a.code - b.code);

        const familyLabel = getDigitalProductAttribute(
          forProduct,
          DigitalProductCustomAttribute.Family,
          'label'
        );
        if (familyLabel) {
          setScreenTitle(familyLabel);
        }
        const zainNames = ['zain', 'زين'];
        let isZainFamily = false;
        zainNames.map((item) => {
          const isZainFamilyExist =
            familyLabel?.toLowerCase().includes(item) ?? false;
          if (isZainFamilyExist) {
            isZainFamily = isZainFamilyExist;
            return;
          }
        });
        const isZainVoice =
          getDigitalProductAttribute(
            forProduct,
            DigitalProductCustomAttribute.Family,
            'code'
          ) === '7194';
        setZainVoice((prev) => ({ ...prev, isZainVoice }));

        if (isZainFamily) {
          sortedStoreFronts = [
            {
              ...sortedStoreFronts[0],
              label: t('EVoucher.Tab'),
              code: '5440',
              swatch_url: '',
            },
          ];

          if (isZainVoice) {
            const zainProducts =
              await api.API_Calls.SawaRechargeV2.getTelecomProductsList({
                catalogId: '4',
              }).then((data) => data?.body?.products);
            const products = sortedStoreFronts[0]?.products
              ?.map((item) => {
                const filteredZainProduct = zainProducts?.find(
                  (zainProd) => zainProd?.barcode === item?.sku
                );
                if (filteredZainProduct) {
                  return { ...item, price: filteredZainProduct?.priceWithVat };
                }
                return item;
              })
              ?.sort((a, b) => b.price - a.price);
            sortedStoreFronts = [
              {
                ...sortedStoreFronts[0],
                products: products,
                label: t('DirectTopUp.Tab'),
                code: '5441',
                swatch_url: '',
              },
              ...sortedStoreFronts,
            ];
          }
        }
        if (!Object.is(sortedStoreFronts, storeFronts) && sortedStoreFronts) {
          const chipsStoreFronts: IChoiceChipProps<string>[] =
            sortedStoreFronts.map(
              (item) =>
                ({
                  label: item?.label ?? '',
                  payload: item?.code ?? '',
                  imageContainerStyle: { width: 24, height: 24 },
                  imageStyle: { width: 24, height: 24, tintColor: undefined },
                  selectedIcon: item?.swatch_url
                    ? {
                        iconName: '',
                        imageUrl: getImageFullPath(item?.swatch_url),
                        withTintColor: false,
                      }
                    : undefined,
                  unSelectedIcon: item?.swatch_url
                    ? {
                        iconName: '',
                        imageUrl: getImageFullPath(item?.swatch_url),
                        withTintColor: false,
                      }
                    : undefined,
                  ...item,
                } as IChoiceChipProps<string>)
            );
          setStoreFronts(chipsStoreFronts);
        } else {
          return;
        }

        const selectedProductStoreFront = body?.find?.((storeFront) =>
          storeFront?.products?.some?.((_product) => _product?.id === productId)
        );

        if (!focusedProductSku.current) {
          focusedProductSku.current =
            selectedProductStoreFront?.products?.[1]?.sku ?? forProduct?.sku;
          return;
        }
      } catch (e) {
        console.error('API error:', e);
      }
    },
    [storeFronts, setZainVoice, dispatch, setScreenTitle, t]
  );

  React.useEffect(() => {
    focusedProductSku.current = initialProductSku;
    getProductDetails(initialProductSku ?? childSku ?? '').then(
      async (initialProduct) => {
        await getProductStoreFronts(initialProduct ?? ({} as any));
        updateCurrentProductDetails(focusedProductSku?.current ?? '');
      }
    );
  }, [initialProductSku, childSku]);

  React.useEffect(() => {
    if (productDetails?.id && storeFronts && !selectedStoreFrontCode) {
      const selectedProductStoreFront = storeFronts?.find?.((storeFront) =>
        storeFront?.products?.some?.(
          (_product) => _product?.id === productDetails?.id
        )
      );

      if (selectedProductStoreFront) {
        setSelectedStoreFrontCode(selectedProductStoreFront?.payload);
      }
    }
  }, [productDetails]);

  React.useEffect(() => {
    updateQuantity(1);
  }, [sku]);

  const onProductFocusedChanged = React.useCallback(
    (productSku: string) => {
      if (focusedProductSku.current === productSku) {
        return;
      }
      focusedProductSku.current = productSku;
      updateCurrentProductDetails(productSku);
    },
    [updateCurrentProductDetails]
  );

  const addQuantity = React.useCallback(
    (valueToAdd: number) => {
      updateQuantity(valueToAdd);
    },
    [updateQuantity]
  );

  return {
    storeFrontProducts,
    focusedProductSku,
    selectedStoreFrontCode,
    setSelectedStoreFrontCode,
    storeFronts,
    isItemOutOfStock,
    onProductFocusedChanged,
    addQuantity,
    productImageUrl,
    amounts,
    focusedProductIndex,
  };
};

export default useProductDetailsController;
