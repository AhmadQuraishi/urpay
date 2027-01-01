import React, { useMemo } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import View from 'src/v2/components/atoms/view';
import AnimatedContent from 'src/v2/components/molecules/animatedContent';
import BankCard from 'src/v2/components/molecules/bankCard';
import Screen from 'src/v2/components/templates/screens/screen';
import IconButton from 'src/v2/components/atoms/iconButton';
import Button from 'src/v2/components/atoms/button';
import CardDetailsWithTransactions from 'src/v2/components/organisms/cardDetailsWithTransactions';
import style from './styles';
import { useStyle } from 'src/Theme/useStyle';
import useCardsDashboardController from './controller';
import CardWithDetails from 'src/v2/components/organisms/cardDetails';
import { RouteProp } from '@react-navigation/native';
import { NavigationProp } from '@react-navigation/native';
import { SPayModule, AppleWalletModule } from './components';
import { Util } from 'src/util';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import Carousel from 'src/v2/components/atoms/carousel';
import { CARD_STATUS, CARD_TYPE, Constants } from '../../util/constants';

import { LockUnlockCard } from './components/LockUnlockCard';
import { ShowCardDetails } from './components/ShowCardDetails';
import { CardUtils } from 'src/v2/features/cards/util';
import { getScreenWidth } from 'urpay/utils/dimensionsUtil';
import DeliveryStatusBar from 'src/v2/features/cards/screens/dashboard/components/DeliveryStatusBar';
import { EntitlementWrapper } from 'src/components/entitlementWrapper';

interface CardsDashboardProps {
  route: RouteProp<{ params: { index?: number; vPan?: string } }, 'params'>;
  navigation: NavigationProp<any>;
}

