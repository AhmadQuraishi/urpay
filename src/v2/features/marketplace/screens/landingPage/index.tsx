import React, { useCallback, useMemo } from 'react';
import { Platform, View, ViewStyle, StyleProp } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import useController from './useController';
import style from './styles';
import { AdContainer } from 'src/v2/features/advertisements';
import { MarketPlaceLandingScreenComponents } from './types';
import { Util } from 'urpay/utils/index';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import AnimatedSearchBar from 'src/v2/features/marketplace/digital/components/AnimatedSearchBar';
import CategoriesList from 'src/v2/features/marketplace/components/CategoriesList';
import { useNavigation, useRoute } from '@react-navigation/core';
import AnimatedBar from 'src/v2/features/marketplace/components/AnimatedBar';
import PromoCoupons from 'src/v2/features/marketplace/digital/components/PromoCoupons';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import Avatar from 'src/v2/components/atoms/avatar';
import ManageDelivaryAdressesSheet from 'src/v2/features/marketplace/components/manageDeliveryAddressesSheet';
import useHeaderActions from 'src/v2/features/marketplace/hooks/useHeaderActions';
import BottomSheet from 'src/v2/components/organisms/bottomSheet';
import {
  GetDMPInquiryResItemType,
  MarketplaceProductType,
  SearchItem,
} from 'src/v2/features/marketplace/api/marketplace.types';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import { digitalSearchItemToCardInfo } from 'src/v2/features/marketplace/digital/util';
import ProductCard from 'src/v2/features/marketplace/components/ProductCard';
import { toggleWishlistItem } from 'src/v2/features/marketplace/digital/util/wishlistUtil';
import { getScreenWidth } from 'urpay/utils/dimensionsUtil';
import { getLocationNameLabel } from 'src/v2/features/marketplace/util';

const ASPECT_RATIO = 98 / 304; //Banner ratio got from figma design
const BANNER_WIDTH = Util.Functions.GetDeviceDimensions().width * 0.8;
const BANNER_HEIGH = BANNER_WIDTH * ASPECT_RATIO;
const HEADER_RIGHT_ACTIONS: Array<'orderHistory' | 'wishlist' | 'cart'> = [
  'orderHistory',
  'wishlist',
  'cart',
];

