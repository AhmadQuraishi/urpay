// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {DeviceEventEmitter, Linking, Platform, View} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';
import {useNavigation} from '@react-navigation/core';
import {ModalRoutes, PrivateRoutes as PRV_Routes} from 'src/routes/RoutesList';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {ListView} from 'src/components/ListView';
import {Dashboard_HeaderText} from 'src/container/dashboard/headerText';
import {Util} from 'urpay/utils';
import moment from 'moment';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {CardItem} from 'src/components/NGO/Cards.CartItems';
import {ExpandingListWrapper} from 'src/components/expandingListWrapper';
import {ActiveOrderCard} from 'src/components/foodPickupComponents/activeOrderCard';
import TextV2 from 'src/components/TextV2';
import {useFocusEffect} from '@react-navigation/native';
import languageUtil from 'urpay/utils/languageUtil';

type Props = {};
export const CurrentOrders = React.forwardRef((props: Props, ref) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const [loading, setLoader] = React.useState(false);
  const [currentOrder, setCurrent] = React.useState();

  useFocusEffect(
    React.useCallback(() => {
      const fetchOrder = async () => {
        await getCurrentOrder();
      };

      fetchOrder().then(() => console.log('Current Order Fetched'));
    }, [])
  );

  React.useEffect(() => {
    const event = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.FOOD_ORDER_STATUS_CHANGED,
      handleOrderStatusUpdate
    );
    return () => {
      event.remove();
    };
  }, []);

  const handleOrderStatusUpdate = () => {
    getCurrentOrder().then();
  };

  const getCurrentOrder = async () => {
    try {
      setLoader(true);
      const orders = await API.API_Calls.NGO.getOrderHistory({
        sort: 'new',
        paginated: 1,
        page: 1,
        limit: 10,
      });
      if (orders.withError === true) {
        dispatch(SetToast(API.getErrorMessage(orders.errorCode), 'danger'));
      } else {
        const currentOrders = orders.body.orders
          .filter(
            (order) =>
              order.status === 'accepted' ||
              order.status === 'paid' ||
              order.status === 'pending'
          )
          .slice(0, 3);
        setCurrent(currentOrders);
      }
      setLoader(false);
    } catch (e) {
      setLoader(false);
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };

  React.useImperativeHandle(ref, () => ({
    refreshList: getCurrentOrder,
  }));

  const expand = React.useCallback(() => {
    navigation.navigate(PRV_Routes.NGO.PAST_ORDERS);
  }, []);

  const expandView = async (id) => {
    navigation.navigate(ModalRoutes.NGO.ORDER_STATUS, {
      indexPressed: id,
      orderList: currentOrder,
    });
  };

  const openGoogleMaps = (lat, long) => {
    const latitude = lat;
    const longitude = long;
    const url = Platform.select({
      ios: `comgooglemaps-x-callback://?daddr=${latitude},${longitude}&directionsmode=driving`, // android: `geo:0,0?q=${latitude}،${longitude}`,
      android: `http://maps.google.com/maps?daddr=${latitude},${longitude}`,
    });

    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        return Linking.openURL(url);
      } else {
        return Linking.openURL(url);
      }
    });
  };

  const itemRender = ({item, index}) => {
    let order = item;
    let status = t(`foodPickup.${order.status}`);
    let color;
    if (order.status === 'accepted' || order.status === 'paid') {
      color = AppStylesV2.content_positive;
    } else {
      color = '#7b7a7a';
    }
    return (
      <View
        {...getTestId('View.7ef271c4-b832-46c1-8c17-56ee82d7f337')}
        style={{
          borderBottomWidth: currentOrder.length === index + 1 ? 0 : 0.5,
          borderColor: AppStylesV2.border_default,
          marginHorizontal: 5,
        }}>
        <CardItem
          {...getTestId('CardItem.4f0e5c20-3dbe-4b54-aa52-877c1370cd3b')}
          index={index}
          key={`CardItem.${index}`}
          orderId={item.id}
          place={'homepage'}
          image={item.merchantLogo}
          firstRowLeft={item.incrementId}
          secondRowRight={{
            amount: item.totalAmount,
            currency: `${t('foodPickup.sar')}`,
          }}
          secondRowLeft={
            i18n.language === 'ar' ? item.merchantNameAr : item.merchantName
          }
          thirdRowRightPt1={t('foodPickup.orderId')}
          thirdRowRightPt2={item?.serial}
          thirdRowLeft={{status, color, orderStatus: order.status}}
          fourthRowRightPt1={Util.Functions.FormatDateRelativeToToday2(
            item.createdAt
          )}
          fourthRowRightPt2={moment(item.createdAt).format('hh:mm A')}
          detailsArray={item.details}
          items={item.itemElements}
          press={() => expandView(item.id)}
          statusCode={item.orderStatus}
          rejectReason={item.restaurantRejectMessage}
          firstSection={
            item?.statusUpdated
              ? {
                  firstRowLeft: item?.is_dining_in
                    ? t('foodPickup.dineIn')
                    : t('foodPickup.pickUp'),
                  secondRowLeft: t(`foodPickup.orders.${item?.status}`),
                  duration: item?.counterDuration,
                  updateTime: item?.updateTime,
                }
              : null
          }
          locationLatLong={{
            locationX: item.locationX,
            locationY: item.locationY,
          }}
          address={languageUtil.translate({
            ar: item.merchantAddressAr,
            en: item.merchantAddress,
          })}
          icon={{
            name: 'Direction',
            color: AppStylesV2.secondary_yellow,
            width: 20,
            height: 20,
            onPress: () => openGoogleMaps(order.locationX, order.locationY),
          }}
          firstRowUnderCard={[
            {
              item: t('foodPickup.cart.amount'),
              value: Util.Functions.MoneyFormat(item.totalAmount),
              bold: true,
            },
            {
              item: t('foodPickup.cart.discount'),
              value: Util.Functions.MoneyFormat(item.discountAmount),
              bold: true,
            },
            {
              item: t('foodPickup.totalAmount'),
              value: Util.Functions.MoneyFormat(item.totalAmount),
              valueColor: AppStylesV2.content_negative,
              bold: true,
            },
            {
              item: t('foodPickup.InclusiveOfVAT'),
              itemColor: AppStylesV2.content_paragraph,
            },
          ]}
          actionLink={{
            action: () => {
              // share(order);
            },
            label: t('foodPickup.share'),
          }}
        />
      </View>
    );
  };
  const HeaderRender = () => {
    return (
      <Dashboard_HeaderText
        {...getTestId(
          'Dashboard_HeaderText.f682f2ca-d531-4f56-9503-a0786a802323'
        )}
        title={t('foodPickup.currentOrders')}
        seeAllAction={expand}
        iconText={t('foodPickup.myOrders')}
        titleSize={5}
        titleWeight={'bold'}
        style={{paddingHorizontal: 20}}
      />
    );
  };

  return (
    <>
      {loading === true ? (
        <View
          {...getTestId('View.ed2fec05-5df4-4292-972a-5535c8192a9c')}
          style={{alignItems: 'center', flex: 1}}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.5ad9ce4d-80fa-4853-8e61-9101c9b2ad9d'
            )}
            size={'small'}
          />
        </View>
      ) : currentOrder?.length > 0 ? (
        <ExpandingListWrapper
          {...getTestId(
            'ExpandingListWrapper.70423a9b-65d7-4671-9e82-d0bf296c3fbe'
          )}>
          {currentOrder?.map((item, index) => {
            return (
              <ActiveOrderCard
                {...getTestId(
                  'ActiveOrderCard.f36a7a0f-ed93-45fa-963b-b7872a6e5161' + index
                )}
                index={index}
                key={`ActiveOrderCard.${index}`}
                logoDetails={{name: item.merchantLogo, type: 'img'}}
                title={languageUtil.translate({
                  ar: item.merchantNameAr,
                  en: item.merchantName,
                })}
                subTitle={t(`foodPickup.${item.status}`)}
                rightText={`${moment(item.createdAt).format('hh:mm A')}`}
                leftBtn={{
                  label: t('foodPickup.viewDetails', 'View Details'),
                  action: () => expandView(item.id),
                }}
                rightBtn={{
                  label: t('foodPickup.showMap', 'Show on map'),
                  action: () => openGoogleMaps(item.locationY, item.locationX),
                }}
              />
            );
          })}
        </ExpandingListWrapper>
      ) : (
        <View
          {...getTestId('View.88a4b46f-84a4-49a9-9691-4912b35fd968')}
          style={{
            alignItems: 'flex-start',
            flex: 1,
          }}>
          <TextV2
            {...getTestId('TextV2.cb617e7e-141d-4815-b701-55ed849da608')}
            color={AppStylesV2.content_paragraph}
            size={'14'}>
            {t('foodPickup.noCurrentOrders', 'No Active orders')}
          </TextV2>
        </View>
      )}
    </>
  );
});
