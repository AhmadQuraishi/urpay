// @flow

import * as React from 'react';
import {useCallback, useImperativeHandle, useRef} from 'react';
import {TextV2} from 'urpay/components';
import {useTranslation} from 'react-i18next';
import style from './styles';
import {View} from 'react-native';
import {
  MarketplaceProductType,
  ProductListSortBy,
} from 'src/v2/features/marketplace/api/marketplace.types';
import api from 'urpay/api';
import {useDispatch} from 'react-redux';
import {SetToast} from 'src/redux/redux.actions/setToast';
import {
  ProductSourceType,
  type DMPOrderHistoryProduct,
} from 'src/v2/features/marketplace/api/marketplace.types';
import TabsSkeletonPlaceholder from './TabsSkeletonPlaceholder';
import Promise from 'react-native/Libraries/Promise';
import {useNavigation} from '@react-navigation/core';
import {
  isFulfilled,
  navigateToProductListing,
} from 'src/v2/features/marketplace/digital/util';
import {MarketplaceListingTemplate} from 'src/v2/features/marketplace/digital/util/types';
import {useStyle} from 'src/Theme/useStyle';
import MarketPlaceTabs from '../MarketPlaceTabs';
import HorizontalProductsCarousel from '../HorizontalProductsCarousel';
import Button from 'src/components/ButtonV2';
import {
  CarouselKey,
  type CarouselTab,
  type ProductCarouselConfiguration,
} from './types';
import {Util} from 'urpay/utils/index';
import type {GiftModeType} from '../../screens/landingPage/types';

