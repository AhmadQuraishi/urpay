import * as React from 'react';
import type {MarketPlaceCartProductsListProps} from './types';
import type {DigitalCartProduct} from 'src/v2/features/marketplace/api/marketplace.types';
import DigitalProductLandscapeCard from 'src/v2/features/marketplace/digital/components/DigitalProductLandscapeCard';
import {digitalCartProductToLandscapeProductType} from 'src/v2/features/marketplace/digital/util';
import type {DigitalProductPlaceholder} from 'src/v2/features/marketplace/api/marketplace.types';
import DigitalProductLandscapeCardSkelton from 'src/v2/features/marketplace/digital/components/DigitalProductLandscapeCard/DigitalProductLandscapeCardSkelton';
import type {DigitalUnavailableProduct} from 'src/v2/features/marketplace/api/marketplace.types';
import DigitalUnavailableProductCard from 'src/v2/features/marketplace/digital/components/DigitalUnavailableProductCard';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';

const MarketPlaceCartProductsList = ({
  data,
  onItemQuantityChanged,
  updatingItemId,
}: MarketPlaceCartProductsListProps) => {
  const renderItem = ({
    item,
    index,
  }: {
    item:
      | DigitalCartProduct
      | DigitalProductPlaceholder
      | DigitalUnavailableProduct;
    index: number;
  }) => {
    if (item?.placeholder) {
      return (
        <DigitalProductLandscapeCardSkelton
          withQuantityButtons
          withReorderButton={false}
        />
      );
    }
    if (item?.unavailable) {
      return <DigitalUnavailableProductCard product={item} />;
    }
    const product = digitalCartProductToLandscapeProductType(item);
    return (
      <>
        <DigitalProductLandscapeCard
          product={product}
          onItemQuantityChanged={onItemQuantityChanged}
          theme="default"
          withQuantityButtons
          nameNumberOfLines={1}
          withCategory
          isQuantityUpdating={item?.item_id === updatingItemId}
        />
        {index !== data?.length - 1 && <PageSpace size={16} />}
      </>
    );
  };

  return data?.map((item, index) => renderItem({item, index}));
};

export default MarketPlaceCartProductsList;
