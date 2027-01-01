
import * as React from 'react';
import DigitalProductDetails from 'src/v2/features/marketplace/digital/components/DigitalProductDetails';
import style from './styles';
import useController from './useController';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {ProductSourceType} from 'src/v2/features/marketplace/api/marketplace.types';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import {View} from 'react-native';
import Quantity from 'src/v2/features/marketplace/components/quantity';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Text from 'src/v2/components/atoms/text';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {DigitalProductDetailsParams} from './types';
import PhysicalProductDetails from 'src/v2/features/marketplace/physical/components/PhysicalProductDetails';
import useHeaderActions from 'src/v2/features/marketplace/hooks/useHeaderActions';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import ScrollContainer from 'src/v2/components/atoms/scrollContainer';

const ProductDetails = (props: DigitalProductDetailsParams) => {
  const styles = useStyle(style);
  const {isBottomSheet = false} = props;

  const {AppStylesV2} = useTheme();
  const {
    screenTitle,
    endActions,
    productDetails,
    quantity,
    addToCartLoading,
    notifyMeStatus,
    isFocusedProductInStock,
    notifyMeLoading,
    productSourceType,
    productDetailsMapping,
    price,
    offerDetails,
    zainVoice,
    isGiftMode,
    showGiftInfoModal,
    onGiftViewCartPressed,
    onGiftAddMoreGiftsPressed,
    setShowGiftInfoModal,
    onAddToCartPressed,
    addQuantity,
    onNotifyMePressed,
    onBuyNowClick,
    t,
    updateCurrentProductDetails,
    setScreenTitle,
    onSharePressed,
    getProductDetails,
    setZainVoice,
    onSelectAndProceedZainVoice,
    setPrice,
  } = useController(props);
  const {rightActions} = useHeaderActions(
    isGiftMode ? ['cart'] : ['wishlist', 'cart']
  );

  const isDigital = productSourceType === ProductSourceType.Digital;
  const didClickOnNotifyStatus = productDetails
    ? (notifyMeStatus[productDetails.sku] ?? false)
    : true;
  const actionButtons = React.useMemo((): IScreenFooterProps => {
    if (!productDetails) {
      return {
        primaryButton: undefined,
        secondaryButton: undefined,
      };
    }
    if (isFocusedProductInStock) {
      if (isGiftMode) {
        return {
          primaryButton: {
            label: {key: t('DigitalPro.Cart.Title')}, // TODO: translate
            onPress: onAddToCartPressed,
            disabled: addToCartLoading,
            loading: addToCartLoading,
          },
          secondaryButton: undefined,
        };
      } else if (zainVoice?.isZainTopUpTab) {
        return {
          primaryButton: {
            label: t('SelectProceed.Button'),
            onPress: onSelectAndProceedZainVoice,
            disabled: addToCartLoading,
            loading: addToCartLoading,
          },
        };
      } else {
        return {
          primaryButton: {
            label: t('digitalMarketplace.buyNow'),
            onPress: onBuyNowClick,
            disabled: addToCartLoading,
            loading: addToCartLoading,
          },
          secondaryButton: {
            label: t('digitalMarketplace.addToCart'),
            onPress: onAddToCartPressed,
            disabled: addToCartLoading,
            loading: addToCartLoading,
          },
        };
      }
    }

    return {
      primaryButton: !didClickOnNotifyStatus
        ? {
            iconName: 'mpNotificationBellV2',
            label: t('NotifyMe.Button'),
            onPress: onNotifyMePressed,
            loading: notifyMeLoading,
          }
        : undefined,
      secondaryButton: didClickOnNotifyStatus
        ? {
            iconName: 'check',
            label: t('WeWillNotifyYou.Button'),
            onPress: () => {},
            loading: notifyMeLoading,
          }
        : undefined,
    };
  }, [
    productDetails,
    isFocusedProductInStock,
    didClickOnNotifyStatus,
    t,
    onNotifyMePressed,
    notifyMeLoading,
    isGiftMode,
    zainVoice?.isZainTopUpTab,
    onAddToCartPressed,
    addToCartLoading,
    onSelectAndProceedZainVoice,
    onBuyNowClick,
  ]);
  const renderPrices = React.useCallback(() => {
    const amount =
      (isDigital ? price?.digital?.price : price?.physical?.price) ?? 0;
    const isSpecialPrice = isDigital
      ? price?.digital?.isSpecialPrice
      : price?.physical?.isSpecialPrice;
    const totalAmount = amount * quantity;
    const originalPrice =
      (isDigital
        ? price?.digital?.originalPrice
        : price?.physical?.originalPrice) ?? 0;
    const originalTotalAmount = originalPrice * quantity;
    return (
      <View style={styles.priceContainer}>
        <Text
          label={t('Digitals.cart.totalPrice')}
          textSize="M"
          color={AppStylesV2.content_paragraph}
        />
        <AmountLabel
          amount={String(totalAmount)}
          amountSize="XL"
          currencySize="XL"
          decimalSize="L"
        />
        {!!isSpecialPrice && !!amount && !!originalPrice && (
          <View style={styles.oldPriceContainer}>
            <AmountLabel
              amount={String(originalTotalAmount)}
              amountSize="XS"
              currencySize="XS"
              decimalSize="XS"
              textColor={AppStylesV2.content_paragraph}
            />
            <View style={styles.oldPriceStrikethrough} />
          </View>
        )}
      </View>
    );
  }, [isDigital, price, quantity, t, AppStylesV2, styles]);

  const renderFooterChildren = React.useCallback(() => {
    if (didClickOnNotifyStatus || !isFocusedProductInStock) {
      return <PageSpace size={16} />;
    }
    return (
      <View>
        <View
          style={[
            styles.flexRow,
            styles.justifySpaceBetween,
            styles.quantityAndPrice,
            styles.footerChildrenContainer,
            styles.footerStyle,
          ]}>
          {renderPrices()}
          {!zainVoice?.isZainTopUpTab && (
            <Quantity
              showMinusIconOnly
              qty={quantity ?? 0}
              incrementItem={() => addQuantity(1)}
              decrementItem={() => addQuantity(-1)}
              iconSize={34}
              showLeftBtn={false}
            />
          )}
        </View>
        <PageSpace size={16} />
      </View>
    );
  }, [
    didClickOnNotifyStatus,
    isFocusedProductInStock,
    styles,
    renderPrices,
    zainVoice?.isZainTopUpTab,
    quantity,
    addQuantity,
  ]);

  const renderDetails = React.useCallback(() => {
    if (productSourceType === ProductSourceType.Digital) {
      return (
        <DigitalProductDetails
          quantity={quantity}
          updateQuantity={addQuantity}
          updateCurrentProductDetails={updateCurrentProductDetails}
          productDetails={productDetails ?? undefined}
          productDetailsMapping={productDetailsMapping}
          setScreenTitle={setScreenTitle}
          onSharePressed={onSharePressed}
          getProductDetails={getProductDetails}
          offerDetails={offerDetails}
          setZainVoice={setZainVoice}
          zainVoice={zainVoice}
          setPrice={setPrice}
          sku={props?.sku}
          childSku={props?.childSku}
          productSourceType={productSourceType}
          isBottomSheet={isBottomSheet}
        />
      );
    }

    if (productSourceType === ProductSourceType.Physical) {
      return (
        <PhysicalProductDetails
          quantity={quantity}
          updateQuantity={addQuantity}
          updateCurrentProductDetails={updateCurrentProductDetails}
          productDetails={productDetails ?? undefined}
          setScreenTitle={setScreenTitle}
          onSharePressed={onSharePressed}
          setPrice={setPrice}
          sku={props?.sku}
          childSku={props?.childSku}
          productSourceType={productSourceType}
          isBottomSheet={isBottomSheet}
        />
      );
    }

    return null;
  }, [
    productSourceType,
    quantity,
    productDetails,
    productDetailsMapping,
    offerDetails,
    zainVoice,
    props,
    isBottomSheet,
  ]);

  const renderContent = React.useCallback(() => {
    return (
      <>
        {renderDetails()}
        <InfoModal
          isOpen={showGiftInfoModal}
          sheetSize="S"
          onClose={() => setShowGiftInfoModal(false)}
          titleLabel={{key: 'digitalMarketplace.gift.popup.title'}} // Your Gift is Ready!
          messageLabel={{
            key: 'digitalMarketplace.gift.popup.message',//You can add more gifts to send together or view your cart to customize and send them
          }} // TODO: translate
          primaryButton={{
            label: {key: 'digitalMarketplace.gift.popup.viewCart'}, // View Carts
            action: onGiftViewCartPressed,
            type: 'primary_default',
          }}
          icon={{name: 'mpGiftConfirmationV2'}}
          secondaryButton={{
            label: {key: 'digitalMarketplace.gift.popup.moreGifts'}, // Add More Gifts
            action: onGiftAddMoreGiftsPressed,
            type: 'secondary_default',
          }}
        />
      </>
    );
  }, [
    onGiftAddMoreGiftsPressed,
    onGiftViewCartPressed,
    renderDetails,
    setShowGiftInfoModal,
    showGiftInfoModal,
  ]);

  // if (isBottomSheet) {
  //   return (
  //     <ScrollContainer
  //       style={{
  //         flex: 1,
  //         backgroundColor: AppStylesV2.background_light,
  //         paddingHorizontal: AppStylesV2.page_padding,
  //       }}>
  //       {renderContent()}
  //     </ScrollContainer>
  //   );
  // }
  return (
    <ScreenWithScroll
      
      title={screenTitle ?? ''}
      withBack
      endActions={!zainVoice?.isZainTopUpTab && endActions}
      noHorizontalPadding
      noBottomSafeArea
      useFloatingButtons
      skipScreenPaddingTop={isBottomSheet}
      headerProps={
        !isBottomSheet
          ? {
              closeIndicator: 'POP',
              rightActions: rightActions,
              headerLabel: productDetails?.name,
            }
          : {style: {backgroundColor: AppStylesV2.background_light}}
      }
      footerProps={
        isGiftMode
          ? {...actionButtons}
          : {
              ...actionButtons,
              horizontal: true,
              children: renderFooterChildren(),
              style: styles.footerStyle,
            }
      }
      contentStyle={
        isBottomSheet
          ? {backgroundColor: AppStylesV2.background_light}
          : undefined
      }
      style={
        isBottomSheet
          ? {backgroundColor: AppStylesV2.background_light}
          : undefined
      }>
      {renderContent()}
    </ScreenWithScroll>
  );
};

export default ProductDetails;
