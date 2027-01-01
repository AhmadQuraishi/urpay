// @flow

import * as React from 'react';
import {View, StyleSheet, Animated} from 'react-native';
import MapView, {PROVIDER_GOOGLE} from 'react-native-maps';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {useController} from './controller';
import {AppHeader} from 'src/components/AppHeaderV2';
import PinIcon from './components/pinIcon';
import FindMe from './components/findMe';
import LocationCard from './components/locationCard';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {t} from 'i18next';

const ThirtyMinMap = () => {
  const {
    markers,
    loading,
    selectedMarker,
    mapRef,
    initialRegion,
    slideAnim,
    slideAnimFindMe,
    openInGoogleMaps,
    goBack,
    close,
    handleOnPinClick,
    handleOnFindMeClick,
    handleOnMapClick,
    getEstimatedDistance,
    getEstimatedDrivingTime,
  } = useController();

  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();

  const customMapStyle = [
    {
      elementType: 'geometry',
      stylers: [{color: '#131922'}], // dark land background
    },
    {
      elementType: 'labels.text.stroke',
      stylers: [{color: '#1f1f1f'}],
    },
    {
      elementType: 'labels.text.fill',
      stylers: [{color: '#F4F6F9'}], // soft gray for labels
    },
    {
      featureType: 'administrative',
      elementType: 'geometry',
      stylers: [{visibility: 'off'}], // optional: hide boundaries
    },
    {
      featureType: 'poi',
      stylers: [{visibility: 'off'}],
    },
    {
      featureType: 'road',
      elementType: 'geometry',
      stylers: [{color: '#3C4553'}], // dark roads
    },
    {
      featureType: 'road',
      elementType: 'labels.text.fill',
      stylers: [{color: '#707070'}],
    },
    {
      featureType: 'transit',
      stylers: [{visibility: 'off'}],
    },
    {
      featureType: 'water',
      elementType: 'geometry',
      stylers: [{color: '#0e0e0e'}], // dark water
    },
  ];

  return (
    <View style={styles.mainContainer}>
      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <View style={styles.mapContainer}>
          <AppHeader
            headerText={t('WRGame.Location.Title')}
            type={'DEFAULT'}
            leftIcon={{
              icon: 'ArrowLeft',
              action: goBack,
            }}
            rightIcon={[
              {
                icon: 'Cancel',
                action: close,
              },
            ]}
          />
          <MapView
            ref={mapRef}
            showsCompass={false}
            showsMyLocationButton={false}
            customMapStyle={AppStylesV2.isDark ? customMapStyle : []}
            provider={PROVIDER_GOOGLE}
            style={styles.mapView}
            showsUserLocation={true}
            onPress={handleOnMapClick}
            initialRegion={initialRegion}>
            {markers.map((marker, index) => (
              <PinIcon
                key={index}
                marker={marker}
                onPress={() => {
                  handleOnPinClick(marker);
                }}
              />
            ))}
          </MapView>

          <Animated.View
            style={{
              position: 'absolute',
              bottom: 150,
              right: 16,
              transform: [{translateY: slideAnimFindMe}],
            }}>
            <FindMe onPress={handleOnFindMeClick} />
          </Animated.View>

          <Animated.View
            style={{
              position: 'absolute',
              bottom: 0,
              left: 16,
              right: 16,
              transform: [{translateY: slideAnim}],
            }}>
            <LocationCard
              item={selectedMarker}
              handleShare={openInGoogleMaps}
              getEstimatedDistance={getEstimatedDistance}
              getEstimatedDrivingTime={getEstimatedDrivingTime}
            />
          </Animated.View>
        </View>
      )}
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    mapContainer: {flex: 1},
    mapView: {
      flexGrow: 1,
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      zIndex: -99,
    },
    mainContainer: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor: AppStylesV2.background_default,
    },
  });

export default ThirtyMinMap;
