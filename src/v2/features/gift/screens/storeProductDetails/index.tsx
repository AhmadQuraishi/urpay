import React from 'react';
import ProductDetails from 'src/v2/features/marketplace/components/productDetails';
import {useNavigation, useRoute} from '@react-navigation/native';

const StoreProductDetails: React.FC = () => {
  const {params} = useRoute();
  const navigation = useNavigation();
  return (
    <ProductDetails
      sku={params?.sku}
      childSku={params?.childSku}
      productSourceType={params?.productSourceType}
      onCloseBottomSheet={() => {
        navigation.navigate(PRV_Routes.GIFT.STORE_CART);
      }}
    />
  );
};

export default React.memo(StoreProductDetails);
