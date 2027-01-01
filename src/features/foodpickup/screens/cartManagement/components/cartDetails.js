// @flow

import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/core';
import {debounce} from 'lodash';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {
  DeviceEventEmitter,
  KeyboardAvoidingView,
  NativeModules,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import getTestId from 'urpay/utils/getTestId';

import {AppStylesV2} from 'src/AppV2.style';
import API from 'src/api';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import Card from 'src/components/Card';
import InputField from 'src/components/InputFieldsV2/textInput';
import LabelValueColumn from 'src/components/LabelValueV2/LabelValueColumn';
import {Tabs} from 'src/components/TabsV2/tabs';
import TextV2 from 'src/components/TextV2';

import InsufficientBalanceModal from 'src/components/InsufficientBalanceModal';
import FloatButton from 'src/components/floatingButton';
import {
  getUserAvailableBalance,
  getUserTierDetails,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import Button from 'src/components/ButtonV2';
import IconsV2 from 'src/components/IconsV2';
import {RequestMoney} from 'src/components/kidRequestMoney/requestMoney';
import {ModalRoutes, PrivateRoutes} from 'src/routes/RoutesList';
import OrderDetails from './orderDetails';
import SwipeableCars from './swipeableCar';
import VendorDetails from './vendorDetails';
import languageUtil from 'urpay/utils/languageUtil';
const CartDetails = ({
  totals,
  isValidating,
  cart,
  setItems,
  setPromocode,
}: any): any => {
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const [notes, setNotes] = React.useState('');
  const [service, setService] = React.useState(0);
  const insufficientBalanceModalRef = React.useRef();
  const userAvailableBalance = useSelector(getUserAvailableBalance);
  const navigation = useNavigation();
  const [isOrdering, setIsOrdering] = React.useState(false);
  const [isEnabledDriveThrough, setIsEnabledDriveThrough] =
    React.useState(false);
  const [cars, setCars] = React.useState([]);
  const [selectedCar, setSelectedCar] = React.useState(null);
  const [isDriveThroughEnabled, setIsDriveThroughEnabled] =
    React.useState(false);
  const [firstToggle, setFirstToggle] = React.useState(true);
  const [defaultCar, setDefaultCar] = React.useState(null);
  const [deletedCar, setDeletedCar] = React.useState(null);
  // promo states
  const [promoIsValid, setPromoIsValid] = React.useState(false);
  const [promocodeValue, setPromocodeValue] = React.useState('');
  const [promoSubmitted, setPromoSubmitted] = React.useState(false);
  const [promoError, setPromoError] = React.useState('');
  const [promoSuccessMessage, setPromoSuccessMessage] = React.useState('');
  const [buttonLoader, setButtonLoader] = React.useState(false);
  const inputRef = React.useRef(null);
  const requestMoneyRef = React.useRef();
  const tierDetails = useSelector(getUserTierDetails);

  const {LiveActivityModule} = NativeModules;
  //use setPromocode to set promo code in parent component

  React.useEffect(() => {
    refreshCarList().then();
  }, []);
  React.useEffect(() => {
    const getCars = async () => {
      try {
        const response = await API.API_Calls.NGO.getUserCars();

        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          setCars(response?.body?.cars);
        }
      } catch (e) {
        if (e?.header?.status) {
          dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
        } else {
          dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
        }
      }
    };

    getCars().then();
  }, []);
  React.useEffect(() => {
    setIsDriveThroughEnabled(service === 1);
  }, [service]);
  React.useEffect(() => {
    const loadServiceFromStorage = async () => {
      const storedService = await AsyncStorage.getItem(
        Util.Constants.ORDER_STATUS.NGO_COLLECTION_METHOD
      );
      setService(storedService ? JSON.parse(storedService) : 0);
    };

    loadServiceFromStorage().then();
  }, []);

  const handleServiceChange = async (value) => {
    setService(value);
    await AsyncStorage.setItem(
      Util.Constants.ORDER_STATUS.NGO_COLLECTION_METHOD,
      JSON.stringify(value)
    );
  };

  const refreshCarList = async () => {
    try {
      const response = await API.API_Calls.NGO.getUserCars();

      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        const carList = response?.body?.cars;
        const defaultCar = carList.find((car) => car.is_default === true);

        if (defaultCar) {
          setDefaultCar(defaultCar);
          setSelectedCar(defaultCar.id);
        }

        setCars(carList);
      }
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };

  const updateDriveThroughState = (isEnabled) => {
    setIsDriveThroughEnabled(isEnabled);
  };

  const checkIsFirstTimeAddCar = async () => {
    let firstTime = false;
    await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.ADD_CAR_INSTRUCTION
    ).then((val) => {
      firstTime = val !== 'true';
    });
    return firstTime;
  };

  const checkAndShowInstruction = async () => {
    if (await checkIsFirstTimeAddCar()) {
      AsyncStorage.setItem(
        Util.Constants.ASYNC_STORAGE_KEYS.ADD_CAR_INSTRUCTION,
        'true'
      );
      navigation.navigate(ModalRoutes.NGO.ADD_CAR_INSTRUCTION, {
        onCarAdded: refreshCarList,
      });
    } else {
      navigation.navigate(ModalRoutes.NGO.ADD_CAR, {
        onCarAdded: refreshCarList,
      });
    }
  };

  const addCar = () => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    navigation.navigate(ModalRoutes.NGO.ADD_CAR, {
      onCarAdded: refreshCarList,
    });
  };

  const deliverToMyCar = async () => {
    Util.Functions.LayoutAnimation('easeInEaseOut');

    if (cars.length === 0) {
      await checkAndShowInstruction();
    } else {
      addCar();
    }
  };

  const offerForMinPurchaseAmount = [];
  const offerForMaxDiscountValue = [];
  const offerForLimitItemsCount = [];

  const offerDetails = totals?.available_offers?.offer?.offer_details;

  if (offerDetails) {
    //Offers available
    if (
      offerDetails?.has_minimum_purchase_amount &&
      totals?.total_price_before_discount < offerDetails.minimum_purchase_amount
    ) {
      offerForMinPurchaseAmount.push({
        label: t('FP.FPCart2.Hint3', {
          priceCapValue: offerDetails.minimum_purchase_amount,
        }),
        labelColor: AppStylesV2.content_negative,
        icon: 'info-circle-down-red',
      });
    }
    if (offerDetails?.has_max_discount_value) {
      offerForMaxDiscountValue.push({
        label: t('FP.FPCart2.Hint1', {
          priceCapValue: offerDetails.max_discount_value,
        }),
        labelColor: AppStylesV2.primary,
        icon: 'info-circle-down-warn',
      });
    }

    if (offerDetails?.is_limited_number_of_items_in_offer) {
      offerForLimitItemsCount.push({
        label: t('FP.FPCart2.Hint2', {
          ItemValue: offerDetails.number_of_items_allowed,
        }),
        labelColor: AppStylesV2.primary,
        icon: 'info-circle-down-warn',
      });
    }
  }

  const pureData = [
    {
      label: t('foodPickup.cart.amount'),
      value: Util.Functions.MoneyFormat(totals?.total_price_before_discount),
      currency: t('general.sar'),
      type: 'amount',
      amountBold: true,
      offers: offerForMinPurchaseAmount,
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('foodPickup.vat'),
      value: t('foodPickup.InclusiveOfVAT'),
      itemColor: AppStylesV2.content_paragraph,
      amountBold: true,
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('foodPickup.totalAmount'),
      value: Util.Functions.MoneyFormat(totals?.total_price_after_discount),
      currency: t('general.sar'),
      type: 'amount',
      amountSize: 24,
    },
  ];
  const discountData = [
    {
      label: t('foodPickup.cart.amount'),
      value: Util.Functions.MoneyFormat(totals?.total_price_before_discount),
      currency: t('general.sar'),
      type: 'amount',
      amountBold: true,
      offers: offerForMinPurchaseAmount,
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('FoodPickup.Discount', 'Discount'),
      value: Util.Functions.MoneyFormat(totals?.total_discount * -1),
      currency: t('general.sar'),
      type: 'amount',
      valueColor: AppStylesV2.content_positive,
      amountBold: true,
      offers: [...offerForLimitItemsCount, ...offerForMaxDiscountValue],
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('foodPickup.vat'),
      value: t('foodPickup.InclusiveOfVAT'),
      itemColor: AppStylesV2.content_paragraph,
      amountBold: true,
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('foodPickup.totalAmount'),
      value: Util.Functions.MoneyFormat(totals?.total_price_after_discount),
      currency: t('general.sar'),
      type: 'amount',
      amountSize: 24,
    },
  ];
  const promoData = [
    {
      label: t('foodPickup.cart.amount'),
      value: Util.Functions.MoneyFormat(totals?.total_price_before_discount),
      currency: t('general.sar'),
      type: 'amount',
      amountBold: true,
      offers: offerForMinPurchaseAmount,
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('foodPickup.vat'),
      value: t('foodPickup.InclusiveOfVAT'),
      itemColor: AppStylesV2.content_paragraph,
      amountBold: true,
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('FoodPickup.Promo.Label'),
      value: Util.Functions.MoneyFormat(totals?.total_discount * -1),
      currency: t('general.sar'),
      type: 'amount',
      valueColor: AppStylesV2.content_positive,
      amountBold: true,
      offers: [...offerForLimitItemsCount, ...offerForMaxDiscountValue],
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('foodPickup.totalAmount'),
      value: Util.Functions.MoneyFormat(totals?.total_price_after_discount),
      currency: t('general.sar'),
      type: 'amount',
      amountSize: 24,
    },
  ];

  const checkPromoCode = async (
    vendor_id = cart.vendor_id,
    branch_id = cart.branch_id,
    code = ''
  ) => {
    setButtonLoader(true);
    try {
      const response = await API.API_Calls.NGO.checkPromoCode({
        vendor_id: vendor_id,
        branch_id: branch_id,
        code: code,
        total_order_price: totals?.total_price_after_discount,
      });

      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setPromoIsValid(true);
        setPromoError('');
        setPromocode(promocodeValue); // check calculate/validateCart useFoodPickupCart hook
        setPromoSuccessMessage(response?.body?.message);
      }
    } catch (e) {
      setPromoIsValid(false);
      setPromoError(e?.header?.status);
    } finally {
      setButtonLoader(false);
    }
  };

  const applyPromocodeFn = () => {
    setPromoSubmitted(true);
    checkPromoCode(cart.vendor_id, cart.branch_id, promocodeValue).then();
  };

  const removePromocodeFn = () => {
    setPromoSubmitted(false);
    setPromoIsValid(false);
    setPromocodeValue('');
    setPromoError('');
    setPromoSuccessMessage('');
    setPromocode(null);
  };

  const handleFocusOut = () => {
    inputRef.current?.blur();
  };
  const kidAction = () => {
    requestMoneyRef.current.open('top');
  };

  const runListIos = async () => {
    const name = cart?.vendor_name; // restaurant name
    //const name = i18n.language === 'en' ? cart?.vendor_name : cart?.vendor_name_ar; // restaurant name
    const iconUrl = cart?.vendor_avatar; // restaurant icon
    const status = 'Pending'; // order status
    //const message = t('foodPickup.ordersMessagesV2.pending');// initially localized order message
    const message = '️⌛️Waiting for store acceptance..'; // initial order message
    setIsOrdering(true);
    await LiveActivityModule.start(name, iconUrl, status, message)
      .then((token) => {
        placeOrder({
          liveActivityToken: token,
        });
        setIsOrdering(false);
      })
      .catch((error) => {
        setIsOrdering(false);
        placeOrder({
          liveActivityToken: null,
        });
        console.error('Error starting live activity os:', error);
      });
  };
  const buttonAction = async () => {
    debounce(
      async () => {
        await placeOrder({
          liveActivityToken: null,
        });
      },
      500,
      {
        leading: true,
        trailing: false,
      }
    )();
  };
  const placeOrder = async ({liveActivityToken}) => {
    setIsOrdering(true);

    if (totals?.total_price_after_vat > userAvailableBalance) {
      insufficientBalanceModalRef.current?.open();
      setIsOrdering(false);
      return;
    } // Check drive through enabled, no default car selected and no car selected

    if (isDriveThroughEnabled) {
      if (!selectedCar) {
        dispatch(SetToast(t('FoodPickup.Checkout.ErrorMsg'), 'danger'));
        setIsOrdering(false);
        return;
      } else if (deletedCar === defaultCar && !selectedCar) {
        dispatch(SetToast(t('FoodPickup.Checkout.ErrorMsg'), 'danger'));
        setIsOrdering(false);
        return;
      }
    }

    try {
      const allItems = [];

      for (const item of cart?.items) {
        const addonsIDs = [];
        const addons_qty = {};

        for (const addon of item?.addons) {
          addonsIDs.push(addon.id);
          addons_qty[`${addon.id}`] = addon.qty;
        }

        allItems.push({
          menu_id: item.menu_id,
          qty: item.qty,
          addon_ids: addonsIDs,
          addon_ids_qty: addons_qty,
        });
      }

      const response = await API.API_Calls.NGO.placeOrder({
        vendor_id: cart.vendor_id,
        branch_id: cart.branch_id,
        urpay_notification_id: liveActivityToken,
        type: isDriveThroughEnabled && selectedCar ? 'normal' : 'personal',
        car_id: selectedCar ? selectedCar : null,
        card_id: null,
        useWallet: false,
        coupon_code: promocodeValue,
        items: allItems,
        instructions: notes,
      });

      if (response.withError) {
        LiveActivityModule.end();
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }

      AsyncStorage.removeItem(Util.Constants.ASYNC_STORAGE_KEYS.NGO_CART); //todo navigate to order status

      const id = response.body.data.order.id;
      navigation.goBack();
      navigation.navigate(ModalRoutes.NGO.ORDER_STATUS, {
        indexPressed: id,
      });
    } catch (e) {
      // e?.header?.message = 'Pending Order Exists'
      // e?.header?.status = 'E4018'
      LiveActivityModule.end();
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    } finally {
      setIsOrdering(false);
    }
  };

  const onSetPromo = (value) => {
    removePromocodeFn();
    setPromocodeValue(value);
  };

  return (
    <>
      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.4c0ff9be-bd4a-4916-8834-b2d59e2c5ca3'
        )}
        behavior={Platform.OS === 'ios' ? 'padding' : null}>
        <ScrollView
          {...getTestId('ScrollView.332a94bf-0b27-444b-8258-9de9ea5ddaa2')}>
          {cart === null ? (
            <View
              {...getTestId('View.8a00e8e7-e7f6-4772-901a-c6b0a69f167d')}
              style={styles.activityIndicatorContainer}>
              <ActivityIndicator
                {...getTestId(
                  'ActivityIndicator.f4b6d1bf-9355-487d-8215-9ad134d3d8a3'
                )}
                size={'small'}
              />
            </View>
          ) : (
            <View
              {...getTestId('View.4b86da2e-b9b5-45fb-9f03-b1a71448bbd5')}
              style={styles.cartContentContainer}>
              <VendorDetails
                {...getTestId(
                  'VendorDetails.72e1b8f9-5899-47aa-a879-9e3f4dd04a16'
                )}
                cart={cart}
              />
              <OrderDetails
                {...getTestId(
                  'OrderDetails.2944ec71-e250-4302-99b3-400b208f0ca1'
                )}
                cart={cart}
                totals={totals}
                setItems={setItems}
              />

              <View
                {...getTestId('View.f541bd3b-bbab-4a4c-9b73-1092583b538b')}
                style={styles.servicesContainer}>
                <TextV2
                  {...getTestId('TextV2.357d0bee-f3f5-4a06-878b-afc0d34372e1')}
                  size={24}
                  weight={510}
                  color={AppStylesV2.content_heading}
                  style={styles.serviceText}>
                  {t('foodPickup.service')}
                </TextV2>
                <Tabs
                  {...getTestId('Tabs.35498716-153a-4902-a027-3b94ef77a5e2')}
                  activeTab={service}
                  items={[
                    {
                      text: t('FoodPickup.SelfPickup', 'Self-Pickup'),
                      icon: service === 0 ? 'PickupActive' : 'PickupInActive',
                    },
                    {
                      text: t('FoodPickup.DeliverToCar', 'Deliver to Car'),
                      icon: service === 1 ? 'CarActive' : 'CarInActive',
                    },
                  ]}
                  onPress={handleServiceChange}
                  height={40}
                  style={{width: '100%'}}
                />

                {isDriveThroughEnabled && (
                  <View
                    {...getTestId('View.d2a58dea-a277-4b80-a43f-d49aff61074d')}
                    style={styles.driveThroughCard}>
                    <View
                      {...getTestId(
                        'View.43c0a9c3-05e5-4529-8a1e-553cf6ddba37'
                      )}
                      style={styles.driveThroughCardHeader}>
                      <TextV2
                        {...getTestId(
                          'TextV2.7bf723e1-9395-44ba-acae-b7d8e23d7202'
                        )}
                        color={AppStylesV2.content_heading}
                        size={24}
                        weight={510}
                        style={styles.driveThroughCardHeaderSection}>
                        {t('FoodPickupCheckout.Section5')}
                      </TextV2>
                      <Button
                        icon="Plus"
                        label={t('FoodPickupCheckout.ActionButton')}
                        type="secondary"
                        size="small"
                        action={deliverToMyCar}
                      />
                    </View>
                    <SwipeableCars
                      {...getTestId(
                        'SwipeableCars.7660ff38-a99e-4ce3-9213-a33266669ae1'
                      )}
                      cars={cars}
                      setCars={setCars}
                      onCarSelect={(carId) => {
                        setSelectedCar(carId);
                      }}
                      defaultCar={defaultCar}
                      onDelete={(car) => {
                        if (car.id === selectedCar) {
                          setSelectedCar(null);
                        }

                        if (car === defaultCar) {
                          setDefaultCar(null);
                          setDeletedCar(car);
                        }
                      }}
                    />
                  </View>
                )}
                <View
                  {...getTestId('View.34595825-32d9-4af7-8ad4-4db6086bdc8a')}>
                  <TextV2
                    {...getTestId(
                      'TextV2.5a97ffcd-ab40-4ffe-98d5-a55bd1d9439c'
                    )}
                    size={24}
                    weight={510}
                    color={AppStylesV2.content_heading}
                    style={styles.totalPriceText}>
                    {t('FoodPickup.PromoCode.Section')}
                  </TextV2>
                  <InputField
                    {...getTestId(
                      'InputField.4d9c1f7c-ce37-4feb-8569-9ee49efad835'
                    )}
                    button={
                      !promoSubmitted
                        ? {
                            label: t('Apply.Button'),
                            action: applyPromocodeFn,
                            type: 'secondary',
                          }
                        : {
                            label: t('Remove.Button'),
                            action: () => removePromocodeFn(),
                            type: 'cancel',
                          }
                    }
                    loading={buttonLoader}
                    maxLength={8}
                    //label={t('FoodPickup.PromoCode.Label')}
                    //labelStyle={{color: AppStylesV2.secondary_color_5}}
                    placeholder={t('FoodPickup.PromoCode.Label')}
                    labelAsPlaceHolder={true}
                    name={'Promocode'}
                    value={promocodeValue}
                    style={{marginTop: 10, flex: 1}}
                    onChange={onSetPromo}
                    type={'text'}
                    removeLabel={true}
                  />
                  {!promoIsValid && promoError !== '' ? (
                    <View
                      {...getTestId(
                        'View.334f666b-9059-4e20-93ff-e9846de7a6eb'
                      )}
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                      }}>
                      <IconsV2
                        {...getTestId(
                          'IconsV2.f126a090-af62-40ce-a474-846ee818b2e5'
                        )}
                        name={'infoCircleRed'}
                        width={14}
                        height={14}
                        fill={AppStylesV2.content_negative}
                      />
                      <TextV2
                        {...getTestId(
                          'TextV2.740a7ed0-688c-45d4-b094-ef0d7a6eee0b'
                        )}
                        color={AppStylesV2.content_negative}
                        size={12}
                        weight={400}
                        style={{
                          marginLeft: 4,
                        }}>
                        {t('FoodPickup.PromoCode.Hint2')}
                      </TextV2>
                    </View>
                  ) : promoIsValid && promoSuccessMessage !== '' ? (
                    <View
                      {...getTestId(
                        'View.6598b4cd-d45d-454e-9543-e1ae9757898a'
                      )}
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                      }}>
                      <IconsV2
                        {...getTestId(
                          'IconsV2.f3ca1c44-3f49-4f52-9b68-3d2169e9b158'
                        )}
                        name={'TickCircle'}
                        width={14}
                        height={14}
                        fill={AppStylesV2.content_positive}
                      />
                      <TextV2
                        {...getTestId(
                          'TextV2.feda032c-e7de-4ced-a556-4554ce7edd41'
                        )}
                        color={AppStylesV2.content_positive}
                        size={12}
                        weight={400}
                        style={{
                          marginLeft: 4,
                        }}>
                        {t('FoodPickup.PromoCode.Hint1')}
                      </TextV2>
                    </View>
                  ) : null}
                </View>
                <TextV2
                  {...getTestId('TextV2.92a49379-3b3f-488a-b65e-b98f3871c00b')}
                  size={24}
                  weight={510}
                  color={AppStylesV2.content_heading}
                  style={styles.totalPriceText}>
                  {t('FoodPickup.Cart.TotalPrice')}
                </TextV2>
                <Card index={0} style={styles.orderLabelValueCard}>
                  <LabelValueColumn
                    data={
                      promoIsValid && promoSuccessMessage !== ''
                        ? promoData
                        : totals?.total_price_before_discount !==
                            totals?.total_price_after_discount
                          ? discountData
                          : pureData
                    }
                    keyColor={AppStylesV2.content_paragraph}
                    valueColor={AppStylesV2.content_heading}
                  />
                </Card>

                <TextV2
                  {...getTestId('TextV2.24ffacfb-8d6f-4e2e-8c83-2033fea34cc4')}
                  size={24}
                  weight={510}
                  color={AppStylesV2.content_heading}
                  style={styles.orderNotes}>
                  {t('foodPickup.cart.note')}
                </TextV2>

                <InputField
                  {...getTestId(
                    'InputField.88c23355-50e8-48ba-b59d-09e5cd8b8922'
                  )}
                  name={'Notes'}
                  label={t('FoodPickup.Cart.AdditionalNotesPlaceholder')}
                  value={notes}
                  styleType={1}
                  placeholder={t('foodPickup.cart.notesPlaceholder')}
                  onChange={(val) => setNotes(val)}
                  type={'text'}
                  style={[
                    styles.notesInputField,
                    {
                      textAlig: i18n.language === 'ar' ? 'right' : 'left',
                      direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
                    },
                  ]}
                />
              </View>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      {cart === null ? null : (
        <FloatButton
          disabled={isValidating || isOrdering}
          onPress={buttonAction}
          loading={isValidating}
          label={(function () {
            const text = `${t('foodPickup.placeOrder')}`;
            const value = languageUtil.translate({
              en: `(${Util.Functions.MoneyFormat(
                totals?.total_price_after_vat
              )} ${t('general.sar')})`,
              ar: `(${Util.Functions.MoneyFormat(
                totals?.total_price_after_vat
              )} ${t('general.sar')} )`,
            });
            return `${text} ${value} `;
          })()}
          type={'primary'}
        />
      )}
      <InsufficientBalanceModal
        {...getTestId(
          'InsufficientBalanceModal.a2a1779f-ef4f-4e3f-8df9-f4d3122a957f'
        )}
        modalRef={insufficientBalanceModalRef}
        hidePrimaryButton={true}
        onPressAddMoney={() => {
          insufficientBalanceModalRef.current.close();
          setTimeout(() => {
            if (tierDetails.code === 'FAMILY') {
              kidAction();
            } else {
              DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
            }
          }, 500);
        }}
      />
      <RequestMoney
        {...getTestId('RequestMoney.44403584-db05-4364-9b82-bc5bf9dbb590')}
        ref={requestMoneyRef}
        onClose={() => {
          navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  activityIndicatorContainer: {
    alignItems: 'center',
    flex: 1,
  },
  cartContentContainer: {
    paddingBottom: 170,
  },
  servicesContainer: {
    paddingHorizontal: 16,
  },
  serviceText: {
    marginTop: 32,
  },
  totalPriceText: {
    marginTop: 32,
  },
  driveThroughCard: {
    paddingBottom: 15,
    paddingHorizontal: 0,
    marginTop: 24,
  },
  driveThroughCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 12,
    width: '100%',
  },
  driveThroughCardHeaderSection: {},
  addCar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addCarIcon: {
    borderRadius: 100,
    borderColor: AppStylesV2.content_heading,
    backgroundColor: AppStylesV2.secondary_yellow,
    padding: 4,
    marginRight: 5,
  },
  orderLabelValueCard: {
    borderRadius: 12,
    marginBottom: 10,
    marginTop: 24,
  },
  orderNotes: {
    marginTop: 32,
  },
  notesInputField: {
    //marginBottom: 10,
    marginTop: 24,
    marginBottom: AppStylesV2.tabs_height + 58,
  },
  floatingButton: {
    height: 50,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    position: 'absolute',
    elevation: 700,
    zIndex: 5,
    left: AppStylesV2.page_padding,
    right: AppStylesV2.page_padding,
  },
  placeOrderContainer: {
    width: '100%',
    backgroundColor: AppStylesV2.primary,
    borderRadius: 16,
  },
  placeOrderBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
export default CartDetails;