const CardsDashboard: React.FC<CardsDashboardProps> = (props) => {
  const viewStyles = useStyle(style);
  const { index = 0, vPan } = props.route?.params || {};
  const cardConstants = new Constants();

  const {
    cardType,
    cardsDetails,
    cardList,
    onCardChange,
    benefits,
    getCardConfig,
    selectedCardIndex,
    vpan,
    currentCard,
    securityInfo,
    onViewBenefits,
    AppStylesV2,
    navigation,
    carouselRef,
    isLoadingCards,
    currentCardStatus,
    shouldShowActivateButton,
    shouldShowSetPinButton,
    handleActivate,
    handleSetPin,
    isSettingsEnabled,
  } = useCardsDashboardController({ index, vPan });

  // Only show skeleton on initial load, not during card switching
  const [isInitialLoad, setIsInitialLoad] = React.useState(true);
  const showSkeleton = isLoadingCards && isInitialLoad;

  React.useEffect(() => {
    if (!isLoadingCards && isInitialLoad) {
      setIsInitialLoad(false);
    }
  }, [isLoadingCards, isInitialLoad]);

  // Keep previous card list to display during refresh (prevents skeleton flash)
  const previousCardList = React.useRef<any[]>([]);
  const displayCardList =
    cardList.length > 0 ? cardList : previousCardList.current;

  React.useEffect(() => {
    if (cardList.length > 0) {
      previousCardList.current = cardList;
    }
  }, [cardList]);

  // Ensure selected index is always within valid range
  const safeSelectedIndex = useMemo(() => {
    return Math.min(
      Math.max(0, selectedCardIndex),
      Math.max(0, displayCardList.length - 1)
    );
  }, [selectedCardIndex, displayCardList.length]);

  // Enrich card data with security info to force FlatList re-render
  const enrichedCardList = useMemo(() => {
    return displayCardList.map((card, idx) => ({
      ...card,
      _securityInfo: idx === safeSelectedIndex ? securityInfo : null,
    }));
  }, [displayCardList, securityInfo, safeSelectedIndex]);

  // Scroll to selected card when cards transition from empty to loaded (initial mount + after refresh)
  const previousActualCardListLength = React.useRef(0);
  React.useEffect(() => {
    const wasEmpty = previousActualCardListLength.current === 0;
    const hasItems = cardList.length > 0;
    const validIndex = Math.min(selectedCardIndex, cardList.length - 1);

    if (carouselRef.current && wasEmpty && hasItems && validIndex > 0) {
      // Small delay ensures carousel is mounted and measured
      setTimeout(() => {
        carouselRef.current?.scrollTo(validIndex, undefined, false);
      }, 100);
    }

    previousActualCardListLength.current = cardList.length;
  }, [cardList.length, selectedCardIndex]);

  const renderCarouselItem = React.useCallback(({ item, index }: any) => {
    if (!item || !item?.cardProduct || !item.cardDetails) {
      return null;
    }

    const productCode = item.cardProduct.productCode;
    const cardDetails = item.cardDetails;
    const cardDesign = cardDetails.cardDesign || '';

    const cardUrl = CardUtils.Functions.CardBackground(
      productCode,
      cardDetails?.cardStatus,
      cardDesign!
    );

    return (
      <BankCard
        forceLTRContent={true}
        width={getScreenWidth(86)}
        height={getScreenWidth(86) * 0.63}
        cardBGImg={cardUrl}
        productCode={productCode}
        cardNumber={cardDetails?.MaskedPan}
        cardHolderName={cardDetails.fullName}
        isLocked={cardDetails.cardStatus === CARD_STATUS.TEMPORARY_BLOCK}
      />
    );
  }, []);

  const currentCardGradient = useMemo(() => {
    const cardDesign = cardsDetails?.cardDesign || '';
    const keyWithSuffix = `backgorundGradient${cardDesign}`;
    const gradient = currentCard?.[keyWithSuffix]
      ? currentCard[keyWithSuffix]
      : currentCard?.backgorundGradient;
    if (gradient && gradient.start && gradient.end) {
      return [gradient.start, gradient.end];
    }
    return [viewStyles.startGradient, viewStyles.endGradient];
  }, [currentCard, cardsDetails, viewStyles]);

  const ActionsView = React.useMemo(() => {
    return (
      <View
        key={vpan}
        style={viewStyles.iconButtonsContainer}
        skeleton={showSkeleton}
      >
        <View style={{ flex: 1 }}>
          <ShowCardDetails />
        </View>
        <View style={{ flex: 1 }}>
          <LockUnlockCard />
        </View>
        <View style={{ flex: 1 }}>
          <IconButton
            iconName="Settings"
            label={{ key: 'Settings.Button' }}
            type="secondary_default"
            textColor={AppStylesV2.content_action_light}
            onPress={() =>
              (navigation as any).navigate(PrivateRoutes.CARDS.CARDS_SETTINGS)
            }
            style={{ flex: 1 }}
            disabled={!isSettingsEnabled}
          />
        </View>
      </View>
    );
  }, [
    AppStylesV2.content_action_light,
    isSettingsEnabled,
    navigation,
    viewStyles.iconButtonsContainer,
    showSkeleton,
  ]);

  return (
    <LinearGradient colors={currentCardGradient} style={{ flex: 1 }}>
      <Screen
        style={{ backgroundColor: 'transparent' }}
        contentStyle={{ paddingHorizontal: 0, paddingVertical: 0 }}
        headerProps={{
          headerLabel: {
            key:
              getCardConfig(
                displayCardList[safeSelectedIndex]?.cardProduct?.productCode,
                displayCardList[safeSelectedIndex]?.cardDetails?.cardDesign
              )?.title || '---',
          },
          headerWeight: 'bolder',
          closeIndicator: 'POP',
          type: 'action',
          rightActions: [
            {
              iconName: 'plus',
              iconSize: 26,
              onPress: () => {
                navigation.navigate(
                  PrivateRoutes.CARDS.ISSUANCE.OPTIONS as never
                );
              },
            },
          ],
        }}
      >
        <AnimatedContent
          topChild={
            <View style={viewStyles.contentContainer} skeleton={showSkeleton}>
              <View style={[viewStyles.carouselContainer]}>
                {displayCardList.length > 0 ? (
                  <Carousel
                    data={enrichedCardList}
                    itemHeight={getScreenWidth(90) * 0.63}
                    itemWidth={getScreenWidth(90)}
                    onSnapToItem={onCardChange}
                    mode="parallax"
                    // isCenter={displayCardList.length > 1}
                    // start={displayCardList.length === 1 ? 25 : undefined}
                    // end={displayCardList.length === 1 ? 25 : undefined}
                    renderItem={renderCarouselItem}
                    ref={carouselRef}
                  />
                ) : (
                  // Placeholder shown only on initial load (when no cards have ever been loaded)
                  <View
                    style={{ alignItems: 'center', justifyContent: 'center' }}
                  >
                    <View
                      skeleton={true}
                      style={{
                        height: 226,
                        width: Util.Functions.GetDeviceDimensions().width - 50,
                        borderRadius: 16,
                      }}
                    />
                  </View>
                )}

                {/* Activate Card Button - shown when card status is PENDING_ACTIVATION or PENDING_ISSUANCE */}
                {shouldShowActivateButton && (
                  <View style={viewStyles.buttonContainer}>
                    <Button
                      label={{ key: 'Activate.Button' }}
                      type="secondary_default"
                      onPress={handleActivate}
                      iconName="activateCard"
                      appearance="button_medium"
                    />
                  </View>
                )}

                {/* Set PIN Code Button - shown when PinStatus is '40' or card is PIN_TRIES_EXCEEDED */}
                {shouldShowSetPinButton && (
                  <View style={viewStyles.buttonContainer}>
                    <Button
                      label={{
                        key:
                          currentCardStatus ===
                          cardConstants.CARD_STATUS.PIN_TRIES_EXCEEDED
                            ? 'RestPINCode.Button'
                            : 'SetPINCode.Button',
                      }}
                      type="secondary_default"
                      onPress={handleSetPin}
                      iconName="card3Dots"
                    />
                  </View>
                )}
              </View>
            </View>
          }
          bottomChild={
            <View style={{ gap: 24 }} skeleton={showSkeleton}>
              {ActionsView}

              {Util.Functions.IsIOS() ? <AppleWalletModule /> : <SPayModule />}
              {cardType === CARD_TYPE.PHYSICAL && (
                <EntitlementWrapper
                  pageKey={Util.Constants.ITEM_ENTITLEMENTS.OTO_CARD_DELIVERY}
                >
                  <DeliveryStatusBar key={vpan} vPan={vpan} />
                </EntitlementWrapper>
              )}
              {vpan && (
                <CardDetailsWithTransactions
                  key={vpan}
                  navigationConfig={{
                    header: {
                      title: { key: 'neopCards.TransTT.Title1' },
                      subtitle: { key: 'neopCards.TransTT.Des1' },
                    },
                    filters: {
                      available: ['TRANSACTION_TYPE', 'CARD'],
                    },
                    hideAccountStatement: true,
                    hideBanner: true,

                    params: {
                      vpan: vpan,
                    },
                  }}
                />
              )}

              <View>
                <CardWithDetails
                  header={{
                    label: { key: 'neopCards.MadaBenift.Section1' },
                    onPress: onViewBenefits,
                  }}
                  data={benefits || []}
                  style={viewStyles.benefitsContainer}
                  skeleton={showSkeleton}
                />
              </View>
            </View>
          }
        ></AnimatedContent>
      </Screen>
    </LinearGradient>
  );
};
export default CardsDashboard;
