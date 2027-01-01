import React from 'react';
import {View} from 'react-native';
import useController from './useController';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';
import {RequestMoney} from 'src/components/kidRequestMoney/requestMoney';
import RedeemMokafaaBanner from 'src/v2/features/marketplace/components/RedeemMokafaaBanner';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CheckoutItems from 'src/v2/features/marketplace/components/checkoutItems';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import CheckoutInfoCard from 'src/v2/features/marketplace/components/checkoutInfoCard';
import BottomSheet from 'src/v2/components/organisms/bottomSheet';
import {getScreenHight} from 'urpay/utils/dimensionsUtil';
import PromoCoupons from 'src/v2/features/marketplace/digital/components/PromoCoupons';
import {GetDMPInquiryResItemType} from 'src/v2/features/marketplace/api/marketplace.types';
import MarketPlaceCartProductsList from 'src/v2/features/marketplace/components/MarketPlaceCartProductsList';
import ManageDelivaryAdresses from 'src/v2/features/marketplace/components/manageDeliveryAddresses';

const MarketPlaceCheckout = () => {
  const {
    t,
    styles,
    products,
    openProductDetails,
    submitting,
    handlePayAction,
    handleSendAsGift,
    loading,
    promoObject,
    promoData,
    pureData,
    sectionLabels,
    cardData,
    insufficientBalanceModalRef,
    requestMoneyRef,
    kidAction,
    onCloseRequestMoney,
    isVirtual,
    withAmount,
    promosRef,
    deliveryAddressessRef,
    itemsRef,
    selectedLocation,
    setSelectedLocation,
    applyPromoCode,
    onItemQuantityChanged,
  } = useController();
  const SHEET_HEIGHT = getScreenHight();
  const onPromoSelection = (promo: GetDMPInquiryResItemType) => {
    applyPromoCode(promo);
    promosRef.current?.close();
  };
  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neopStore.Checkout.Header'},
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        horizontal: true,
        primaryButton: {
          label: {key: 'foodPickup.placeOrder'},
          amount: withAmount,
          loading: submitting || loading,
          disabled: submitting || loading,
          onPress: handlePayAction,
        },
        secondaryButton: isVirtual
          ? {
              label: {key: 'DigitalPro.Cart.Title'},
              onPress: handleSendAsGift,
              loading: submitting || loading,
              disabled: submitting || loading,
            }
          : undefined,
      }}>
      <PageSpace size={24} />
      <CheckoutItems products={products} onPress={openProductDetails} />

      <View style={styles.descriptionContainer}>
        {!isVirtual  ? (
          <>
            <PageSpace size={16} />
            <CheckoutInfoCard
              onPress={() => deliveryAddressessRef.current?.open()}
              title={sectionLabels.delivery}
              description={selectedLocation?.locationName}
              skeleton={loading}
            />
          </>
        ) : null}

        <PageSpace size={16} />
        <CheckoutInfoCard
          onPress={() => promosRef.current?.open()}
          title={sectionLabels.promo}
          description={promoObject.promoCodeValue}
          skeleton={loading}
        />

        <RedeemMokafaaBanner containerStyles={styles.mv24} />

        <PageSpace size={16} />
        <CardDetails
          // contentStyle={viewStyle.cellContent}
          header={{label: sectionLabels.card}}
          data={cardData}
          withCheckBox={false}
          skeleton={loading}
          cellType={CellType.KEY_VAL_CELL_VIEW}
        />
        <PageSpace size={16} />
        <InsufficientBalanceModal
          ref={insufficientBalanceModalRef}
          kidAction={kidAction}
        />
        <RequestMoney ref={requestMoneyRef} onClose={onCloseRequestMoney} />
        <BottomSheet
          ref={itemsRef}
          // maxHeight={SHEET_HEIGHT}
          // snapPoint={SHEET_HEIGHT}
          
          overlayStyle={{paddingHorizontal: 0}}
          style={{paddingHorizontal: 0}}
          title={{key:'digitalMarketplace.checkout.popup.items.title'}}//{t('TODO:', 'Items')}
          subtitle={{key: "digitalMarketplace.checkout.popup.items.subtitle"}}//{t('TODO:', 'All items in your cart')}
          sheetSize='M'
          >
          <MarketPlaceCartProductsList
            data={products}
            onItemQuantityChanged={onItemQuantityChanged}
          />
        </BottomSheet>
        <PromoCoupons ref={promosRef} onPromoSelection={onPromoSelection} />
        <BottomSheet ref={deliveryAddressessRef} scrollEnabled={false}>
          <View style={styles.sheetContainer}>
            <ManageDelivaryAdresses
              handleClose={() => {
                deliveryAddressessRef.current?.close();
              }}
              handleOnSelect={(location) => {
                setSelectedLocation(location);
                deliveryAddressessRef.current?.close();
              }}
              selectedLocation={selectedLocation}
            />
          </View>
        </BottomSheet>
      </View>
    </ScreenWithScroll>
  );
};
export default MarketPlaceCheckout;
