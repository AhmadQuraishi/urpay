import React, { memo, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useStyle } from 'src/Theme/useStyle';
import Title from 'src/v2/components/atoms/title';
import View from 'src/v2/components/atoms/view';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import DigitalStoreOrderItemCard from '../../components/DigitalStoreOrderItemCard';
import PhysicalOrderItem from './PhysicalOrderItem';
import useController, { useDigitalStoreOrderDetails } from './controller';
import styles from './styles';

const ItemSelectionScreen: React.FC = () => {
  const { t } = useTranslation();
  const viewStyles = useStyle(styles);

  const {
    selectedOrder,
    selectedItems,
    modalRef,
    backAfterCheck,
    handleItemSelection,
    handleProceedToSuccess,
  } = useController();

  const {
    orderDetails,
    orderDetailsData,
    paymentDetailsData,
    handleItemSelection: handleOrderItemSelection,
    isItemSelected,
  } = useDigitalStoreOrderDetails({
    order: selectedOrder,
    selectedItems,
    onItemsSelected: handleItemSelection,
  });

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'General.Next' },
        onPress: handleProceedToSuccess,
        disabled: selectedItems.length === 0,
      },
    }),
    [handleProceedToSuccess, selectedItems]
  );

  const renderDigitalOrderItem = useCallback(
    ({ item }) => (
      <DigitalStoreOrderItemCard
        item={item}
        selected={isItemSelected(item.item_id)}
        onSelect={handleOrderItemSelection}
      />
    ),
    [handleOrderItemSelection, isItemSelected]
  );

  const exitModalProps = useMemo(
    () => ({
      icon: { name: 'infoCircle#Revamp' },
      titleLabel: { key: 'Help.Exit.Title' },
      messageLabel: { key: 'Help.Exit.Description' },
      primaryButton: {
        label: { key: 'ExitPage.Button' },
        action: backAfterCheck,
        type: BUTTON_TYPES.PRIMARY_DEFAULT,
      },
      secondaryButton: {
        label: { key: 'NoThanks.Button' },
        action: () => modalRef.current?.close(),
        type: BUTTON_TYPES.SECONDARY_DEFAULT,
      },
    }),
    [backAfterCheck, modalRef]
  );

  return (
    <>
      <ScreenWithScroll
        headerProps={{
          closeIndicator: 'POP',
          headerLabel: t('HelpSupport.NewTick.Header'),
        }}
        footerProps={footerProps}
      >
        <View>
          <Title label={t('UrpayStore.Return.Section')} textSize="L" />
          <PageSpace size={12} />
          <View>
            {(orderDetails?.physicalItems?.length > 0 ||
              orderDetails?.items?.some((item) => item.placeholder)) && (
              <View style={viewStyles.list}>
                <View style={viewStyles.listContainer}>
                  {orderDetails.physicalItems
                    ?.filter((item) => !item.placeholder)
                    .map((item, index) => (
                      <View key={item.item_id || index}>
                        <PhysicalOrderItem
                          item={item}
                          isItemSelected={isItemSelected}
                          onSelect={handleOrderItemSelection}
                        />
                      </View>
                    ))}
                </View>
              </View>
            )}

            {(orderDetails?.digitalItems?.length > 0 ||
              orderDetails?.items?.some((item) => item.placeholder)) && (
              <>
                <PageSpace size={8} />
                <View style={viewStyles.list}>
                  <View style={viewStyles.listContainer}>
                    {(orderDetails.digitalItems || []).map((item, index) => (
                      <View key={item.item_id || String(index)}>
                        {renderDigitalOrderItem({ item, index })}
                      </View>
                    ))}
                  </View>
                </View>
              </>
            )}
            <CardDetails
              header={{ label: t('PastOrders.OrderDetails', 'Order details') }}
              data={orderDetailsData}
              withCheckBox={false}
              skeleton={orderDetailsData?.length === 0}
              cellType={CellType.KEY_VAL_CELL_VIEW}
            />
            <PageSpace size={16} />
            <CardDetails
              header={{
                label: t('Digitals.Details.Label3', 'Payment Details'),
              }}
              data={paymentDetailsData}
              withCheckBox={false}
              skeleton={paymentDetailsData?.length === 0}
              cellType={CellType.KEY_VAL_CELL_VIEW}
            />
          </View>
          <PageSpace size={24} />
        </View>
        <InfoModal ref={modalRef} {...exitModalProps} isOpen={false} />
      </ScreenWithScroll>
    </>
  );
};

export default memo(ItemSelectionScreen);
