// @flow

import getTestId from 'urpay/utils/getTestId';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useRoute} from '@react-navigation/core';
import {useNavigation} from '@react-navigation/native';
import _, {debounce} from 'lodash';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Image, ScrollView, View, StyleSheet} from 'react-native';
import {useDispatch} from 'react-redux';

import API from 'src/api';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {AmountCurrency} from 'src/components/AmountCurrency';
import {AppHeader} from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2';
import Quantity from 'src/components/InputFieldsV2/Quantity';
import {PageDivider} from 'src/components/PageDivider';
import TextV2 from 'src/components/TextV2';
import useFoodPickupCart from 'src/hooks/useFoodPickupCart';
import {SetToast} from 'urpay/redux/redux.actions';

import {Util} from 'urpay/utils';
import Addons from './addons';
import {ClearCart} from './clearCart';
import {ModalRoutes} from 'src/routes/RoutesList';
import Tags from 'src/components/TagsV2';
import FloatButton from 'src/components/floatingButton';
import languageUtil from 'urpay/utils/languageUtil';
import {AppStylesV2} from 'src/AppV2.style';

const defaultImage = require('src/assets/img/defaultImgOption2.png');

export type NGOCART = {
  vendor_id: number,
  branch_id: number,
  vendor_name: string,
  vendor_name_ar: string,
  vendor_avatar: string,
  type: 'Normal' | 'Personal',
  location: string,
  location_ar: string,
  closureTime: string,
  distance: string,
  lat: number,
  lng: number,
  items: {
    cartItemId: number,
    menu_id: number,
    qty: number,
    name: string,
    name_ar: string,
    price: number,
    img: string,
    addons: {
      name_en: string,
      name_ar: string,
      id: number,
      qty: number,
    }[],
  }[],
} | null;

