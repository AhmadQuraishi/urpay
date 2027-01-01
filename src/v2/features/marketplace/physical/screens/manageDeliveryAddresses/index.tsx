import React from 'react';
import style from './style';
import useController from './useController';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

import {isEmpty} from 'lodash';
import {View, FlatList} from 'react-native';

import TextV2 from 'src/components/TextV2';
import Button from 'src/components/ButtonV2';

import {ActivityIndicator} from 'src/components/ActivityIndicator';
import SwipeableContainer from 'src/components/swipeableContainer';

import {TextInputField} from 'src/components/InputFieldsV2';

import DashedButton from 'src/components/DashedButton';

import {ScreenContainer} from 'src/v2/features/marketplace/digital/components/ScreenContainer';
import DeliveryLocationCell from 'src/v2/features/marketplace/physical/components/DeliveryLocationCell';

const PhysicalManageDeliveryAddresses = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {
    t,
    selectedLocation,
    setSelectedLocation,
    handleAddNewLocation,
    userMobile,
    loading,
    loadingMore,
    handleEdit,
    savedLocations,
    onConfirmLocation,
    updatingDefaultLocation,
    handleDeleteLocation,
    getSavedLocations,
    updateDefaultLocation,
    refreshing,
    handleRefresh,
    flatListRef,
    fromLandingScreen,
    isLocationDefaultInUI,
  } = useController();

  const renderItem = React.useCallback(
    ({item}) => {
      const isDefault = isLocationDefaultInUI(item.id);
      return (
        <View
          style={[
            styles.itemContainer,
            {
              borderColor:
                item.id === selectedLocation.id
                  ? AppStylesV2.border_action
                  : 'transparent',
            },
          ]}>
          {savedLocations?.length === 1 ? (
            <DeliveryLocationCell
              onPress={() => setSelectedLocation(item)}
              title={item.locationName}
              subTitle={item.address}
              switcherTitle={t('SetAsDefault.Toggle')}
              tagTitle={t('UrpayStore.AddLoc.Label')}
              isDefault={isDefault}
              onIsDefaultChanged={() => updateDefaultLocation(item)}
            />
          ) : (
            <SwipeableContainer
              scalableSwipe
              leftIcon={'Delete'}
              leftText={t('FoodPickup.Cart.DeleteItem')}
              leftAction={() => handleDeleteLocation(item)}>
              <DeliveryLocationCell
                onPress={() => setSelectedLocation(item)}
                title={item.locationName}
                subTitle={item.address}
                switcherTitle={t('SetAsDefault.Toggle')}
                tagTitle={t('UrpayStore.AddLoc.Label')}
                isDefault={isDefault}
                onIsDefaultChanged={() => updateDefaultLocation(item)}
              />
            </SwipeableContainer>
          )}
        </View>
      );
    },
    [
      AppStylesV2.border_action,
      handleDeleteLocation,
      selectedLocation.id,
      setSelectedLocation,
      styles.itemContainer,
      updateDefaultLocation,
      savedLocations?.length,
      isLocationDefaultInUI,
    ]
  );

  const renderListFooterComponent = React.useCallback(() => {
    return (
      <View style={styles.footerContainer}>
        {loadingMore && <ActivityIndicator style={styles.loadMoreIndicator} />}
        <DashedButton
          onPress={() => handleAddNewLocation()}
          text={t('AddAnotherLocation.Button')}
        />
        <View style={styles.mobileNumberContainer}>
          <TextV2
            size={14}
            color={AppStylesV2.content_heading}
            numberOfLines={1}
            ellipsizeMode="tail"
            style={styles.mobileNumberLabel}>
            {t('UrpayStore.AddLoc.Section2')}
          </TextV2>
          <TextInputField
            label={t('UrpayStore.AddLoc.Section2')}
            inputTextFieldStyle={styles.inputTextFieldStyle}
            value={userMobile}
            disabled={true}
            inputFieldStyle={styles.inputFieldStyle}
          />
        </View>
      </View>
    );
  }, [userMobile]);

  return (
    <ScreenContainer
      title={t('UrpayStore.AddLoc.Header')}
      withBack
      contentStyles={styles.contentContainer}>
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator />
        </View>
      ) : (
        <>
          <View style={styles.editSectionContainer}>
            <TextV2 size={14} weight={510} color={AppStylesV2.content_heading}>
              {t('UrpayStore.AddLoc.Section1')}
            </TextV2>

            <Button
              label={t('Edit.Button')}
              icon="Edit"
              iconFill={AppStylesV2.primary}
              type="secondary"
              size="small"
              action={handleEdit}
            />
          </View>
          <FlatList
            ref={flatListRef}
            data={savedLocations}
            showsVerticalScrollIndicator={false}
            onEndReached={() => {
              if (loadingMore) {
                return;
              }
              getSavedLocations();
            }}
            onEndReachedThreshold={0.5}
            style={styles.listContainer}
            renderItem={renderItem}
            ListFooterComponent={renderListFooterComponent}
            keyExtractor={(item) => item.id}
            refreshing={refreshing}
            onRefresh={handleRefresh}
            directionalLockEnabled={true}
            overScrollMode="never"
          />

          <Button
            style={styles.confirmButton}
            label={
              fromLandingScreen
                ? t('Save.Button', 'Save')
                : t('ConfirmLocation.Button')
            }
            action={() => {
              onConfirmLocation();
            }}
            disabled={isEmpty(selectedLocation)}
            loading={updatingDefaultLocation}
          />
        </>
      )}
    </ScreenContainer>
  );
};

export default PhysicalManageDeliveryAddresses;
