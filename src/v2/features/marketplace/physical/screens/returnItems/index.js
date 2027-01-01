//@flow
import React from 'react';
import {View} from 'react-native';
import Button from 'src/components/ButtonV2';
import {ListView} from 'src/components/ListView';
import {OrderDetailsCard} from 'src/v2/features/marketplace/digital/components/OrderDetailsCard';
import {ScreenContainer} from 'src/v2/features/marketplace/digital/components/ScreenContainer';
import {PageSpace, TextV2} from 'urpay/components';
import {style} from './styles';
import useController from './useController';
import {useStyle} from 'src/Theme/useStyle';
import IconsV2 from 'src/components/IconsV2';
import {Loader} from 'src/components/Loader/Loader.tsx';

const PhysicalReturnItems = () => {
  const styles = useStyle(style);
  const {
    t,
    onConfirmPressed,
    AppStylesV2,
    loading,
    eligibleItems,
    ineligibleItems,
    selectedItemIds,
    toggleItemSelection,
    toggleSelectAll,
    isAllSelected,
    selectedItems,
    orderDetails,
  } = useController();

  const renderPhysicalHeader = React.useCallback(
    () => (
      <>
        <View style={styles.selectItemsSectionContainer}>
          <TextV2 size={20} color={AppStylesV2.content_heading}>
            {t('UrpayStore.Return.Section', 'Select items')}
          </TextV2>
          <Button
            label={
              isAllSelected ? t('UnselectAll.Button') : t('SelectAll.Button')
            }
            type="primary"
            size="small"
            style={[
              styles.selectButton,
              {
                backgroundColor: isAllSelected
                  ? AppStylesV2.primary
                  : AppStylesV2.button_inverted,
              },
            ]}
            fontStyle={{
              color: isAllSelected
                ? AppStylesV2.content_inverted
                : AppStylesV2.primary,
            }}
            action={toggleSelectAll}
            disabled={loading || eligibleItems?.length === 0}
          />
        </View>
        <PageSpace size={35} />
      </>
    ),
    [
      isAllSelected,
      toggleSelectAll,
      loading,
      eligibleItems?.length,
      AppStylesV2,
      t,
      styles,
    ]
  );

  // Render individual order item
  const renderPhysicalOrderItem = React.useCallback(
    ({item, isEligible}) => {
      const isSelected = selectedItemIds.includes(
        item?.serial_number?.toString()
      );
      return (
        <OrderDetailsCard
          orderDetails={item}
          selected={isSelected && isEligible}
          actionType={'multiSelection'}
          onActionPress={() =>
            isEligible && toggleItemSelection(item?.serial_number?.toString())
          }
          disabled={!isEligible}
        />
      );
    },
    [selectedItemIds, toggleItemSelection]
  );

  // Render footer for ineligible items
  const ineligibleItemsFooter = React.useCallback(
    () => (
      <View style={styles.ineligibleItemsFooterContainer}>
        <IconsV2
          name={'info'}
          width={17}
          height={17}
          fill={AppStylesV2?.content_warning}
        />
        <PageSpace isHorizontal size={4} />
        <TextV2 color={AppStylesV2?.content_warning} size={12} weight={400}>
          {t(
            'UrpayStore.ElReturn.Hint',
            "This items isn't eligible for return."
          )}
        </TextV2>
      </View>
    ),
    [AppStylesV2, t, styles]
  );

  return (
    <ScreenContainer
      title={t('UrpayStore.Return.Header', 'Return Items')}
      withBack
      primaryButton={{
        text: t('Confirm.Button'),
        onPress: onConfirmPressed,
        disabled: loading || selectedItems?.length === 0,
      }}
      withContentFillContainer
      floatingButtonsColors={[
        AppStylesV2.background_default + '00',
        AppStylesV2.background_default,
      ]}
      floatingButtonsLocations={[0, 0.7]}>
      {loading && <Loader visible={loading} />}

      <View>
        {/* Ineligible items section */}
        {ineligibleItems?.length > 0 && (
          <ListView
            data={ineligibleItems}
            renderComponent={({item}) =>
              renderPhysicalOrderItem({item, isEligible: false})
            }
            listStyle={styles.list}
            listContainerStyle={styles.listContainer}
            keyExtractor={(item) => item?.serial_number?.toString()}
            isSectionList={false}
            renderHeader={renderPhysicalHeader}
            footerComponent={eligibleItems.length > 0 && ineligibleItemsFooter}
          />
        )}

        {eligibleItems?.length > 0 && (
          <ListView
            data={eligibleItems}
            renderComponent={({item}) =>
              renderPhysicalOrderItem({item, isEligible: true})
            }
            listStyle={styles.list}
            renderHeader={ineligibleItems.length === 0 && renderPhysicalHeader}
            listContainerStyle={styles.listContainer}
            keyExtractor={(item) => item?.serial_number?.toString()}
            isSectionList={false}
            isNoLineSeperater
          />
        )}
      </View>
    </ScreenContainer>
  );
};

export default PhysicalReturnItems;
