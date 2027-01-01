import * as React from 'react';
import ProductDetails from 'src/v2/features/marketplace/components/productDetails';
import {useRoute} from '@react-navigation/core';
import {DigitalProductDetailsParams} from './types';

const ProductDetailsScreen = () => {
  const {params} = useRoute();
  const {sku, productSourceType, childSku} =
    params ?? ({} as DigitalProductDetailsParams);
  return (
    <ProductDetails
      sku={sku}
      productSourceType={productSourceType}
      childSku={childSku}
    />
  );
};

export default ProductDetailsScreen;
