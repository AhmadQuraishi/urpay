import React from 'react';
import {MapComponent} from 'src/v2/features/marketplace/physical/components/MapComponent';
import useController from './useController';
import Screen from 'src/v2/components/templates/screens/screen';
import {useTheme} from 'src/Theme/useTheme';
import useHeaderActions from 'src/v2/features/marketplace/hooks/useHeaderActions';

const PhysicalAddDeliveryAddress = () => {
  const {
    handleLocationChange,
    handleNext,
    mapRef,
    savedDeliveryLocationItem,
    saveOrUpdateLocation,
    loading,
    setCustomLocationValue,
    customLocationValue,
    setSelectedLocationAddress,
    selectedLocationAddress,
    isDefault,
    setIsDefault,
  } = useController();
  const {AppStylesV2} = useTheme();
  const {rightActions} = useHeaderActions(['wishlist', 'cart']);
  return (
    <Screen
      headerProps={{closeIndicator: 'POP', rightActions}}
      footerProps={{
        primaryButton: {
          label: {key: 'Save.Button'},
          onPress: saveOrUpdateLocation,
          disabled: customLocationValue?.trim().length < 3 || loading,
          loading,
        },
        style: {backgroundColor: AppStylesV2.background_light},
      }}
      contentStyle={{paddingHorizontal: 0, paddingVertical: 0}}>
      <MapComponent
        onLocationChange={handleLocationChange}
        initialLocation={savedDeliveryLocationItem}
        onSearch={() => {}}
        onNextPressed={handleNext}
        mapRef={mapRef}
        savedDeliveryLocationItem={savedDeliveryLocationItem}
        customLocationValue={customLocationValue}
        setCustomLocationValue={setCustomLocationValue}
        selectedLocationAddress={selectedLocationAddress}
        setSelectedLocationAddress={setSelectedLocationAddress}
        isDefault={isDefault}
        setIsDefault={setIsDefault}
      />
    </Screen>
  );
};

export default PhysicalAddDeliveryAddress;