export const MenuItemDetails = (props): React.Node => {
  const [loading, setLoader] = React.useState(true);
  const [itemDetails, setItemDetails] = React.useState('');
  const [quantity, setQuantity] = React.useState(1);
  const [addonsPrice, setAddonsPrice] = React.useState(0);
  const [isOrdering, setIsOrdering] = React.useState(false);
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const {cart, removeCart, validateAndSaveCart, isValidating} =
    useFoodPickupCart();
  const menu_id = useRoute().params?.menu_id;
  const shopData = useRoute().params?.shopData;
  const branch_id = useRoute().params?.branchId;
  const vendor_id = useRoute().params?.vendorId;
  const cartItemId = useRoute().params?.cartItemId;
  const showBrowseMenuButton = useRoute().params?.showBrowseMenuButton;
  const clearCarRef = React.useRef();
  const addonsRef = React.useRef();
  const validationRef = React.useRef();

  React.useEffect(() => {
    getItemDetails();
  }, []);
  React.useEffect(() => {}, [cart]);

  const getItemDetails = async () => {
    try {
      setLoader(true);
      let itemDetails = await API.API_Calls.NGO.getItemDetails({
        menu_id: menu_id,
        branch_id: shopData?.id ?? branch_id,
        vendor_id: shopData?.vendor?.id ?? vendor_id,
      });

      if (itemDetails.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(itemDetails.errorCode), 'danger')
        );
      } else {
        setItemDetails(itemDetails.body);

        const selectedItem = _.find(cart?.items, {
          cartItemId: cartItemId,
        });

        if (selectedItem) {
          setQuantity(selectedItem?.qty);
        }
      }

      setLoader(false);
    } catch (e) {
      setLoader(true);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const update = async () => {
    setIsOrdering(true);

    if (validationRef.current) {
      clearTimeout(validationRef.current);
    }

    let addons;
    let list = [];

    if (addonsRef?.current?.addonsData !== undefined) {
      addons = Object.values(addonsRef?.current?.addonsData);
      addons.forEach((addon) => {
        list = list.concat(Object.values(addon));
      });
    }

    const y = _.findIndex(cart.items, (y) => y.cartItemId === cartItemId);

    cart.items[y] = {
      ...cart.items[y],
      qty: quantity,
      price: cart.items[y]?.price,
      addons: list,
      localAddons: addonsRef?.current?.addonsData,
      localDataFlow: addonsRef?.current?.addonsFlow,
    };
    const newCart = {...cart};
    validationRef.current = setTimeout(async () => {
      await validateAndSaveCart(newCart);
      navigation.goBack();
    }, 500);
  };

  const onAddItem = async () => {
    if (addonsRef?.current?.validationMsg) {
      let withError = false;
      Object.values(addonsRef?.current?.validationMsg)?.forEach((x) => {
        if (x) {
          dispatch(SetToast(x, 'danger'));
          withError = true;
        }
      });

      if (withError === true) {
        return;
      }
    }

    let addons;
    let list = [];

    if (addonsRef?.current?.addonsData !== undefined) {
      addons = Object.values(addonsRef?.current?.addonsData);
      addons.forEach((addon) => {
        list = list.concat(Object.values(addon));
      });
    }

    let updateCart;
    let cartDetails = cart;

    if (cartDetails) {
      if (cartDetails?.branch_id !== shopData.id) {
        clearCarRef.current.open();
      } else {
        const y = _.findIndex(
          cartDetails.items,
          (y) => y.menu_id === itemDetails?.id
        );

        if (y > -1 && list.length === 0) {
          cartDetails.items[y] = {
            ...cartDetails.items[y],
            qty: (cartDetails.items[y].qty || 0) + quantity,
          };
        } else {
          cartDetails.items.push({
            cartItemId: new Date().getTime(),
            menu_id: itemDetails?.id,
            qty: quantity,
            name: itemDetails?.name,
            name_ar: itemDetails?.name_ar,
            price: itemDetails?.price,
            price_before: itemDetails?.price_before,
            img: itemDetails?.img,
            addons: list,
            localAddons: addonsRef?.current?.addonsData,
            localDataFlow: addonsRef?.current?.addonsFlow,
          });
        }

        updateCart = {...cartDetails};
        AsyncStorage.setItem(
          Util.Constants.ASYNC_STORAGE_KEYS.NGO_CART,
          JSON.stringify(updateCart)
        );
        navigation.goBack();
      }
    } else {
      const cartData: NGOCART = {
        vendor_id: shopData?.vendor.id,
        branch_id: shopData?.id,
        vendor_name: shopData?.vendor.name,
        vendor_name_ar: shopData?.vendor.name_ar,
        vendor_avatar: shopData?.vendor?.avatar,
        type: 'Personal',
        location: shopData?.street,
        location_ar: shopData?.street_ar,
        closureTime: shopData?.closure_time?.closes_in,
        distance: shopData?.distance,
        lat: shopData?.lat,
        lng: shopData?.lng,
        items: [
          {
            cartItemId: new Date().getTime(),
            menu_id: itemDetails?.id,
            qty: quantity,
            name: itemDetails?.name,
            name_ar: itemDetails?.name_ar,
            price: itemDetails?.price,
            price_before: itemDetails?.price_before,
            img: itemDetails?.img,
            addons: list,
            localAddons: addonsRef?.current?.addonsData,
            localDataFlow: addonsRef?.current?.addonsFlow,
          },
        ],
      };
      AsyncStorage.setItem(
        Util.Constants.ASYNC_STORAGE_KEYS.NGO_CART,
        JSON.stringify(cartData)
      );
      navigation.goBack();
    }
  };

  const changeQuantity = (mode: number) => {
    if (mode === 'Plus') {
      setQuantity((prevState) => prevState + 1);
    } else if (mode === 'Minus') {
      setQuantity((prevState) => (prevState > 1 ? prevState - 1 : 1));
    }
  };

  const closeModel = () => {
    navigation.goBack();
  };

  const getAddonsPrice = (totalAmt: number) => {
    setAddonsPrice(totalAmt);
  };

  const calculatePrice = React.useMemo(() => {
    return (itemDetails?.price + addonsPrice) * quantity;
  }, [itemDetails?.price, addonsPrice, quantity]);

  return (
    <View
      {...getTestId('View.6c1a2041-e6ac-4933-b9f9-ee6f16949326')}
      style={styles.mainPage}>
      <AppHeader
        leftIcon={{
          icon: 'ArrowLeft',
          action: closeModel,
        }}
      />

      {loading === true || itemDetails === null ? (
        <View
          {...getTestId('View.2d429049-7ac6-4d3a-bd91-ec64c6c06dfc')}
          style={styles.loader}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.f83c94c1-cf1c-4f32-b41f-ff65edd16ba3'
            )}
            size={'small'}
          />
        </View>
      ) : (
        <ScrollView
          {...getTestId('ScrollView.fa1a88a6-4342-4346-9ed0-4bb143801bfb')}
          nestedScrollEnabled
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: AppStylesV2.tabs_height + 110,
          }}>
          <View
            {...getTestId('View.8c02edd7-9b3c-4e23-9f3f-e9ebfebf559e')}
            style={styles.scrollContent}>
            <View {...getTestId('View.cd836948-1dc5-4b19-9095-b02deabcb983')}>
              <View
                {...getTestId('View.595c3663-da0e-4f55-a5f4-c6f8ce97fd94')}
                style={styles.imageContainer}>
                <Image
                  {...getTestId('Image.c3d49c90-a2c2-410b-9e96-b52113adba35')}
                  style={styles.image}
                  source={
                    itemDetails.img
                      ? {
                          uri: itemDetails.img,
                        }
                      : defaultImage
                  }
                />
                <View
                  {...getTestId('View.dbec43bc-65c4-4127-a3c9-debd83346db4')}
                  style={styles.nameContainer}>
                  <TextV2
                    {...getTestId(
                      'TextV2.952200bc-bb8c-4c4f-a2bc-ff51bcfa03cb'
                    )}
                    size={24}
                    weight={510}
                    color={AppStylesV2.content_heading}
                    numberOfLines={1}>
                    {languageUtil.translate({
                      ar: itemDetails?.name_ar,
                      en: itemDetails?.name,
                    })}
                  </TextV2>
                  <TextV2
                    {...getTestId(
                      'TextV2.867d443c-1b69-4ada-a143-89c81abcf673'
                    )}
                    size={14}
                    color={AppStylesV2.content_paragraph}
                    weight={400}>
                    {itemDetails.calories !== null
                      ? i18n.language === 'en'
                        ? t('foodPickup.cal') + ' ' + itemDetails.calories
                        : itemDetails.calories + ' ' + t('foodPickup.cal')
                      : ''}
                  </TextV2>
                </View>
              </View>

              <View {...getTestId('View.4f2211c5-cc5b-490f-a952-8e4c56df7d52')}>
                <TextV2
                  {...getTestId('TextV2.0379f968-e550-4ff5-8081-eebad9f0a602')}
                  size={14}
                  weight={400}
                  color={AppStylesV2.content_paragraph}>
                  {i18n.language === 'en'
                    ? itemDetails?.details
                    : itemDetails?.details_ar}
                </TextV2>
              </View>
              {itemDetails?.has_offer && (
                <View
                  {...getTestId('View.486b1c25-1fb6-4ada-80b4-77e22c4b0d38')}
                  style={{marginTop: 24, alignSelf: 'flex-start'}}>
                  <Tags
                    {...getTestId('Tags.abd41b3e-8542-45de-80a0-5602696e0a1d')}
                    text={
                      i18n.language === 'en'
                        ? itemDetails?.offer_message?.en
                        : itemDetails?.offer_message?.ar
                    }
                    textColor={AppStylesV2.solid_color_10}
                    textSize="12"
                    icon={'offer'}
                    type="orange"
                  />
                </View>
              )}
              <View
                {...getTestId('View.711a08ab-9989-4cb7-b8f2-78565c40bbc5')}
                style={styles.initialPrice}>
                <TextV2
                  {...getTestId('TextV2.2bdc6d45-0a95-49a7-a51d-e1c31ed95263')}
                  size={16}
                  weight={510}
                  color={AppStylesV2.content_heading}>
                  {t('FoodPickup.Cart.InitialPrice')}
                </TextV2>
                <View
                  {...getTestId('View.a17febaf-3fce-4bbd-9453-9ee6d77be21d')}
                  style={{
                    alignItems: 'flex-end',
                  }}>
                  <AmountCurrency
                    {...getTestId(
                      'AmountCurrency.31fa1367-4e66-4fdb-baa6-7d0161dde5da'
                    )}
                    amount={itemDetails?.price}
                    amountColor={AppStylesV2.content_heading}
                    currencyColor={AppStylesV2.content_heading}
                    currency={t('general.sar')}
                    amountSize={'24'}
                    currencySize={'14'}
                    currencyStyle={{
                      marginBottom:
                        itemDetails?.price_before > itemDetails.price ? 0 : 2,
                    }}
                  />
                  {itemDetails?.price_before > itemDetails.price && (
                    <AmountCurrency
                      {...getTestId(
                        'AmountCurrency.7bdc3e4c-780a-4edd-ab48-ae59507858f9'
                      )}
                      currency={t('general.sar')}
                      amount={itemDetails?.price_before}
                      amountStyle={{
                        textDecorationLine: 'line-through',
                        textDecorationStyle: 'solid',
                      }}
                      currencyStyle={{
                        textDecorationLine: 'line-through',
                        textDecorationStyle: 'solid',
                        marginBottom: 2,
                      }}
                      amountColor={AppStylesV2.content_paragraph}
                      currencyColor={AppStylesV2.content_paragraph}
                      amountSize={14}
                      currencySize={10}
                    />
                  )}
                </View>
              </View>

              <View
                {...getTestId('View.cd5b9462-bd12-4495-8ff6-bd6bdad6c017')}
                style={styles.quantity}>
                <Quantity
                  {...getTestId(
                    'Quantity.47ee50de-4628-4bc5-82a7-44250d5cb453'
                  )}
                  qty={quantity}
                  decrementItem={changeQuantity.bind(this, 'Minus')}
                  incrementItem={changeQuantity.bind(this, 'Plus')}
                  showLeftBtn={quantity !== 1}
                />
              </View>
              <PageDivider
                {...getTestId(
                  'PageDivider.c4b68f11-4c8b-45ac-9444-ba9fbef51d13'
                )}
              />

              {itemDetails?.addons_group?.length > 0 && (
                <Addons
                  {...getTestId('Addons.2f894a10-dd1a-496a-93f6-2029ff66e5fd')}
                  ref={addonsRef}
                  items={itemDetails}
                  getAddonsPrice={getAddonsPrice}
                  cartItemId={cartItemId}
                  cart={cart}
                />
              )}
            </View>
          </View>
        </ScrollView>
      )}
      <View {...getTestId('View.4c0b2de9-0646-4b1c-9814-fb8c41a789ae')}>
        {showBrowseMenuButton ? (
          <FloatButton
            style={{marginBottom: 66}}
            onPress={() => {
              navigation.navigate(ModalRoutes.NGO.MENULIST, {
                id: shopData?.id,
                vendor_id: shopData?.vendor_id,
              });
            }}
            type="secondary"
            label={t('foodPickup.browseMenu', 'Browse menu')}
          />
        ) : null}

        <FloatButton
          onPress={() => {
            cartItemId
              ? debounce(update, 500, {
                  leading: true,
                  trailing: false,
                })()
              : debounce(onAddItem, 500, {
                  leading: true,
                  trailing: false,
                })();
          }}
          type="primary"
          label={`${
            cartItemId ? t('foodPickup.update') : t('foodPickup.add')
          } (${Util.Functions.MoneyFormat(calculatePrice)} ${t(
            'general.sar'
          )})`}
          loading={isValidating}
        />
        {/* {true ? (
          <Button
            action={() => {
              navigation.navigate(ModalRoutes.NGO.MENULIST, {
                id: shopData?.id,
                vendor_id: shopData?.vendor_id,
              });
            }}
            style={[styles.button, {marginBottom: 12}]}
            type="secondary"
            label={t('foodPickup.browseMenu', 'Browse menu')}></Button>
        ) : null}
        <Button
          style={styles.button}
          action={
            cartItemId
              ? debounce(update, 500, {
                  leading: true,
                  trailing: false,
                })
              : debounce(onAddItem, 500, {
                  leading: true,
                  trailing: false,
                })
          }
          loading={isValidating}
          label={`${
            cartItemId ? t('foodPickup.update') : t('foodPickup.add')
          } (${Util.Functions.MoneyFormat(calculatePrice)} ${t(
            'general.sar',
          )})`}
        /> */}
      </View>
      <ClearCart
        {...getTestId('ClearCart.0e7b7454-393e-4498-a75a-4fb39b835e96')}
        ref={clearCarRef}
        removeCart={removeCart}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainPage: {
    backgroundColor: '#F9FAFC',
    flex: 1,
  },
  loader: {
    alignItems: 'center',
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    justifyContent: 'space-between',
    flex: 1,
    minHeight: Util.Functions.GetDeviceDimensions().height * 0.64,
  },
  imageContainer: {
    display: 'flex',
    flexDirection: 'row',
    maxWidth: '80%',
    marginBottom: 24,
  },
  image: {
    width: 80,
    height: 70,
    borderRadius: 8,
    marginRight: 16,
  },
  nameContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  initialPrice: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 30,
  },
  quantity: {
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    alignItems: 'center',
    marginBottom: 32,
  },
  floatingButton: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    elevation: 700,
    bottom: AppStylesV2.tabs_height,
    width: '100%',
    zIndex: 5,
  },
  button: {
    minWidth: '90%',
  },
});
