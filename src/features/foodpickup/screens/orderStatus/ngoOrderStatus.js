// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import PageContainer from 'src/components/PageContainer';
import {useTranslation} from 'react-i18next';
import {DeviceEventEmitter, Image, View} from 'react-native';
import {useDispatch} from 'react-redux';

import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import Text from 'src/components/Text';

import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {StatusBar} from './statusBar';
import {Location} from './location';
import {OrderDetails} from './orderDetails';
import {PaymentDetails} from './PaymentDetails';
import {Share} from './share';
import {Util} from 'urpay/utils';
import CancelOrder from '../cancelOrder/CancelOrder';
import {OrderReceived} from './orderReceived';
import Payment from './payment';
import {UserCarArrived} from './arrived';
import TextV2 from 'src/components/TextV2';
import {AppHeader} from 'src/components/AppHeaderV2';
import CardV2 from 'src/components/CardV2';
import OrderBranch from './orderBranch';
import {PopUpCard} from 'src/components/popUpCard';
import UseFoodPickupCart from 'src/hooks/useFoodPickupCart';
import {ClearCart} from '../menuItemDetails/clearCart';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ModalRoutes} from 'src/routes/RoutesList';
import _, {debounce} from 'lodash';
import moment from 'moment';
import OrderRating from '../orderRating';
import ButtonV2 from 'src/components/ButtonV2';
import StarRating from 'src/components/NGO/StarRating';
import type {NGOCART} from '../menuItemDetails';
import {RootReducer} from '../../../../../App';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {Platform, NativeModules} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const NGOOrderStatus = ({route, props}): React.Node => {
  const {indexPressed, initialStatus, reorder, actionType} = route.params;
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const hasOrderBeenCanceled = React.useRef(false);
  const orderStatusModalRef = React.useRef();

  const [config, setConfig] = React.useState(null); // [from api: workerInterval in milliseconds, orderTime in seconds]
  const [isRunning, setIsRunning] = React.useState(false); // calling order API flag
  const intervalRef = React.useRef(null);
  const [order, setOrder] = React.useState();
  const [counter, setCounter] = React.useState(0);
  const [initStatus, setInitStatus] = React.useState(initialStatus);
  const [preparationTimedOut, setPreparationTimedOut] = React.useState(false);
  const [isOrderReceivedEnabled, setIsOrderReceivedEnabled] =
    React.useState(false);
  const [orderType, setOrderType] = React.useState('personal');
  const [disabled, setDisabled] = React.useState(true);
  const [showOrderBranchModal, setShowOrderBranchModal] =
    React.useState(reorder);
  const branchClosedRef = React.useRef();
  const {cart, removeCart, validateAndSaveCart, isValidating} =
    UseFoodPickupCart();
  const clearCarRef = React.useRef();
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isGeneratingToken, setIsGeneratingToken] = React.useState(false);

  const isDeeplink = route?.params?.actionType !== undefined;
  const {WidgetModuleiOS} = NativeModules;
  const {WidgetModuleAndroid} = NativeModules;
  const [rejectionReasons, setRejectionReasons] = React.useState([]);
  const [cancelStatus, setCancelStatus] = React.useState('');

  React.useEffect(() => {
    NGOConfigurations().then();
  }, []);

  React.useEffect(() => {
    const fetchData = async () => {
      if (isDeeplink) {
        await generateToken().then(() => {
          if (actionType === 'reorder') {
            setShowOrderBranchModal(true);
          }
        });
        dispatch(SetIsTabsShowing(false));
      }

      getOrderShown(indexPressed).then();
    };

    fetchData().then();
  }, [isDeeplink, actionType]);

  React.useEffect(() => {
    const updateIsRunning = (newStatus) => {
      if (
        newStatus === 'canceled' ||
        newStatus === 'cancelled' ||
        newStatus === 'rejected' ||
        newStatus === 'timedout'
      ) {
        setIsRunning(false);
        clearInterval(intervalRef.current);
      } else if (newStatus === 'delivered') {
        setTimeout(() => {
          handleModalAutoOpen().then();
        }, 200);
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
        setIsRunning(false);
        clearInterval(intervalRef.current);
      } else if (newStatus === 'paid') {
        AsyncStorage.getItem(`prepare_order_${order?.id}_to_widget`).then(
          async (res) => {
            if (res === null) {
              await AsyncStorage.setItem(
                `prepare_order_${order?.id}_to_widget`,
                'true'
              );
            }
          }
        );
        setIsRunning(true);
      } else {
        setIsRunning(true);
      }
    };
    const cancelationReasons = (newStatus) => {
      if (
        (newStatus === 'pending' || newStatus === 'accepted') &&
        cancelStatus !== newStatus
      ) {
        callCancelationReasonsAPI(newStatus).then();
        setCancelStatus(newStatus);
      }
    };

    if (order) {
      updateIsRunning(order?.status);
      cancelationReasons(order?.status);
    }
  }, [order]);

  React.useEffect(() => {
    if (config && isRunning) {
      const interval = setInterval(() => {
        getOrderShown(indexPressed).then();
        setCounter((prevState) => prevState + 1);
      }, config?.workerInterval);

      intervalRef.current = interval;
    }

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [config?.workerInterval, isRunning]);

  React.useEffect(() => {
    if (order && order?.status !== initStatus) {
      setInitStatus(order?.status);
      DeviceEventEmitter.emit(
        Util.Constants.EVENTS_LIST.FOOD_ORDER_STATUS_CHANGED
      );
    }
  }, [order, initStatus]);

  const isNewOrder = (orderDate) => {
    const orderCreationDate = new Date(orderDate);
    const thresholdDate = new Date(); // Current date and time
    thresholdDate.setMinutes(thresholdDate.getMinutes() - 5); // 5 minutes before

    return orderCreationDate > thresholdDate;
  };

  const handleModalAutoOpen = async () => {
    if (isNewOrder(order?.createdAt)) {
      try {
        const orderKey = `orderRatingAutoOpen_${order?.id}`;
        const hasAutoOpened = await AsyncStorage.getItem(orderKey);
        if (hasAutoOpened === null) {
          setIsModalOpen(true);
          await AsyncStorage.setItem(orderKey, 'true');
        }
      } catch (error) {
        console.error('Error accessing AsyncStorage:', error);
      }
    }
  };

  const handleEndTimer = () => {
    if (order?.status === 'paid') {
      setPreparationTimedOut(true);
    }
  };

  const handleArrived = () => {
    setIsOrderReceivedEnabled(true);
  };

  const generateToken = async () => {
    try {
      setIsGeneratingToken(true);
      const ngoToken = await API.API_Calls.NGO.getNGOToken({purpose: 'ngo'});
      if (ngoToken.withError === true) {
        setIsGeneratingToken(false);
        RootReducer.dispatch(
          SetToast(API.getErrorMessage(ngoToken.errorCode), 'danger')
        );
      } else {
        API.setNGOHeaderData({
          Authorization: ngoToken?.body?.type + ngoToken?.body?.token,
        });
        API.setHeaderData({
          Authorization: ngoToken?.body?.type + ngoToken?.body?.token,
        });
      }
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    } finally {
      setIsGeneratingToken(false);
    }
  };

  const callCancelationReasonsAPI = async (newStatus: string) => {
    try {
      const response = await API.API_Calls.NGO.getRejectionReasons({
        status: newStatus,
      });
      if (response?.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setRejectionReasons(response?.body);
      }
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    } finally {
      setIsGeneratingToken(false);
    }
  };

  const NGOConfigurations = async () => {
    try {
      const response = await API.API_Calls.NGO.getNGOConfigurations();
      if (response?.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setConfig(response?.body);
      }
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };

  const handleNewOrderStatus = () => {
    getOrderByIdFromAPI().then();
  };

  const closeModal = () => {
    navigation.goBack();
  };

  const getOrderShown = async (orderId) => {
    try {
      const orderById = await API.API_Calls.NGO.getOrderDetailsByID({
        orderId: orderId,
      });
      setOrder(orderById?.body?.order);
      setOrderType(orderById?.body?.order?.orderType);
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };

  const getOrderByIdFromAPI = async () => {
    try {
      const orderById = await API.API_Calls.NGO.getOrderDetailsByID({
        orderId: indexPressed,
      });
      setOrder((prevState) => {
        return {
          ...prevState,
          status: orderById?.body?.order?.status,
          extensionAttributes: orderById?.body?.order?.details,
          isCanceled: true,
        };
      });
      DeviceEventEmitter.emit(
        Util.Constants.EVENTS_LIST.FOOD_ORDER_STATUS_CHANGED
      );
      hasOrderBeenCanceled.current = true;
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };
  const getOrderTracking = (orderStatus, orderID) => {
    return (
      <View
        {...getTestId('View.797f4d48-c951-4b51-bf8f-0276ae313557')}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 10,
        }}>
        <Text
          {...getTestId('Text.5a82d4f4-b82f-4d9e-8e54-ec4c845aef50')}
          size={8}
          color={AppStylesV2.content_paragraph}>
          #{orderID}
        </Text>
      </View>
    );
  };
  const handleOnClose = () => {
    if (hasOrderBeenCanceled.current) {
      hasOrderBeenCanceled.current = false;
      DeviceEventEmitter.emit(
        Util.Constants.EVENTS_LIST.FOOD_ORDER_STATUS_CHANGED
      );
    }
  };

  const addItemToCart = async (itemDetails, shopData) => {
    let dataFlow = [...itemDetails?.menu?.addons_group];
    let selectedDataFromFlow = {};

    const currentCart = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.NGO_CART
    );
    const cartDetails = currentCart ? JSON.parse(currentCart) : null;

    const onSelect = (item, addons_group, qt, rowIndex) => {
      const parentId = addons_group.id;

      if (item.addons_group?.length) {
        if (rowIndex !== undefined && dataFlow[rowIndex + 1] !== undefined) {
          dataFlow[rowIndex + 1] = item.addons_group;
        } else {
          dataFlow = [...dataFlow, item.addons_group];
        }
      }

      if (selectedDataFromFlow[parentId]) {
        selectedDataFromFlow = {
          ...selectedDataFromFlow,
          [parentId]: {
            ...selectedDataFromFlow[parentId],
            [item.id]: {
              qty: qt,
              name_en: item.name_en,
              name_ar: item.name_ar,
              price: item.price,
              id: item.id,
              index: rowIndex,
              parentId: parentId,
            },
          },
        };
      } else {
        selectedDataFromFlow = {
          ...selectedDataFromFlow,
          [parentId]: {
            [item.id]: {
              qty: qt,
              name_en: item.name_en,
              name_ar: item.name_ar,
              price: item.price,
              id: item.id,
              index: rowIndex,
              parentId: parentId,
            },
          },
        };
      }
    };

    const addonsItemController = (item, addons_group, rowIndex) => {
      itemDetails?.addons?.forEach((addon) => {
        if (addon.id === item.id) {
          onSelect(item, addons_group, addon.qty, rowIndex);
        }
      });
    };

    dataFlow.forEach((addons_group, rowIndex) => {
      addons_group.items.forEach((item, itemIndex) => {
        addonsItemController(item, addons_group, rowIndex);
      });
    });

    let list = [];

    if (selectedDataFromFlow !== undefined) {
      let addons = Object.values(selectedDataFromFlow);
      addons.forEach((addon) => {
        list = list.concat(Object.values(addon));
      });
    }

    const sharedCartData = {
      vendor_id: shopData?.vendor?.vendor_id,
      branch_id: shopData?.id,
      vendor_name: shopData?.vendor?.name,
      vendor_name_ar: shopData?.vendor?.name_ar,
      vendor_avatar: shopData?.vendor?.avatar,
      type: 'Personal',
      location: shopData?.street,
      location_ar: shopData?.street_ar,
      closureTime: shopData?.closure_time?.closes_in,
      distance: shopData?.distance,
      lat: shopData?.lat,
      lng: shopData?.lng,
    };

    let updateCart;
    //let cartDetails = cart;
    let updatedItemsArray = [];

    if (cartDetails) {
      console.log('1 --- cartData---->', cartDetails);
      const existingItemIndex = _.findIndex(
        cartDetails.items,
        (item) => item.menu_id === itemDetails?.summary?.menu_id
      );

      if (existingItemIndex > -1 && list.length === 0) {
        cartDetails.items[existingItemIndex].qty += itemDetails?.summary?.qty;
      } else {
        cartDetails.items.push({
          cartItemId: new Date().getTime(),
          menu_id: itemDetails?.summary?.menu_id,
          qty: itemDetails?.summary?.qty,
          name: itemDetails?.menuName,
          name_ar: itemDetails?.menuNameAr,
          price: itemDetails?.menuPrice,
          img: itemDetails?.menuImg,
          addons: list,
          localAddons: selectedDataFromFlow,
          localDataFlow: [dataFlow],
        });
      }

      updatedItemsArray = cartDetails.items;
    } else {
      updatedItemsArray = [
        {
          cartItemId: new Date().getTime(),
          menu_id: itemDetails?.summary?.menu_id,
          qty: itemDetails?.summary?.qty,
          name: itemDetails?.menuName,
          name_ar: itemDetails?.menuNameAr,
          price: itemDetails?.menuPrice,
          img: itemDetails?.menuImg,
          addons: list,
          localAddons: selectedDataFromFlow,
          localDataFlow: [dataFlow],
        },
      ];
    }

    const completeCartData = {
      ...sharedCartData,
      items: updatedItemsArray,
    };

    await AsyncStorage.setItem(
      Util.Constants.ASYNC_STORAGE_KEYS.NGO_CART,
      JSON.stringify(completeCartData)
    );
  };

  const addOrderItemsToCart = async (shopData) => {
    if (cart && cart?.branch_id !== shopData.id) {
      clearCarRef.current.open();
    } else {
      for (const item of order?.orderDetails) {
        await addItemToCart(item, shopData);
      }
      navigation.replace(ModalRoutes.NGO.CART_MANAGEMENT);
    }
  };

  const isButtonEnabled =
    orderType === 'normal'
      ? isOrderReceivedEnabled && preparationTimedOut
      : preparationTimedOut;

  return (
    <View
      {...getTestId('View.37f86044-3e4c-428c-a043-984034cda401')}
      style={{backgroundColor: AppStylesV2.background_default, flex: 1}}>
      <AppHeader
        headerText={t('foodPickup.orderDetails')}
        withHeaderIcon={true}
        rightIcon={[
          {
            icon: 'Cancel',
            action: () => {
              if (isDeeplink) {
                dispatch(SetIsTabsShowing(true));
              }
              navigation.goBack();
            },
          },
        ]}
      />
      <PageContainer
        {...getTestId('PageContainer.57798989-6294-4036-b7a6-c5c2c376bc95')}
        bgColor={AppStylesV2.background_default}
        withPadding={false}
        withScroll={true}
        withBottomPadding={true}
        style={{paddingBottom: order?.readyForRating ? 160 : 100}}>
        {!order || isGeneratingToken ? (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.88243cb1-4973-4884-b2e7-ba832f6a06a3'
            )}
            size={'small'}
          />
        ) : (
          <View {...getTestId('View.42804b29-6271-4e00-b3fb-b5b5c1160ab5')}>
            {getOrderTracking(order?.status, order?.serial)}
            {config?.orderTime && order?.createdAt ? (
              <StatusBar
                {...getTestId('StatusBar.68342c7e-499d-45bf-954b-ee77592b63b2')}
                merchantName={order?.merchantName}
                merchantNameAr={order?.merchantNameAr}
                merchantLogo={order?.merchantLogo}
                orderStatus={order?.status}
                orderTime={config?.orderTime}
                prepTime={order?.preperationTime}
                incrementId={order?.serial}
                createdAt={order?.createdAt}
                paidAt={order?.paidAt}
                rejectedReason={order?.restaurantRejectMessage}
                handleEndTimer={handleEndTimer}
                setDisabled={setDisabled}
              />
            ) : null}
            {order?.createdAt ? (
              <TextV2
                {...getTestId('TextV2.db2ea789-7185-43f3-a448-9b427295b3f5')}
                size={16}
                weight={'regular'}
                color={AppStylesV2.content_paragraph}
                style={{
                  textAlign: 'center',
                  marginTop: 8,
                  marginBottom: 16,
                }}>
                {i18n.language === 'en'
                  ? moment(order?.createdAt).format('DD.MM.YYYY')
                  : moment(order?.createdAt).format('YYYY.MM.DD')}
              </TextV2>
            ) : null}

            {Util.Functions.isWaitingForNGOAcceptance(order?.status) ||
            Util.Functions.isNGOAccepted(order?.status) ? (
              <CancelOrder
                {...getTestId(
                  'CancelOrder.342034a1-9df8-4e11-ba11-c9880f250d1f'
                )}
                order={order}
                handleNewOrderStatus={handleNewOrderStatus}
                rejectionReasons={rejectionReasons}
              />
            ) : null}
            {/* order rating */}
            {order?.orderRate && (
              <View
                {...getTestId('View.621b98be-abd7-460d-9ce7-34be1fd6e42f')}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginVertical: 24,
                }}>
                <StarRating
                  {...getTestId(
                    'StarRating.5176af1e-f1c2-4c0b-b513-13778cceee65'
                  )}
                  initialRating={
                    order?.orderRate ? order?.orderRate?.rate : undefined
                  }
                  width={25}
                  height={23}
                  containerStyle={{}}
                />
              </View>
            )}
            {/* end of order rating */}
            <Location
              {...getTestId('Location.b3f815e1-605a-4758-b08b-a6759c937eed')}
              order={order}
            />
            {order?.orderType === 'normal' &&
              (order?.status === 'pending' ||
                order?.status === 'accepted' ||
                order?.status === 'paid') && (
                <>
                  <View
                    {...getTestId('View.e24a4c52-4469-4a59-b73c-ca05d117c931')}
                    style={{
                      marginTop: 24,
                      marginBottom: 12,
                      paddingHorizontal: 20,
                    }}>
                    <TextV2
                      {...getTestId(
                        'TextV2.45cd3386-9d22-4432-845b-100465581792'
                      )}
                      size={'24'}
                      color={AppStylesV2.content_heading}>
                      {t('foodPickup.carDetail')}
                    </TextV2>
                    <CardV2
                      {...getTestId(
                        'CardV2.7d9e2d0a-239a-4bd4-bf06-2f0c73e5f1df'
                      )}
                      style={{
                        marginTop: 24,
                      }}>
                      <TextV2
                        {...getTestId(
                          'TextV2.0b14d2fe-638c-422c-8ed9-0c84183d51b9'
                        )}
                        size={'14'}
                        color={AppStylesV2.content_heading}
                        weight={'regular'}
                        style={{
                          letterSpacing: 0.5,
                        }}>
                        {order?.car?.name}
                      </TextV2>
                      <TextV2
                        {...getTestId(
                          'TextV2.4e350728-4622-43cb-b820-e8c1fa525827'
                        )}
                        size={'12'}
                        color={AppStylesV2.content_paragraph}
                        weight={'light'}
                        style={{
                          letterSpacing: 0.5,
                          marginTop: 10,
                        }}>
                        {t('foodPickup.arrivedNGOMessage')}
                      </TextV2>
                    </CardV2>
                  </View>
                </>
              )}
            <OrderDetails
              {...getTestId(
                'OrderDetails.a569817e-7d1d-4998-a931-ffecbf99b4a8'
              )}
              orderDetails={order?.orderDetails}
            />
            <PaymentDetails
              {...getTestId(
                'PaymentDetails.aab8d7ed-0a27-463d-a3fc-75448db1433b'
              )}
              payment={order}
            />
            {order?.orderNote !== null && (
              <CardV2
                {...getTestId('CardV2.c2138f5e-fb46-412b-ba1b-5b592051c267')}
                borderRadius={16}
                style={{
                  margin: 16,
                  paddingVertical: 10,
                  paddingHorizontal: 16,
                }}>
                <View
                  {...getTestId('View.f9f4b7ac-6ab6-4fb7-86ff-6c7f948610eb')}
                  style={{}}>
                  <TextV2
                    {...getTestId(
                      'TextV2.9ab9b76d-c878-4235-8b2a-f097f7a61165'
                    )}
                    size={'12'}
                    weight={'regular'}
                    color={AppStylesV2.content_paragraph}
                    style={{}}>
                    {t('general.noteOptional', 'Note (Optional)')}
                  </TextV2>
                  <TextV2
                    {...getTestId(
                      'TextV2.5e183fe2-b538-498f-a7f9-259b93295d1b'
                    )}
                    color={AppStylesV2.content_heading}
                    size={'14'}
                    style={{
                      marginTop: 6,
                    }}>
                    {order?.orderNote?.trim()}
                  </TextV2>
                </View>
              </CardV2>
            )}
            <Share
              {...getTestId('Share.27663550-b9e3-4b59-8688-a65905d98306')}
              order={order}
            />
          </View>
        )}
      </PageContainer>
      {Util.Functions.isNGOAccepted(order?.status) ||
      Util.Functions.isWaitingForNGOAcceptance(order?.status) ? (
        <View
          {...getTestId('View.0b613298-2980-45a6-af15-e4405be433ea')}
          style={{
            position: 'absolute',
            elevation: 700,
            bottom: 50,
            width: '100%',
            zIndex: 4,
          }}>
          <Payment
            {...getTestId('Payment.6f7bdb19-a1b5-4652-99c2-5e21c26adcc6')}
            orderId={indexPressed}
            order={order}
            handleNewOrderStatus={handleNewOrderStatus}
            status={order?.status}
          />
        </View>
      ) : null}
      {order?.orderType === 'normal' && order?.status === 'paid' && (
        <View
          {...getTestId('View.c8dec2b9-aa3b-445b-b463-a854258d2515')}
          style={{
            alignSelf: 'center',
            position: 'absolute',
            width: '100%',
            elevation: 700,
            bottom: 0,
            zIndex: 10,
          }}>
          <UserCarArrived
            {...getTestId(
              'UserCarArrived.4aa1928d-15d9-42bf-bf63-738ca1caac5d'
            )}
            arrivedDistance={config?.limitUserDistanceToArrive}
            branchLat={order?.locationLat}
            branchLng={order?.locationLng}
            carLogoUrl={order?.car?.make?.image}
            carName={order?.car?.name}
            orderId={order?.id}
            orderStatus={order?.status}
            preparationTimedOut={preparationTimedOut}
            onArrived={handleArrived}
          />
        </View>
      )}
      {order?.readyForRating && (
        <OrderRating
          {...getTestId('OrderRating.0c5cf729-9f4c-476b-a8bd-fdd4e7b2376f')}
          handleNewOrderStatus={() => {
            getOrderShown(indexPressed).then();
          }}
          merchantName={order?.merchantName}
          merchantNameAr={order?.merchantNameAr}
          merchantLogo={order?.merchantLogo}
          orderId={order?.id}
          isModalOpen={isModalOpen}
        />
      )}
      {['delivered', 'cancelled', 'timedout', 'rejected'].includes(
        order?.status
      ) ? (
        <View
          {...getTestId('View.10239627-3bb0-4e6b-95a4-46aa99b28fe7')}
          style={{
            position: 'absolute',
            elevation: 700,
            bottom: 50,
            width: '100%',
            zIndex: 4,
            paddingHorizontal: 16,
          }}>
          <ButtonV2
            {...getTestId('ButtonV2.cee51db7-f157-4ff9-b17e-e33f297a2368')}
            label={t('Reorder.IconicButton')}
            loading={isValidating}
            cornerRadius={16}
            fontStyle={{fontSize: 16}}
            action={() => {
              setShowOrderBranchModal(true);
            }}
          />
        </View>
      ) : null}
      {showOrderBranchModal ? (
        <OrderBranch
          {...getTestId('OrderBranch.7509e253-810e-43b2-8de2-3b4d29ead4d3')}
          onClose={() => {
            setShowOrderBranchModal(false);
          }}
          orderDetails={order}
          onChangeBranch={(branch) => {
            if (!branch.isopen) {
              branchClosedRef.current.open();
            } else {
              addOrderItemsToCart(branch);
            }
          }}
        />
      ) : null}

      <PopUpCard
        {...getTestId('PopUpCard.09f877bb-6961-433f-acce-15a9ec3044ef')}
        headerText={t('foodPickup.closedBranch')}
        subText={`${t('foodPickup.checkBranch')}\n${t(
          'foodPickup.checkBranch2'
        )}`}
        buttons={[
          {
            label: t('foodPickup.change'),
            action: () => {
              branchClosedRef.current.close();
            },
          },
        ]}
        ref={branchClosedRef}
        height={250}
      />
      <ClearCart
        {...getTestId('ClearCart.266ef2df-08f0-4d72-9683-df1c582fbc1c')}
        ref={clearCarRef}
        removeCart={removeCart}
      />
    </View>
  );
};

export default NGOOrderStatus;
