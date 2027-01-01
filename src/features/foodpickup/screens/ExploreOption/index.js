import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useState, useCallback, useRef} from 'react';
import {Touchable, TouchableOpacity, View} from 'react-native';
import {AppHeader} from 'src/components/AppHeaderV2';
import {useIsFocused, useNavigation} from '@react-navigation/core';
import {NearbyListMap} from './nearbyListMap';
import style from './style';
import {ListCard} from './listCards';
import API from 'src/api';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {t} from 'i18next';
import Icon from 'src/components/IconsV2';
import IconsV2 from 'src/components/IconsV2';

export const ExploreOption = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const focus = useIsFocused(true);
  const [filterData, setFilterData] = useState([]);
  const pagination = React.useRef({
    currentPage: 1,
    pageSize: 50,
    distance: 10,
    canLoadMore: false,
  });
  const listRef = React.useRef();
  const actionRef = useRef(-1);

  const [location, setLocation] = useState({
    latitude: API.headerData.lat,
    longitude: API.headerData.long,
    latitudeDelta: 0.15,
    longitudeDelta: 0.15,
  });
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [loadingNewData, setLoadingNewData] = useState(false);
  const [center, setCenter] = useState(false);
  /* Calculate Distance */
  function calculateDistance(lat1, lon1, lat2, lon2) {
    const earthRadius = 6371; // Radius of the Earth in kilometers

    function degreesToRadians(degrees) {
      return (degrees * Math.PI) / 180;
    }

    const dLat = degreesToRadians(lat2 - lat1);
    const dLon = degreesToRadians(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(degreesToRadians(lat1)) *
        Math.cos(degreesToRadians(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = earthRadius * c;

    return distance;
  }

  //Filter Function
  const filterFunction = useCallback(() => {
    const dataSet = new Set(data);
    const filteredSet = new Set([...dataSet].filter((item) => item.isopen));

    const sortedData = [...filteredSet].sort((a, b) => {
      const distanceA = calculateDistance(
        a.lat,
        a.lng,
        API.headerData.lat,
        API.headerData.long
      );
      const distanceB = calculateDistance(
        b.lat,
        b.lng,
        API.headerData.lat,
        API.headerData.long
      );

      return distanceA - distanceB;
    });

    sortedData && setSelectedRestaurant(0);
    setFilterData(sortedData);
  }, [data]);
  // Get Data function
  const getNearby = async () => {
    setIsLoading(true);
    pagination.current = {
      ...pagination.current,
      currentPage: 1,
      canLoadMore: true,
    };
    try {
      const res = await API.API_Calls.NGO.getRestaurantList({
        cuisine_ids: [''],
        has_menus: 1,
        paginated: 1,
        limit: pagination.current.pageSize,
        page: pagination.current.currentPage,
        sort_by: 'distance',
        distance: pagination.current.distance,
        lat: location.latitude.toString(),
        lng: location.longitude.toString(),
      });
      if (res.withError === true) {
        dispatch(SetToast(API.getErrorMessage(res.errorCode), 'danger'));
      } else {
        setData(res.body);
        API.setNGOHeaderData({
          Lat: location.latitude.toString(),
          Lng: location.longitude.toString(),
        });
      }
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
    setIsLoading(false);
  };

  const getNewData = async (lat, lng) => {
    setLoadingNewData(true);
    pagination.current = {
      ...pagination.current,
      currentPage: 1,
      canLoadMore: true,
    };
    try {
      const res = await API.API_Calls.NGO.getRestaurantList({
        cuisine_ids: [''],
        has_menus: 1,
        paginated: 1,
        limit: pagination.current.pageSize,
        page: 1,
        sort_by: 'distance',
        distance: pagination.current.distance,
        lat: lat.toString(),
        lng: lng.toString(),
      });
      if (res.withError === true) {
        dispatch(SetToast(API.getErrorMessage(res.errorCode), 'danger'));
      } else {
        setData(res.body);
        API.setNGOHeaderData({
          lat: lat.toString(),
          lng: lng.toString(),
        });
      }
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
    setLoadingNewData(false);
  };

  // when foucus get data
  useEffect(() => {
    if (focus) {
      getNearby();
    }
  }, [focus]);
  // when data change filter data
  useEffect(() => {
    if (data) {
      filterFunction();
    }
  }, [data]);

  const scrollToIndex = useCallback(
    (selected) => {
      if (listRef.current && selected !== null) {
        listRef.current.scrollTo(selected);
      }
    },
    [selectedRestaurant]
  );

  const onMapChange = useCallback((newRes) => {
    if (actionRef.current > -1 && actionRef.current === 2) {
      return;
    }
    changeSelectedRestaurant(newRes);
    scrollToIndex(newRes);
    actionRef.current = 1;
    resetActionTimeout();
  }, []);

  const actionTimeout = useRef(null);
  const resetActionTimeout = () => {
    if (actionTimeout.current) {
      clearTimeout(actionTimeout.current);
    }
    actionTimeout.current = setTimeout(() => {
      actionRef.current = -1;
      actionTimeout.current = null;
    }, 1024);
  };

  const onListChange = useCallback((newRes) => {
    if (actionRef.current > -1 && actionRef.current === 1) {
      return;
    }
    changeSelectedRestaurant(newRes);
    actionRef.current = 2;
    resetActionTimeout();
  }, []);

  const changeSelectedRestaurant = useCallback((newRes) => {
    setSelectedRestaurant(newRes);
  }, []);

  const CenterTheMap = () => {
    getNewData(API.headerData.lat, API.headerData.long);
    setCenter(true);
  };
  return (
    <View
      {...getTestId('View.fb9bf4fd-14a5-4c79-a47d-e718da9fa8a6')}
      style={style.mainContainer}>
      <View
        {...getTestId('View.ddb281db-7399-441b-a4eb-d3f4a68d5b60')}
        style={style.gradientContainer}>
        <AppHeader
          leftIcon={{
            icon: 'ArrowLeft',
            action: () => {
              navigation.goBack();
            },
          }}
          statusBarStyle="dark-content"
          bgColor="transparent"
          headerText={t('FoodPickup.Nearby.Header')}
        />
      </View>

      {isLoading === true ? (
        <View
          {...getTestId('View.aeaad4e4-5817-4119-909a-411a24bbcb11')}
          style={style.loadHolder}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.73884c94-3c8b-4582-9d08-47063c8bc932'
            )}
            size={'small'}
          />
        </View>
      ) : (
        <View
          {...getTestId('View.b6151034-fb77-4934-a7f2-283766e42057')}
          style={{flex: 1}}>
          <NearbyListMap
            {...getTestId('NearbyListMap.cbf32a96-6287-4775-a5a6-47c06f44e663')}
            data={filterData}
            onChange={onMapChange}
            selected={selectedRestaurant}
            onLocationChange={getNewData}
            loadingNewData={loadingNewData}
            center={center}
            setCenter={setCenter}
          />
          <View
            {...getTestId('View.2b3a51af-2e9f-435c-b49f-a04d288c721c')}
            style={[
              style.listHolder,
              {
                bottom: 178,
                flexDirection: 'row-reverse',
                justifyContent: 'flex-start',
                paddingHorizontal: 16,
              },
            ]}>
            <TouchableOpacity
              {...getTestId(
                'TouchableOpacity.c5d3e988-89bb-443e-899a-f633b0f15ce5'
              )}
              style={style.centerLocationHolder}
              onPress={CenterTheMap}>
              <IconsV2
                {...getTestId('IconsV2.53d54489-e0a3-48d4-a100-4450464aeeef')}
                name={'MapLocation'}
                width={56}
                height={56}
                fill={'red'}
              />
            </TouchableOpacity>
          </View>
          <View
            {...getTestId('View.305fd291-ef5c-46a8-af0f-0d60119a4475')}
            style={style.listHolder}>
            <ListCard
              {...getTestId('ListCard.dbb461d0-d654-4997-b9f1-647db1494429')}
              data={filterData}
              onChange={onListChange}
              loadingNewData={loadingNewData}
              listRef={listRef}
            />
          </View>
        </View>
      )}
    </View>
  );
};