export const ProductsTab: React$AbstractComponent<any, any> = React.forwardRef(
  (props, ref) => {
    const styles = useStyle(style);

    const [didFetchLastOrderCategoryId, setDidFetchLastOrderCategoryId] =
      React.useState<boolean>(false);

    const dispatch = useDispatch();
    const {t} = useTranslation();
    const navigation = useNavigation();
    const productListRef = useRef({
      [CarouselKey.DEVICES]: [],
      [CarouselKey.VOUCHERS]: [],
    });
    const {giftMode}: {giftMode: GiftModeType} = props || {};
    const [tabsCollection, setTabsCollection] = React.useState<
      ProductCarouselConfiguration[],
    >([
      {
        isEnabled: () => {
          return (
            Util.Functions.IsItemEntitled(
              Util.Constants.ITEM_ENTITLEMENTS.PHYSICAL_MARKET_PLACE
            ).entitled &&
            (giftMode?.giftType === MarketplaceProductType.Simple ||
              giftMode?.giftType === MarketplaceProductType.Configurable)
          );
        },
        key: CarouselKey.DEVICES,
        label: t('UrpayStore.PhyPro.Section1'),
        onViewMore: () => {
          navigateToProductListing(
            navigation,
            MarketplaceListingTemplate.CATEGORY_SEARCH,
            {
              screenTitle: t('UrpayStore.PhyPro.Section1'),
              productSourceType: ProductSourceType.Physical,
            }
          );
        },
        tabs: [
          {
            text: t('BestSellers.Tab'),
            icon: 'Flame',
            configuration: {
              productType: MarketplaceProductType.Configurable,
              filterOn: ProductListSortBy.BestSeller,
              pageSize: 8,
              isPhysicalProduct: true,
            },
            iconSize: 18,
          },
          {
            text: t('NewArrivals.Tab'),
            icon: 'Sparkling',
            configuration: {
              productType: MarketplaceProductType.Configurable,
              filterOn: ProductListSortBy.NewArrivals,
              pageSize: 8,
              isPhysicalProduct: true,
            },
            iconSize: 18,
          },
        ],
      },
      {
        isEnabled: () => {
          return (
            Util.Functions.IsItemEntitled(
              Util.Constants.ITEM_ENTITLEMENTS.DIGITAL_MARKET_PLACE
            ).entitled &&
            (giftMode?.giftType === MarketplaceProductType.Virtual ||
              giftMode?.giftType === MarketplaceProductType.Configurable)
          );
        },
        key: CarouselKey.VOUCHERS,
        label: t('UrpayStore.PhyPro.Section2'),
        onViewMore: () => {
          navigateToProductListing(
            navigation,
            MarketplaceListingTemplate.CATEGORY_SEARCH,
            {
              screenTitle: t('UrpayStore.PhyPro.Section2'),
              productSourceType: ProductSourceType.Digital,
            }
          );
        },
        tabs: [
          {
            text: t('BestSellers.Tab'),
            icon: 'Flame',
            configuration: {
              productType: MarketplaceProductType.Configurable,
              filterOn: ProductListSortBy.BestSeller,
              pageSize: 8,
              isPhysicalProduct: false,
            },
            iconSize: 18,
          },
          {
            text: t('NewArrivals.Tab'),
            icon: 'Sparkling',
            configuration: {
              productType: MarketplaceProductType.Configurable,
              filterOn: ProductListSortBy.NewArrivals,
              pageSize: 8,
              isPhysicalProduct: false,
            },
            iconSize: 18,
          },
        ],
      },
    ]);

    const [activeTabs, setActiveTabs] = React.useState<Record<string, number>>({
      [CarouselKey.DEVICES]: 0,
      [CarouselKey.VOUCHERS]: 0,
    });

    useImperativeHandle(ref, () => ({
      refresh,
    }));

    React.useEffect(() => {
      checkAndAppendSuggestedTab();
    }, []);

    const checkAndAppendSuggestedTab = async () => {
      try {
        const getOrderItemsCategoriesList = (
          orderHistoryItems: DMPOrderHistoryProduct[]
        ) => {
          const orderItemsCategoryIds: string[] =
            orderHistoryItems?.reduce?.(
              (prev: string[], orderItem: DMPOrderHistoryProduct) => {
                prev.splice(
                  0,
                  0,
                  ...((orderItem.categories ?? []).map(
                    (category) => category?.id?.toString?.() ?? ''
                  ) ?? [])
                );
                return prev;
              },
              []
            ) ?? [];
          return orderItemsCategoryIds;
        };

        const appendSuggestedTabToCollection = (
          carouselKey: string,
          categories: string[]
        ) => {
          const tabCollectionIndex = tabsCollection.findIndex(
            (collection) => collection.key === carouselKey
          );
          if (tabCollectionIndex > -1) {
            const tabCollection = tabsCollection[tabCollectionIndex];
            tabCollection.tabs[2] = {
              text: t('Suggested.Tab'),
              icon: 'Trending',
              configuration: {
                productType: MarketplaceProductType.Configurable,
                pageSize: 8,
                categoryId: categories.join(','),
                isPhysicalProduct: carouselKey === CarouselKey.DEVICES,
              },
              iconSize: 18,
            };
            return {tabCollection, tabCollectionIndex};
          }
          return null;
        };
        setDidFetchLastOrderCategoryId(false);
        const [orderHistoryPhysicalItems, orderHistoryDigitalItems] =
          await Promise.allSettled([
            api.API_Calls.Store.getOrderHistoryProducts({
              page: 1,
              pageSize: 8,
              type_id: MarketplaceProductType.Simple,
            }),
            api.API_Calls.Store.getOrderHistoryProducts({
              page: 1,
              pageSize: 8,
              type_id: MarketplaceProductType.Virtual,
            }),
          ]).catch((error) => {
            dispatch(SetToast(api.getErrorMessage(error.errorCode), 'danger'));
          });
        let newTabsCollection = null;
        if (
          isFulfilled(orderHistoryPhysicalItems) &&
          !orderHistoryPhysicalItems?.value?.withError
        ) {
          const {body} = orderHistoryPhysicalItems?.value ?? {};
          const {items} = body ?? {};
          const categories = getOrderItemsCategoriesList(items);
          if (Array.isArray(categories) && categories.length > 0) {
            const {tabCollection, tabCollectionIndex} =
              appendSuggestedTabToCollection(CarouselKey.DEVICES, categories) ??
              {};
            if (
              tabCollectionIndex &&
              tabCollectionIndex > -1 &&
              tabCollection
            ) {
              newTabsCollection = [...tabsCollection];
              newTabsCollection[tabCollectionIndex] = tabCollection;
            }
          }
        }
        if (
          isFulfilled(orderHistoryDigitalItems) &&
          !orderHistoryDigitalItems?.value?.withError
        ) {
          const {body} = orderHistoryDigitalItems?.value ?? {};
          const {items} = body ?? {};
          const categories = getOrderItemsCategoriesList(items);
          if (Array.isArray(categories) && categories.length > 0) {
            const {tabCollection, tabCollectionIndex} =
              appendSuggestedTabToCollection(
                CarouselKey.VOUCHERS,
                categories
              ) ?? {};
            if (
              tabCollectionIndex &&
              tabCollectionIndex > -1 &&
              tabCollection
            ) {
              newTabsCollection = [...tabsCollection];
              newTabsCollection[tabCollectionIndex] = tabCollection;
            }
          }
        }
        if (newTabsCollection) {
          setTabsCollection(newTabsCollection);
        }
      } finally {
        setDidFetchLastOrderCategoryId(true);
      }
    };

    const refresh = async () => {
      if (!didFetchLastOrderCategoryId) {
        await checkAndAppendSuggestedTab();
      }
      const keyCarousels = Object.values(productListRef.current);
      const promises = keyCarousels.reduce((all: any[], carousels: any) => {
        all.push(...carousels.map((carousel) => carousel?.refresh()));
        return all;
      }, []);

      if (Array.isArray(promises)) {
        await Promise.all(promises);
      }
    };

    const renderTabs = useCallback(
      ({tabs, key}: {tabs: CarouselTab[], key: string}) => {
        if (!didFetchLastOrderCategoryId) {
          return (
            <TabsSkeletonPlaceholder
              
            />
          );
        }

        return (
          <MarketPlaceTabs
            
            items={tabs}
            onPress={(index) => {
              setActiveTabs((prevActiveTabs) => ({
                ...prevActiveTabs,
                [key]: index,
              }));
            }}
            activeTab={activeTabs[key]}
            type={'scroll'}
            style={styles.tabsContainerStyles}
            tabStyle={styles.tabStyle}
            height={40}
            iconStyles={styles.iconStyles}
          />
        );
      },
      [activeTabs, didFetchLastOrderCategoryId, styles]
    );

    const renderTabsContent = useCallback(
      ({tabs, key}: {tabs: CarouselTab[], key: string}) => {
        return tabs.map((tab, index) => {
          return (
            <View
              
              style={styles.tabContent}>
              <View
                
                style={{display: activeTabs[key] === index ? 'flex' : 'none'}}>
                <HorizontalProductsCarousel
                  
                  configuration={tab?.configuration}
                  ref={(element) => {
                    if (!Array.isArray(productListRef.current[key])) {
                      productListRef.current[key] = [];
                    }
                    productListRef.current[key][index] = element;
                  }}
                  containerStyles={styles.listStyles}
                  mainWrapper={styles.m16}
                  giftMode={giftMode}
                />
              </View>
            </View>
          );
        });
      },
      [activeTabs, styles]
    );

    return (
      <View >
        {tabsCollection.map((tabCollection) =>
          tabCollection.isEnabled() ? (
            <View
              key={tabCollection.key}
              style={[styles.carouselWrapper]}
              >
              <View
                
                style={[styles.pageHorizontalSpace, styles.containerRow]}>
                <TextV2
                  
                  size="20">
                  {tabCollection.label}
                </TextV2>
                <Button
                  action={tabCollection.onViewMore}
                  size="small"
                  type="secondary"
                  label={t('ViewAll.Button')}
                />
              </View>

              <View
                
                style={styles.tabsWrapper}>
                {renderTabs({tabs: tabCollection.tabs, key: tabCollection.key})}
              </View>
              {renderTabsContent({
                tabs: tabCollection.tabs,
                key: tabCollection.key,
              })}
            </View>
          ) : (
            <></>
          )
        )}
      </View>
    );
  }
);

export default ProductsTab;
