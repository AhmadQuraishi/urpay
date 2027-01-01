import { useNavigation, useRoute } from '@react-navigation/core';
import moment from 'moment';
import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import FlipCard from 'react-native-flip-card';
import { ActivityIndicator } from 'src/components/ActivityIndicator';
import { AppHeader } from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2';
import Card from 'src/components/CardV2';
import ExpandingCardWitDetails from 'src/components/expandingCardWithDetails';
import LottieView from 'src/components/LottieView';
import PageContainer from 'src/components/PageContainer';
import Text from 'src/components/TextV2/TextV2';
import i18n from 'src/i18next/i18n';
import API from 'urpay/api';
import { SetIsTabsShowing, SetToast } from 'urpay/redux/redux.actions';
import GiftCouponCardCarousel from '../../components/GiftCouponCardCarousel';
import { useDispatch } from 'react-redux';
import IconsV2 from 'src/components/IconsV2';
import { GIFT_CARD_HEIGHT } from '../../util';
import { useTheme } from 'src/Theme/useTheme';
import { PageSpace } from 'urpay/components';
import Sound from 'react-native-sound';

const GIFT_ALREADY_OPEN = 'E230916';

export const NewGift = (props) => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const { giftOrderId } = route.params || {};
  const [loading, setLoader] = React.useState(true);
  const [showConfetti, setShowConfetti] = React.useState(false);
  const [showGiftCard, setShowGiftCard] = React.useState(false);
  const [showGiftCardFlipped, setShowGiftCardFlipped] = React.useState(false);
  const [showDetailsView, setShowDetailsView] = React.useState(false);
  const [occasionCards, setOccasionCards] = React.useState([]);
  const [giftCards, setGiftCards] = React.useState([]);
  const [giftDetails, setGiftDetails] = React.useState({});
  const [indicatorIndex, setIndicatorIndex] = React.useState(0);
  const stackCardsOffset = 12;
  const dispatch = useDispatch();
  const lottieRef = useRef(null);
  let confettiSound;
  React.useEffect(() => {
    getOrderDetails();
    updateOrderStatus();
    dispatch(SetIsTabsShowing(false));
    confettiSound = new Sound('money_prize.mp3', Sound.MAIN_BUNDLE, (error) => {
      if (error) {
        console.log('Failed to load the sound', error);
        return;
      }
    });
  }, []);

  const updateOrderStatus = async () => {
    try {
      const orderDetails = await API.API_Calls.Store.dmpMarkEGiftOpened({
        order_id: giftOrderId,
      });
      if (orderDetails.withError === true) {
        if (orderDetails.errorCode != GIFT_ALREADY_OPEN) {
          dispatch(
            SetToast(API.getErrorMessage(orderDetails.errorCode), 'danger')
          );
        }
      }
    } catch (error) {
      if (error.errorCode != GIFT_ALREADY_OPEN) {
        dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
      }
    }
  };

  const getOrderDetails = async () => {
    try {
      setLoader(true);
      const orderDetails = await API.API_Calls.Store.getDMPGiftDetails({
        order_id: giftOrderId,
        isSender: false,
      });
      if (orderDetails.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(orderDetails.errorCode), 'danger')
        );
      } else {
        setGiftDetails(orderDetails.body);
        fetchOccasions(orderDetails.body).then();
      }
    } catch (error) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
    }
  };

  const fetchOccasions = async (giftDetails) => {
    try {
      setLoader(true);
      const occasions = await API.API_Calls.General.getFirebaseEGiftCards();

      if (occasions?.length > 0) {
        const selectedOccasion = occasions?.filter(
          (occasion) => occasion.code === giftDetails.occasion_code
        );
        const selectedOccasionCard = selectedOccasion?.[0]?.cards?.find(
          (card) => card.code === giftDetails.banner_code
        );

        const vouchers = [];
        giftDetails.items?.forEach((item) => {
          item?.vouchers_items?.forEach((voucher) => {
            vouchers.push({
              ...item,
              vouchers_items: [voucher],
              gift_message: giftDetails.gift_message,
              gift_occasion_card: selectedOccasionCard,
            });
          });
        });
        setGiftCards(vouchers);
        if (selectedOccasionCard) {
          setOccasionCards(vouchers?.map((_) => selectedOccasionCard));
        }
      } else {
        dispatch(SetToast(API.getErrorMessage('E000000'), 'danger'));
      }
    } catch (error) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
    } finally {
      setLoader(false);
    }
  };

  const lineSeparator = React.useCallback((opacity, bottomPadding) => {
    return (
      <View
        style={{
          borderBottomColor: AppStylesV2.content_paragraph,
          opacity: opacity || 0.1,
          paddingBottom: bottomPadding || 12,
          marginBottom: 12,
          borderBottomWidth: 1,
          width: '100%',
        }}
      />
    );
  }, []);
  const giftDetailsData = [
    {
      label: t('EVoucher.GOpened.Label5', 'Sender name'),
      value: giftDetails.sender_name,
    },
    {
      label: t('EVoucher.GOpenedLabel3', 'Merchant name'),
      value: giftCards?.[indicatorIndex]?.seller_name,
    },
    {
      label: t('EVoucher.GOpened.Label4', 'Product name'),
      value: giftCards?.[indicatorIndex]?.name,
    },
    {
      label: t('EVoucher.GOpened.Label2', 'Sent on'),
      value:
        i18n.language === 'ar'
          ? moment(giftDetails?.created_at, 'YYYY-MM-DD').format('YYYY.MM.DD')
          : moment(giftDetails?.created_at, 'YYYY-MM-DD').format('DD.MM.YYYY'),
    },
    {
      label: t('Gifts.OrderDets.Label5', 'Expiration date'),
      value:
        i18n.language === 'ar'
          ? moment(
              giftCards?.[indicatorIndex]?.vouchers_items?.[0]?.expiry,
              'YYYY-MM-DD'
            ).format('YYYY.MM.DD')
          : moment(
              giftCards?.[indicatorIndex]?.vouchers_items?.[0]?.expiry,
              'YYYY-MM-DD'
            ).format('DD.MM.YYYY'),
    },
    {
      label: t('EVoucher.GOpened.Label1', 'Serial number'),
      value: giftCards?.[indicatorIndex]?.vouchers_items?.[0]?.serial_number,
    },
  ];
  return (
    <PageContainer
      bgColor={AppStylesV2.background_default}
      style={{
        paddingBottom: 24,
      }}
      withBottomPadding={false}
      withPadding={false}
      withScroll={false}
    >
      <AppHeader
        headerText={t('EVoucher.Gift.Header')}
        withHeaderIcon={true}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => {
            navigation.goBack();
          },
        }}
      />
      {loading ? (
        <ActivityIndicator />
      ) : (
        <View style={{ flex: 1 }}>
          {!showDetailsView ? (
            <>
              {/* Page Title */}
              {!showGiftCard && (
                <View
                  style={{
                    width: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingTop: 40,
                  }}
                >
                  <IconsV2
                    name="SuccessCheckColored"
                    fill={AppStylesV2.background_positive}
                    width={36}
                    height={36}
                  />
                  <Text
                    size={24}
                    weight={510}
                    color={AppStylesV2.content_heading}
                    style={{
                      maxWidth: '70%',
                      alignSelf: 'center',
                      paddingTop: 11,
                      textAlign: 'center',
                    }}
                  >
                    {t('EVoucher.Gift.Title')}
                  </Text>
                  <Text
                    size={18}
                    weight={510}
                    color={AppStylesV2.content_heading}
                    style={{
                      paddingTop: 6,
                      textAlign: 'center',
                    }}
                  >
                    {t('EVoucher.Gift.Title2')}
                  </Text>
                </View>
              )}

              {/* Animations */}
              {!showGiftCard && (
                <TouchableOpacity
                  activeOpacity={1}
                  style={{
                    position: 'absolute',
                    height: '100%',
                    width: '100%',
                    zIndex: 1000,
                  }}
                  onPress={() => {
                    setShowConfetti(true);
                    lottieRef?.current?.play();
                    confettiSound?.play();
                    setTimeout(() => {
                      setShowGiftCard(true);
                      setTimeout(() => {
                        setShowGiftCardFlipped(true);
                      }, 2000);
                    }, 1300);
                  }}
                >
                  <LottieView
                    ref={lottieRef}
                    name="GiftBox"
                    style={{ width: '100%', height: '100%' }}
                  />
                </TouchableOpacity>
              )}
              {showConfetti && <LottieView name="Confetti" />}

              <View
                style={{
                  display: 'flex',
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                {/* Gift Card */}
                {showGiftCard && (
                  <View
                    style={{
                      display: 'flex',
                      flex: 1,
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: '100%',
                      padding: 16,
                    }}
                  >
                    <FlipCard
                      style={{ paddingTop: 70 }}
                      friction={6}
                      perspective={1000}
                      flipHorizontal={true}
                      flipVertical={false}
                      flip={showGiftCardFlipped}
                      clickable={false}
                      onFlipEnd={() => {}}
                    >
                      <GiftCouponCardCarousel
                        giftsDataSource={occasionCards}
                        isOccasionCard={true}
                        offset={stackCardsOffset}
                        widthDropShadow
                      />
                      <GiftCouponCardCarousel
                        giftsDataSource={giftCards}
                        offset={stackCardsOffset}
                        giftCardHeight={GIFT_CARD_HEIGHT}
                        widthDropShadow
                        giftCardBrandStyles={{
                          borderRadius: 100,
                          resizeMode: 'cover',
                        }}
                      />
                    </FlipCard>
                  </View>
                )}

                {showGiftCard && (
                  <View
                    style={{
                      width: '100%',
                      marginBottom: 16,
                      paddingHorizontal: 16,
                    }}
                  >
                    <Button
                      disabled={!showGiftCardFlipped}
                      style={{ marginVertical: 10, width: '100%' }}
                      label={t('ViewDetails.Button')}
                      action={() => setShowDetailsView(true)}
                    />
                  </View>
                )}
              </View>
            </>
          ) : (
            <PageContainer
              withScroll
              withPadding={false}
              withBottomPadding={false}
              scrollViewProps={{
                style: { flex: 1 },
              }}
              style={{
                minHeight: '100%',
              }}
              bgColor="transparent"
            >
              <View style={{ flex: 1 }}>
                <Text
                  color={AppStylesV2.content_heading}
                  size={20}
                  weight={500}
                  style={{
                    textAlign: 'center',
                    alignSelf: 'center',
                    maxWidth: '68%',
                    marginTop: 24,
                  }}
                >
                  {t('EVoucher.GDeatails.Title', {
                    NAME: giftDetails.sender_name,
                  })}
                </Text>
                <View>
                  <GiftCouponCardCarousel
                    giftsDataSource={giftCards}
                    showCoupon
                    showIndicator
                    onSnapToItem={setIndicatorIndex}
                    offset={stackCardsOffset}
                    widthDropShadow
                    giftCardHeight={GIFT_CARD_HEIGHT}
                    giftCardBrandStyles={{
                      borderRadius: 100,
                      resizeMode: 'cover',
                    }}
                  />
                  <Card
                    backgroundColor={AppStylesV2.background_light}
                    style={{ marginVertical: 24, marginHorizontal: 16 }}
                  >
                    <ExpandingCardWitDetails
                      title={t('Digitals.Details.Label2', 'Gift details')}
                      withDivider={false}
                    >
                      <PageSpace size={6} />
                      {giftDetailsData.map((data, index) => {
                        return (
                          <View>
                            <Text
                              size={'14'}
                              weight={'regular'}
                              align={'left'}
                              color={AppStylesV2.content_body}
                              style={{ marginBottom: 4 }}
                            >
                              {data.label}
                            </Text>
                            <Text
                              size={'14'}
                              weight={'regular'}
                              align={'left'}
                              color={AppStylesV2.content_paragraph}
                              style={{}}
                            >
                              {data.value}
                            </Text>
                            {index !== giftDetailsData?.length - 1 &&
                              lineSeparator(0.1, 12)}
                          </View>
                        );
                      })}
                    </ExpandingCardWitDetails>
                  </Card>
                </View>
                <View style={{ flex: 1 }} />
                <View
                  style={{
                    width: '100%',
                    marginBottom: 16,
                    paddingHorizontal: 16,
                  }}
                >
                  <Button
                    style={{ marginVertical: 10, width: '100%' }}
                    label={t('general.Done')}
                    action={() => navigation.goBack()}
                  />
                </View>
              </View>
            </PageContainer>
          )}
        </View>
      )}
    </PageContainer>
  );
};
