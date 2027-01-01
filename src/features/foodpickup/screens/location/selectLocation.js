// @flow

import getTestId from 'urpay/utils/getTestId';
import {useRoute} from '@react-navigation/core';
import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {FlatList, View} from 'react-native';
import {useDispatch} from 'react-redux';

import {AppStylesV2} from 'src/AppV2.style';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {AppHeader} from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2';
import {ListItem} from 'src/components/MenuListItem';
import PageContainer from 'src/components/PageContainer';
import SwipeableContainer from 'src/components/swipeableContainer';
import RemoveLocationModal from './removeLocationModal';
import {AddNewLocation} from './addNewLocation';
import {isEmpty} from 'lodash';
import Geocoder from 'react-native-geocoding';
import i18n from 'src/i18next/i18n';
import _ from 'lodash';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import Env from 'urpay/env';

export const SelectLocation = (): React.Node => {
  const navigation = useNavigation();
  const route = useRoute();
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const mapLocationChange = React.useRef();
  const pinLocationRef = React.useRef({
    latitude: API.headerData.lat,
    longitude: API.headerData.long,
    latitudeDelta: 0.025,
    longitudeDelta: 0.025,
  });
  const addressRef = React.useRef(null);
  const [loading, setLoading] = useState(false);
  const [savedLocations, setSavedLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState({});
  const modalRef = React.useRef();
  const [maxSavedLocations, setMaxSavedLocations] = useState(0);
  const [showAddLocation, setShowAddLocation] = useState(false);
  const [editedLocation, setEditedLocation] = useState({});
  const [updatingDefaultLocation, setUpdatingDefaultLocation] = useState(false);

  React.useEffect(() => {
    getSavedLocations();
    NGOConfigurations();
  }, []);

  const getSavedLocations = async () => {
    setLoading(true);
    try {
      let result = await API.API_Calls.NGO.getLocationsList();

      if (result.withError === true) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
      } else {
        setSavedLocations(result.body);
        result.body?.forEach((location) => {
          if (location.is_default) {
            setSelectedLocation(location);
          }
        });
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);

      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };

  const NGOConfigurations = async () => {
    try {
      const response = await API.API_Calls.NGO.getNGOConfigurations();
      if (response?.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setMaxSavedLocations(response.body.maxLocations || 0);
      }
    } catch (e) {
      console.log('Error: ', e);
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };

  const closeModel = () => {
    navigation.goBack();
  };
  const onSelectLocation = async () => {
    setUpdatingDefaultLocation(true);
    Geocoder.init(Env.USER_LOCATION, {language: i18n.language});
    Geocoder.from(selectedLocation.lat, selectedLocation.lng)
      .then((json) => {
        const currentAddress = _.find(
          json.results[0]?.address_components,
          (address) => address.types.includes('sublocality')
        );
        updateDefaultLocation(currentAddress);
      })
      .catch((error) => {
        setUpdatingDefaultLocation(false);
        console.log(error);
        dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
      });
  };

  const updateDefaultLocation = async (currentAddress) => {
    try {
      const payload = {
        ...selectedLocation,
        is_default: true,
        locationId: selectedLocation?._id,
      };

      let result = await API.API_Calls.NGO.updateLocation(payload);
      if (result.withError === true) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
      } else {
        route?.params?.onLocationChange({
          pinLocation: {
            latitude: selectedLocation.lat,
            longitude: selectedLocation.lng,
          },
          address: {
            currentAddress: currentAddress?.long_name,
          },
        });
        navigation.goBack();
      }
      setUpdatingDefaultLocation(false);
    } catch (e) {
      setUpdatingDefaultLocation(false);
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };

  const removeLocation = async (location) => {
    setLoading(true);
    try {
      let result = await API.API_Calls.NGO.deleteLocation({
        locationId: location._id,
      });

      if (result.withError === true) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
      } else {
        getSavedLocations();
      }
    } catch (e) {
      setLoading(false);

      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };

  const handleEditLocation = (location) => {
    setEditedLocation(location);
  };

  const onLocationUpdate = () => {
    setShowAddLocation(false);
    setEditedLocation({});
    getSavedLocations();
  };

  const onAddLocationClose = () => {
    if (savedLocations.length) {
      setShowAddLocation(false);
      setEditedLocation({});
    } else {
      closeModel();
    }
  };

  const handleAddNewLocation = () => {
    if (savedLocations.length == maxSavedLocations) {
      dispatch(SetToast(t('FoodPickup.Location.ErrorMsg'), 'danger'));
    } else {
      setShowAddLocation(true);
    }
  };

  const renderItem = (item) => {
    return (
      <View
        {...getTestId(
          'View.928ec800-993b-40b8-bf55-6d1aa006056f.' + item.index
        )}
        style={{
          marginLeft: 16,
          marginRight: 16,
          marginBottom: 8,
          borderRadius: 16,
          borderColor:
            item._id == selectedLocation._id
              ? AppStylesV2.secondary_yellow
              : 'transparent',
          borderWidth: 2,
        }}>
        <SwipeableContainer
          text={t('FoodPickup.Cart.DeleteItem')}
          icon="Trash"
          swipeBothSides
          leftText={t('Edit.Button')}
          leftIcon="edit"
          leftAction={() => {
            handleEditLocation(item);
          }}
          onClick={() => {
            modalRef.current?.open(item);
          }}>
          <ListItem
            index={item.index}
            {...getTestId('ListItem.e55aace0-9698-452a-a518-b45c9029f74b')}
            containerStyle={{
              backgroundColor: AppStylesV2.background_light,

              paddingTop: 7,
              paddingBottom: 7,
            }}
            onPress={() => {
              setSelectedLocation(item);
            }}
            withBorderBottom={false}
            icon={{
              name: 'Saved_location',
              size: 84,
              style: {
                width: 84,
                height: 42,
              },
            }}
            text={item.name}
            subText={{
              text: item.address,
              color: AppStylesV2.content_paragraph,
            }}
            subTextProps={{
              numberOfLines: 1,
            }}
          />
        </SwipeableContainer>
      </View>
    );
  };

  const shouldNavigateToAddLocation =
    showAddLocation || savedLocations.length === 0 || !isEmpty(editedLocation);

  return (
    <>
      <View
        {...getTestId('View.8c616948-3a7b-425f-9fcb-2fc19645dab5')}
        style={{
          backgroundColor: AppStylesV2.background_light,
          height: '100%',
        }}>
        <PageContainer
          {...getTestId('PageContainer.d8d8c1fb-6fc1-4c27-bf3d-bceab0696cf6')}
          bgColor={AppStylesV2.background_default}
          withPadding={false}
          withScroll={false}
          withBottomPadding={shouldNavigateToAddLocation ? false : true}>
          {loading ? (
            <View
              {...getTestId('View.06998ae1-2584-4036-838c-4d757566d4e0')}
              style={{marginTop: AppStylesV2.header_height}}>
              <ActivityIndicator
                {...getTestId(
                  'ActivityIndicator.8cc9203e-a1fa-4c9c-94fb-5323c93cdc4b'
                )}
              />
            </View>
          ) : shouldNavigateToAddLocation ? (
            <AddNewLocation
              {...getTestId(
                'AddNewLocation.cfeaa7d6-128b-4a29-90aa-e07226355d7b'
              )}
              onLocationUpdate={onLocationUpdate}
              onAddLocationClose={onAddLocationClose}
              editedLocation={editedLocation}
              oldSelectedLocation={
                savedLocations.length > 0 ? null : route?.params?.location
              }
            />
          ) : (
            <>
              <AppHeader
                headerText={t('FoodPickup.Location.Header')}
                rightIcon={[
                  {
                    icon: 'Cancel',
                    action: closeModel,
                    fill: AppStylesV2.background_light,
                    iconBgColor: AppStylesV2.background_light,
                  },
                ]}
              />
              <View
                {...getTestId('View.c3e4cd21-1348-4275-a8f8-88f827cdc970')}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flex: 1,
                }}>
                <FlatList
                  {...getTestId(
                    'FlatList.3366b9d3-629c-4856-a854-92fe883e0304'
                  )}
                  data={savedLocations}
                  showsVerticalScrollIndicator={false}
                  onEndReached={() => {}}
                  onEndReachedThreshold={0.1}
                  style={{marginTop: 24}}
                  renderItem={({item}) => {
                    return renderItem(item);
                  }}
                />
                <View
                  {...getTestId('View.355f378f-82e0-4b31-9dee-a69f40fdb57b')}
                  style={{marginLeft: 24, marginRight: 24}}>
                  <Button
                    type="secondary"
                    style={{
                      width: '100%',
                      alignSelf: 'center',
                    }}
                    label={t('AddLocation.Button')}
                    action={() => {
                      handleAddNewLocation();
                    }}
                  />
                  <Button
                    style={{
                      width: '100%',
                      alignSelf: 'center',
                      marginTop: 8,
                    }}
                    label={t('UseLocation.Button')}
                    action={() => {
                      onSelectLocation();
                    }}
                    disabled={isEmpty(selectedLocation)}
                    loading={updatingDefaultLocation}
                  />
                </View>
              </View>
            </>
          )}
        </PageContainer>
      </View>
      <RemoveLocationModal
        {...getTestId(
          'RemoveLocationModal.e9b79c77-c11a-494a-b5d4-e3887fef4d22'
        )}
        ref={modalRef}
        removeItem={removeLocation}
      />
    </>
  );
};
