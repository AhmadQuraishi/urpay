import * as React from 'react';
import {useCallback} from 'react';
import {View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import MarketPlaceCartProductsList from 'src/v2/features/marketplace/components/MarketPlaceCartProductsList';
import MarketPlaceCartRemoveItemModal from 'src/v2/features/marketplace/components/MarketPlaceCartRemoveItemModal';
import HorizontalProductsCarousel from 'src/v2/features/marketplace/components/HorizontalProductsCarousel';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import {InfoCard} from 'src/v2/features/marketplace/components/infoCard';
import style from './styles';
import useController from './useController';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import EmptyView from 'src/v2/components/molecules/emptyView';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';

const MarketPlaceCart = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {
    primaryButton,
    addMoreItemsButton,
    productList,
    cartTotal,
    unavailableItems,
    removeItemModalRef,
    updatingItemId,
    showEmptyView,
    t,
    youMayAlsoLikeConfiguration,
    onItemQuantityChanged,
    removeCartItem,
    goToLanding,
    onRefresh,
    onAddOrIncrementItemQuantityPress,
    onViewMoreYouMayAlsoLike,
  } = useController();

  const renderEmptyComponent = useCallback(() => {
    return (
      <EmptyView
        cta={{label: {key: 'ExploreStore.Button'}, onPress: goToLanding}}
        iconName="mpCartV2"
        titleKey={{key: 'neopStore.EmptyCart.Title'}}
        subTitleKey={{key: 'neopStore.EmptyCart.Description'}}
        style={{marginHorizontal: AppStylesV2.page_padding}}
      />
    );
  }, [goToLanding]);

  const renderCartProducts = useCallback(() => {
    return (
      <View style={{paddingHorizontal: AppStylesV2.page_padding}}>
        {Array.isArray(unavailableItems.current) &&
          unavailableItems.current?.length > 0 &&
          productList.length > 0 && (
            <View style={styles.unavailableItemsContainer}>
              <InfoCard
                message={t('DigitalPro.SelectdItem.Hint', {
                  Number: unavailableItems.current.length,
                })}
                withIcon={true}
                bgColor={AppStylesV2.button_secondary}
                textColor={AppStylesV2.content_accent}
              />
            </View>
          )}
        <MarketPlaceCartProductsList
          data={productList}
          onItemQuantityChanged={onItemQuantityChanged}
          updatingItemId={updatingItemId}
        />
      </View>
    );
  }, [
    AppStylesV2,
    unavailableItems,
    productList,
    styles,
    t,
    onItemQuantityChanged,
    updatingItemId,
  ]);

  const renderRemoveItemModal = useCallback(() => {
    return (
      <InfoModal
        ref={removeItemModalRef}
        primaryButton={{
          label: {key: 'Remove.Button'},
          action: removeCartItem,
          type: 'primary_default',
        }}
        secondaryButton={{
          label: {key: 'NoThanks.Button'},
          action: () => {},
          type: 'secondary_default',
        }}
        isOpen={false}
        titleLabel={{key: 'neopStore.Remove.Title'}}
        messageLabel={{key: 'neopStore.Remove.Description'}}
        icon={{
          name: 'mpTrashV2',
          iconSize: {width: 40, height: 40},
        }}
      />
    );
  }, [removeItemModalRef, removeCartItem]);

  const renderOftenBoughtTogether = useCallback(() => {
    return (
      <HorizontalProductsCarousel
        title={t('neopStore.Cart.Section')}
        addToCart={onAddOrIncrementItemQuantityPress}
        configuration={youMayAlsoLikeConfiguration}
        withHeartIcon={false}
        onViewMore={onViewMoreYouMayAlsoLike}
      />
    );
  }, [
    t,
    onAddOrIncrementItemQuantityPress,
    youMayAlsoLikeConfiguration,
    onViewMoreYouMayAlsoLike,
  ]);

  const renderFooterChildren = useCallback(() => {
    return (
      <View style={styles.footerChildrenContainer}>
        <Text
          label={t('neopStore.Cart.Label')}
          textSize="M"
          color={AppStylesV2.content_paragraph}
        />
        <AmountLabel
          amount={cartTotal?.grand_total ?? 0}
          textColor={AppStylesV2.content_body}
          amountSize="XL"
          decimalSize="M"
          currencySize="XL"
        />
      </View>
    );
  }, [styles.footerChildrenContainer, t, AppStylesV2, cartTotal?.grand_total]);

  const footerProps: IScreenFooterProps = React.useMemo(() => {
    return {
      children: renderFooterChildren(),
      primaryButton: primaryButton,
      secondaryButton: addMoreItemsButton,
      horizontal: true,
      style: styles.footerStyle,
    };
  }, [renderFooterChildren, primaryButton, addMoreItemsButton, styles]);

  return (
    <ScreenWithScroll
      contentStyle={{paddingHorizontal: 0}}
      onRefresh={onRefresh}
      headerProps={{
        closeIndicator: 'BOTH',
        headerLabel: {key: 'neopStore.Cart.Header'}, // TODO: translate
      }}
      footerProps={!showEmptyView ? footerProps : undefined}>
      {showEmptyView ? (
        renderEmptyComponent()
      ) : (
        <>
          {renderCartProducts()}
          {renderRemoveItemModal()}
          {renderOftenBoughtTogether()}
        </>
      )}
    </ScreenWithScroll>
  );
};

export default MarketPlaceCart;
