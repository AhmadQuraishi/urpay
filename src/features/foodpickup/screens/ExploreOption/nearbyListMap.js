// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useState, useRef, useEffect, useCallback, memo} from 'react';
import {View, StyleSheet, Alert, Platform} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {PERMISSIONS, request} from 'react-native-permissions';

import IconV2 from 'src/components/IconsV2';
import PageContainer from 'src/components/PageContainer';
import API from 'src/api';
import {MapMark} from './MapMark';
import {debounce} from 'lodash';
import {AppStylesV2} from 'src/AppV2.style';

const NearbyListMapHolder = (props) => {
  const {data, selected, onChange, loadingNewData} = props;
  const [userLocation, setUserLocation] = useState(null);
  const [deltaLocation, setDeltaLocation] = useState({
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  });
  const [tracksViewChanges, setTracksViewChanges] = useState(true);
  const [defaultLocation, setDefaultLocation] = useState({
    latitude: API.headerData.lat,
    longitude: API.headerData.long,
    latitudeDelta: 0.09,
    longitudeDelta: 0.09,
  });
  const mapRef = useRef();
  const lastSelectedId = useRef(selected);
  const [prevCoordinate, setPrevCoordinate] = useState({
    latitude: API.headerData.lat,
    longitude: API.headerData.long,
  });
  const [currentCoordinate, setCurrentCoordinate] = useState(null);

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const onClickMarker = (index) => {
    onChange(index);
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

  const handleMapPress = useCallback(
    (event) => {
      const {latitude, longitude} = event.nativeEvent.coordinate;

      let nearestDistance = Infinity;
      let nearestIndex = null;
      let nearestCoordinates = null;

      data.forEach((item, index) => {
        const distance = calculateDistance(
          latitude,
          longitude,
          item.lat,
          item.lng
        );
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
          nearestCoordinates = {
            latitude: item.latitude,
            longitude: item.longitude,
          };
        }
      });

      onClickMarker(nearestIndex);
    },
    [data]
  );

  useEffect(() => {
    setDefaultLocation({
      latitude: data[0]?.lat ? parseFloat(data[0]?.lat) : API.headerData.lat,
      longitude: data[0]?.lng ? parseFloat(data[0]?.lng) : API.headerData.long,
      latitudeDelta: 0.09,
      longitudeDelta: 0.09,
    });
  }, [data]);

  useEffect(() => {
    if (selected === lastSelectedId.current) return;

    const selectedItem = data[selected];
    const latitude = selectedItem?.lat
      ? parseFloat(selectedItem?.lat)
      : API.headerData.lat;
    const longitude = selectedItem?.lng
      ? parseFloat(selectedItem?.lng)
      : API.headerData.long;

    // mapRef.current?.animateToRegion({
    //   latitude,
    //   longitude,
    //   latitudeDelta: deltaLocation.latitudeDelta,
    //   longitudeDelta: deltaLocation.longitudeDelta,
    // });
    lastSelectedId.current = selected;
  }, [selected, mapRef]);

  const handleRegionChange = useCallback(
    debounce((region) => {
      const latitudeDelta = region.latitudeDelta;
      const longitudeDelta = region.longitudeDelta;

      setDeltaLocation({
        latitudeDelta,
        longitudeDelta,
      });
      setTracksViewChanges(false);
    }, 500),
    []
  );

  const handleRegionChangeComplete = useCallback(
    debounce((region, isGesture) => {
      if (isGesture) {
        const {latitude, longitude} = region;

        if (prevCoordinate === null) {
          setPrevCoordinate({latitude, longitude});
          setCurrentCoordinate({latitude, longitude});
          return;
        }

        let mlat = 0,
          mlng = 0;
        let mxDis = 0.0;
        data.slice(0, Math.min(data.length, 50)).forEach((item, index) => {
          const {lat, lng} = item;

          const dis = calculateDistance(
            prevCoordinate.latitude,
            prevCoordinate.longitude,
            lat,
            lng
          );
          if (dis > mxDis) {
            mxDis = dis;
            mlat = lat;
            mlng = lng;
          }
        });

        const DISTANCE = calculateDistance(
          prevCoordinate.latitude,
          prevCoordinate.longitude,
          latitude,
          longitude
        );
        if (DISTANCE >= 5) {
          // (mxDis * 0.7) ) {
          props.onLocationChange(latitude, longitude);
          // Update the coordinates
          setPrevCoordinate(currentCoordinate);
          setCurrentCoordinate({latitude, longitude});
          setTracksViewChanges(true);
        }
      }
    }, 1000),
    [prevCoordinate, currentCoordinate, props]
  );

  useEffect(() => {
    if (props.center) {
      mapRef?.current?.animateToRegion({
        latitude: API.headerData.lat,
        longitude: API.headerData.long,
        latitudeDelta: 0.15,
        longitudeDelta: 0.15,
      });
    }
    props.setCenter(false);
  }, [props.center]);

  return (
    <>
      <PageContainer
        {...getTestId('PageContainer.799fedc4-f378-4e2f-be00-e7861a01679c')}
        bgColor={'transparent'}
        withPadding={false}
        withScroll={false}
        withBottomPadding={false}>
        <View
          {...getTestId('View.535be144-02b5-4d3b-b65c-16f51676174a')}
          style={styles.mapContainer}>
          <MapView
            {...getTestId('MapView.b147cc64-1e68-420f-8109-74b29660bcbb')}
            ref={mapRef}
            provider={PROVIDER_GOOGLE}
            isFullPage={true}
            initialRegion={{
              latitude: defaultLocation?.latitude,
              longitude: defaultLocation?.longitude,
              latitudeDelta: 0.15,
              longitudeDelta: 0.15,
            }}
            onPress={handleMapPress}
            onPanDrag={() => setTracksViewChanges(false)}
            onRegionChange={handleRegionChange}
            onRegionChangeComplete={(region) =>
              handleRegionChangeComplete(region, true)
            }
            zoomEnabled={true}
            followsUserLocation={true}
            style={styles.mapView}>
            {userLocation ? (
              <Marker
                {...getTestId('Marker.fa0d27ce-6f79-43d8-bf71-4c28f5ba97e6')}
                coordinate={userLocation}>
                <IconV2
                  {...getTestId('IconV2.9fef1ff2-2c28-453a-bc41-404f34852ec9')}
                  name="UserLocation"
                  width={32}
                  height={32}
                />
              </Marker>
            ) : (
              <></>
            )}
            {!loadingNewData &&
              data?.map((item, index) => {
                const isSelectedItem = index === selected;
                return (
                  <MapMark
                    {...getTestId(
                      'MapMark.433e965d-9bc7-4f9e-bcfa-9d056e554d2c.' + index
                    )}
                    key={item.sku}
                    item={item}
                    index={index}
                    isSelectedItem={isSelectedItem}
                    onPress={() => onClickMarker(index)}
                    tracksViewChanges={tracksViewChanges}
                  />
                );
              })}
          </MapView>
        </View>
      </PageContainer>
    </>
  );
};
export const NearbyListMap = memo(NearbyListMapHolder);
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  a64775b861f0711eebe0f89e6c34a3546: {
    marginRight: -8,
    zIndex: 100,
  },
  markerText: {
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
