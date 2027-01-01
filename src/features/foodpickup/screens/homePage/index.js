// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {StatusBar, TouchableOpacity, View} from 'react-native';
import style from './style';
import {useNavigation} from '@react-navigation/core';
import PageContainer from 'src/components/PageContainer';
import {Categories} from './categories';
import {NearbyPickup} from './nearbyPickup';
import Env from '../../../../../env';
import {RootReducer} from '../../../../../App';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import API from 'src/api';
import {useDispatch} from 'react-redux';
import {AppHeader} from 'src/components/AppHeaderV2';

import {SetToast} from 'urpay/redux/redux.actions';
import {useTranslation} from 'react-i18next';
import Icon from 'src/components/IconsV2';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import {ModalRoutes, PrivateRoutes} from 'src/routes/RoutesList';
import {CurrentOrders} from './currentOrder';
import Geocoder from 'react-native-geocoding';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import useFoodPickupCart from 'src/hooks/useFoodPickupCart';
import {useFocusEffect} from '@react-navigation/native';
import _ from 'lodash';
import {SearchInputV2} from 'src/components/SearchInputV2';
import TextV2 from 'src/components/TextV2';
import ButtonV2 from 'src/components/ButtonV2';
import {Platform, NativeModules} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const NGOFoodPickUp = (props) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const [location, setLocation] = React.useState({
    latitude: 24.7136,
    longitude: 46.6753,
    latitudeDelta: 0.025,
    longitudeDelta: 0.025,
  });
  const [loading, setLoader] = React.useState(true);
  const [isLoadingBranches, setIsLoadingBranches] = React.useState(false);
  const [data, setData] = React.useState([]);
  const [categoryId, setCategoryId] = React.useState([]);
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const listRef = React.useRef();
  const pagination = React.useRef<{
    currentPage: number,
    pageSize: number,
    canLoadMore: boolean,
  }>({
    currentPage: 1,
    pageSize: 10,
    canLoadMore: false,
  });
  const {itemsQty, generateItemsQty} = useFoodPickupCart();
  const {WidgetModuleiOS} = NativeModules;
  const {WidgetModuleAndroid} = NativeModules;

  React.useEffect(() => {
    generateToken().then(() => {
      widgetsHandler();
    });
    setUserAddress(location.latitude, location.longitude);
  }, []);

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    getNearby().then();
  }, [location, categoryId]);

  // useFocusEffect(
  //   React.useCallback(() => {
  //     generateItemsQty().then();

  //     // if (Platform.OS === 'android') {
  //     //   StatusBar.setBackgroundColor(AppStylesV2.background_default, true);
  //     // }
  //     StatusBar.setBarStyle('dark-content', true);

  //     return () => {
  //       if (Platform.OS === 'android') {
  //         StatusBar.setBackgroundColor('transparent', true);
  //       }
  //     };
  //   }, []),
  // );

  let totalQty = Object.values(itemsQty);
  totalQty = _.sum(totalQty);

  const widgetsHandler = () => {
    if (Platform.OS === 'android') {
      // Platform.OS === 'android'
      const isOrderExist = WidgetModuleAndroid.isOrderExist();
      if (!isOrderExist) {
        getDeliveredOrders().then((orders) => {
          WidgetModuleAndroid.setOrders(JSON.stringify(orders.body));
        });
      }
    } else {
      // Platform.OS === 'ios'
      WidgetModuleiOS.isOrderExist().then((res) => {
        if (res !== 'true') {
          getDeliveredOrders().then((orders) => {
            WidgetModuleiOS.setOrders(JSON.stringify(orders.body));
          });
        }
      });
    }
  };

  const generateToken = async () => {
    setLoader(true);
    try {
      const ngoToken = await API.API_Calls.NGO.getNGOToken({purpose: 'ngo'});
      if (ngoToken.withError === true) {
        setLoader(true);
        RootReducer.dispatch(
          SetToast(API.getErrorMessage(ngoToken.errorCode), 'danger')
        );
      } else {
        // API.setNGOHeaderData({
        //   Authorization: ngoToken.body.type + ngoToken.body.token,
        // });
        // API.setHeaderData({
        //   Authorization: ngoToken.body.type + ngoToken.body.token,
        // });
      }
      setLoader(false);
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
      setLoader(true);
    }
  };

  const setUserAddress = (lat, lng) => {
    Geocoder.init(Env.USER_LOCATION);
    Geocoder.from(lat, lng)
      .then((json) => {
        const currentAddress = _.find(
          json.results[0]?.address_components,
          (address) => address.types.includes('sublocality')
        );

        setLocation({
          ...location,
          address: currentAddress?.long_name,
        });
      })
      .catch((error) => console.error('setUserAddress', error));
  };
  const onRefresh = async () => {
    // Set isRefreshing to true to show the refresh indicator
    setIsRefreshing(true);
    try {
      setIsRefreshing(true);
      await listRef.current.refreshList();
      setIsRefreshing(false);
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
      setIsRefreshing(false);
    }
  };

  const getDeliveredOrders = async (
    status: string = 'delivered',
    limit: number = 3
  ) => {
    try {
      const res = await API.API_Calls.NGO.getDeliveredOrders({
        sort: 'new',
        status: status,
        paginated: 1,
        page: 1,
        limit: limit,
      });
      if (res.withError === true) {
        dispatch(SetToast(API.getErrorMessage(res.errorCode), 'danger'));
        return;
      } else {
        return res;
      }
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };

  const getNearby = async () => {
    setIsLoadingBranches(true);
    pagination.current = {
      ...pagination.current,
      currentPage: 1,
      canLoadMore: true,
    };
    try {
      const res = await API.API_Calls.NGO.getRestaurantList({
        cuisine_ids: [categoryId.toString()],
        has_menus: 1,
        paginated: 1,
        limit: pagination.current.pageSize,
        page: pagination.current.currentPage,
        sort_by: 'distance',
        distance: 20,
        lat: location.latitude.toString(),
        lng: location.longitude.toString(),
      });
      if (res.withError === true) {
        dispatch(SetToast(API.getErrorMessage(res.errorCode), 'danger'));
        pagination.current = {
          ...pagination.current,
          canLoadMore: false,
        };
        return;
      } else {
        setData(res.body);
        API.setNGOHeaderData({
          Lat: location.latitude.toString(),
          Lng: location.longitude.toString(),
        });
      }
    } catch (e) {
      pagination.current = {
        ...pagination.current,
        canLoadMore: false,
      };
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
    setIsLoadingBranches(false);
  };

  const loadMore = async () => {
    if (pagination.current.canLoadMore === false || isLoadingBranches) {
      return;
    }
    setIsLoadingBranches(true);
    pagination.current = {
      ...pagination.current,
      currentPage: pagination.current.currentPage + 1,
    };
    try {
      let result = await API.API_Calls.NGO.getRestaurantList({
        cuisine_ids: [categoryId.toString()],
        limit: pagination.current.pageSize,
        has_menus: 1,
        paginated: 1,
        page: pagination.current.currentPage,
        lat: location.latitude.toString(),
        lng: location.longitude.toString(),
      });
      if (result.withError === true) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
        pagination.current = {
          ...pagination.current,
          canLoadMore: false,
        };
      } else if (!result.body?.length) {
        pagination.current = {
          ...pagination.current,
          canLoadMore: false,
        };
      } else {
        setData([...data, ...result.body]);
      }
    } catch (e) {
      pagination.current = {
        ...pagination.current,
        canLoadMore: false,
      };
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
    setIsLoadingBranches(false);
  };

  const onLocationChange = (location: {
    lat: number,
    lng: number,
    address: {},
  }) => {
    setLocation({
      latitude: location.pinLocation.latitude,
      longitude: location.pinLocation.longitude,
      latitudeDelta: 0.025,
      longitudeDelta: 0.025,
      address: location.address?.currentAddress,
    });
  };

  const navigateToSearch = () => {
    navigation.navigate(ModalRoutes.NGO.SEARCH);
  };

  const navigateToCart = () => {
    navigation.navigate(ModalRoutes.NGO.CART_MANAGEMENT);
  };

  const selectedCategories = (categoryId) => {
    setCategoryId(categoryId);
  };
  const toggleSetLocationModal = () => {
    navigation.navigate(ModalRoutes.NGO.LOCATION, {
      onLocationChange,
      location,
    });
  };

  const listHeader = React.useMemo(() => {
    return (
      <View {...getTestId('View.5cc8873a-827f-4d46-b41a-d71f5f3cf9b4')}>
        <View
          {...getTestId('View.18ce912e-04ef-4d8a-b814-a0931b9eb60c')}
          style={{
            backgroundColor: AppStylesV2.background_default,
            paddingHorizontal: AppStylesV2.page_padding,
            marginBottom: 24,
          }}>
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.f462aa5a-91de-40be-9701-04a3d82bd1db'
            )}
            onPress={navigateToSearch}
            style={{
              backgroundColor: AppStylesV2.background_default,
              paddingTop: 20,
              paddingBottom: 28,
            }}>
            <SearchInputV2
              {...getTestId(
                'SearchInputV2.150c4dbe-0740-4384-a379-97e6b9d4d358'
              )}
              placeholder={t('FoodPickup.Search.Placeholder')}
              editable={false}
              pointerEvents={'none'}
              onContainerPress={navigateToSearch}
            />
          </TouchableOpacity>
          <View
            {...getTestId('View.b5f74a2b-6ee4-4e46-83c1-e45f25d39e85')}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <TextV2
              {...getTestId('TextV2.224f308b-b0f8-4c9e-a799-f2ddc7d0972a')}
              size={'24'}
              weight={'regular'}
              align={i18n.language === 'ar' ? 'right' : 'left'}
              color={AppStylesV2.content_heading}
              style={{
                marginBottom: 10,
              }}>
              {t('foodPickup.activeOrders', 'Active Orders')}
            </TextV2>
            <ButtonV2
              {...getTestId('ButtonV2.40a710b6-771b-4bf1-a136-fb7c8a55819a')}
              action={() => {
                navigation.navigate(PrivateRoutes.NGO.PAST_ORDERS, {
                  listHeader: false,
                });
              }}
              type={'secondary'}
              cornerRadius={8}
              label={t('foodPickup.myOrders')}
              fontStyle={{fontSize: 12}}
              size={'medium'}
              style={{height: 34, padding: 10}}
            />
          </View>
          <PageSpace
            {...getTestId('PageSpace.dea1f7d3-8528-48f0-928b-351962a44a3d')}
          />
          {!loading && (
            <CurrentOrders
              {...getTestId(
                'CurrentOrders.d0407cf9-9cf0-47a8-ba3a-8471722c6753'
              )}
              ref={listRef}
            />
          )}
          <View
            {...getTestId('View.48255a28-a63d-47b7-89a8-6562a5146576')}
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'center',
              marginTop: 16,
            }}>
            <TextV2
              {...getTestId('TextV2.3fafe75c-56f0-4803-bfac-0b37f2bd2af8')}
              size={'24'}
              weight={'regular'}
              align={i18n.language === 'ar' ? 'right' : 'left'}
              color={AppStylesV2.content_heading}
              style={{
                marginTop: 15,
              }}>
              {t('foodPickup.categories')}
            </TextV2>
          </View>
        </View>
        <Categories
          {...getTestId('Categories.66d206b8-a81b-4c01-9e22-345aa54d870b')}
          selectedCategories={selectedCategories}
        />
        <View
          {...getTestId('View.411a53da-d399-422c-befe-bf12f08a40fc')}
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: AppStylesV2.page_padding,
            paddingTop: 10,
            marginTop: 10,
            marginBottom: 5,
          }}>
          <TextV2
            {...getTestId('TextV2.8111880c-724b-4919-8a49-bae3e23ed948')}
            size={24}
            weight={'regular'}
            align={i18n.language === 'ar' ? 'right' : 'left'}
            color={AppStylesV2.content_heading}
            style={style.title}>
            {t('foodPickup.nearYou', 'Near you')}
          </TextV2>
          <ButtonV2
            {...getTestId('ButtonV2.52bf4eb0-642b-4253-9d50-ef26606c314c')}
            icon={'Location2'}
            label={location?.address || ''}
            action={toggleSetLocationModal}
            type={'secondary'}
            cornerRadius={8}
            fontStyle={{fontSize: 12}}
            size={'medium'}
            style={{height: 34, padding: 10}}
          />
        </View>
      </View>
    );
  }, [location.address, loading]);
  const listFooter = React.useCallback(() => {
    return (
      <View
        {...getTestId('View.0d9fc8fb-fcb1-4993-a25e-271d30d32835')}
        style={{paddingBottom: 20}}>
        {isLoadingBranches && (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.c972d464-7047-4db4-903d-33c6b700fe7d'
            )}
          />
        )}
      </View>
    );
  }, [isLoadingBranches]);

  return (
    <PageContainer
      {...getTestId('PageContainer.9ab33684-9c4f-48b6-b0d1-74eb7be2b9e1')}
      bgColor={AppStylesV2.background_default}
      withScroll={false}
      withPadding={false}
      withBottomPadding={false}
      style={{flex: 1}}>
      <AppHeader
        headerText={t('digitalMarketplace.foodPickUp')}
        withHeaderIcon={true}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => {
            navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
            dispatch(SetIsTabsShowing(true));
            //dispatch(SetIsTabsTransparent(true));
          },
        }}
        rightIcon={[
          {
            icon: 'Cart',
            fill: AppStylesV2.primary,
            action: navigateToCart,
            iconBgColor: AppStylesV2.background_light,
            qty: totalQty === 0 ? null : totalQty,
          },
        ]}
      />
      {loading === true ? (
        <View
          {...getTestId('View.a57d2767-24ac-4afe-819f-a22cfaafdb71')}
          style={{alignItems: 'center', flex: 1}}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.3ec690df-f0d5-4105-90ac-00523719e962'
            )}
            size={'small'}
          />
        </View>
      ) : (
        <>
          <NearbyPickup
            {...getTestId('NearbyPickup.0a6c528a-9017-40a8-8613-068cde174589')}
            header={listHeader}
            data={data}
            loadMore={loadMore}
            footer={listFooter}
            location={location}
            onRefresh={onRefresh}
            isRefreshing={isRefreshing}
          />
          <View
            {...getTestId('View.5955164d-db40-48e0-8e68-81d69e5d20f7')}
            style={style.button}>
            <TouchableOpacity
              {...getTestId(
                'TouchableOpacity.0cb24a11-81e8-469b-a415-25e8a10f3ab0'
              )}
              style={{
                backgroundColor: AppStylesV2.primary,
                flexDirection: 'row',
                borderRadius: 100,
                justifyContent: 'center',
                alignItems: 'center',
                height: 50,
                width: 101,
              }}
              onPress={() =>
                navigation.navigate(PrivateRoutes.NGO.EXPLORE_OPTION, {
                  data: data,
                })
              }>
              <TextV2
                {...getTestId('TextV2.528527b0-29fd-4457-b152-32d9cfd4f0a3')}
                size={'14'}
                weight={'regular'}
                align={i18n.language === 'ar' ? 'right' : 'left'}
                color={AppStylesV2.content_inverted}>
                {t('Explore.Button')}
              </TextV2>
              <Icon
                {...getTestId('Icon.b6284816-d159-41bb-83d9-9a1e464053b7')}
                name={'MapExp'}
                height={18}
                style={{marginStart: 4}}
                fill={AppStylesV2.content_inverted}
                width={18}
              />
            </TouchableOpacity>
          </View>
        </>
      )}
    </PageContainer>
  );
};