const MarketPlaceLanding = () => {
  const { AppStylesV2 } = useTheme();
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { rightActions } = useHeaderActions(HEADER_RIGHT_ACTIONS);

  const styles = useStyle(style);
  const {
    isRefreshing,
    screenComponents,
    productDetailsRef,
    promosRef,
    hasDefaultDeliveryAddress,
    displayLocationName,
    streetNameEn,
    isPromoAnimatedBarDismissed,
    navigateToSearch,
    onCategoryPressed,
    onCopyPromoCodePressed,
    setIsPromoAnimatedBarDismissed,
    fetchData,
    productDetailsData,
    goToProductDetails,
  } = useController();
  const [
    isManageDeliveryAddressessSheetOpen,
    setIsManageDeliveryAddressessSheetOpen,
  ] = React.useState(false);

  const renderLocationComponent = useCallback(() => {
    if (!hasDefaultDeliveryAddress) {
      return null;
    }

    return (
      <TouchableOpacity
        onPress={() => {
          setIsManageDeliveryAddressessSheetOpen(true);
          // setIsManageDeliveryAddressessOpen(true);
          // onDeliveryAddressPressed();
        }}
        style={styles.locationContainer}>
        <Icon
          name="mpMapV2"
          fill={AppStylesV2.content_body}
          height={24}
          width={24}
        />
        <View>
          <Text
            label={getLocationNameLabel(displayLocationName)}
            style={styles.locationText}
            numberOfLines={1}
            textSize={'XS'}
            color={AppStylesV2.content_body}
          />
          {!!streetNameEn && (
            <Text
              label={streetNameEn}
              style={styles.locationText}
              numberOfLines={1}
              textSize={'XXS'}
              color={AppStylesV2.content_paragraph}
            />
          )}
        </View>
        <Icon
          name={'mpArrowDownV2'}
          fill={AppStylesV2.content_body}
          height={20}
          width={20}
        />
      </TouchableOpacity>
    );
  }, [
    hasDefaultDeliveryAddress,
    displayLocationName,
    streetNameEn,
    styles.locationContainer,
    styles.locationText,
    AppStylesV2.content_body,
    AppStylesV2.content_paragraph,
  ]);

  const headerLeftComponent = useMemo(() => {
    if (params?.showback) {
      return (
        <View style={styles.headerLeftContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Avatar
              iconName={'ArrowLeft'}
              backgroundColor={AppStylesV2.background_light_10}
              size={'medium'}
              style={styles.headerAvatar}
              fill={AppStylesV2.content_inverted}
            />
          </TouchableOpacity>

          {renderLocationComponent()}
        </View>
      );
    }

    return hasDefaultDeliveryAddress ? renderLocationComponent() : undefined;
  }, [
    params?.showback,
    hasDefaultDeliveryAddress,
    renderLocationComponent,
    navigation,
    styles.headerLeftContainer,
    styles.headerAvatar,
    AppStylesV2.background_light_10,
    AppStylesV2.content_inverted,
  ]);

  const renderItem = React.useCallback(
    ({
      item,
      index,
    }: {
      item: MarketPlaceLandingScreenComponents;
      index: number;
    }) => {
      switch (item) {
        case MarketPlaceLandingScreenComponents.BottomSection:
          return (
            <>
              <View style={{ marginHorizontal: 16 }}>
                <PageSpace size={16} />

                <AnimatedBar
                  containerStyle={{
                    display: isPromoAnimatedBarDismissed ? 'none' : 'flex',
                  }}
                  onPress={() => promosRef.current?.open()}
                  onXPress={() => setIsPromoAnimatedBarDismissed(true)}
                />
              </View>
              <PageSpace size={24} />

              <CategoriesList
                onCategoryPressed={onCategoryPressed}
                invertSkeletonColors
                limit={undefined}
                mainMenu
                textStyle={{ color: AppStylesV2.content_inverted }}
              />
              <PageSpace size={24} />

            </>
          );

        case MarketPlaceLandingScreenComponents.BannersSection:
          return (
            <>
              <View style={{ marginHorizontal: 16 }}>
                <TouchableOpacity
                  onPress={navigateToSearch}
                  style={styles.searchBarHolder}>
                  <AnimatedSearchBar />
                </TouchableOpacity>
              </View>
              <AdContainer
                limit={10}
                screenName={'DMP_PROMOTIONS'}
                marginSize={32}
                bannerWidth={getScreenWidth() - 32}
              />

            </>
          );
        default:
          return null;
      }
    },
    [
      isPromoAnimatedBarDismissed,
      onCategoryPressed,
      AppStylesV2.content_inverted,
      promosRef,
      setIsPromoAnimatedBarDismissed,
    ]
  );
  const renderListItem = React.useCallback(
    (data: { item: SearchItem; index: number }, index: number) => {
      const cardInfo = digitalSearchItemToCardInfo(data.item);

      return (
        <View style={{ flex: 1, marginStart: index % 2 === 0 ? 16 : 0, marginEnd: index % 2 !== 0 ? 16 : 0 } as StyleProp<ViewStyle>}>
          <ProductCard
            cardInfo={{ ...cardInfo, isSkeltonPlaceholder: isRefreshing }}
            withHeartButton
            onCartButtonPressed={() => goToProductDetails(cardInfo)}
            onPress={() => goToProductDetails(cardInfo)}
            onHeartButtonPressed={() => toggleWishlistItem(cardInfo)}
            titleNumberOfLines={1}
            iconName="V1#Plus"
            iconSize={16}
            productType={MarketplaceProductType.Configurable}
            index={index}
          />
        </View>
      );
    },
    [goToProductDetails, isRefreshing]
  );
  const renderBottomSheets = useCallback(() => {
    return (
      <>
        <ManageDelivaryAdressesSheet
          isOpen={isManageDeliveryAddressessSheetOpen}
          setIsOpen={setIsManageDeliveryAddressessSheetOpen}
        />

        <PromoCoupons
          ref={promosRef}
          onPromoSelection={(promo: GetDMPInquiryResItemType) => {
            onCopyPromoCodePressed(promo);
            promosRef.current?.close();
          }}
          actionTitle={{ key: 'CopyCode.Button' }}
        />

      </>
    );
  }, [isManageDeliveryAddressessSheetOpen, onCopyPromoCodePressed, promosRef]);

  const headerProps = useMemo(
    () => ({
      leftComponent: headerLeftComponent,
      rightActions: rightActions,
      closeIndicator: 'CUSTOM' as const,
    }),
    [headerLeftComponent, rightActions]
  );

  const footerProps = useMemo(
    () => ({
      style: { paddingBottom: 0 },
    }),
    []
  );

  const headerView = useMemo(
    () =>
      screenComponents.map((item: any, index: number) =>
        renderItem({ item, index })
      ),
    [screenComponents, renderItem]
  );

  return (
    <ScreenWithListView
      disableHorizontalPadding={true}
      headerProps={headerProps}
      footerProps={footerProps}
      headerView={headerView}
      footerView={<PageSpace size={Platform.OS === 'ios' ? 48 : 0} />}
      // contentStyle={{ paddingBottom: 68 }}
      // style={{paddingBottom: 68}}
      // headerBackground={AppStylesV2.primary_50}
      // bannerProps={{
      //   component: (
      //     <>
      //       <TouchableOpacity
      //         onPress={navigateToSearch}
      //         style={styles.searchBarHolder}>
      //         <AnimatedSearchBar />
      //       </TouchableOpacity>
      //     </>
      //   ),
      // }}
      fetchData={fetchData}
      renderItem={renderListItem}
      refreshable
      pageCount={20}
      numberOfColumns={2}>
        {renderBottomSheets()}
    </ScreenWithListView>
  );
};

export default React.memo(MarketPlaceLanding);
