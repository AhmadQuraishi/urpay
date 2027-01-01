import {useCallback, useMemo, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import type {LabelTranslationType} from 'src/v2/components/atoms/text';
import type {CountryItem} from 'src/util/types.remote-config';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import type {IFeaturedProduct} from 'src/v2/features/globalGifts/components/FeaturedProductCard';
import type {GiftsendaGiftOffering} from 'src/v2/features/globalGifts/api/types';
import {parseImages} from 'src/v2/features/globalGifts/utils';

export interface IProductDetailsData extends IFeaturedProduct {
  images: string[];
  descriptionLabel: LabelTranslationType;
  shippingLabel: LabelTranslationType;
  originalAmount?: number;
}

const buildProductDetails = (
  product?: IFeaturedProduct,
  details?: GiftsendaGiftOffering
): IProductDetailsData => {
  const images = details ? parseImages(details.image) : [];
  const imageUrl = images[0] ?? product?.imageUrl ?? 'defaultImgOption1';
  return {
    id: details ? String(details.id) : product?.id ?? '',
    imageUrl,
    titleLabel: details?.name ??
      product?.titleLabel ?? {key: 'GlobalGifts.ProductDetails.Title'},
    categoryLabel: product?.categoryLabel ?? {
      key: 'GlobalGifts.ProductDetails.Category',
    },
    priceLabel: product?.priceLabel ?? {key: 'neopGlobalGifts.Price.Title'},
    amount: details?.price ?? product?.amount ?? 0,
    currency: product?.currency ?? 'SAR',
    shipping: details?.shipping ?? product?.shipping,
    images: images.length ? images : [imageUrl],
    descriptionLabel: details?.description ?? {
      key: 'GlobalGifts.ProductDetails.Description',
    },
    shippingLabel: {key: 'neopGlobalGifts.ProductDets.Section2'},
  };
};

const useController = () => {
  const {params} = useRoute<any>();
  const navigation = useNavigation<any>();
  const product: IFeaturedProduct | undefined = params?.product;
  const country: CountryItem | undefined = params?.country;

  const details = product?.offering;
  const isLoading = false;

  const productDetails = useMemo(
    () => buildProductDetails(product, details),
    [product, details]
  );

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  const onSnapToImage = useCallback((index: number) => {
    setActiveImageIndex(index);
  }, []);

  const toggleDescription = useCallback(() => {
    setIsDescriptionExpanded((prev) => !prev);
  }, []);

  const onBuyNow = useCallback(() => {
    navigation.navigate(PrivateRoutes.GLOBAL_GIFTS.RECEIVER_DETAILS, {
      product: productDetails,
      country,
    });
  }, [navigation, productDetails, country]);

  return {
    productDetails,
    isLoading,
    activeImageIndex,
    isDescriptionExpanded,
    onSnapToImage,
    toggleDescription,
    onBuyNow,
  };
};

export default useController;
