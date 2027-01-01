import React from 'react';
import Button from 'src/v2/components/atoms/button';
import View from 'src/v2/components/atoms/view';
import useController from './useController';
import {useStyle} from 'src/Theme/useStyle';
import style from './style';
import {useTheme} from 'src/Theme/useTheme';
import DeliveryLocationCell from 'src/v2/features/marketplace/physical/components/DeliveryLocationCell';
import {DeliveryAddressItemType} from 'src/v2/features/marketplace/api/marketplace.types';
import ScreenListView from 'src/v2/components/organisms/screenListView';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import languageUtil from 'urpay/utils/languageUtil';
interface ManageDelivaryAdressesProps {
  handleClose: () => void;
  handleOnSelect?: (location: DeliveryAddressItemType) => void;
  selectedLocation?: DeliveryAddressItemType | null;
}
const ManageDelivaryAdresses = ({
  handleClose,
  handleOnSelect,
  selectedLocation,
}: ManageDelivaryAdressesProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {
    t,
    handleAddNewLocation,
    handleEdit,
    handleDeleteLocation,
    fetchData,
    isLocationDefaultInUI,
    version,
    infoModalRef,
    selectedItemForDelete,
    setSelectedItemForDelete,
  } = useController();

  const renderItem = React.useCallback(
    ({item}: {item: DeliveryAddressItemType}) => {
      const isDefault = isLocationDefaultInUI(item.id);
      let iconName = 'mpLocationV2';
      if (item.locationName === t('TODO:', 'Home')) {
        iconName = 'mpHomeV2';
      } else if (item.locationName === t('TODO:', 'Work')) {
        iconName = 'mpWorkV2';
      }
      const isSelected = selectedLocation?.id
        ? selectedLocation?.id === item.id
        : selectedLocation?.locationName === item.locationName &&
          selectedLocation?.longitude === item.longitude &&
          selectedLocation?.latitude === item.latitude &&
          selectedLocation?.latitude === item.latitude;
      return (
        <DeliveryLocationCell
          iconName={iconName}
          onEditPressed={() => {
            handleClose();
            setTimeout(() => {
              handleEdit(item);
            }, 100);
          }}
          onDeletePressed={() => {
            setSelectedItemForDelete(item);
            infoModalRef.current?.open();
          }}
          title={item.locationName}
          subTitle={languageUtil.translate({
            ar: item.streetNameAr,
            en: item.streetNameEn
          })}
          isDefault={isDefault}
          onSelect={() => handleOnSelect && handleOnSelect(item)}
          isSelected={isSelected}
        />
      );
    },
    [
      isLocationDefaultInUI,
      t,
      selectedLocation,
      handleClose,
      handleEdit,
      handleDeleteLocation,
      handleOnSelect,
    ]
  );

  const renderListFooterComponent = React.useCallback(() => {
    return (
      <View style={styles.footerContainer}>
        <Button
          onPress={() => {
            handleClose();
            setTimeout(() => {
              handleAddNewLocation();
            }, 100);
          }}
          label={{key: 'AddAnotherLocation.Button'}}
          type={'tertiary_default'}
          iconName="V1#Plus"
          iconFill={AppStylesV2.button_action}
          iconSize={12}
        />
      </View>
    );
  }, [handleAddNewLocation, handleClose]);
  return (
    <View style={{flex: 1, paddingHorizontal: AppStylesV2.page_padding}}>
      <ScreenListView
        renderItem={renderItem}
        version={String(version)}
        footerView={renderListFooterComponent()}
        fetchData={fetchData}
        pageCount={10}
        refreshable
        skeletonView={Array.from({length: 10}).map((_, index) => (
          <View key={index} skeleton />
        ))}
      />
      <InfoModal
        ref={infoModalRef}
        titleLabel={{key: 'neopStore.DeLoc.Title'}}
        messageLabel={{key: 'neopStore.DeLoc.Description'}}
        icon={{name: 'mpTrashV2', iconSize: {width: 48, height: 48}}}
        primaryButton={{
          label: {key: 'Delete.Button'},
          action: () => {
            handleDeleteLocation(selectedItemForDelete);
            infoModalRef.current?.open();
          },
          type: 'primary_default',
        }}
        secondaryButton={{
          label: {key: 'general.noThanksBtn'},
          action: () => {
            infoModalRef.current?.close();
          },
          type: 'secondary_default',
        }}
        isOpen={false}
      />
    </View>
  );
};
export default ManageDelivaryAdresses;
