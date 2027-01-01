
import * as React from 'react';
import {useMemo, useState} from 'react';
import type {
  UseProductDetailsController,
  PhysicalProductDetailsProps,
  ConfigurableProductChildWithSku,
} from './types';

import {useTranslation} from 'react-i18next';

import {
  MarketplaceProductType,
  type MarketplaceProduct,
  type ConfigurableProductChild,
  type ConfigurableProductOption,
  MediaGalleryEntryRole,
  DigitalProductCustomAttribute,
  ConfigurableProductOptionValue,
} from 'src/v2/features/marketplace/api/marketplace.types';
import api from 'urpay/api';
import {useDispatch} from 'react-redux';
import {SetToast} from 'src/redux/redux.actions/setToast';
import {looseEqual} from 'src/v2/features/marketplace/util';
import {
  calculateDiscount,
  getDigitalProductAttribute,
  getProductImageFullPath,
} from 'src/v2/features/marketplace/digital/util';
import {
  PRODUCT_CONFIGURATION_COLOR_LABEL_VALUES,
  TECHNICAL_SPECS_CUSTOM_ATTRIBUTES_BLACK_LIST,
} from './types';

const useProductDetailsController = ({
  updateQuantity,
  productDetails,
  updateCurrentProductDetails,
  setScreenTitle,
  setPrice,
  sku: initialProductSku,
  childSku,
}: Omit<
  PhysicalProductDetailsProps,
  'onSharePressed'
>): UseProductDetailsController => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [productChildren, setProductChildren] = useState<
    ConfigurableProductChildWithSku[]
  >([]);
  const [availableOptions, setAvailableOptions] = useState<
    ConfigurableProductOption[]
  >([]);

  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >({});

  const {sku} = productDetails ?? ({} as any);
  const {is_in_stock} = productDetails?.extension_attributes ?? {};
  const {price} = productDetails ?? {};

  const {specialPrice} = useMemo(() => {
    if (productDetails) {
      const productDiscount = calculateDiscount(productDetails);
      return {
        ...productDiscount,
      };
    }
    return {
      price: 0,
      discount: undefined,
      discountPercentage: undefined,
      specialPrice: undefined,
    };
  }, [productDetails]);

  const productHasSpecialPrice = useMemo(
    () => Boolean(specialPrice && specialPrice !== price),
    [specialPrice, price]
  );

  React.useEffect(() => {
    setPrice({
      physical: {
        price: productHasSpecialPrice ? (specialPrice ?? 0) : (price ?? 0),
        originalPrice: price ?? 0,
        isSpecialPrice: productHasSpecialPrice,
        specialPrice: specialPrice ?? 0,
        isItemOutOfStock: !!is_in_stock,
      },
    });
  }, [productHasSpecialPrice, specialPrice, price]);
  const onProductVariationSelected = React.useCallback(
    (attribute_id: string, value_index: string) => {
      const newSelectedOptions = {
        ...selectedOptions,
        [attribute_id]: value_index,
      };

      const selectedChild =
        productChildren.find((productChild) =>
          looseEqual(productChild.options, newSelectedOptions)
        ) ??
        productChildren.find(
          (productChild) => productChild.options?.[attribute_id] === value_index
        );

      if (selectedChild) {
        updateCurrentProductDetails(selectedChild.sku);
        setSelectedOptions(selectedChild.options);
      }
    },
    [updateCurrentProductDetails, productChildren, selectedOptions]
  );

  const getProductOptions = React.useCallback(
    async (productSku: string, productType: MarketplaceProductType) => {
      const productParentDetailsResponse =
        await api.API_Calls.Store.getProductDetail({
          sku: productSku,
          useParent:
            productType === MarketplaceProductType.Configurable ? false : true,
        }).catch((e) => e);

      const {
        body: parent,
        withError,
        errorCode,
      } = productParentDetailsResponse ?? {};

      if (withError === true || !parent) {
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

      const {extension_attributes, name}: MarketplaceProduct =
        parent ?? ({} as any);
      if (name) {
        setScreenTitle(name);
      } else {
        const familyLabel = getDigitalProductAttribute(
          parent,
          DigitalProductCustomAttribute.Family,
          'label'
        );
        if (familyLabel) {
          setScreenTitle(familyLabel);
        }
      }
      const {configurable_product_options, configurable_product_children} =
        extension_attributes ?? {};

      if (configurable_product_children) {
        const productOptions: Record<string, ConfigurableProductChild> =
          JSON.parse(configurable_product_children);
        const entries = Object.entries(productOptions)?.map((optionEntry) => ({
          sku: optionEntry?.[0],
          ...(optionEntry?.[1] ?? {}),
        }));
        setProductChildren(entries);
        const childrenOptions: ConfigurableProductOption[] = [];
        configurable_product_options?.forEach((productOption) => {
          if (productOption?.values) {
            const crossedCheckedValues =
              productOption?.values?.filter((productOptionValue) =>
                entries?.some(
                  (childEntry) =>
                    productOption?.attribute_id in childEntry?.options &&
                    productOptionValue?.value_index ===
                      childEntry?.options[productOption?.attribute_id]
                )
              ) ?? null;
            if (
              Array.isArray(crossedCheckedValues) &&
              crossedCheckedValues.length > 0
            ) {
              childrenOptions.push({
                ...productOption,
                values: crossedCheckedValues,
              });
            }
          }
        });
        setAvailableOptions(childrenOptions);
        setSelectedOptions(
          (
            entries?.find?.((productChild) => productChild?.sku === sku) ??
            entries[0]
          )?.options ?? {}
        );
      }
    },
    [dispatch, sku, t]
  );

  React.useEffect(() => {
    if (
      productDetails &&
      (!Array.isArray(productChildren) || productChildren?.length < 1)
    ) {
      getProductOptions(productDetails?.sku, productDetails?.type_id);
    } else if (!productDetails) {
      updateCurrentProductDetails(initialProductSku ?? childSku);
    }
  }, [productDetails, productChildren, initialProductSku, childSku]);

  React.useEffect(() => {
    updateQuantity(1);
  }, [sku]);

  const addQuantity = React.useCallback(
    (valueToAdd: number) => {
      updateQuantity(valueToAdd);
    },
    [updateQuantity]
  );

  const colorsOptions = useMemo(() => {
    return availableOptions?.find(
      //mhd TODO this is not correct, we should have enum not using values
      (optionsGroup) =>
        PRODUCT_CONFIGURATION_COLOR_LABEL_VALUES.includes(
          optionsGroup.label?.trim?.()?.toLowerCase?.()
        )
    );
  }, [availableOptions]);

  const otherOptions = useMemo(() => {
    const selectedColorValueIndex =
      selectedOptions?.[colorsOptions?.attribute_id ?? '']?.toString() ?? '';
    if (colorsOptions?.attribute_id && selectedColorValueIndex) {
      const allOtherOptions = availableOptions?.filter(
        (optionsGroup) =>
          optionsGroup.attribute_id !== colorsOptions?.attribute_id
      );
      const optionsPerSelectedColor = allOtherOptions.reduce(
        (optionsGroup: ConfigurableProductOption[], productOption) => {
          if (productOption?.values) {
            const crossedCheckedValues =
              productOption?.values?.filter((productOptionValue) =>
                productChildren?.some(
                  (childEntry) =>
                    colorsOptions.attribute_id in childEntry?.options &&
                    childEntry?.options[colorsOptions.attribute_id] ===
                      selectedColorValueIndex &&
                    productOptionValue?.value_index ===
                      childEntry?.options[productOption?.attribute_id]
                )
              ) ?? null;
            if (
              Array.isArray(crossedCheckedValues) &&
              crossedCheckedValues.length > 0
            ) {
              optionsGroup.push({
                ...productOption,
                values: crossedCheckedValues,
              });
            }
          }
          return optionsGroup;
        },
        []
      );
      return optionsPerSelectedColor;
    }
    return availableOptions?.filter(
      (optionsGroup) => optionsGroup.label !== 'Color'
    );
  }, [
    availableOptions,
    colorsOptions?.attribute_id,
    productChildren,
    selectedOptions,
  ]);

  const productMainImages = useMemo(() => {
    const imagesFiles = productDetails?.media_gallery_entries?.filter(
      (entry) =>
        entry.types.some(
          (entryType) => entryType === MediaGalleryEntryRole.Image
        ) || entry.types.length === 0
    );
    if (Array.isArray(imagesFiles) && imagesFiles.length < 1) {
      return [''];
    }
    return (imagesFiles ?? [{file: ''}]).map((imageFile) =>
      getProductImageFullPath(imageFile?.file)
    );
  }, [productDetails?.media_gallery_entries]);

  const specs = useMemo(
    () =>
      productDetails?.custom_attributes
        ?.filter?.(
          (attribute) =>
            !TECHNICAL_SPECS_CUSTOM_ATTRIBUTES_BLACK_LIST.includes(
              attribute?.attribute_code?.toLowerCase?.()
            )
        )
        ?.map((attribute) => {
          if (Array.isArray(attribute.value)) {
            const _spec = attribute.value.find((value) => !!value.title) ?? {};

            return {
              title: _spec?.title ?? '',
              description: _spec?.label ?? '',
            };
          }
          return {
            title: attribute.attribute_code?.toString?.() ?? '',
            description: attribute.value?.toString?.() ?? '',
          };
        }) ?? [],
    [productDetails]
  );
  const onColorSelected = React.useCallback(
    (option: ConfigurableProductOptionValue) =>
      onProductVariationSelected(
        colorsOptions?.attribute_id ?? '',
        option.value_index
      ),
    [colorsOptions?.attribute_id, onProductVariationSelected]
  );

  const availableColors = useMemo(
    () => colorsOptions?.values?.map?.((colorOption) => colorOption.label),
    [colorsOptions]
  );

  const selectedColorIndex = useMemo(() => {
    if (selectedOptions && colorsOptions) {
      const selectedColorValueIndex =
        selectedOptions[colorsOptions.attribute_id] ?? '';
      const selectedColor = colorsOptions.values?.find(
        (color) =>
          color.value_index.toString() === selectedColorValueIndex.toString()
      );
      return availableColors?.findIndex(
        (color: string) => color === selectedColor?.label
      );
    }
  }, [availableColors, colorsOptions, selectedOptions]);

  const onSelectColor = React.useCallback(
    (index: number) => {
      const selectedColor = colorsOptions?.values?.find(
        (color) => color.label === availableColors?.[index]
      );

      if (selectedColor) {
        onColorSelected(selectedColor);
      }
    },
    [availableColors, colorsOptions?.values, onColorSelected]
  );

  return {
    selectedOptions,
    colorsOptions,
    otherOptions,
    productMainImages,
    specs: specs?.filter((spec) => !!spec.title) ?? [],
    is_in_stock,
    availableColors,
    selectedColorIndex,
    onColorSelected,
    onSelectColor,
    onProductVariationSelected,
    addQuantity,
  };
};

export default useProductDetailsController;
