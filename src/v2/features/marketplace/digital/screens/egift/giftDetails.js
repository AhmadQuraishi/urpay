import {useNavigation, useRoute} from '@react-navigation/core';
import moment from 'moment';
import React, {useCallback} from 'react';
import {StatusBar, View} from 'react-native';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {AppHeader} from 'src/components/AppHeaderV2';
import {Avatar} from 'src/components/Avatar';
import Text from 'src/components/TextV2/TextV2';
import {InfoCard} from 'src/components/InfoCard';
import i18n from 'src/i18next/i18n';
import API from 'urpay/api';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';
import GiftCouponCardCarousel from '../../components/GiftCouponCardCarousel';
import {useDispatch} from 'react-redux';
import PageContainer from 'src/components/PageContainer';
import {GIFT_CARD_HEIGHT} from '../../util';
import {useTheme} from 'src/Theme/useTheme';
import {useTranslation} from 'react-i18next';

const DMPEGiftDetails = (props) => {
  const {AppStylesV2} = useTheme();
  const route = useRoute();
  const navigation = useNavigation();
  const {giftOrderId, isSender} = route.params || {};
  const [loading, setLoader] = React.useState(false);
  const [itemDetails, setItemDetails] = React.useState({});
  const [selectedOccasionCard, setSelectedOccasionCard] = React.useState(null);
  const dispatch = useDispatch();
  const {t} = useTranslation();

  React.useEffect(() => {
    getOrderDetails().then();
    dispatch(SetIsTabsShowing(false));
  }, []);

  const getOrderDetails = async () => {
    try {
      setLoader(true);
      const orderDetails = await API.API_Calls.Store.getDMPGiftDetails({
        order_id: giftOrderId,
        isSender: isSender,
      });
      if (orderDetails.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(orderDetails.errorCode), 'danger')
        );
      } else {
        await fetchOccasions(orderDetails.body);
        setItemDetails(orderDetails.body);
      }
    } catch (error) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
    } finally {
      setLoader(false);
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
        const selectedCard = selectedOccasion?.[0]?.cards?.find(
          (card) => card.code === giftDetails.banner_code
        );
        setSelectedOccasionCard(selectedCard);
      } else {
        dispatch(SetToast(API.getErrorMessage('E000000'), 'danger'));
      }
    } catch (error) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
    } finally {
      setLoader(false);
    }
  };
  const getVoucherExpiryDates = React.useCallback(() => {
    try {
      const items = itemDetails?.items || [];
      const dates = [];
      items.forEach((itm) => {
        const vouchers = Array.isArray(itm?.vouchers_items)
          ? itm.vouchers_items
          : [];
        if (vouchers.length === 0) {
          console.log(
            '[EGiftDetails] item has no vouchers_items, item keys:',
            Object.keys(itm || {})
          );
        }
        vouchers.forEach((v) => {
          const expiryVal =
            v?.expiry || v?.expiration_date || v?.expireDate || v?.expiry_date;
          if (expiryVal) {
            dates.push(expiryVal);
          } else {
            console.log(
              '[EGiftDetails] voucher without expiry-like fields, keys:',
              Object.keys(v || {})
            );
          }
        });
      });
      // also check if API returns at order root level
      if (dates.length === 0 && Array.isArray(itemDetails?.vouchers_items)) {
        itemDetails.vouchers_items.forEach((v) => {
          const expiryVal =
            v?.expiry || v?.expiration_date || v?.expireDate || v?.expiry_date;
          if (expiryVal) {
            dates.push(expiryVal);
          }
        });
      }
      console.log('[EGiftDetails] collected voucher expiry dates:', dates);
      return dates;
    } catch (e) {
      console.log('[EGiftDetails] error while collecting expiry dates:', e);
      return [];
    }
  }, [itemDetails]);

  const getDerivedExpiredState = React.useCallback(() => {
    const now = moment();
    const apiExpired = Boolean(itemDetails?.is_expired);
    if (apiExpired) {
      const res = {isExpired: true, expiryDate: null};
      console.log('[EGiftDetails] derived state (apiExpired=true):', res);
      return res;
    }
    const dates = getVoucherExpiryDates();
    if (dates.length === 0) {
      const res = {isExpired: false, expiryDate: null};
      console.log('[EGiftDetails] derived state (no dates):', res);
      return res;
    }
    const allExpired = dates.every((d) => moment(d).isBefore(now));
    if (!allExpired) {
      const res = {isExpired: false, expiryDate: null};
      console.log('[EGiftDetails] derived state (partial/not expired):', res);
      return res;
    }
    // find the latest expiry among vouchers
    const maxDate = dates
      .map((d) => moment(d))
      .sort((a, b) => b.valueOf() - a.valueOf())[0];
    const res = {isExpired: true, expiryDate: maxDate};
    console.log('[EGiftDetails] derived state (all expired):', res);
    return res;
  }, [itemDetails, getVoucherExpiryDates]);

  const renderWarningMessage = useCallback(() => {
    return (
      <View style={{marginTop: 16, paddingHorizontal: 16}}>
        <InfoCard
          message={
            getDerivedExpiredState().expiryDate
              ? `${t('Gifts.DateExpired.Hint', 'This voucher has been expired on')} ${
                  i18n.language === 'ar'
                    ? moment(getDerivedExpiredState().expiryDate).format(
                        'YYYY.MM.DD'
                      )
                    : moment(getDerivedExpiredState().expiryDate).format(
                        'DD.MM.YYYY'
                      )
                }`
              : t('Gifts.DateExpired.Hint', 'This voucher has been expired')
          }
          withIcon
          iconName="Info"
          bgColor={AppStylesV2.background_light_negative}
          textColor={AppStylesV2.content_negative}
          containerStyle={{
            marginTop: 16,
            borderColor: AppStylesV2.content_negative,
            borderWidth: 1,
            borderRadius: 16,
          }}
          withBorder
        />
      </View>
    );
  }, [
    AppStylesV2.background_light_negative,
    AppStylesV2.content_negative,
    getDerivedExpiredState,
    t,
  ]);
  return (
    <PageContainer
      
      withPadding={false}
      withBottomPadding={false}
      withScroll={false}
      style={{backgroundColor: AppStylesV2.background_default}}>
      <AppHeader
        headerText={itemDetails.occasion_description}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => navigation.goBack(),
        }}
        bgColor={'transparent'}
      />
      {loading || !(itemDetails?.items?.length > 0) ? (
        <ActivityIndicator
          
        />
      ) : (
        <View
          
          style={{
            marginTop: StatusBar.currentHeight + AppStylesV2.header_height + 16,
            marginHorizontal: 16,
          }}>
          <View
            
            style={[
              AppStylesV2.shadow(),
              {
                backgroundColor: AppStylesV2.background_light,
                borderRadius: AppStylesV2.border_radius,
                paddingBottom: 34,
              },
            ]}>
            <Avatar
              type="icon"
              size={84}
              name="dmpSplit-egift-avatar"
              bgColor={AppStylesV2.background_default}
              style={{marginTop: -64}}
            />
            <View
              
              style={{alignItems: 'center', marginTop: 24}}>
              <Text
                
                size={24}
                weight={510}
                color={AppStylesV2.content_heading}>
                {isSender ? itemDetails.receiver_name : itemDetails.sender_name}
              </Text>
              <Text
                
                size={14}
                weight={510}
                color={AppStylesV2.content_paragraph}
                style={{marginTop: 8}}>
                {i18n.language === 'ar'
                  ? moment(itemDetails?.created_at, 'YYYY-MM-DD').format(
                      'YYYY.MM.DD'
                    )
                  : moment(itemDetails?.created_at, 'YYYY-MM-DD').format(
                      'DD.MM.YYYY'
                    )}
              </Text>

              <GiftCouponCardCarousel
                
                giftsDataSource={(itemDetails?.items || []).map((item) => {
                  return {
                    ...item,
                    gift_message: itemDetails.gift_message,
                    gift_occasion_card: selectedOccasionCard,
                  };
                })}
                showIndicator
                offset={12}
                widthDropShadow
                giftCardBrandStyles={{
                  borderRadius: 100,
                  resizeMode: 'cover',
                }}
                giftCardHeight={GIFT_CARD_HEIGHT}
              />

              {/* will use it on next enhancement sprint
               {isSender && getDerivedExpiredState().isExpired
                ? renderWarningMessage()
                : null} */}
            </View>
          </View>
        </View>
      )}
    </PageContainer>
  );
};

export default DMPEGiftDetails;
