// @flow

import getTestId from 'urpay/utils/getTestId';
import moment from 'moment';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import {
  DeviceEventEmitter,
  FlatList,
  Linking,
  Platform,
  NativeModules,
  RefreshControl,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';

import API from 'src/api';
import { ActivityIndicator } from 'src/components/ActivityIndicator';
import { PageSpace } from 'src/components/PageSpace/pageSpace';

import { Util } from 'urpay/utils';
import { AppHeader } from 'src/components/AppHeaderV2';
import { SwitcherTabs } from 'src/components/TabsV2/switcherTabs';
import { EmptyView } from 'src/components/emptyView';
import { ProductCard } from 'src/components/foodPickupComponents/productCard';
import { ModalRoutes } from 'src/routes/RoutesList';
import { RootReducer } from '../../../../../App';
import { SetIsTabsShowing } from 'urpay/redux/redux.actions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from 'src/Theme/useTheme';

export const NGOFoodPickUpPastOrders = (props) => {
  const { AppStylesV2 } = useTheme();
  const dispatch = useDispatch();
  const [pastOrders, setPastOrders] = React.useState([]);
  const [loader, setLoader] = React.useState(false); //remove
  const [refreshing, setRefreshing] = React.useState(false);
  const { t, i18n } = useTranslation();
  const [selectedTabIndex, setSelectedTabIndex] = React.useState(0);
  const [indexPressed, _setIndexPressed] = React.useState(null);
  const indexPressedRef = React.useRef(indexPressed);

  const setIndexPressed = (actions) => {
    indexPressedRef.current = actions;
    _setIndexPressed(actions);
  };
  const disputeRef = React.useRef();
  const disputeDetailsRef = React.useRef();
  const orderStatus = React.useRef();
  const searchValues = React.useRef();
  const [isLoadingOrders, setIsLoadingOrders] = React.useState(false);
  const [initialLoading, setInitialLoading] = React.useState(true);
  const pagination = React.useRef<{
    currentPage: number,
    pageSize: number,
    canLoadMore: boolean,
  }>({
    currentPage: 1,
    pageSize: 10,
    totalPages: 0,
    canLoadMore: false,
  });

  const params = props.route.params;

  const isDeepLink = params?.list_header === 'false';
  const { WidgetModuleiOS } = NativeModules;
  const { WidgetModuleAndroid } = NativeModules;

  React.useEffect(() => {
    const fetchData = async () => {
      if (isDeepLink) {
        // navigated via deep link, generate token first
        dispatch(SetIsTabsShowing(false));
        // await generateToken();
      }
      await getPastOrders();
    };

    fetchData().then();
  }, [isDeepLink]);

  React.useEffect(() => {
    const event = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.FOOD_ORDER_STATUS_CHANGED,
      handleOrderStatusUpdate
    );
    return () => {
      event.remove();
    };
  }, []);

  const expandView = async (id, status) => {
    setIndexPressed(id);
    if (selectedTabIndex === 0) {
      //orderStatus.current.open();
      props.navigation.navigate(ModalRoutes.NGO.ORDER_STATUS, {
        indexPressed: id,
        initialStatus: status,
      });
    }
  };

  const handleOrderStatusUpdate = () => {
    getPastOrders().then();
    //getPastDigitalOrders().then();
  };
  const onTabChanged = React.useCallback(
    async (selectedIndex) => {
      if (selectedIndex !== selectedTabIndex) {
        setSelectedTabIndex(selectedIndex);
        switch (selectedIndex) {
          case 0:
            //all transaction
            await getPastOrders();
            break;
          case 1:
            await getPastDigitalOrders();
            break;
          default:
            searchValues.current.requestUserRole =
              API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER;
          // await callAPI(0);
        }
      }
    },
    [selectedTabIndex]
  );

  const getPastDigitalOrders = async () => {
    setLoader(true);
    try {
      setPastOrders([]);
      setLoader(false);
    } catch (e) {
      setLoader(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  const getPastOrders = async () => {
    if (isLoadingOrders) {
      return;
    }

    pagination.current = {
      ...pagination.current,
      currentPage: 1,
      canLoadMore: true,
    };

    try {
      setLoader(true);
      setIsLoadingOrders(true);

      const result = await API.API_Calls.NGO.getOrderHistory({
        sort: 'new',
        paginated: 1,
        page: pagination.current.currentPage,
        limit: pagination.current.pageSize,
      });
      if (result.withError === true) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
        pagination.current = {
          ...pagination.current,
          canLoadMore: false,
        };
      } else {
        const totalPages = Math.ceil(
          result.body.total / pagination.current.pageSize
        );

        setPastOrders(result.body.orders.map((order) => ({ ...order })));
      }
    } catch (e) {
      pagination.current = {
        ...pagination.current,
        canLoadMore: false,
      };
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoader(false);
      setIsLoadingOrders(false);
      setInitialLoading(false);
    }
  };

  const handleLoadMore = async (): Promise<void> => {
    if (pagination.current.canLoadMore === false || isLoadingOrders) {
      return;
    }

    try {
      setIsLoadingOrders(true);
      pagination.current = {
        ...pagination.current,
        currentPage: pagination.current.currentPage + 1,
      };

      const result = await API.API_Calls.NGO.getOrderHistory({
        sort: 'new',
        paginated: 1,
        page: pagination.current.currentPage,
        limit: pagination.current.pageSize,
      });
      if (result.withError === true) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
        pagination.current = {
          ...pagination.current,
          canLoadMore: false,
        };
      } else if (!result.body?.orders?.length) {
        pagination.current = {
          ...pagination.current,
          canLoadMore: false,
        };
      } else {
        setPastOrders((prev) => {
          return [...prev, ...result?.body?.orders];
        });
      }
    } catch (e) {
      pagination.current = {
        ...pagination.current,
        canLoadMore: false,
      };
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setIsLoadingOrders(false);
      setInitialLoading(false);
    }
  };

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      await getPastOrders().then();
    } catch (e) {
      console.error(`onRefresh-${selectedTabIndex}`, e);
    } finally {
      setRefreshing(false);
    }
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

  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);
  const reOrder = (oldOrder) => {
    props.navigation.navigate(ModalRoutes.NGO.ORDER_STATUS, {
      indexPressed: oldOrder.id,
      initialStatus: oldOrder.status,
      reorder: true,
    });
  };

  const getOrderRate = (order) => {
    if (order.status === 'delivered') {
      return order.orderRate !== null ? order.orderRate : 0;
    }
    return false;
  };

  /*
   * NGO Order Status
   * - pending
   * - accepted
   * - paid
   * - delivered
   * - rejected
   * - canceled
   * - cancelled (this is ngo order status missplelled
   * - timedout
   * */
  const renderItem = (data) => {
    let order = data.item;
    let index = data.index;
    let date = moment.utc(order?.orderDetails[0]?.createdAt)?.local();
    let status;
    let color, bgColor;
    status = t(`foodPickup.ordersV2.${order.status}`, `${order.status}`);
    if (order.status === 'pending') {
      color = AppStylesV2.new_color_11; //waiting
      bgColor = AppStylesV2.new_background_color_20;
    } else if (order.status === 'accepted') {
      color = AppStylesV2.solid_color_12;
      bgColor = AppStylesV2.new_background_color_19;
    } else if (order.status === 'paid') {
      color = AppStylesV2.primary;
      bgColor = AppStylesV2.new_background_color_16;
      //AsyncStorage.setItem(`prepare_order_${order?.id}_to_widget`, 'true');
    } else if (order.status === 'delivered') {
      color = AppStylesV2.content_paragraph;
      bgColor = AppStylesV2.new_background_color_18;
      const prepareOrderToWidget = AsyncStorage.getItem(
        `prepare_order_${order?.id}_to_widget`
      );
      prepareOrderToWidget.then((res) => {
        if (res !== null) {
          const orderAddedToWidget = AsyncStorage.getItem(
            `order_${order?.id}_added_to_widget`
          );
          orderAddedToWidget.then(async (res) => {
            if (res === null) {
              await AsyncStorage.setItem(
                `order_${order?.id}_added_to_widget`,
                'true'
              );

              const widgetOrderObject = {
                id: order?.id,
                titleEn: order?.merchantName,
                titleAr: order?.merchantNameAr,
                imageURL: order?.merchantLogo,
                price: order?.totalAmount,
              };

              if (Platform.OS === 'android') {
                WidgetModuleAndroid?.addLastOrder(
                  JSON.stringify(widgetOrderObject)
                );
              } else {
                WidgetModuleiOS?.addLastOrder(
                  JSON.stringify(widgetOrderObject)
                );
              }
            }
          });
        }
      });
    } else {
      // cancelled, canceled, timedout, and rejected
      color = AppStylesV2.content_negative;
      bgColor = AppStylesV2.new_background_color_21;
    }

    const canReOrder = [
      'delivered',
      'cancelled',
      'timedout',
      'rejected',
    ].includes(order.status);

    return (
      <View
        {...getTestId('View.2ccd44de-c6d6-46cb-9f87-45d35a51357c.' + index)}
        key={index}
        style={{
          marginBottom: 8,
        }}
      >
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.3582a9f3-68ca-49ad-add0-e57d37b2931d.' + index
          )}
          onPress={() => expandView(order.id, order.status)}
        >
          <ProductCard
            {...getTestId(
              'ProductCard.e02abfe2-f112-46a3-aeca-aac1ce4712c3' + index
            )}
            index={index}
            key={`ProductCard.${index}`}
            title={
              i18n.language === 'ar' ? order.merchantNameAr : order.merchantName
            }
            orderRate={getOrderRate(order)}
            type={0}
            img={order.merchantLogo}
            tags={[
              {
                bgColor: AppStylesV2.background_default,
                style: {},
                text: status,
                textColor: color,
                type: bgColor,
              },
            ]}
            btn={
              canReOrder
                ? {
                    label: t('Reorder.IconicButton'),
                    icon: 'FoodReorder',
                    action: () => {
                      reOrder(order);
                    },
                  }
                : {}
            }
            amount={{ amount: order.totalAmount }}
          />
        </TouchableOpacity>
      </View>
    );
  };

  const share = (order) => {
    Util.Functions.Share(`
${t('foodPickup.shareText3', { orderNo: '#' + order?.incrementId })}\n
${t('foodPickup.merchantName')} ${order?.merchantName}\n
${t('foodPickup.orderItems')}\n${order?.items.map((elm) => {
      return (
        +elm.qty_ordered +
        ' ' +
        elm.name +
        ' ' +
        elm.price +
        ' ' +
        t('foodPickup.sar') +
        '\n'
      );
    })}
${t('foodPickup.totalAmount')} ${order?.totalAmount} ${t('foodPickup.sar')}\n
${t('foodPickup.orderDate')}${order?.createdAt}\n
${t('foodPickup.shareText5')}`);
  };

  const goBack = () => {
    if (props.navigation.canGoBack()) {
      props.navigation.goBack();
    }
  };

  const openDispute = () => {
    disputeRef.current.open('top');
  };
  const detailsDispute = () => {
    disputeDetailsRef.current.open('top');
  };

  const listHeader = React.useMemo(() => {
    return (
      <SwitcherTabs
        {...getTestId('SwitcherTabs.61fa1947-1395-4656-9ee8-0539a55b76db')}
        activeTab={selectedTabIndex}
        items={[
          t('digitalMarketplace.foodPickUp'),
          t('digitalMarketplace.digitalProducts'),
        ]}
        onPress={onTabChanged}
        style={{
          marginTop: 24,
          marginBottom: 32,
        }}
      />
    );
  }, [selectedTabIndex]);

  const listFooter = React.useCallback(() => {
    return (
      <View
        {...getTestId('View.133f9d45-c589-43f8-88bc-0941206550cc')}
        style={{
          paddingTop: pastOrders.length === 0 ? 40 : 0,
          paddingBottom: 40,
        }}
      >
        {isLoadingOrders && initialLoading && (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.43168cee-dd6b-4dd9-9311-a3f10f306253'
            )}
          />
        )}
      </View>
    );
  }, [isLoadingOrders]);

  return (
    <>
      <AppHeader
        headerText={t('foodPickup.pastOrdersV2', 'My Orders')}
        withHeaderIcon={true}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => {
            if (isDeepLink) {
              dispatch(SetIsTabsShowing(true));
            }
            props.navigation.goBack();
          },
        }}
      />
      <View
        {...getTestId('View.7bd49e32-d2c9-4ad1-a291-5d0345dbb844')}
        style={{
          paddingBottom: 65,
          paddingHorizontal: 16,
          marginTop: !params.listHeader ? 10 : null,
        }}
      >
        <FlatList
          {...getTestId('FlatList.131aad53-78d2-4570-9aed-f4e7019a3173')}
          contentContainerStyle={{ paddingBottom: 100 }}
          data={pastOrders}
          renderItem={renderItem}
          keyExtractor={(item) => `${item.id}_${item.version}`}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.1}
          bounces={true}
          ListFooterComponent={listFooter}
          ListHeaderComponent={params.listHeader ? listHeader : null}
          ListEmptyComponent={
            !initialLoading && pastOrders?.length === 0 ? (
              <EmptyView
                {...getTestId('EmptyView.bc852267-a608-4493-9c15-5361966b4417')}
                title={t('Digitals.Empty.Title')}
                description={t('Digitals.Empty.Description')}
                icon={{
                  name: 'PastOrdersList2',
                  withBackground: true,
                  fill: 'transparent',
                  iconSize: 56,
                }}
                containerStyle={{
                  paddingTop: 150,
                  paddingHorizontal: 16,
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: '100%',
                }}
              />
            ) : null
          }
          refreshControl={
            <RefreshControl
              {...getTestId(
                'RefreshControl.e1905df2-bc43-4f08-8b27-dd98a0007703'
              )}
              tintColor={AppStylesV2.primary}
              colors={[AppStylesV2.primary]}
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          }
          showsVerticalScrollIndicator={false}
        />
        <PageSpace
          {...getTestId('PageSpace.c0eedb6b-3934-4125-a12b-cff5706f4907')}
        />
      </View>
    </>
  );
};
