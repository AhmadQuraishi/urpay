import * as React from 'react';
import ProductCard from 'src/v2/features/marketplace/components/ProductCard';
import { digitalWishlistItemToCardInfo } from 'src/v2/features/marketplace/digital/util';
import style from './styles';
import useController from './useController';
import {
  MarketplaceProductType,
  DMPWishlistItem,
  DigitalProductPlaceholder,
} from 'src/v2/features/marketplace/api/marketplace.types';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import useHeaderActions from 'src/v2/features/marketplace/hooks/useHeaderActions';

const MarketplaceWishList = () => {
  const styles = useStyle(style);
  const {
    t,
    goToProductDetails,
    goToLanding,
    totalCount,
    fetchWishlistData,
    isLoading,
    version,
    setVersion,
  } = useController();
  const { rightActions } = useHeaderActions(['cart']);
  const renderItem = React.useCallback(
    ({
      item,
      index,
    }: {
      item: DMPWishlistItem | DigitalProductPlaceholder;
      index: number;
    }) => {
      const cardInfo = digitalWishlistItemToCardInfo(item);
      return (
        <ProductCard
          cardInfo={{ ...cardInfo, isSkeltonPlaceholder: isLoading }}
          withHeartButton
          onPress={() => goToProductDetails(item)}
          containerStyles={styles.productCardContainer}
          onHeartButtonPressed={() =>
            setVersion((prevVersion) => prevVersion + 1)
          }
          titleNumberOfLines={1}
          iconName="V1#Plus"
          iconSize={16}
          productType={MarketplaceProductType.Virtual}
          index={index}
        />
      );
    },
    [goToProductDetails, isLoading, styles.transparentItem]
  );

  return (
    <ScreenWithListView
      headerProps={{
        headerLabel: { key: 'neopStore.Wishlist.Header' },
        subTitleLabel: t('DigitalPro.Wishlist.Label', {
          Number: totalCount ?? 0,
        }),
        rightActions: rightActions,
        closeIndicator: 'POP',
      }}
      emptyViewProps={{
        iconName: 'mpHeartV2',
        titleKey: { key: 'neopStore.Wishlist.Title' },
        subTitleKey: { key: 'neopStore.Wishlist.Description' },
        cta: {
          label: { key: 'ExploreStore.Button' },
          onPress: goToLanding,
        },
      }}
      screenLoader={isLoading}
      renderItem={renderItem}
      fetchData={fetchWishlistData}
      pageCount={10}
      refreshable
      version={String(version)}
      numberOfColumns={2}
    />
  );
};
export default MarketplaceWishList;
