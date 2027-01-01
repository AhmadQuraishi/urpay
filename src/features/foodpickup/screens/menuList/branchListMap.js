// @flow

import getTestId from 'urpay/utils/getTestId';
import {useRoute} from '@react-navigation/core';
import {useNavigation} from '@react-navigation/native';
import i18n from 'i18next';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View, StyleSheet, Alert, Platform} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import LinearGradient from 'react-native-linear-gradient';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {PERMISSIONS, request} from 'react-native-permissions';
import {useDispatch} from 'react-redux';

import {AppStylesV2} from 'src/AppV2.style';
import API from 'src/api';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {AppHeader} from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2';
import IconV2 from 'src/components/IconsV2';
import PageContainer from 'src/components/PageContainer';
import Text from 'src/components/TextV2';
import {SetToast} from 'urpay/redux/redux.actions';
import {ModalRoutes} from 'src/routes/RoutesList';
import languageUtil from 'urpay/utils/languageUtil';
export const BranchListMap = (props) => {
  const [loading, setLoader] = React.useState(false);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [userLocation, setUserLocation] = React.useState(null);
  const [initialPosition, setInitialPosition] = React.useState([]);
  const [selectedBranch, setSelectedBranch] = React.useState(null);
  const [isLoadingBranches, setIsLoadingBranches] = React.useState(false);
  const [branches, setBranches] = React.useState(null);
  const shopData = useRoute().params?.shopData;
  const route = useRoute();
  const dispatch = useDispatch();
  const pagination = React.useRef<{
    currentPage: number,
    pageSize: number,
    canLoadMore: boolean,
  }>({
    currentPage: 1,
    pageSize: 200,
    canLoadMore: false,
  });
  React.useEffect(() => {
    requestLocationPermission();
  }, []);
  React.useEffect(() => {
    fetchBranches();
  }, []);

  const onClickMarker = (id) => {
    setSelectedBranch(id);
  };

  const changeBranch = (id) => {
    setSelectedBranch(id);
  };

  const onSelect = () => {
    route.params?.updateBranch(selectedBranch);
    navigation.goBack();
  };

  const fetchBranches = async () => {
    setIsLoadingBranches(true);
    pagination.current = {
      ...pagination.current,
      currentPage: 1,
      canLoadMore: true,
    };

    try {
      const res = await API.API_Calls.NGO.getRestaurantList({
        // has_menus: 1,
        paginated: 1,
        limit: pagination.current.pageSize,
        page: pagination.current.currentPage,
        sort_by: 'distance',
        distance: 2000000,
        vendor_id: shopData.vendor.id.toString(),
        lat: API.NGOHeaderData.Lat.toString(),
        lng: API.NGOHeaderData.Lng.toString(),
      });

      if (res.withError === true) {
        dispatch(SetToast(API.getErrorMessage(res.errorCode), 'danger'));
      } else {
        setBranches(res.body);
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }

    setIsLoadingBranches(false);
  };

  const requestLocationPermission = async () => {
    try {
      if (Platform.OS === 'ios') {
        let response = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);

        if (response === 'granted') {
          locateCurrentPosition();
        }
      } else {
        let response = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);

        if (response === 'granted') {
          locateCurrentPosition();
        }
      }
    } catch (error) {}
  };

  const locateCurrentPosition = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        let initialPosition = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: 0.025,
          longitudeDelta: 0.025,
        };
        setUserLocation(initialPosition);
      },
      (error) => Alert.alert(error.message),
      {
        enableHighAccuracy: true,
      }
    );
  };

  const closeModel = () => {
    navigation.goBack();
  };

  const branchesListModal = () => {
    navigation.navigate(ModalRoutes.NGO.BRANCH_LIST, {
      shopData,
      changeBranch,
      branches,
    });
  };

  return (
    <>
      <View
        {...getTestId('View.44c1c719-bb66-4a91-b8b4-e7c17acaba4e')}
        style={styles.mainContainer}>
        <View
          {...getTestId('View.0f3bee16-4705-4e55-a906-c8b88976189f')}
          style={styles.gradientContainer}>
          <LinearGradient
            {...getTestId(
              'LinearGradient.1e1f0780-a865-4bd6-9b4f-52177fe23559'
            )}
            colors={['#ffffffff', '#ffffff23']}
            style={styles.gradient}>
            <AppHeader
              type="ACTION"
              leftIcon={{
                icon: 'ArrowLeft',
                action: closeModel,
              }}
              rightIcon={[
                {
                  icon: 'RestaurantMapMenu',
                  action: branchesListModal,
                  fill: AppStylesV2.background_light,
                  iconBgColor: AppStylesV2.background_light,
                },
              ]}
              headerText={
                i18n.language === 'en'
                  ? shopData.vendor?.name + ' ' + t('foodPickup.branches')
                  : t('foodPickup.branches') + ' ' + shopData.vendor?.name_ar
              }
            />
          </LinearGradient>
        </View>
        <PageContainer
          {...getTestId('PageContainer.4a774505-efcb-40ec-a2a2-a61de5cc3ad8')}
          bgColor={'transparent'}
          withPadding={false}
          withScroll={false}
          withBottomPadding={false}>
          {loading === true ? (
            <View
              {...getTestId('View.41a36cc7-a8b5-40ea-b92b-db812137edf4')}
              style={styles.loading}>
              <ActivityIndicator
                {...getTestId(
                  'ActivityIndicator.e0c14d56-7a88-4f9b-850d-b825f0bd16d8'
                )}
                size={'small'}
              />
            </View>
          ) : (
            <View
              {...getTestId('View.bd44dc43-839a-449b-8618-175e8da51ced')}
              style={styles.mapContainer}>
              <MapView
                {...getTestId('MapView.af4b6065-502c-4b11-90b9-f94e7e7a0d13')}
                provider={PROVIDER_GOOGLE}
                initialRegion={{
                  latitude: shopData?.lat ? parseFloat(shopData?.lat) : 0,
                  longitude: shopData?.lng ? parseFloat(shopData?.lng) : 0,
                  latitudeDelta: 0.025,
                  longitudeDelta: 0.025,
                }}
                style={styles.mapView}>
                {userLocation ? (
                  <Marker
                    {...getTestId(
                      'Marker.f24d59ce-fd7e-4991-aaec-9cf0c1ebb136'
                    )}
                    coordinate={userLocation}>
                    <IconV2
                      {...getTestId(
                        'IconV2.9d0b1fa4-b975-4892-81ca-147a28c614d8'
                      )}
                      name="UserLocation"
                      width={32}
                      height={32}
                    />
                  </Marker>
                ) : (
                  <></>
                )}
                {branches?.map((item, index) => {
                  const isSelectedItem = item.id === selectedBranch;
                  return (
                    <Marker
                      {...getTestId(
                        'Marker.4c8eabc7-3689-4348-8639-1d1427ed5a80'
                      )}
                      coordinate={{
                        latitude: item?.lat ? parseFloat(item?.lat) : 0,
                        longitude: item?.lng ? parseFloat(item?.lng) : 0,
                      }}
                      anchor={{x: 0.5, y: 0.5}}
                      identifier={item.id}
                      onPress={() => onClickMarker(item.id)}>
                      <View
                        {...getTestId(
                          'View.7390a55c-fea0-459d-8053-87b06ae05121'
                        )}
                        style={[
                          styles.markerContent,
                          {
                            flexDirection: !languageUtil.isRTL()
                              ? 'row'
                              : 'row-reverse',
                          },
                        ]}>
                        <IconV2
                          {...getTestId(
                            'IconV2.36d51548-a7fd-4a9a-aa6e-dda133c07a46'
                          )}
                          name={
                            isSelectedItem
                              ? 'RestaurantMapSelectedPin'
                              : 'RestaurantMapUnSelectedPin'
                          }
                          width={16}
                          height={16}
                          style={styles.markerIcon}
                        />
                        <View
                          {...getTestId(
                            'View.e0d8a2b6-07b6-472c-b03a-4aa4d7533972'
                          )}
                          style={[
                            styles.markerText,
                            {
                              backgroundColor: isSelectedItem
                                ? AppStylesV2.primary
                                : AppStylesV2.background_default,
                            },
                          ]}>
                          <Text
                            {...getTestId(
                              'Text.4de52576-6d39-47b3-9927-5e2488729801'
                            )}
                            size={14}
                            color={
                              isSelectedItem
                                ? AppStylesV2.content_inverted
                                : AppStylesV2.content_heading
                            }
                            style={{minWidth: 10, maxWidth: 100}}
                            numberOfLines={1}
                            weight={500}>
                            {i18n.language === 'ar' ? item.name_ar : item.name}
                          </Text>
                          <Text
                            {...getTestId(
                              'Text.78d08bbf-9b6b-4fbf-be7c-4d819074bbe2'
                            )}
                            size={12}
                            color={
                              isSelectedItem
                                ? '#A0BAD2'
                                : AppStylesV2.content_paragraph
                            }
                            weight={510}>
                            {`${parseFloat(item.distance).toFixed(1)} ${t(
                              'foodPickup.km'
                            )}`}
                          </Text>
                        </View>
                      </View>
                    </Marker>
                  );
                })}
              </MapView>
              <View
                {...getTestId('View.2593a48b-e59a-4b3a-a107-89e049375c2c')}
                style={styles.button}>
                <Button
                  action={onSelect}
                  label={t('foodPickup.select')}
                  disabled={selectedBranch === null}
                />
              </View>
            </View>
          )}
        </PageContainer>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: '#F9FAFC',
    flex: 1,
  },
  gradientContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    zIndex: 100,
  },
  gradient: {
    width: '100%',
    height: '100%',
  },
  loading: {
    alignItems: 'center',
    flex: 1,
  },
  mapContainer: {
    height: AppStylesV2.modalHeight * 0.904,
    width: '100%',
    flex: 1,
  },
  mapView: {
    flex: 1,
  },
  markerContent: {
    display: 'flex',
    alignItems: 'center',
    marginLeft: '50%',
  },
  markerIcon: {
    marginRight: -8,
    zIndex: 100,
  },
  markerText: {
    zIndex: -1,
    borderRadius: 8,
    padding: 8,
    paddingLeft: 13,
  },
  button: {
    position: 'absolute',
    bottom: 50,
    width: '80%',
    alignSelf: 'center',
  },
});
