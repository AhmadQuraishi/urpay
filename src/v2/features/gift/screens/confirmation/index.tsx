import React, {useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Card from 'src/v2/components/atoms/card';
import useController from './controller';
import styles from './styles';
import CardWithImage from 'src/v2/components/organisms/cardWithImage';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import AlertBanner from 'src/v2/features/musand/components/alertBanner';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';
import CheckoutItems from 'src/v2/features/marketplace/components/checkoutItems';

const ConfirmationScreen: React.FC = () => {
  const style = useStyle(styles);
  const {
    cashAmountDetailsData,
    storeAmountDetailsData,
    selectedContact,
    selectedGift,
    giftMessage,
    contactName,
    contactInitials,
    handleStoreConfirm,
    handleConfirm,
    handleEditRecipient,
    handleEditOccasion,
    handleEditMessage,
    openProductDetails,
    setCart,
    setIsSubmitting,
    cart,
    isSubmitting,
    giftItems,
    isCashGift,
    itemsRef,
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(() => {
    return {
      headerLabel: {key: 'neopGifts.Confirmation.Title'},
      closeIndicator: 'POP',
    };
  }, []);

  const footerProps: IScreenFooterProps = useMemo(() => {
    return {
      primaryButton: {
        label: {key: 'Confirmation.Button'},
        onPress: isCashGift ? handleConfirm : handleStoreConfirm,
        loading: isSubmitting,
        disabled: isSubmitting,
      },
    };
  }, [handleConfirm, handleStoreConfirm, isCashGift, isSubmitting]);

  // Send To data - use CellView type with avatar
  const sendToData = useMemo(
    () => [
      {
        id: 'recipient',
        avatar: {
          text: contactInitials,
          badgeIconName: selectedContact?.isURPay ? 'UrpayBadge' : undefined,
          size: 'medium' as const,
        },
        title: contactName || selectedContact?.mobile || '-',
        subtitle: selectedContact?.mobile || '-',
        button: {
          id: 'edit-recipient',
          iconName: 'pen' as const,
          type: 'text_action' as const,
          onPress: () => handleEditRecipient(),
        },
      },
    ],
    [contactName, contactInitials, selectedContact, handleEditRecipient]
  );

  // Message data - KEY_VAL_CELL_VIEW type
  const messageData = useMemo(
    () => [
      {
        id: 'message',
        title: giftMessage?.trim() ? giftMessage : '-',
        subtitle: '',
        trailingIconProps: {name: 'pen', onPress: handleEditMessage},
      },
    ],
    [giftMessage, handleEditMessage]
  );

  return (
    <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
      {/* Cash Gift Alert */}
      {isCashGift && (
        <>
          <AlertBanner
            label={{key:"neopGifts.Confirmation.Hint"}}
            withRightArrow={false}
          />
          <PageSpace />
        </>
      )}

      {/* Store Gift - Items Section with CardWithImage */}
      {!isCashGift && (
        <>
          <CheckoutItems
            products={giftItems}
            onPress={openProductDetails}
            itemsRef={itemsRef}
            setCart={setCart}
            setLoading={setIsSubmitting}
            cart={cart}
            loading={isSubmitting}
          />
          <PageSpace />
        </>
      )}

      {/* Amount Details Section - CardDetails with header */}
      <CardDetails
        header={{label: {key: 'neopGifts.Confirmation.Section1'}}} 
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={isCashGift ? cashAmountDetailsData : storeAmountDetailsData}
      />
      <PageSpace />
      {/* Send To Section - CardDetails with header */}
      <CardDetails
        header={{label: {key: 'neopGifts.Confirmation.Section2'}}} 
        headerStyle={{gap: 0}}
        cellType={CellType.CELL_VIEW}
        data={sendToData}
        style={style.cardDetails}
      />
      <PageSpace />

      {/* Gift Cover Section - Card with SectionHeader and image */}
      {selectedGift?.themeData?.themeImageURL && (
        <Card>
          <SectionHeader
            header={{label: {key: 'neopGifts.Confirmation.Section3'}}} 
            tailIcon={{
              name: 'OutlinedEditPen',
              type: BUTTON_TYPES.HERO_DEFAULT_1,
              onPress: handleEditOccasion,
            }}
          />
          <PageSpace />
          <CardWithImage
            imageName={selectedGift?.themeData?.coverImage}
            cardHeight={getScaleSize(355)}
            imageHeight={getScaleSize(355)}
            style={{marginBottom: 8}}
          />
        </Card>
      )}
      <PageSpace />
      {/* Message Section - CardDetails with header */}
      <CardDetails
        header={{label: {key: 'neopGifts.Confirmation.Section4'}}} 
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={messageData}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(ConfirmationScreen);
